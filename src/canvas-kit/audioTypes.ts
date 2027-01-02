/**
 * Shared WebAudio contracts, musical constants, and pure PCM/decode helpers
 * for Brain Rush Hybrid BGM/SFX. Zero DOM/BOM globals.
 */

export type SynthWave = 'sine' | 'square' | 'sawtooth' | 'triangle';
export type BgmMode = 'menu' | 'game' | 'gameover';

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

export interface SynthAudioBufferLike {
  readonly duration: number;
  readonly length: number;
  readonly numberOfChannels: number;
  readonly sampleRate: number;
  getChannelData(channel: number): Float32Array;
}

export interface SynthBufferSourceNodeLike extends SynthAudioNodeLike {
  buffer: SynthAudioBufferLike | null;
  loop: boolean;
  loopStart: number;
  loopEnd: number;
  onended: (() => void) | null;
  start(when?: number, offset?: number, duration?: number): void;
  stop(when?: number): void;
}

export interface SynthBiquadFilterLike extends SynthAudioNodeLike {
  type: string;
  frequency: SynthAudioParamLike;
}

export interface SynthAudioContextLike {
  readonly currentTime: number;
  readonly sampleRate?: number;
  readonly state?: string;
  readonly destination: SynthAudioNodeLike;
  createGain(): SynthGainNodeLike;
  createOscillator(): SynthOscillatorNodeLike;
  createBiquadFilter?(): SynthBiquadFilterLike;
  createBuffer?(numberOfChannels: number, length: number, sampleRate: number): SynthAudioBufferLike;
  createBufferSource?(): SynthBufferSourceNodeLike;
  decodeAudioData?(
    audioData: ArrayBuffer,
    successCallback?: (decodedData: SynthAudioBufferLike) => void,
    errorCallback?: (error: unknown) => void,
  ): Promise<SynthAudioBufferLike> | void;
  resume?: () => Promise<void> | void;
  suspend?: () => Promise<void> | void;
  close?: () => Promise<void> | void;
}

export interface FallbackBgmPlayerLike {
  play(): void;
  stop(): void;
  setVolume?(volume: number): void;
  dispose?(): void;
}

/** Public audio surface shared by the Web shell and WeChat adapter. */
export interface AudioCoreApi {
  prefetchBgmBytes(): Promise<void>;
  unlock(): void;
  setMuted(nextMuted: boolean): void;
  isMuted(): boolean;
  setBgmPaused(nextPaused: boolean): void;
  setStreak(nextStreak: number): void;
  setLast5s(nextLast5s: boolean): void;
  resetContextForRebuild(): void;
  playCatch(streak?: number): void;
  playMiss(): void;
  playSlam(): void;
  playLaneTick(): void;
  playRecord(): void;
  startBgm(mode: BgmMode): void;
  stopBgm(immediate?: boolean): void;
  dispose(): void;
}

export interface AudioBackendLike {
  getContext: () => SynthAudioContextLike | null;
  schedule?: (fn: () => void, ms: number) => number;
  cancelSchedule?: (id: number) => void;
  enableBgm?: boolean;
  loadBgmBytes?: () => Promise<ArrayBuffer | null>;
  loadFeverBytes?: () => Promise<ArrayBuffer | null>;
  getFallbackBgmPlayer?: () => FallbackBgmPlayerLike | null;
}

export const HYBRID_BGM_SPEC = {
  bpm: 120,
  beatSec: 0.5,
  barSec: 2.0,
  bedLoopMusicalSec: 8.0,
  bedWrapSec: 0.5,
  bedLoopStartSec: 0.5,
  bedLoopEndSec: 8.5,
  feverBars: 2,
  feverLoopSec: 4.0,
  feverSampleRate: 22050,
  menuBedGain: 0.85,
  menuLowpassHz: 12000,
  menuFadeInSec: 0.45,
  playBedGain: 0,
  playLowpassHz: 12000,
  gameplayFadeOutSec: 0.45,
  last5sLowpassHz: 4500,
  flowStreakThreshold: 5,
  flowFeverGain: 0.45,
  feverStreakThreshold: 10,
  feverFullGain: 1.0,
  missDuckMultiplier: 0.25,
  missDuckAttackSec: 0.012,
  missDuckHoldSec: 0.25,
  missDuckReleaseSec: 0.15,
  pausedBedGain: 0,
  pausedLowpassHz: 750,
  pausedFadeOutSec: 0.25,
  gameoverBedGain: 0.85,
  gameoverLowpassHz: 12000,
  gameoverFadeInSec: 0.55,
  gameoverFadeSec: 0.22,
  startLookaheadSec: 0.05,
  maxStaticBgmNodes: 6,
  maxConcurrentSfxVoices: 6,
} as const;

export const bgmModeRampSec = (mode: BgmMode | null): number =>
  mode === 'menu' ? HYBRID_BGM_SPEC.menuFadeInSec : mode === 'gameover' ? HYBRID_BGM_SPEC.gameoverFadeInSec : HYBRID_BGM_SPEC.gameplayFadeOutSec;

// Warm bright C-major pentatonic climb for streak dopamine (C5-G6)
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

// High-octave C6-G6 pentatonic sparkle matching studio fever-pulse-4s-reference so 600-2400 Hz stays open
const FEVER_ARP_BARS = [
  [1046.5, 1567.98, 1318.51, 1567.98, 880.0, 1318.51, 1046.5, 1567.98],
  [1174.66, 1567.98, 1046.5, 1318.51, 1567.98, 1318.51, 1046.5, 1174.66],
];
const SHAKER_ACCENT = [0.65, 0.3, 0.92, 0.38, 0.68, 0.32, 0.95, 0.42, 0.65, 0.3, 0.92, 0.38, 0.72, 0.4, 1.0, 0.52];

const isBufferLike = (buf: unknown): buf is ArrayBuffer =>
  Boolean(buf && typeof (buf as ArrayBuffer).byteLength === 'number' && typeof (buf as ArrayBuffer).slice === 'function');

/** Decode compressed audio using a detached-safe `.slice(0)` copy across Promise and callback APIs. */
export function decodeAudioBuffer(ctx: SynthAudioContextLike, rawBytes: ArrayBuffer): Promise<SynthAudioBufferLike | null> {
  if (!ctx.decodeAudioData || !isBufferLike(rawBytes) || rawBytes.byteLength === 0) {
    return Promise.resolve(null);
  }
  const copy = rawBytes.slice(0);
  return new Promise((resolve) => {
    let settled = false;
    const finish = (buf: SynthAudioBufferLike | null) => {
      if (settled) return;
      settled = true;
      resolve(buf);
    };
    try {
      const maybePromise = ctx.decodeAudioData!(
        copy,
        (decoded) => finish(decoded ?? null),
        () => finish(null),
      );
      if (maybePromise && typeof (maybePromise as Promise<SynthAudioBufferLike>).then === 'function') {
        (maybePromise as Promise<SynthAudioBufferLike>).then(
          (decoded) => finish(decoded ?? null),
          () => finish(null),
        );
      }
    } catch {
      finish(null);
    }
  });
}

/** Pre-bake 2 bars (4.000s @ 120 BPM) of 16th-note highpass shaker + C-major pentatonic pulse (0 KB disk). */
export function bakeFeverPulseBuffer(ctx: SynthAudioContextLike): SynthAudioBufferLike | null {
  if (!ctx.createBuffer) return null;
  const preferredSr = HYBRID_BGM_SPEC.feverSampleRate;
  const durationSec = HYBRID_BGM_SPEC.feverLoopSec;
  let sampleRate: number = preferredSr;
  let length = Math.round(sampleRate * durationSec);
  let buffer: SynthAudioBufferLike;
  try {
    buffer = ctx.createBuffer(1, length, sampleRate);
  } catch {
    sampleRate = Math.max(8000, Math.round(ctx.sampleRate || preferredSr));
    length = Math.round(sampleRate * durationSec);
    try {
      buffer = ctx.createBuffer(1, length, sampleRate);
    } catch {
      return null;
    }
  }

  const samples = buffer.getChannelData(0);
  const totalSteps = 32;
  const stepSamples = length / totalSteps;
  let seed = 0x5f3759df;
  let prevWhite = 0;

  for (let step = 0; step < totalSteps; step += 1) {
    const startIdx = Math.floor(step * stepSamples);
    const barStep = step % 16;
    const barIdx = (step >> 4) & 1;
    const isOffEighth = barStep % 4 === 2;
    const hatAmp = SHAKER_ACCENT[barStep] * (isOffEighth ? 0.28 : 0.16);
    const hatDecaySec = isOffEighth ? 0.04 : 0.018;
    const hatLen = Math.min(length - startIdx, Math.floor(hatDecaySec * 3.5 * sampleRate));

    for (let i = 0; i < hatLen; i += 1) {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      const white = (seed / 0xffffffff) * 2 - 1;
      const highpass = white - prevWhite * 0.9;
      prevWhite = white;
      const t = i / sampleRate;
      const env = Math.min(1, t / 0.0015) * Math.exp(-t / hatDecaySec);
      samples[startIdx + i] += highpass * hatAmp * env;
    }

    if (barStep % 2 === 0 || barStep === 15) {
      const freq = barStep === 15 ? 1046.5 : FEVER_ARP_BARS[barIdx][barStep >> 1];
      const amp = barStep === 15 ? 0.14 : 0.18;
      const toneLen = Math.min(length - startIdx, Math.floor(0.095 * sampleRate));
      const twoPiF = 2 * Math.PI * freq;
      for (let i = 0; i < toneLen; i += 1) {
        const t = i / sampleRate;
        const env = Math.min(1, t / 0.003) * Math.exp(-t / 0.032);
        samples[startIdx + i] += (0.78 * Math.sin(twoPiF * t) + 0.22 * Math.sin(twoPiF * 2 * t)) * amp * env;
      }
    }
  }

  const edgeSamples = Math.min(Math.floor(sampleRate * 0.002), Math.floor(length / 8));
  for (let i = 0; i < edgeSamples; i += 1) {
    const fade = i / Math.max(1, edgeSamples);
    samples[i] *= fade;
    samples[length - 1 - i] *= fade;
  }
  for (let i = 0; i < length; i += 1) {
    if (samples[i] > 0.85) samples[i] = 0.85;
    else if (samples[i] < -0.85) samples[i] = -0.85;
  }
  return buffer;
}
