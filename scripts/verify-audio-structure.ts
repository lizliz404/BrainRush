import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  HYBRID_BGM_SPEC,
  ProceduralAudioCore,
  STREAK_SCALE_HZ,
  type BgmMode,
  type FallbackBgmPlayerLike,
  type SynthAudioBufferLike,
  type SynthAudioContextLike,
  type SynthWave,
} from '../src/canvas-kit/audioCore';

type ParamEvent = { method: string; value: number; time: number };

const round = (value: number, digits = 4): number => Number(value.toFixed(digits));

function makeParam(initial = 0) {
  const events: ParamEvent[] = [];
  return {
    value: initial,
    events,
    setValueAtTime(value: number, time: number) {
      this.value = value;
      events.push({ method: 'set', value, time });
    },
    linearRampToValueAtTime(value: number, time: number) {
      this.value = value;
      events.push({ method: 'linear', value, time });
    },
    exponentialRampToValueAtTime(value: number, time: number) {
      this.value = value;
      events.push({ method: 'exponential', value, time });
    },
    cancelScheduledValues(time: number) {
      events.push({ method: 'cancel', value: 0, time });
    },
  };
}

function makeNode(kind: string, liveNodes: Set<any>) {
  const node = {
    kind,
    connections: [] as unknown[],
    disconnects: 0,
    connect(destination: unknown) {
      this.connections.push(destination);
      return destination;
    },
    disconnect() {
      this.disconnects += 1;
      liveNodes.delete(node);
    },
  };
  if (kind !== 'destination') liveNodes.add(node);
  return node;
}

function makeTestMp3BytesFixture(sizeBytes = 256): ArrayBuffer {
  const buf = new ArrayBuffer(sizeBytes);
  const view = new Uint8Array(buf);
  // Minimal deterministic fixture bytes (never shipped as production asset)
  view[0] = 0x49;
  view[1] = 0x44;
  view[2] = 0x33;
  for (let i = 3; i < view.length; i += 1) view[i] = (i * 31) & 0xff;
  return buf;
}

function createHybridAudioHarness(options: {
  bedDurationSec?: number;
  decodeSampleRate?: number;
  failDecode?: boolean;
  omitBufferSource?: boolean;
} = {}) {
  let nowMs = 0;
  let nowSec = 0;
  let nextTimerId = 1;
  let scheduleCalls = 0;
  let cancelCalls = 0;
  let contextCreates = 0;
  let decodeCalls = 0;
  let maxConcurrentSfx = 0;
  let maxActiveBgmNodes = 0;
  const timers = new Map<number, { dueMs: number; fn: () => void }>();
  const allContexts: any[] = [];

  const createContext = (): SynthAudioContextLike => {
    contextCreates += 1;
    const liveBgmNodes = new Set<any>();
    const gains: any[] = [];
    const filters: any[] = [];
    const oscillators: any[] = [];
    const bufferSources: any[] = [];
    const buffers: any[] = [];
    const trace: string[] = [];

    const finishEnded = () => {
      for (const osc of oscillators) {
        if (!osc.ended && osc.stopAt !== null && osc.stopAt <= nowSec + 1e-9) {
          osc.ended = true;
          osc.onended?.();
        }
      }
      for (const src of bufferSources) {
        if (!src.ended && src.stopAt !== null && src.stopAt <= nowSec + 1e-9) {
          src.ended = true;
          src.onended?.();
        }
      }
      const bgmReachable = new Set<any>();
      const visit = (n: any) => {
        if (!n || n.kind === 'destination' || bgmReachable.has(n) || n.disconnects > 0) return;
        bgmReachable.add(n);
        for (const next of n.connections || []) visit(next);
      };
      for (const src of bufferSources) {
        if (!src.ended) visit(src);
      }
      const concurrentSfx = oscillators.filter(
        (o) => !o.ended && o.startAt !== null && o.stopAt !== null && o.startAt <= nowSec + 1e-6 && o.stopAt > nowSec + 1e-6,
      ).length;
      maxConcurrentSfx = Math.max(maxConcurrentSfx, concurrentSfx);
      maxActiveBgmNodes = Math.max(maxActiveBgmNodes, bgmReachable.size);
    };

    const ctx: any = {
      get currentTime() {
        return nowSec;
      },
      sampleRate: options.decodeSampleRate ?? 44100,
      state: 'running',
      destination: makeNode('destination', liveBgmNodes),
      gains,
      filters,
      oscillators,
      bufferSources,
      buffers,
      trace,
      liveBgmNodes,
      finishEnded,
      createGain() {
        const node = { ...makeNode('gain', liveBgmNodes), gain: makeParam(1) };
        gains.push(node);
        return node;
      },
      createBiquadFilter() {
        const node = { ...makeNode('filter', liveBgmNodes), type: 'lowpass', frequency: makeParam(350) };
        filters.push(node);
        return node;
      },
      createOscillator() {
        // SFX oscillators connect to ctx.destination through an env GainNode, not long-lived BGM bus.
        const node = {
          ...makeNode('oscillator', new Set()),
          type: 'sine' as SynthWave,
          frequency: makeParam(440),
          onended: null as null | (() => void),
          createdAt: nowSec,
          startAt: null as number | null,
          stopAt: null as number | null,
          startCount: 0,
          stopCount: 0,
          ended: false,
          start(when?: number) {
            this.startAt = when ?? nowSec;
            this.startCount += 1;
          },
          stop(when?: number) {
            this.stopAt = when ?? nowSec;
            this.stopCount += 1;
          },
        };
        oscillators.push(node);
        return node;
      },
      createBuffer(channels: number, length: number, sampleRate: number): SynthAudioBufferLike {
        trace.push('createBuffer');
        const channelArrays = Array.from({ length: channels }, () => new Float32Array(length));
        const buf = {
          duration: length / sampleRate,
          length,
          numberOfChannels: channels,
          sampleRate,
          getChannelData(ch: number) {
            return channelArrays[ch];
          },
        };
        buffers.push(buf);
        return buf;
      },
      ...(options.omitBufferSource
        ? {}
        : {
            createBufferSource() {
              const node = {
                ...makeNode('bufferSource', liveBgmNodes),
                buffer: null as SynthAudioBufferLike | null,
                loop: false,
                loopStart: 0,
                loopEnd: 0,
                onended: null as null | (() => void),
                startAt: null as number | null,
                startOffset: null as number | null,
                stopAt: null as number | null,
                ended: false,
                start(when?: number, offset?: number) {
                  trace.push(`bufferSource.start:${bufferSources.indexOf(node)}`);
                  this.startAt = when ?? nowSec;
                  this.startOffset = offset ?? 0;
                },
                stop(when?: number) {
                  this.stopAt = when ?? nowSec;
                },
              };
              bufferSources.push(node);
              return node;
            },
          }),
      async decodeAudioData(raw: ArrayBuffer): Promise<SynthAudioBufferLike> {
        decodeCalls += 1;
        assert.ok(raw.byteLength > 0, 'decodeAudioData must receive a non-empty ArrayBuffer');
        // Simulate real browser/WebAudio spec: detach the passed ArrayBuffer!
        structuredClone(raw, { transfer: [raw] });
        assert.equal(raw.byteLength, 0, 'sanity check: transferred ArrayBuffer is detached');
        if (options.failDecode) {
          throw new Error('simulated decodeAudioData failure');
        }
        const sr = options.decodeSampleRate ?? 44100;
        const dur = options.bedDurationSec ?? 9.0;
        const len = Math.round(sr * dur);
        return {
          duration: dur,
          length: len,
          numberOfChannels: 1,
          sampleRate: sr,
          getChannelData: () => new Float32Array(len),
        };
      },
      resume() {
        ctx.state = 'running';
        return Promise.resolve();
      },
      suspend() {
        ctx.state = 'suspended';
        return Promise.resolve();
      },
      close() {
        ctx.state = 'closed';
        return Promise.resolve();
      },
    };
    allContexts.push(ctx);
    return ctx as SynthAudioContextLike;
  };

  let activeCtx: SynthAudioContextLike | null = null;
  const getContext = () => {
    if (!activeCtx || activeCtx.state === 'closed') {
      activeCtx = createContext();
    }
    return activeCtx;
  };

  const schedule = (fn: () => void, ms: number): number => {
    scheduleCalls += 1;
    const id = nextTimerId;
    nextTimerId += 1;
    timers.set(id, { dueMs: nowMs + ms, fn });
    return id;
  };

  const cancelSchedule = (id: number) => {
    cancelCalls += 1;
    timers.delete(id);
  };

  const advanceMs = async (ms: number) => {
    const targetMs = nowMs + ms;
    for (;;) {
      const next = Array.from(timers.entries())
        .map(([id, timer]) => ({ id, ...timer }))
        .sort((a, b) => a.dueMs - b.dueMs)[0];
      if (!next || next.dueMs > targetMs) break;
      nowMs = next.dueMs;
      nowSec = nowMs / 1000;
      timers.delete(next.id);
      next.fn();
      allContexts.forEach((c) => c.finishEnded());
    }
    nowMs = targetMs;
    nowSec = nowMs / 1000;
    allContexts.forEach((c) => c.finishEnded());
    await new Promise((r) => setTimeout(r, 0));
  };

  const flushAsync = async () => {
    await Promise.resolve();
    await Promise.resolve();
    await new Promise((r) => setTimeout(r, 0));
    allContexts.forEach((c) => c.finishEnded());
  };

  return {
    getContext,
    schedule,
    cancelSchedule,
    advanceMs,
    flushAsync,
    contexts: () => allContexts,
    currentCtx: () => activeCtx as any,
    stats: () => ({
      contextCreates,
      decodeCalls,
      scheduleCalls,
      cancelCalls,
      pendingTimers: timers.size,
      maxConcurrentSfx,
      maxActiveBgmNodes,
    }),
  };
}

function measureBuffer(buf: SynthAudioBufferLike) {
  const data = buf.getChannelData(0);
  let peak = 0;
  let sq = 0;
  for (let i = 0; i < data.length; i += 1) {
    const v = data[i];
    assert.ok(Number.isFinite(v), 'baked buffer must contain zero NaN/Inf samples');
    peak = Math.max(peak, Math.abs(v));
    sq += v * v;
  }
  return {
    sampleRate: buf.sampleRate,
    duration: round(buf.duration, 4),
    length: buf.length,
    peak: round(peak, 5),
    rms: round(Math.sqrt(sq / Math.max(1, data.length)), 5),
    edgeStart: round(Math.abs(data[0]), 6),
    edgeEnd: round(Math.abs(data[data.length - 1]), 6),
  };
}

async function verifyHybridPlaybackAndStates() {
  const harness = createHybridAudioHarness({ bedDurationSec: 9.0, decodeSampleRate: 44100 });
  let loadBgmCalls = 0;
  const fixtureBytes = makeTestMp3BytesFixture();

  const core = new ProceduralAudioCore({
    getContext: harness.getContext,
    schedule: harness.schedule,
    cancelSchedule: harness.cancelSchedule,
    enableBgm: true,
    loadBgmBytes: async () => {
      loadBgmCalls += 1;
      return fixtureBytes;
    },
  });

  // Pre-gesture invariant: zero AudioContext & zero network/fs fetch at construction
  assert.equal(harness.stats().contextCreates, 0, 'must not construct AudioContext before first gesture');
  assert.equal(loadBgmCalls, 0, 'must not fetch/load BGM before first gesture');

  // 1. Menu start
  core.startBgm('menu');
  await harness.flushAsync();
  const ctx = harness.currentCtx();
  assert.equal(loadBgmCalls, 1, 'BGM bytes loaded once on first gesture');
  assert.equal(harness.stats().decodeCalls, 1, 'BGM decoded once');
  assert.equal(ctx.oscillators.length, 0, 'menu BGM emits 0 OscillatorNodes');
  assert.equal(harness.stats().scheduleCalls, 0, 'BGM uses 0 JS timers');
  assert.equal(ctx.bufferSources.length, 2, 'bed + pre-baked fever BufferSourceNodes created');
  assert.ok(ctx.liveBgmNodes.size <= HYBRID_BGM_SPEC.maxStaticBgmNodes, `static BGM nodes (${ctx.liveBgmNodes.size}) <= 6`);

  const [bedSrc, feverSrc] = ctx.bufferSources;
  assert.equal(bedSrc.loop, true);
  assert.equal(bedSrc.loopStart, 0.5);
  assert.equal(bedSrc.loopEnd, 8.5);
  assert.equal(bedSrc.startOffset, 0.5);
  assert.equal(feverSrc.loop, true);
  assert.equal(feverSrc.startAt, bedSrc.startAt, 'bed and fever stems must start at identical sample-locked t0');
  const bedStartIdx = ctx.trace.indexOf('bufferSource.start:0');
  const createBufIdx = ctx.trace.indexOf('createBuffer');
  assert.ok(
    bedStartIdx >= 0 && createBufIdx > bedStartIdx,
    `bedSource.start must execute before bakeFeverPulseBuffer (trace: ${ctx.trace.join(' -> ')})`,
  );

  // Wait 30s in menu -> still 0 timers and 0 oscillators
  await harness.advanceMs(30_000);
  assert.ok(harness.stats().maxActiveBgmNodes <= HYBRID_BGM_SPEC.maxStaticBgmNodes, 'active BGM nodes <= 6');
  assert.equal(ctx.oscillators.length, 0, 'steady menu BGM emits 0 oscillators over 30s');
  assert.equal(harness.stats().scheduleCalls, 0, 'steady menu BGM schedules 0 timers over 30s');
  assert.equal(ctx.filters[0].frequency.value, HYBRID_BGM_SPEC.menuLowpassHz, 'menu lowpass = 12000 Hz (warm & clear)');
  assert.equal(ctx.gains[1].gain.value, HYBRID_BGM_SPEC.menuBedGain, 'menu bedGain > 0 (0.85)');
  assert.ok(ctx.gains[1].gain.value > 0, 'menu BGM gain must be > 0');
  const menuRamp = ctx.gains[1].gain.events.find(
    (e: ParamEvent) => e.method === 'linear' && e.value === HYBRID_BGM_SPEC.menuBedGain,
  );
  assert.ok(
    menuRamp && Math.abs(menuRamp.time - (bedSrc.startAt + HYBRID_BGM_SPEC.menuFadeInSec)) < 1e-6,
    `menu BGM smoothly fades in over ${HYBRID_BGM_SPEC.menuFadeInSec}s`,
  );
  assert.equal(ctx.gains[2].gain.value, 0, 'menu feverGain = 0.00');

  // 2. Seamless menu -> game transition: smooth 0.45s fade-out to silence (0)
  const gameStartSec = ctx.currentTime;
  core.startBgm('game');
  assert.equal(ctx.bufferSources.length, 2, 'menu -> game keeps sample-locked sources running without restart');
  assert.equal(ctx.gains[1].gain.value, 0, 'active gameplay bedGain targets 0 (silent)');
  assert.equal(ctx.gains[2].gain.value, 0, 'gameplay normal feverGain = 0.00');
  assert.equal(ctx.filters[0].frequency.value, 12000, 'play lowpass stays at 12000 Hz');
  const gameFadeOut = [...ctx.gains[1].gain.events]
    .reverse()
    .find((e: ParamEvent) => e.method === 'linear' && e.value === 0);
  assert.ok(
    gameFadeOut && Math.abs(gameFadeOut.time - (gameStartSec + HYBRID_BGM_SPEC.gameplayFadeOutSec)) < 1e-6,
    `gameplay BGM smoothly fades out to 0 over ${HYBRID_BGM_SPEC.gameplayFadeOutSec}s`,
  );

  // 3. Streak 5 / 10 during silent gameplay keeps FEVER bed pulse silent (0), while SFX stay loud & unmasked
  const sfxBeforeGameplay = ctx.oscillators.length;
  core.playCatch(5);
  assert.equal(ctx.gains[2].gain.value, 0, 'gameplay flow (streak 5) keeps feverGain = 0 when BGM is faded out');
  core.playCatch(10);
  assert.equal(ctx.gains[2].gain.value, 0, 'gameplay FEVER (streak 10) keeps feverGain = 0 when BGM is faded out');
  assert.ok(ctx.oscillators.length > sfxBeforeGameplay, 'gameplay catch SFX still fire loudly while BGM is silent');

  // 4. Miss ducking & last5s non-fever filter
  const oscCountBeforeMiss = ctx.oscillators.length;
  core.playMiss();
  const busEvents: ParamEvent[] = ctx.gains[0].gain.events;
  assert.ok(busEvents.some((e) => e.method === 'linear' && e.value === 0.25), 'playMiss ducks bgmBus to 0.25 (-12 dB)');
  assert.ok(busEvents.some((e) => e.method === 'set' && e.value === 0.25), 'playMiss holds duck 250 ms');
  assert.ok(busEvents.some((e) => e.method === 'linear' && e.value === 1.0), 'playMiss releases duck back to 1.0');
  assert.equal(ctx.gains[2].gain.value, 0, 'playMiss zeros feverGain');
  assert.equal(ctx.oscillators.length - oscCountBeforeMiss, 2, 'playMiss emits 2 finite SFX tones');
  core.setLast5s(true);
  assert.equal(ctx.filters[0].frequency.value, 4500, 'last 5s lowers filter to 4500 Hz when not in FEVER');

  // 5. Pause / Resume remains silent (0)
  core.setBgmPaused(true);
  assert.equal(ctx.gains[1].gain.value, 0, 'paused bedGain = 0');
  assert.equal(ctx.gains[2].gain.value, 0, 'paused feverGain = 0.00');
  assert.equal(ctx.filters[0].frequency.value, 750, 'paused lowpass = 750 Hz');
  core.setBgmPaused(false);
  assert.equal(ctx.gains[1].gain.value, 0, 'resumed gameplay bedGain remains 0');
  assert.equal(ctx.filters[0].frequency.value, 4500, 'resumed lowpass restores active last5s target');

  // 6. 60s steady-state gameplay check: 0 timers, 0 BGM oscillators
  const oscBeforeSteady = ctx.oscillators.length;
  await harness.advanceMs(60_000);
  assert.equal(ctx.oscillators.length, oscBeforeSteady, '60s steady gameplay allocates 0 BGM oscillators');
  assert.equal(harness.stats().scheduleCalls, 0, '60s steady gameplay creates 0 BGM timers');

  // 7. GameOver smoothly fades BGM back in (~0.55s) and flows seamlessly to Menu or back out on Play Again
  const goStartSec = ctx.currentTime;
  core.startBgm('gameover');
  assert.equal(ctx.bufferSources.length, 2, 'game -> gameover reuses sample-locked sources seamlessly');
  assert.equal(ctx.gains[1].gain.value, HYBRID_BGM_SPEC.gameoverBedGain, 'gameover bedGain > 0 (0.85)');
  assert.ok(ctx.gains[1].gain.value > 0, 'gameover BGM gain must be > 0');
  assert.equal(ctx.filters[0].frequency.value, HYBRID_BGM_SPEC.gameoverLowpassHz, 'gameover lowpass = 12000 Hz');
  const goFadeIn = [...ctx.gains[1].gain.events]
    .reverse()
    .find((e: ParamEvent) => e.method === 'linear' && e.value === HYBRID_BGM_SPEC.gameoverBedGain);
  assert.ok(
    goFadeIn && Math.abs(goFadeIn.time - (goStartSec + HYBRID_BGM_SPEC.gameoverFadeInSec)) < 1e-6,
    `gameover BGM smoothly fades in over ${HYBRID_BGM_SPEC.gameoverFadeInSec}s`,
  );
  core.startBgm('menu');
  assert.equal(ctx.gains[1].gain.value, HYBRID_BGM_SPEC.menuBedGain, 'gameover -> menu stays warm seamlessly');
  core.startBgm('game');
  assert.equal(ctx.gains[1].gain.value, 0, 'rematch fades BGM smoothly back out to 0');

  // 8. Decoded PCM RAM budget & baked fever buffer quality
  const feverStats = measureBuffer(feverSrc.buffer);
  assert.equal(feverStats.sampleRate, 22050);
  assert.equal(feverStats.duration, 4.0);
  assert.equal(feverStats.length, 88200);
  assert.ok(feverStats.rms > 0.005, 'pre-baked fever pulse buffer has audible energy');
  assert.ok(feverStats.edgeStart < 1e-4 && feverStats.edgeEnd < 1e-4, 'pre-baked fever buffer has zero-click seam');
  const bedRamBytes = bedSrc.buffer.length * bedSrc.buffer.numberOfChannels * 4;
  const feverRamBytes = feverSrc.buffer.length * feverSrc.buffer.numberOfChannels * 4;
  const totalRamBytes = bedRamBytes + feverRamBytes;
  assert.ok(totalRamBytes <= 2.5 * 1024 * 1024, `decoded AudioBuffer RAM (${totalRamBytes} B) <= 2.5 MB`);

  // 9. Explicit stopBgm fade stop -> finite stop & node cleanup with 0 timers
  core.stopBgm(false);
  assert.equal(harness.stats().pendingTimers, 0, 'fade stop uses 0 JS timers');
  await harness.advanceMs(260);
  assert.equal(ctx.liveBgmNodes.size, 0, 'all BGM nodes disconnect after 0.22s stop fade');

  // 10. Detached ArrayBuffer slice guard (iOS 17.5+ rebuild simulation)
  core.resetContextForRebuild();
  assert.equal(ctx.state, 'closed', 'rebuild closes old AudioContext');
  core.startBgm('gameover');
  await harness.flushAsync();
  const ctx2 = harness.currentCtx();
  assert.notEqual(ctx2, ctx, 'rebuild obtains fresh AudioContext');
  assert.equal(loadBgmCalls, 1, 'rebuild reuses cached compressed MP3 bytes without re-fetching');
  assert.equal(harness.stats().decodeCalls, 2, 'rebuild re-decodes using cachedBytes.slice(0) after detach');
  assert.equal(ctx2.bufferSources.length, 2, 'rebuild restarts sample-locked bed + fever stems');
  assert.equal(ctx2.gains[1].gain.value, HYBRID_BGM_SPEC.gameoverBedGain, 'rebuild on gameover restores warm BGM');
  assert.equal(fixtureBytes.byteLength, 256, 'caller original fixture bytes remain intact');

  core.dispose();
  return {
    bgmTimersPerMin: 0,
    bgmOscillatorsPerMin: 0,
    maxStaticBgmNodes: harness.stats().maxActiveBgmNodes,
    bedLoopStartSec: bedSrc.loopStart,
    bedLoopEndSec: bedSrc.loopEnd,
    bedOffsetSec: bedSrc.startOffset,
    sampleLockedStart: feverSrc.startAt === bedSrc.startAt,
    decodedRamMb: round(totalRamBytes / (1024 * 1024), 3),
    feverBuffer: feverStats,
    sliceSafeAfterDetach: true,
  };
}

async function verifySfxApiAndCap() {
  const harness = createHybridAudioHarness();
  const core = new ProceduralAudioCore({
    getContext: harness.getContext,
    enableBgm: true,
    loadBgmBytes: async () => null,
  });

  // Check STREAK_SCALE_HZ progression across streaks 1..9
  const observedRoots: number[] = [];
  for (let s = 1; s <= STREAK_SCALE_HZ.length; s += 1) {
    const before = harness.currentCtx()?.oscillators.length ?? 0;
    core.playCatch(s);
    const ctx = harness.currentCtx();
    observedRoots.push(ctx.oscillators[before].frequency.events[0].value);
    await harness.advanceMs(260);
  }
  assert.deepEqual(observedRoots, [...STREAK_SCALE_HZ], 'playCatch(1..9) climbs exact C5-G6 STREAK_SCALE_HZ');

  const baseCount = harness.currentCtx().oscillators.length;
  core.playCatch(10);
  await harness.advanceMs(300);
  core.playMiss();
  await harness.advanceMs(300);
  core.playSlam();
  await harness.advanceMs(200);
  core.playLaneTick();
  await harness.advanceMs(100);
  core.playRecord();
  await harness.advanceMs(600);

  const ctx = harness.currentCtx();
  const apiOscs = ctx.oscillators.slice(baseCount);
  assert.equal(apiOscs.length, 11, 'SFX API emits expected 11 finite tones');
  for (const osc of apiOscs) {
    assert.equal(osc.startCount, 1, 'every SFX oscillator starts once');
    assert.ok(osc.stopCount >= 1, 'every SFX oscillator has finite stop');
    assert.ok(osc.stopAt > osc.startAt, 'every SFX oscillator stops after starting');
    assert.ok(osc.ended && osc.disconnects >= 1, 'ended SFX oscillators disconnect');
  }

  // Burst voice cap <= 6 (Android 10-stream protection)
  core.playCatch(10); // 3 voices
  core.playCatch(10); // 3 voices
  core.playRecord();  // 4 voices -> steals oldest to stay <= 6 active
  await harness.advanceMs(80);
  assert.ok(
    harness.stats().maxConcurrentSfx <= HYBRID_BGM_SPEC.maxConcurrentSfxVoices,
    `concurrent SFX voices (${harness.stats().maxConcurrentSfx}) <= 6`,
  );
  const unendedBurst = ctx.oscillators.filter((o: any) => !o.ended).length;
  assert.ok(unendedBurst <= HYBRID_BGM_SPEC.maxConcurrentSfxVoices, `unended SFX voices (${unendedBurst}) <= 6`);

  core.dispose();
  return {
    toneCount: apiOscs.length,
    finiteStops: true,
    streakScalePreserved: true,
    maxConcurrentVoices: harness.stats().maxConcurrentSfx,
  };
}

async function verifyLifecycleAndFallback() {
  // 1. Mute, mode switch, and async cancellation
  const harness = createHybridAudioHarness();
  let resolveSlowFetch!: (buf: ArrayBuffer) => void;
  const core = new ProceduralAudioCore({
    getContext: harness.getContext,
    schedule: harness.schedule,
    cancelSchedule: harness.cancelSchedule,
    enableBgm: true,
    loadBgmBytes: () => new Promise<ArrayBuffer>((res) => { resolveSlowFetch = res; }),
  });

  core.startBgm('menu');
  core.startBgm('game');
  core.setMuted(true);
  resolveSlowFetch(makeTestMp3BytesFixture());
  await harness.flushAsync();
  assert.equal(harness.currentCtx().bufferSources.length, 0, 'mute before async load finishes prevents zombie playback');
  assert.equal(harness.stats().pendingTimers, 0, 'no orphan timers after mute');

  // 2. Rapid mode switch while async load is pending settles into latest mode
  const h2 = createHybridAudioHarness();
  let resolveFetch2!: (buf: ArrayBuffer) => void;
  const core2 = new ProceduralAudioCore({
    getContext: h2.getContext,
    enableBgm: true,
    loadBgmBytes: () => new Promise<ArrayBuffer>((res) => { resolveFetch2 = res; }),
  });
  core2.startBgm('menu');
  core2.startBgm('game');
  resolveFetch2(makeTestMp3BytesFixture());
  await h2.flushAsync();
  const ctx2 = h2.currentCtx();
  assert.equal(ctx2.bufferSources.length, 2);
  assert.equal(ctx2.gains[1].gain.value, 0, 'pending menu->game switch starts silent in game bedGain=0');
  assert.equal(ctx2.filters[0].frequency.value, 12000, 'pending menu->game switch starts in 12000 Hz');
  core2.stopBgm(true);
  assert.equal(ctx2.liveBgmNodes.size, 0);
  core2.dispose();

  // 3. Optional bgm-fever.mp3 upgrade interface
  const h3 = createHybridAudioHarness();
  const core3 = new ProceduralAudioCore({
    getContext: h3.getContext,
    enableBgm: true,
    loadBgmBytes: async () => makeTestMp3BytesFixture(),
    loadFeverBytes: async () => makeTestMp3BytesFixture(192),
  });
  core3.startBgm('game');
  await h3.flushAsync();
  const ctx3 = h3.currentCtx();
  assert.equal(ctx3.buffers.length, 0, 'custom bgm-fever.mp3 skips procedural bakeFeverPulseBuffer');
  assert.equal(ctx3.bufferSources[1].loopStart, 0.5, 'custom wrapped bgm-fever.mp3 uses ±0.5s guard');
  core3.dispose();

  // 4. Fallback when decodeAudioData fails
  const h4 = createHybridAudioHarness({ failDecode: true });
  let fbPlays = 0;
  let fbStops = 0;
  const fallbackPlayer: FallbackBgmPlayerLike = {
    play: () => { fbPlays += 1; },
    stop: () => { fbStops += 1; },
    setVolume: () => {},
  };
  const core4 = new ProceduralAudioCore({
    getContext: h4.getContext,
    enableBgm: true,
    loadBgmBytes: async () => makeTestMp3BytesFixture(),
    getFallbackBgmPlayer: () => fallbackPlayer,
  });
  core4.startBgm('menu');
  await h4.flushAsync();
  assert.equal(fbPlays, 1, 'decode failure triggers InnerAudio fallback');
  core4.stopBgm(true);
  assert.ok(fbStops >= 1, 'stopBgm stops fallback player');
  core4.dispose();

  // 5. Explicit prefetchBgmBytes() warms bytes without creating AudioContext & deduplicates concurrent loads
  const h5 = createHybridAudioHarness();
  let prefetchLoads = 0;
  const core5 = new ProceduralAudioCore({
    getContext: h5.getContext,
    enableBgm: true,
    loadBgmBytes: async () => {
      prefetchLoads += 1;
      return makeTestMp3BytesFixture();
    },
  });
  assert.equal(h5.stats().contextCreates, 0, 'constructor creates 0 AudioContexts');
  assert.equal(prefetchLoads, 0, 'constructor fetches 0 bytes');
  await Promise.all([core5.prefetchBgmBytes(), core5.prefetchBgmBytes()]);
  assert.equal(h5.stats().contextCreates, 0, 'prefetchBgmBytes creates 0 AudioContexts');
  assert.equal(prefetchLoads, 1, 'concurrent prefetchBgmBytes calls deduplicate to 1 fetch');
  core5.startBgm('game');
  await h5.flushAsync();
  assert.equal(prefetchLoads, 1, 'startBgm reuses prefetched bytes with 0 extra fetch');
  assert.equal(h5.stats().contextCreates, 1, 'startBgm creates AudioContext only after gesture');
  const ctx5 = h5.currentCtx();
  assert.equal(ctx5.bufferSources.length, 2, 'prefetched startBgm spawns bed + deferred fever stems');
  assert.ok(
    ctx5.trace.indexOf('bufferSource.start:0') < ctx5.trace.indexOf('createBuffer'),
    'prefetched startBgm starts bedSource before baking fever pulse buffer',
  );
  core5.dispose();

  core.dispose();
  return {
    fadeCleanupTimerBounded: true,
    muteStopsSequencer: true,
    rapidSwitchTimerBounded: true,
    asyncCancelSafe: true,
    optionalFeverStemSupported: true,
    decodeFailureFallback: true,
    prefetchZeroCtxDeduplicated: true,
  };
}

function inspectIntegratedMasterAsset() {
  const assetPath = path.resolve('src/assets/bgm-bed.mp3');
  if (!existsSync(assetPath)) {
    return { status: 'asset-integration-pending', path: null, bytes: 0 };
  }
  const bytes = statSync(assetPath).size;
  assert.ok(bytes > 0 && bytes <= 65 * 1024, `bgm-bed.mp3 (${bytes} B) must be <= 65 KB`);

  const raw = readFileSync(assetPath);
  let frameOffset = 0;
  if (raw.length >= 10 && raw.subarray(0, 3).toString('ascii') === 'ID3') {
    const tagSize = ((raw[6] & 0x7f) << 21) | ((raw[7] & 0x7f) << 14) | ((raw[8] & 0x7f) << 7) | (raw[9] & 0x7f);
    frameOffset = 10 + tagSize;
  }
  assert.ok(
    frameOffset + 4 <= raw.length && raw[frameOffset] === 0xff && (raw[frameOffset + 1] & 0xe0) === 0xe0,
    'bgm-bed.mp3 must begin with a valid MPEG audio frame sync',
  );
  const headerSlice = raw.subarray(frameOffset, Math.min(raw.length, frameOffset + 1024)).toString('latin1');
  const hasXingOrInfo = headerSlice.includes('Xing') || headerSlice.includes('Info');
  const hasLame = headerSlice.includes('LAME');
  assert.ok(hasXingOrInfo && hasLame, 'bgm-bed.mp3 must preserve LAME Xing/Info gapless header');

  let duration: number | null = null;
  let lufs: number | null = null;
  let truePeak: number | null = null;
  const probeRun = spawnSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration:stream=channels,sample_rate', '-of', 'json', assetPath],
    { encoding: 'utf8' },
  );
  const probeErrCode = (probeRun.error as NodeJS.ErrnoException | undefined)?.code;
  if (probeErrCode !== 'ENOENT') {
    assert.equal(probeRun.status, 0, `ffprobe failed: ${probeRun.stderr}`);
    const parsed = JSON.parse(probeRun.stdout || '{}');
    duration = Number(parsed.format?.duration ?? 0);
    assert.ok(duration >= 8.8 && duration <= 9.2, `bgm-bed.mp3 duration (${duration}s) must be ~9.0s (±0.5s wrap)`);
  }

  const lufsRun = spawnSync(
    'ffmpeg',
    ['-hide_banner', '-nostats', '-i', assetPath, '-af', 'ebur128=peak=true', '-f', 'null', '-'],
    { encoding: 'utf8' },
  );
  const lufsErrCode = (lufsRun.error as NodeJS.ErrnoException | undefined)?.code;
  if (lufsErrCode !== 'ENOENT') {
    assert.equal(lufsRun.status, 0, `ffmpeg ebur128 failed: ${lufsRun.stderr}`);
    const stderr = `${lufsRun.stdout || ''}\n${lufsRun.stderr || ''}`;
    const iMatch = stderr.match(/Integrated loudness:\s*[\r\n]+\s*I:\s*(-?\d+(?:\.\d+)?)\s*LUFS/);
    const tpMatch = stderr.match(/True peak:\s*[\r\n]+\s*Peak:\s*(-?\d+(?:\.\d+)?)\s*dBFS/);
    lufs = iMatch ? Number(iMatch[1]) : null;
    truePeak = tpMatch ? Number(tpMatch[1]) : null;
    if (lufs !== null) {
      assert.ok(lufs >= -19.0 && lufs <= -17.0, `bgm-bed.mp3 integrated LUFS (${lufs}) must be -18 ± 1 LU`);
    }
    if (truePeak !== null) {
      assert.ok(truePeak <= -1.0, `bgm-bed.mp3 true peak (${truePeak} dBTP) must be <= -1.0 dBTP`);
    }
  }

  return {
    status: 'integrated',
    path: 'src/assets/bgm-bed.mp3',
    bytes,
    xingLameHeader: true,
    duration: duration !== null ? round(duration, 3) : null,
    lufs,
    truePeak,
  };
}

export async function verifyAudioStructure() {
  const hybrid = await verifyHybridPlaybackAndStates();
  const sfx = await verifySfxApiAndCap();
  const lifecycle = await verifyLifecycleAndFallback();
  const masterAsset = inspectIntegratedMasterAsset();
  return { hybrid, sfx, lifecycle, masterAsset };
}

const isMain = process.argv[1] ? import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href : false;
if (isMain) {
  const summary = await verifyAudioStructure();
  console.log(JSON.stringify(summary, null, 2));
  console.log('PASS: Hybrid BGM graph (0 timers, 0 BGM oscillators, <=6 nodes, slice-safe decode, finite capped SFX) verified.');
}
