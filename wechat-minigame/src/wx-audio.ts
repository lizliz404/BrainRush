import type { WxApi, WxWebAudioContext } from './wx-env';

// Pentatonic C-major climb for streak dopamine (zero MP3 asset files!)
const STREAK_HZ = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98];

export class WxProceduralAudio {
  private ctx: WxWebAudioContext | null = null;
  private muted = false;

  constructor(private readonly wxApi: WxApi) {}

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (muted) {
      try {
        void this.ctx?.suspend?.();
      } catch {
        // ignore
      }
    } else {
      try {
        void this.ctx?.resume?.();
      } catch {
        // ignore
      }
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private ensureCtx(): WxWebAudioContext | null {
    if (this.muted) return null;
    try {
      if (!this.ctx && typeof this.wxApi.createWebAudioContext === 'function') {
        this.ctx = this.wxApi.createWebAudioContext();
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
    wave: 'sine' | 'triangle' = 'triangle',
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
        osc.frequency.exponentialRampToValueAtTime(Math.max(40, f1), now + durSec);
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

  public playCatch(streak: number): void {
    const idx = Math.min(Math.max(0, streak - 1), STREAK_HZ.length - 1);
    const root = STREAK_HZ[idx];
    this.playTone(root, root * 1.01, 0.14, 0.18, 'triangle', 0);
    this.playTone(root * 1.5, root * 1.5, 0.12, streak >= 5 ? 0.11 : 0.06, 'sine', 0.04);
  }

  public playMiss(): void {
    this.playTone(190, 105, 0.16, 0.2, 'triangle', 0);
  }

  public playSlam(): void {
    this.playTone(330, 175, 0.08, 0.08, 'sine', 0);
  }

  public playRecord(): void {
    [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => {
      this.playTone(f, f, 0.22, 0.12, 'triangle', i * 0.06);
    });
  }
}
