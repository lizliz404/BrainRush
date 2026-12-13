/**
 * Platform-agnostic Hybrid WebAudio core for Brain Rush.
 * Shared identically by Web (AudioContext) and WeChat Mini-Game (wx.createWebAudioContext)
 * through a thin AudioBackendLike adapter. Zero DOM/BOM globals.
 */

import {
  bakeFeverPulseBuffer,
  decodeAudioBuffer,
  HYBRID_BGM_SPEC,
  STREAK_SCALE_HZ,
  type AudioBackendLike,
  type BgmMode,
  type FallbackBgmPlayerLike,
  type SynthAudioBufferLike,
  type SynthAudioContextLike,
  type SynthAudioParamLike,
  type SynthBiquadFilterLike,
  type SynthBufferSourceNodeLike,
  type SynthGainNodeLike,
  type SynthOscillatorNodeLike,
  type SynthWave,
} from './audioTypes';

export * from './audioTypes';

interface HybridBgmChain {
  bedSource: SynthBufferSourceNodeLike;
  bedGain: SynthGainNodeLike;
  feverSource: SynthBufferSourceNodeLike | null;
  feverGain: SynthGainNodeLike | null;
  bgmBus: SynthGainNodeLike;
  filter: SynthBiquadFilterLike | null;
  cleaned: boolean;
}

interface ActiveSfxVoice {
  osc: SynthOscillatorNodeLike;
  env: SynthGainNodeLike;
  startAt: number;
  stopAt: number;
  ended: boolean;
}

const swallowPromise = (result: Promise<void> | void): void => {
  (result as Promise<void> | undefined)?.catch?.(() => {});
};

const retireSfxVoice = (voice: ActiveSfxVoice, now: number): void => {
  voice.ended = true;
  try {
    voice.osc.stop(Math.max(now, voice.startAt + 0.001));
    voice.osc.disconnect?.();
    voice.env.disconnect?.();
  } catch { /* ignore */ }
};

const rampParam = (
  param: SynthAudioParamLike,
  now: number,
  target: number,
  endAt: number,
  exponential = false,
  minValue = 0,
): void => {
  param.cancelScheduledValues?.(now);
  param.setValueAtTime(Math.max(param.value, minValue), now);
  if (exponential) param.exponentialRampToValueAtTime(Math.max(target, minValue), endAt);
  else param.linearRampToValueAtTime(target, endAt);
};

const resolveLoopWindow = (duration: number, preferWrapped: boolean) => {
  if (preferWrapped && duration >= HYBRID_BGM_SPEC.bedLoopEndSec + 0.05) {
    return { loopStart: HYBRID_BGM_SPEC.bedLoopStartSec, loopEnd: HYBRID_BGM_SPEC.bedLoopEndSec, offset: HYBRID_BGM_SPEC.bedLoopStartSec };
  }
  if (preferWrapped && duration > 1.5) {
    return { loopStart: HYBRID_BGM_SPEC.bedLoopStartSec, loopEnd: duration - HYBRID_BGM_SPEC.bedWrapSec, offset: HYBRID_BGM_SPEC.bedLoopStartSec };
  }
  return { loopStart: 0, loopEnd: duration, offset: 0 };
};

export class ProceduralAudioCore {
  private ctx: SynthAudioContextLike | null = null;
  private muted = false;
  private bgm: BgmMode | null = null;
  private paused = false;
  private streak = 0;
  private last5s = false;
  private chain: HybridBgmChain | null = null;
  private fadingChains = new Set<HybridBgmChain>();
  private gen = 0;
  private cachedBedBytes: ArrayBuffer | null = null;
  private cachedFeverBytes: ArrayBuffer | null = null;
  private bedBuffer: SynthAudioBufferLike | null = null;
  private feverBuffer: SynthAudioBufferLike | null = null;
  private feverBufferIsWrapped = false;
  private loadPromise: Promise<void> | null = null;
  private loadTargetCtx: SynthAudioContextLike | null = null;
  private useFallback = false;
  private fallbackPlayer: FallbackBgmPlayerLike | null = null;
  private activeSfx: ActiveSfxVoice[] = [];

  constructor(private readonly backend: AudioBackendLike) {}

  public unlock(): void {
    if (this.muted) return;
    this.ensureCtx();
  }

  public setMuted(nextMuted: boolean): void {
    this.muted = nextMuted;
    if (nextMuted) {
      this.stopBgm(true);
      this.stopAllSfx(true);
      swallowPromise(this.ctx?.suspend?.());
    } else if (this.ctx && this.ctx.state === 'suspended') {
      swallowPromise(this.ctx.resume?.());
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public setBgmPaused(nextPaused: boolean): void {
    if (this.paused === nextPaused) return;
    this.paused = nextPaused;
    if (this.useFallback) {
      this.fallbackPlayer?.setVolume?.(this.targetBedGain());
      return;
    }
    this.applyBgmParams(0.08);
  }

  public setStreak(nextStreak: number): void {
    const normalized = Math.max(0, nextStreak);
    const prevFever = this.targetFeverGain();
    this.streak = normalized;
    if (this.targetFeverGain() !== prevFever) {
      this.applyBgmParams(0.15);
    }
  }

  public setLast5s(nextLast5s: boolean): void {
    if (this.last5s === nextLast5s) return;
    this.last5s = nextLast5s;
    this.applyBgmParams(0.15);
  }

  /**
   * Release old AudioContext and decoded AudioBuffers for iOS 17.5+ high-performance
   * onShow recovery while keeping cached compressed MP3 bytes in memory.
   */
  public resetContextForRebuild(): void {
    this.stopBgmInternal(true);
    this.stopAllSfx(true);
    const oldCtx = this.ctx;
    this.ctx = null;
    this.bedBuffer = null;
    this.feverBuffer = null;
    this.feverBufferIsWrapped = false;
    this.loadPromise = null;
    this.loadTargetCtx = null;
    this.useFallback = false;
    if (oldCtx && oldCtx.state !== 'closed') {
      swallowPromise(oldCtx.close?.());
    }
  }

  private ensureCtx(): SynthAudioContextLike | null {
    if (this.muted) return null;
    try {
      if (this.ctx?.state === 'closed') {
        this.ctx = null;
        this.bedBuffer = null;
        this.feverBuffer = null;
      }
      this.ctx ??= this.backend.getContext();
      if (this.ctx?.state === 'suspended') {
        swallowPromise(this.ctx.resume?.());
      }
      return this.ctx;
    } catch {
      return null;
    }
  }

  private pruneAndCapSfx(now: number): void {
    this.activeSfx = this.activeSfx.filter((v) => !v.ended && v.stopAt > now + 1e-6);
    while (this.activeSfx.length >= HYBRID_BGM_SPEC.maxConcurrentSfxVoices) {
      const oldest = this.activeSfx.shift();
      if (oldest) retireSfxVoice(oldest, now);
    }
  }

  private stopAllSfx(immediate: boolean): void {
    if (!immediate) return;
    const now = this.ctx?.currentTime ?? 0;
    for (const voice of this.activeSfx) {
      retireSfxVoice(voice, now);
    }
    this.activeSfx = [];
  }

  private tone(
    ctx: SynthAudioContextLike,
    f0: number,
    startAt: number,
    durationSec: number,
    peak: number,
    wave: SynthWave,
    attackSec: number,
    f1 = f0,
  ): void {
    try {
      this.pruneAndCapSfx(ctx.currentTime);
      const endAt = startAt + durationSec;
      const stopAt = endAt + 0.025;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(f0, startAt);
      if (f1 !== f0) {
        osc.frequency.exponentialRampToValueAtTime(f1, endAt);
      }
      env.gain.setValueAtTime(0.0001, startAt);
      env.gain.linearRampToValueAtTime(peak, startAt + attackSec);
      env.gain.exponentialRampToValueAtTime(0.0001, endAt);
      osc.connect(env);
      env.connect(ctx.destination);
      const voice: ActiveSfxVoice = { osc, env, startAt, stopAt, ended: false };
      this.activeSfx.push(voice);
      osc.onended = () => {
        voice.ended = true;
        osc.disconnect?.();
        env.disconnect?.();
      };
      osc.start(startAt);
      osc.stop(stopAt);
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
      this.tone(ctx, f0, ctx.currentTime + delaySec, durSec, gainPeak, wave, 0.012, f1);
    }
  }

  public playCatch(streak = 1): void {
    this.setStreak(streak);
    const idx = Math.min(Math.max(0, streak - 1), STREAK_SCALE_HZ.length - 1);
    const root = STREAK_SCALE_HZ[idx];
    this.sfx(root, root * 1.01, 0.15, 0.36, 'triangle');
    this.sfx(root * 1.5, root * 1.5, 0.13, streak >= 5 ? 0.22 : 0.14, 'sine', 0.042);
    if (streak >= 10) {
      this.sfx(root * 2, root * 2, 0.18, 0.16, 'sine', 0.078);
    }
  }

  public playMiss(): void {
    this.streak = 0;
    this.triggerMissDuck();
    // Tactile low woodblock thud — never harsh sawtooth screech
    this.sfx(195, 108, 0.17, 0.4, 'triangle');
    this.sfx(130, 82, 0.15, 0.24, 'sine', 0.03);
  }

  public playSlam(): void {
    this.sfx(340, 175, 0.085, 0.19, 'sine');
  }

  public playLaneTick(): void {
    this.sfx(680, 520, 0.028, 0.08, 'triangle');
  }

  public playRecord(): void {
    [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => {
      this.sfx(frequency, frequency, 0.24, 0.26, 'triangle', index * 0.062);
    });
  }

  private targetBedGain(): number {
    if (this.bgm === 'menu') return HYBRID_BGM_SPEC.menuBedGain;
    if (this.paused) return HYBRID_BGM_SPEC.pausedBedGain;
    return HYBRID_BGM_SPEC.playBedGain;
  }

  private targetFeverGain(): number {
    if (this.bgm !== 'game' || this.paused) return 0;
    if (this.streak >= HYBRID_BGM_SPEC.feverStreakThreshold) return HYBRID_BGM_SPEC.feverFullGain;
    if (this.streak >= HYBRID_BGM_SPEC.flowStreakThreshold) return HYBRID_BGM_SPEC.flowFeverGain;
    return 0;
  }

  private targetLowpassHz(): number {
    if (this.bgm === 'menu') return HYBRID_BGM_SPEC.menuLowpassHz;
    if (this.paused) return HYBRID_BGM_SPEC.pausedLowpassHz;
    if (this.last5s && this.streak < HYBRID_BGM_SPEC.feverStreakThreshold) {
      return HYBRID_BGM_SPEC.last5sLowpassHz;
    }
    return HYBRID_BGM_SPEC.playLowpassHz;
  }

  private triggerMissDuck(): void {
    const chain = this.chain;
    const ctx = this.ctx;
    if (!chain || !ctx || this.muted) return;
    const now = ctx.currentTime;
    try {
      const bgmGain = chain.bgmBus.gain;
      rampParam(bgmGain, now, HYBRID_BGM_SPEC.missDuckMultiplier, now + HYBRID_BGM_SPEC.missDuckAttackSec, false, 0.0001);
      bgmGain.setValueAtTime(HYBRID_BGM_SPEC.missDuckMultiplier, now + HYBRID_BGM_SPEC.missDuckHoldSec);
      bgmGain.linearRampToValueAtTime(1.0, now + HYBRID_BGM_SPEC.missDuckHoldSec + HYBRID_BGM_SPEC.missDuckReleaseSec);
      if (chain.feverGain) rampParam(chain.feverGain.gain, now, 0, now + 0.08);
    } catch { /* ignore */ }
  }

  private applyBgmParams(rampSec: number): void {
    const chain = this.chain;
    const ctx = this.ctx;
    if (!chain || !ctx || this.muted) return;
    const now = ctx.currentTime;
    const endAt = now + Math.max(0.02, rampSec);
    try {
      rampParam(chain.bedGain.gain, now, this.targetBedGain(), endAt);
      if (chain.feverGain) rampParam(chain.feverGain.gain, now, this.targetFeverGain(), endAt);
      if (chain.filter) rampParam(chain.filter.frequency, now, this.targetLowpassHz(), endAt, true, 40);
    } catch { /* ignore */ }
  }

  private activateFallback(): void {
    this.useFallback = true;
    this.fallbackPlayer ??= this.backend.getFallbackBgmPlayer?.() ?? null;
    if (!this.fallbackPlayer || this.muted || this.bgm === null) return;
    this.fallbackPlayer.setVolume?.(this.targetBedGain());
    this.fallbackPlayer.play();
  }

  private async ensureLoadedBuffers(ctx: SynthAudioContextLike): Promise<void> {
    if (this.bedBuffer) return;
    if (this.loadPromise && this.loadTargetCtx === ctx) return this.loadPromise;

    const task = (async () => {
      if (!this.cachedBedBytes) {
        this.cachedBedBytes = (await this.backend.loadBgmBytes?.()) ?? null;
      }
      if (!this.cachedBedBytes) {
        this.useFallback = true;
        return;
      }
      const decodedBed = await decodeAudioBuffer(ctx, this.cachedBedBytes);
      if (!decodedBed) {
        this.useFallback = true;
        return;
      }
      this.bedBuffer = decodedBed;

      if (!this.feverBuffer) {
        if (!this.cachedFeverBytes && this.backend.loadFeverBytes) {
          this.cachedFeverBytes = (await this.backend.loadFeverBytes()) ?? null;
        }
        if (this.cachedFeverBytes) {
          const decodedFever = await decodeAudioBuffer(ctx, this.cachedFeverBytes);
          if (decodedFever) {
            this.feverBuffer = decodedFever;
            this.feverBufferIsWrapped = true;
          }
        }
        if (!this.feverBuffer) {
          this.feverBuffer = bakeFeverPulseBuffer(ctx);
          this.feverBufferIsWrapped = false;
        }
      }
    })();

    this.loadTargetCtx = ctx;
    this.loadPromise = task;
    try {
      await task;
    } finally {
      if (this.loadPromise === task) {
        this.loadPromise = null;
        this.loadTargetCtx = null;
      }
    }
  }

  private spawnChain(ctx: SynthAudioContextLike): void {
    const bedBuffer = this.bedBuffer;
    if (!bedBuffer || !ctx.createBufferSource) return;
    this.cleanupAllFadingChains(ctx.currentTime);

    const now = ctx.currentTime;
    const t0 = now + HYBRID_BGM_SPEC.startLookaheadSec;
    const bedWin = resolveLoopWindow(bedBuffer.duration, true);

    const bgmBus = ctx.createGain();
    const filter = ctx.createBiquadFilter?.() ?? null;
    const bedGain = ctx.createGain();
    const bedSource = ctx.createBufferSource();
    bedSource.buffer = bedBuffer;
    bedSource.loop = true;
    bedSource.loopStart = bedWin.loopStart;
    bedSource.loopEnd = bedWin.loopEnd;
    bedSource.connect(bedGain);
    bedGain.connect(bgmBus);

    let feverSource: SynthBufferSourceNodeLike | null = null;
    let feverGain: SynthGainNodeLike | null = null;
    let feverOffset = 0;
    if (this.feverBuffer) {
      feverGain = ctx.createGain();
      feverSource = ctx.createBufferSource();
      feverSource.buffer = this.feverBuffer;
      feverSource.loop = true;
      const feverWin = resolveLoopWindow(this.feverBuffer.duration, this.feverBufferIsWrapped);
      feverSource.loopStart = feverWin.loopStart;
      feverSource.loopEnd = feverWin.loopEnd;
      feverOffset = feverWin.offset;
      feverSource.connect(feverGain);
      feverGain.connect(bgmBus);
    }

    if (filter) {
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(this.targetLowpassHz(), now);
      bgmBus.connect(filter);
      filter.connect(ctx.destination);
    } else {
      bgmBus.connect(ctx.destination);
    }

    bgmBus.gain.setValueAtTime(1.0, now);
    bedGain.gain.setValueAtTime(0.0001, now);
    bedGain.gain.linearRampToValueAtTime(this.targetBedGain(), t0 + 0.025);
    feverGain?.gain.setValueAtTime(this.targetFeverGain(), now);

    const chain: HybridBgmChain = {
      bedSource,
      bedGain,
      feverSource,
      feverGain,
      bgmBus,
      filter,
      cleaned: false,
    };
    bedSource.onended = () => {
      this.fadingChains.delete(chain);
      if (this.chain === chain) this.chain = null;
      this.cleanupChain(chain);
    };

    this.chain = chain;
    bedSource.start(t0, bedWin.offset);
    feverSource?.start(t0, feverOffset);
  }

  private async ensureDecodedAndStart(ctx: SynthAudioContextLike, startGen: number): Promise<void> {
    await this.ensureLoadedBuffers(ctx);
    if (this.muted || this.bgm === null || this.gen !== startGen || this.ctx !== ctx || this.chain !== null) return;
    if (this.useFallback) this.activateFallback();
    else this.spawnChain(ctx);
  }

  public startBgm(mode: BgmMode): void {
    if (!this.backend.enableBgm || this.muted) return;
    try {
      const prevMode = this.bgm;
      this.bgm = mode;
      if (mode === 'menu' || prevMode !== 'game') {
        this.paused = false;
        this.streak = 0;
        this.last5s = false;
      }
      if (this.useFallback) return this.activateFallback();
      const ctx = this.ensureCtx();
      if (!ctx || !ctx.createBufferSource || !ctx.decodeAudioData) return this.activateFallback();
      if (this.chain) {
        if (prevMode !== mode) this.applyBgmParams(0.25);
        return;
      }
      if (this.bedBuffer) return this.spawnChain(ctx);
      void this.ensureDecodedAndStart(ctx, this.gen);
    } catch { /* Audio must never break gameplay. */ }
  }

  private cleanupChain(chain: HybridBgmChain): void {
    if (chain.cleaned) return;
    chain.cleaned = true;
    try {
      chain.bedSource.disconnect?.();
      chain.bedGain.disconnect?.();
      chain.feverSource?.disconnect?.();
      chain.feverGain?.disconnect?.();
      chain.bgmBus.disconnect?.();
      chain.filter?.disconnect?.();
    } catch { /* ignore */ }
  }

  private stopChainImmediate(chain: HybridBgmChain, now: number): void {
    try { chain.bedSource.stop(now); } catch { /* ignore */ }
    try { chain.feverSource?.stop(now); } catch { /* ignore */ }
    this.cleanupChain(chain);
  }

  private cleanupAllFadingChains(now: number): void {
    for (const old of this.fadingChains) this.stopChainImmediate(old, now);
    this.fadingChains.clear();
  }

  public stopBgm(immediate = false): void {
    this.stopBgmInternal(immediate);
  }

  private stopBgmInternal(immediate = false): void {
    this.gen += 1;
    this.bgm = null;
    this.paused = false;
    this.streak = 0;
    this.last5s = false;
    this.fallbackPlayer?.stop();
    const now = this.ctx?.currentTime ?? 0;
    if (immediate) this.cleanupAllFadingChains(now);
    const chain = this.chain;
    if (!chain) return;
    this.chain = null;
    if (immediate) {
      this.stopChainImmediate(chain, now);
      return;
    }
    try {
      const stopAt = now + HYBRID_BGM_SPEC.gameoverFadeSec + 0.01;
      rampParam(chain.bgmBus.gain, now, 0.0001, now + HYBRID_BGM_SPEC.gameoverFadeSec, true, 0.0001);
      if (chain.feverGain) rampParam(chain.feverGain.gain, now, 0, now + 0.08);
      this.fadingChains.add(chain);
      chain.bedSource.stop(stopAt);
      chain.feverSource?.stop(stopAt);
    } catch {
      this.stopChainImmediate(chain, now);
    }
  }

  public dispose(): void {
    this.resetContextForRebuild();
    try { this.fallbackPlayer?.dispose?.(); } catch { /* ignore */ }
    this.fallbackPlayer = null;
    this.cachedBedBytes = null;
    this.cachedFeverBytes = null;
  }
}

export { ProceduralAudioCore as HybridAudioCore };
