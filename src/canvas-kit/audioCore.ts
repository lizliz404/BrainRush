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

const BGM_RECIPES = {
  menu: {
    volume: 0.045,
    wave: 'sine' as SynthWave,
    notes: [261.63, 329.63, 392.0, 493.88, 392.0, 329.63],
    stepMs: 780,
    noteGain: 0.18,
    filterHz: 750,
  },
  game: {
    volume: 0.055,
    wave: 'triangle' as SynthWave,
    notes: [261.63, 329.63, 392.0, 523.25, 392.0, 440.0, 392.0, 329.63],
    stepMs: 320,
    noteGain: 0.14,
    filterHz: 1100,
  },
} as const;

export class ProceduralAudioCore {
  private ctx: SynthAudioContextLike | null = null;
  private muted = false;
  private bgmState: BgmMode | null = null;
  private activeMasterGain: SynthGainNodeLike | null = null;
  private timerId: number | null = null;
  private activeOscs = new Set<SynthOscillatorNodeLike>();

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
        void this.ctx?.suspend?.();
      } catch {
        // ignore
      }
    } else if (this.ctx && this.ctx.state === 'suspended') {
      try {
        void this.ctx.resume?.();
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
        void this.ctx.resume?.();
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

  private playBgmStep(mode: BgmMode, index: number): void {
    if (this.muted || !this.ctx || !this.activeMasterGain || this.bgmState !== mode) return;
    const cfg = BGM_RECIPES[mode];
    const freq = cfg.notes[index % cfg.notes.length];
    const now = this.ctx.currentTime;
    const dur = (cfg.stepMs / 1000) * 0.85;

    try {
      const osc = this.ctx.createOscillator();
      const env = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter?.();

      osc.type = cfg.wave;
      osc.frequency.setValueAtTime(freq, now);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(cfg.noteGain, now + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0001, now + dur);

      if (filter) {
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(cfg.filterHz, now);
        osc.connect(filter);
        filter.connect(env);
      } else {
        osc.connect(env);
      }
      env.connect(this.activeMasterGain);

      this.activeOscs.add(osc);
      osc.onended = () => {
        this.activeOscs.delete(osc);
        try {
          osc.disconnect?.();
          filter?.disconnect?.();
          env.disconnect?.();
        } catch {
          // ignore
        }
      };

      osc.start(now);
      osc.stop(now + dur + 0.02);

      if (this.backend.schedule) {
        this.timerId = this.backend.schedule(() => {
          this.timerId = null;
          this.playBgmStep(mode, index + 1);
        }, cfg.stepMs);
      }
    } catch {
      // silent fallback
    }
  }

  public startBgm(mode: BgmMode): void {
    if (!this.backend.enableBgm || !this.backend.schedule || this.muted) return;
    try {
      const ctx = this.ensureCtx();
      if (!ctx || this.bgmState === mode) return;
      this.stopBgm(true);
      this.bgmState = mode;
      const cfg = BGM_RECIPES[mode];
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(cfg.volume, ctx.currentTime + 0.25);
      master.connect(ctx.destination);
      this.activeMasterGain = master;
      this.playBgmStep(mode, 0);
    } catch {
      // silent fallback
    }
  }

  public stopBgm(immediate = false): void {
    try {
      if (this.timerId !== null && this.backend.cancelSchedule) {
        this.backend.cancelSchedule(this.timerId);
        this.timerId = null;
      }
      this.bgmState = null;

      const gainToFade = this.activeMasterGain;
      const oscs = Array.from(this.activeOscs);
      this.activeMasterGain = null;
      this.activeOscs.clear();

      const stopNodes = () => {
        for (const o of oscs) {
          try {
            o.stop();
            o.disconnect?.();
          } catch {
            // ignore
          }
        }
        try {
          gainToFade?.disconnect?.();
        } catch {
          // ignore
        }
      };

      if (!this.ctx || !gainToFade || immediate || !this.backend.schedule) {
        stopNodes();
        return;
      }

      const now = this.ctx.currentTime;
      gainToFade.gain.cancelScheduledValues?.(now);
      gainToFade.gain.setValueAtTime(Math.max(gainToFade.gain.value, 0.0001), now);
      gainToFade.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      this.backend.schedule(stopNodes, 250);
    } catch {
      // silent fallback
    }
  }

  public dispose(): void {
    this.stopBgm(true);
    try {
      if (this.ctx && this.ctx.state !== 'closed') {
        void this.ctx.close?.();
      }
    } catch {
      // ignore
    }
    this.ctx = null;
  }
}
