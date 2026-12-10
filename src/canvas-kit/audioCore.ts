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
  schedule?: (fn: () => void, ms: number) => number;
  cancelSchedule?: (id: number) => void;
  enableBgm?: boolean;
}

interface BgmBarRecipe {
  chord: readonly number[];
  bass: readonly (number | null)[];
  lead: readonly (number | null)[];
}

interface BgmRecipe {
  volume: number;
  bpm: number;
  filterHz: number;
  padWave: SynthWave;
  bassWave: SynthWave;
  leadWave: SynthWave;
  padGain: number;
  bassGain: number;
  leadGain: number;
  padAttackSec: number;
  bassDurationSteps: number;
  leadDurationSteps: number;
  bars: readonly BgmBarRecipe[];
}

interface BgmVoice {
  osc: SynthOscillatorNodeLike;
  env: SynthGainNodeLike;
}

interface BgmChain {
  master: SynthGainNodeLike;
  filter: SynthBiquadFilterLike | null;
  voices: Set<BgmVoice>;
  volume: number;
  cleaned: boolean;
}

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

const midiHz = (midi: number): number => 440 * 2 ** ((midi - 69) / 12);

const BGM_RECIPES: Record<BgmMode, BgmRecipe> = {
  menu: {
    volume: 0.1,
    bpm: 76,
    filterHz: 1350,
    padWave: 'sine',
    bassWave: 'sine',
    leadWave: 'triangle',
    padGain: 0.07,
    bassGain: 0.13,
    leadGain: 0.08,
    padAttackSec: 0.42,
    bassDurationSteps: 3.2,
    leadDurationSteps: 1.35,
    bars: [
      { chord: [60, 64, 67], bass: [48, null, null, null, 55, null, null, null], lead: [72, null, 76, null, 79, null, 76, null] },
      { chord: [59, 62, 67], bass: [43, null, null, null, 50, null, null, null], lead: [71, null, 74, null, 79, null, 74, null] },
      { chord: [57, 60, 64], bass: [45, null, null, null, 52, null, null, null], lead: [69, null, 72, null, 76, null, 72, null] },
      { chord: [57, 60, 65], bass: [41, null, null, null, 48, null, null, null], lead: [69, null, 72, null, 77, null, 72, null] },
    ],
  },
  game: {
    volume: 0.16,
    bpm: 112,
    filterHz: 1900,
    padWave: 'triangle',
    bassWave: 'sine',
    leadWave: 'triangle',
    padGain: 0.065,
    bassGain: 0.2,
    leadGain: 0.13,
    padAttackSec: 0.16,
    bassDurationSteps: 0.86,
    leadDurationSteps: 0.82,
    bars: [
      { chord: [57, 60, 64], bass: [45, null, 45, 52, 45, null, 57, 52], lead: [69, null, 72, 76, null, 72, 69, null] },
      { chord: [57, 60, 65], bass: [41, null, 41, 48, 41, null, 53, 48], lead: [69, null, null, 72, 77, null, 72, null] },
      { chord: [55, 60, 64], bass: [48, null, 48, 55, 48, null, 55, 52], lead: [72, null, 76, null, 79, 76, 72, null] },
      { chord: [55, 59, 62], bass: [43, null, 43, 50, 43, null, 55, 50], lead: [74, null, 79, null, 81, null, 79, 74] },
    ],
  },
};

const swallowPromise = (result: Promise<void> | void): void => {
  if (result && typeof (result as Promise<void>).catch === 'function') {
    void (result as Promise<void>).catch(() => {});
  }
};

export class ProceduralAudioCore {
  private ctx: SynthAudioContextLike | null = null;
  private muted = false;
  private bgmState: BgmMode | null = null;
  private activeBgmChain: BgmChain | null = null;
  private retiringBgmChains = new Set<BgmChain>();
  private timers = new Set<number>();
  private sequencerTimerId: number | null = null;
  private bgmGeneration = 0;
  private nextBarTime = 0;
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
      try {
        swallowPromise(this.ctx?.suspend?.());
      } catch {
        // ignore
      }
    } else if (this.ctx && this.ctx.state === 'suspended') {
      try {
        swallowPromise(this.ctx.resume?.());
      } catch {
        // ignore
      }
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private ensureCtx(): SynthAudioContextLike | null {
    if (this.muted) return null;
    try {
      if (!this.ctx) {
        this.ctx = this.backend.getContext();
      }
      if (this.ctx && this.ctx.state === 'suspended') {
        swallowPromise(this.ctx.resume?.());
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private playTone(
    f0: number,
    f1: number,
    durSec: number,
    gainPeak: number,
    wave: SynthWave = 'triangle',
    delaySec = 0,
  ): void {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    try {
      const now = ctx.currentTime + delaySec;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(f0, now);
      if (f1 !== f0) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, f1), now + durSec);
      }
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(gainPeak, now + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0001, now + durSec);
      osc.connect(env);
      env.connect(ctx.destination);
      osc.onended = () => {
        try {
          osc.disconnect?.();
          env.disconnect?.();
        } catch {
          // ignore
        }
      };
      osc.start(now);
      osc.stop(now + durSec + 0.02);
    } catch {
      // silent fallback
    }
  }

  public playCatch(streak = 1): void {
    const idx = Math.min(Math.max(0, streak - 1), STREAK_SCALE_HZ.length - 1);
    const root = STREAK_SCALE_HZ[idx];
    this.playTone(root, root * 1.01, 0.15, 0.2, 'triangle', 0);
    this.playTone(root * 1.5, root * 1.5, 0.13, streak >= 5 ? 0.12 : 0.07, 'sine', 0.042);
    if (streak >= 10) {
      this.playTone(root * 2, root * 2, 0.18, 0.09, 'sine', 0.078);
    }
  }

  public playMiss(): void {
    // Tactile low woodblock thud — never harsh sawtooth screech
    this.playTone(195, 108, 0.17, 0.21, 'triangle', 0);
    this.playTone(130, 82, 0.15, 0.13, 'sine', 0.03);
  }

  public playSlam(): void {
    this.playTone(340, 175, 0.085, 0.09, 'sine', 0);
  }

  public playLaneTick(): void {
    this.playTone(680, 520, 0.028, 0.035, 'triangle', 0);
  }

  public playRecord(): void {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, f, 0.24, 0.13, 'triangle', i * 0.062);
    });
  }

  private scheduleWork(fn: () => void, ms: number): number | null {
    if (!this.backend.schedule) return null;
    let id = -1;
    try {
      id = this.backend.schedule(() => {
        this.timers.delete(id);
        fn();
      }, ms);
      this.timers.add(id);
      return id;
    } catch {
      return null;
    }
  }

  private cancelWork(id: number | null): void {
    if (id === null) return;
    this.timers.delete(id);
    try {
      this.backend.cancelSchedule?.(id);
    } catch {
      // ignore
    }
  }

  private cancelAllWork(): void {
    for (const id of Array.from(this.timers)) {
      try {
        this.backend.cancelSchedule?.(id);
      } catch {
        // ignore
      }
    }
    this.timers.clear();
    this.sequencerTimerId = null;
  }

  private playBgmVoice(
    chain: BgmChain,
    freq: number,
    at: number,
    durationSec: number,
    peakGain: number,
    wave: SynthWave,
    attackSec: number,
    holdRatio = 0,
  ): void {
    const ctx = this.ctx;
    if (!ctx || chain.cleaned) return;
    let osc: SynthOscillatorNodeLike | null = null;
    let env: SynthGainNodeLike | null = null;
    try {
      osc = ctx.createOscillator();
      env = ctx.createGain();
      const endAt = at + Math.max(0.025, durationSec);
      const attackEnd = Math.min(at + Math.max(0.006, attackSec), endAt - 0.012);
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, at);
      env.gain.setValueAtTime(0.0001, at);
      env.gain.linearRampToValueAtTime(Math.max(0.0002, peakGain), attackEnd);
      const holdEnd = at + durationSec * holdRatio;
      if (holdRatio > 0 && holdEnd > attackEnd + 0.001 && holdEnd < endAt - 0.01) {
        env.gain.setValueAtTime(Math.max(0.0002, peakGain), holdEnd);
      }
      env.gain.exponentialRampToValueAtTime(0.0001, endAt);
      osc.connect(env);
      env.connect(chain.master);

      const voice: BgmVoice = { osc, env };
      chain.voices.add(voice);
      osc.onended = () => {
        chain.voices.delete(voice);
        try {
          osc.disconnect?.();
          env.disconnect?.();
        } catch {
          // ignore
        }
      };
      osc.start(at);
      osc.stop(endAt + 0.025);
    } catch {
      const staleVoice = osc ? Array.from(chain.voices).find((voice) => voice.osc === osc) : undefined;
      if (staleVoice) chain.voices.delete(staleVoice);
      try {
        osc?.disconnect?.();
        env?.disconnect?.();
      } catch {
        // ignore
      }
    }
  }

  private scheduleBgmBar(mode: BgmMode, chain: BgmChain, startAt: number, index: number): void {
    const cfg = BGM_RECIPES[mode];
    const bar = cfg.bars[index % cfg.bars.length];
    const barSec = 240 / cfg.bpm;
    const stepSec = barSec / STEPS_PER_BAR;

    for (const midi of bar.chord) {
      this.playBgmVoice(
        chain,
        midiHz(midi),
        startAt,
        barSec * 0.96,
        cfg.padGain,
        cfg.padWave,
        cfg.padAttackSec,
        0.72,
      );
    }

    for (let step = 0; step < STEPS_PER_BAR; step += 1) {
      const at = startAt + step * stepSec;
      const bassMidi = bar.bass[step];
      if (bassMidi !== null) {
        this.playBgmVoice(
          chain,
          midiHz(bassMidi),
          at,
          stepSec * cfg.bassDurationSteps,
          cfg.bassGain,
          cfg.bassWave,
          0.018,
        );
      }
      const leadMidi = bar.lead[step];
      if (leadMidi !== null) {
        this.playBgmVoice(
          chain,
          midiHz(leadMidi),
          at,
          stepSec * cfg.leadDurationSteps,
          cfg.leadGain,
          cfg.leadWave,
          0.012,
        );
      }
    }
  }

  private pumpBgmSchedule(mode: BgmMode, generation: number): void {
    const chain = this.activeBgmChain;
    if (this.muted || !this.ctx || !chain || chain.cleaned || this.bgmState !== mode || this.bgmGeneration !== generation) return;
    const cfg = BGM_RECIPES[mode];
    const barSec = 240 / cfg.bpm;
    const now = this.ctx.currentTime;
    const lookaheadSec = 1.6;

    try {
      const earliestStart = now + BGM_START_DELAY_SEC;
      if (this.nextBarTime < earliestStart) {
        const missedBars = Math.ceil((earliestStart - this.nextBarTime) / barSec);
        this.nextBarTime += missedBars * barSec;
        this.barIndex += missedBars;
      }
      while (this.nextBarTime < now + lookaheadSec) {
        this.scheduleBgmBar(mode, chain, this.nextBarTime, this.barIndex);
        this.nextBarTime += barSec;
        this.barIndex += 1;
      }
    } catch {
      // silent fallback
    }

    if (this.bgmState === mode && this.bgmGeneration === generation && this.backend.schedule) {
      this.sequencerTimerId = this.scheduleWork(() => {
        this.sequencerTimerId = null;
        this.pumpBgmSchedule(mode, generation);
      }, BGM_TIMER_MS);
    }
  }

  public startBgm(mode: BgmMode): void {
    if (!this.backend.enableBgm || !this.backend.schedule || this.muted) return;
    try {
      const ctx = this.ensureCtx();
      if (!ctx || this.bgmState === mode) return;
      this.stopBgm(true);
      const generation = ++this.bgmGeneration;
      const cfg = BGM_RECIPES[mode];
      const now = ctx.currentTime;
      const master = ctx.createGain();
      let filter: SynthBiquadFilterLike | null = null;
      try {
        filter = ctx.createBiquadFilter?.() ?? null;
      } catch {
        filter = null;
      }

      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(cfg.volume, now + 0.28);
      if (filter) {
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(cfg.filterHz, now);
        master.connect(filter);
        filter.connect(ctx.destination);
      } else {
        master.connect(ctx.destination);
      }

      this.activeBgmChain = {
        master,
        filter,
        voices: new Set<BgmVoice>(),
        volume: cfg.volume,
        cleaned: false,
      };
      this.bgmState = mode;
      this.nextBarTime = now + BGM_START_DELAY_SEC;
      this.barIndex = 0;
      this.pumpBgmSchedule(mode, generation);
    } catch {
      // silent fallback
    }
  }

  private cleanupBgmChain(chain: BgmChain): void {
    if (chain.cleaned) return;
    chain.cleaned = true;
    for (const voice of Array.from(chain.voices)) {
      voice.osc.onended = null;
      try {
        voice.osc.stop();
      } catch {
        // ignore
      }
      try {
        voice.osc.disconnect?.();
        voice.env.disconnect?.();
      } catch {
        // ignore
      }
      chain.voices.delete(voice);
    }
    try {
      chain.filter?.disconnect?.();
      chain.master.disconnect?.();
    } catch {
      // ignore
    }
  }

  public stopBgm(immediate = false): void {
    this.bgmGeneration += 1;
    this.bgmState = null;
    this.cancelWork(this.sequencerTimerId);
    this.sequencerTimerId = null;

    const chain = this.activeBgmChain;
    this.activeBgmChain = null;
    if (!chain) return;
    this.retiringBgmChains.add(chain);

    const finish = () => {
      this.cleanupBgmChain(chain);
      this.retiringBgmChains.delete(chain);
    };

    try {
      if (!this.ctx || immediate || !this.backend.schedule) {
        finish();
        return;
      }
      const now = this.ctx.currentTime;
      chain.master.gain.cancelScheduledValues?.(now);
      chain.master.gain.setValueAtTime(Math.max(chain.volume, 0.0001), now);
      chain.master.gain.exponentialRampToValueAtTime(0.0001, now + BGM_FADE_SEC);
      if (this.scheduleWork(finish, BGM_CLEANUP_MS) === null) finish();
    } catch {
      finish();
    }
  }

  public dispose(): void {
    this.stopBgm(true);
    this.cancelAllWork();
    for (const chain of Array.from(this.retiringBgmChains)) {
      this.cleanupBgmChain(chain);
      this.retiringBgmChains.delete(chain);
    }
    try {
      if (this.ctx && this.ctx.state !== 'closed') {
        swallowPromise(this.ctx.close?.());
      }
    } catch {
      // ignore
    }
    this.ctx = null;
  }
}
