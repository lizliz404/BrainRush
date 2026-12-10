/**
 * Single platform-agnostic procedural WebAudio synth core for Brain Rush.
 * Shared identically by Web (AudioContext) and WeChat Mini-Game (wx.createWebAudioContext)
 * through a tiny ~20-line AudioBackendLike adapter. Zero DOM/BOM globals.
 */

export type SynthWave = 'sine' | 'square' | 'sawtooth' | 'triangle';
export type BgmMode = 'menu' | 'game';

export interface SynthAudioParamLike {
  value: number;
  setValueAtTime(value: number, startTime: number): void;
  linearRampToValueAtTime(value: number, endTime: number): void;
  exponentialRampToValueAtTime(value: number, endTime: number): void;
  cancelScheduledValues?(cancelTime: number): void;
}

export interface SynthAudioNodeLike {
  connect(destination: SynthAudioNodeLike): unknown;
  disconnect?(): void;
}

export interface SynthGainNodeLike extends SynthAudioNodeLike {
  gain: SynthAudioParamLike;
}

export interface SynthOscillatorNodeLike extends SynthAudioNodeLike {
  type: SynthWave;
  frequency: SynthAudioParamLike;
  onended: (() => void) | null;
  start(when?: number): void;
  stop(when?: number): void;
}

export interface SynthBiquadFilterLike extends SynthAudioNodeLike {
  type: string;
  frequency: SynthAudioParamLike;
}

export interface SynthAudioContextLike {
  readonly currentTime: number;
  readonly state?: string;
  readonly destination: SynthAudioNodeLike;
  createGain(): SynthGainNodeLike;
  createOscillator(): SynthOscillatorNodeLike;
  createBiquadFilter?(): SynthBiquadFilterLike;
  resume?: () => Promise<void> | void;
  suspend?: () => Promise<void> | void;
  close?: () => Promise<void> | void;
}

export interface AudioBackendLike {
  getContext: () => SynthAudioContextLike | null;
  schedule: (fn: () => void, ms: number) => number;
  cancelSchedule: (id: number) => void;
  enableBgm?: boolean;
}

type BgmRecipe = readonly [
  volume: number,
  bpm: number,
  filterHz: number,
  padGain: number,
  bassGain: number,
  leadGain: number,
  bassDurationSteps: number,
  leadDurationSteps: number,
  padAttackSec: number,
  padWave: SynthWave,
  bars: readonly string[],
];

type BgmChain = [
  master: SynthGainNodeLike,
  filter: SynthBiquadFilterLike | null,
];

// Warm bright C-major pentatonic climb for streak dopamine (zero MP3 asset files!)
export const STREAK_SCALE_HZ: readonly number[] = [
  523.25, // C5
  587.33, // D5
  659.25, // E5
  783.99, // G5
  880.0,  // A5
  1046.5, // C6
  1174.66,// D6
  1318.51,// E6
  1567.98,// G6
];


const STEPS_PER_BAR = 8;
const BGM_TIMER_MS = 120;
const BGM_START_DELAY_SEC = 0.06;
const BGM_FADE_SEC = 0.22;
const BGM_CLEANUP_MS = 260;
// Bars are chord|bass|lead strings; dots are rests, and letters encode MIDI + 36.
const encodedMidiCharHz = (char: string): number => 440 * 2 ** ((char.charCodeAt(0) - 105) / 12);

const BGM_RECIPES: Record<BgmMode, BgmRecipe> = {
  menu: [
    0.15,
    76,
    1350,
    0.07,
    0.13,
    0.08,
    3.2,
    1.35,
    0.42,
    'sine',
    [
      '`dg|T...[...|l.p.s.p.',
      '_bg|O...V...|k.n.s.n.',
      ']`d|Q...X...|i.l.p.l.',
      ']`e|M...T...|i.l.q.l.',
    ],
  ],
  game: [
    0.24,
    112,
    1900,
    0.065,
    0.2,
    0.13,
    0.86,
    0.82,
    0.16,
    'triangle',
    [
      ']`d|Q.QXQ.]X|i.lp.li.',
      ']`e|M.MTM.YT|i..lq.l.',
      '[`d|T.T[T.[X|l.p.spl.',
      '[_b|O.OVO.[V|n.s.u.sn',
    ],
  ],
};

const swallowPromise = (result: Promise<void> | void): void => {
  (result as Promise<void> | undefined)?.catch?.(() => {});
};

export class ProceduralAudioCore {
  private ctx: SynthAudioContextLike | null = null;
  private muted = false;
  private bgm: BgmMode | null = null;
  private chain: BgmChain | null = null;
  private seq: number | null = null;
  private fade: number | null = null;
  private gen = 0;
  private nextBar = 0;
  private barIndex = 0;

  constructor(private readonly backend: AudioBackendLike) {}

  public unlock(): void {
    if (this.muted) return;
    this.ensureCtx();
  }

  public setMuted(nextMuted: boolean): void {
    this.muted = nextMuted;
    if (nextMuted) {
      this.stopBgm(true);
      swallowPromise(this.ctx?.suspend?.());
    } else if (this.ctx && this.ctx.state === 'suspended') {
      swallowPromise(this.ctx.resume?.());
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private ensureCtx(): SynthAudioContextLike | null {
    if (this.muted) return null;
    try {
      this.ctx ??= this.backend.getContext();
      if (this.ctx?.state === 'suspended') {
        swallowPromise(this.ctx.resume?.());
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private tone(
    ctx: SynthAudioContextLike,
    destination: SynthAudioNodeLike,
    f0: number,
    startAt: number,
    durationSec: number,
    peak: number,
    wave: SynthWave,
    attackSec: number,
    f1 = f0,
  ): void {
    try {
      const endAt = startAt + durationSec;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(f0, startAt);
      if (f1 !== f0) {
        osc.frequency.exponentialRampToValueAtTime(f1, endAt);
      }
      env.gain.setValueAtTime(0.0001, startAt);
      env.gain.linearRampToValueAtTime(peak, startAt + attackSec);
      if (durationSec > 1.5) {
        env.gain.setValueAtTime(peak, startAt + durationSec * 0.72);
      }
      env.gain.exponentialRampToValueAtTime(0.0001, endAt);
      osc.connect(env);
      env.connect(destination);
      osc.onended = () => {
        osc.disconnect?.();
        env.disconnect?.();
      };
      osc.start(startAt);
      osc.stop(endAt + 0.025);
    } catch {
      // silent fallback
    }
  }

  private sfx(
    f0: number,
    f1: number,
    durSec: number,
    gainPeak: number,
    wave: SynthWave = 'triangle',
    delaySec = 0,
  ): void {
    const ctx = this.ensureCtx();
    if (ctx) {
      this.tone(ctx, ctx.destination, f0, ctx.currentTime + delaySec, durSec, gainPeak, wave, 0.012, f1);
    }
  }

  public playCatch(streak = 1): void {
    const idx = Math.min(Math.max(0, streak - 1), STREAK_SCALE_HZ.length - 1);
    const root = STREAK_SCALE_HZ[idx];
    this.sfx(root, root * 1.01, 0.15, 0.2, 'triangle');
    this.sfx(root * 1.5, root * 1.5, 0.13, streak >= 5 ? 0.12 : 0.07, 'sine', 0.042);
    if (streak >= 10) {
      this.sfx(root * 2, root * 2, 0.18, 0.09, 'sine', 0.078);
    }
  }

  public playMiss(): void {
    // Tactile low woodblock thud — never harsh sawtooth screech
    this.sfx(195, 108, 0.17, 0.21, 'triangle');
    this.sfx(130, 82, 0.15, 0.13, 'sine', 0.03);
  }

  public playSlam(): void {
    this.sfx(340, 175, 0.085, 0.09, 'sine');
  }

  public playLaneTick(): void {
    this.sfx(680, 520, 0.028, 0.035, 'triangle');
  }

  public playRecord(): void {
    [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => {
      this.sfx(frequency, frequency, 0.24, 0.13, 'triangle', index * 0.062);
    });
  }

  private write(mode: BgmMode, chain: BgmChain, startAt: number, barIndex: number): void {
    const ctx = this.ctx;
    if (!ctx) return;
    const recipe = BGM_RECIPES[mode];
    const barSec = 240 / recipe[1];
    const stepSec = barSec / STEPS_PER_BAR;
    const bar = recipe[10][barIndex % 4].split('|');
    const master = chain[0];
    for (const char of bar[0]) {
      const frequency = encodedMidiCharHz(char);
      this.tone(ctx, master, frequency, startAt, barSec * 0.96, recipe[3], recipe[9], recipe[8]);
    }
    const hit = (step: number, part: string, gain: number, durationSteps: number, wave: SynthWave, attackSec: number) => {
      const note = part[step];
      if (note !== '.') {
        this.tone(ctx, master, encodedMidiCharHz(note), startAt + step * stepSec, stepSec * durationSteps, gain, wave, attackSec);
      }
    };
    for (let step = 0; step < STEPS_PER_BAR; step += 1) {
      hit(step, bar[1], recipe[4], recipe[6], 'sine', 0.018);
      hit(step, bar[2], recipe[5], recipe[7], 'triangle', 0.012);
    }
  }

  private pump(mode: BgmMode, generation: number): void {
    const chain = this.chain;
    const ctx = this.ctx;
    if (this.muted || !ctx || !chain || this.bgm !== mode || this.gen !== generation) return;
    const barSec = 240 / BGM_RECIPES[mode][1];
    const now = ctx.currentTime;
    const firstAudibleAt = now + BGM_START_DELAY_SEC;
    if (this.nextBar < firstAudibleAt) {
      const skippedBars = Math.ceil((firstAudibleAt - this.nextBar) / barSec);
      this.nextBar += skippedBars * barSec;
      this.barIndex += skippedBars;
    }
    while (this.nextBar < now + 1.6) {
      this.write(mode, chain, this.nextBar, this.barIndex);
      this.nextBar += barSec;
      this.barIndex += 1;
    }
    if (this.bgm === mode && this.gen === generation) {
      try {
        this.seq = this.backend.schedule(() => {
          this.seq = null;
          this.pump(mode, generation);
        }, BGM_TIMER_MS);
      } catch {
        this.seq = null;
      }
    }
  }

  public startBgm(mode: BgmMode): void {
    if (!this.backend.enableBgm || this.muted) return;
    try {
      const ctx = this.ensureCtx();
      if (!ctx || this.bgm === mode) return;
      this.stopBgm(true);
      const generation = ++this.gen;
      const recipe = BGM_RECIPES[mode];
      const now = ctx.currentTime;
      const master = ctx.createGain();
      let filter: SynthBiquadFilterLike | null = null;
      filter = ctx.createBiquadFilter?.() ?? null;
      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(recipe[0], now + 0.28);
      if (filter) {
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(recipe[2], now);
        master.connect(filter);
        filter.connect(ctx.destination);
      } else {
        master.connect(ctx.destination);
      }
      this.chain = [master, filter];
      this.bgm = mode;
      this.nextBar = now + BGM_START_DELAY_SEC;
      this.barIndex = 0;
      this.pump(mode, generation);
    } catch {
      // Audio must never break gameplay.
    }
  }

  private clean(chain: BgmChain): void {
    try {
      chain[1]?.disconnect?.();
      chain[0].disconnect?.();
    } catch {
      // ignore
    }
  }

  public stopBgm(immediate = false): void {
    this.gen += 1;
    this.bgm = null;
    if (this.seq !== null) {
      this.backend.cancelSchedule(this.seq);
      this.seq = null;
    }
    const chain = this.chain;
    if (!chain) return;
    if (this.fade !== null) {
      if (!immediate) return;
      this.backend.cancelSchedule(this.fade);
      this.fade = null;
    }
    if (immediate) {
      this.chain = null;
      this.clean(chain);
      return;
    }
    const now = this.ctx!.currentTime;
    chain[0].gain.cancelScheduledValues?.(now);
    chain[0].gain.setValueAtTime(Math.max(chain[0].gain.value, 0.0001), now);
    chain[0].gain.exponentialRampToValueAtTime(0.0001, now + BGM_FADE_SEC);
    this.fade = this.backend.schedule(() => {
      this.fade = null;
      this.chain = null;
      this.clean(chain);
    }, BGM_CLEANUP_MS);
  }

  public dispose(): void {
    this.stopBgm(true);
    if (this.ctx && this.ctx.state !== 'closed') {
      swallowPromise(this.ctx.close?.());
    }
    this.ctx = null;
  }
}
