import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  ProceduralAudioCore,
  type BgmMode,
  type SynthAudioContextLike,
  type SynthWave,
} from '../src/canvas-kit/audioCore';

type ParamEvent = { method: string; value: number; time: number };

type CapturedOscillator = {
  wave: SynthWave;
  frequency: number;
  createdAt: number;
  startAt: number;
  stopAt: number;
  gainEvents: ParamEvent[];
};

type ModeStructureSummary = {
  simulatedSeconds: number;
  oscillatorCount: number;
  layerCounts: { pad: number; bass: number; lead: number };
  padBarCount: number;
  minPadVoicesPerBar: number;
  distinctBassFrequencies: number;
  distinctLeadFrequencies: number;
  medianBarSpacingSec: number;
  maxBarSpacingDeviationSec: number;
  masterPeakGain: number;
  maxVoicePeakGain: number;
  maxActiveVoices: number;
  maxUnendedVoices: number;
  maxPendingTimers: number;
  minScheduleAheadSec: number;
  lowpassHz?: number;
};

type ModeCapture = {
  summary: ModeStructureSummary;
  oscillators: CapturedOscillator[];
  masterEvents: ParamEvent[];
  filterHz: number;
  masterPeak: number;
};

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

function makeNode(kind: string) {
  return {
    kind,
    connections: [] as unknown[],
    disconnects: 0,
    connect(destination: unknown) {
      this.connections.push(destination);
      return destination;
    },
    disconnect() {
      this.disconnects += 1;
    },
  };
}

function createAudioHarness() {
  let nowMs = 0;
  let nowSec = 0;
  let nextTimerId = 1;
  let maxUnendedVoices = 0;
  let maxActiveVoices = 0;
  let maxPendingTimers = 0;
  let cancelCalls = 0;
  const timers = new Map<number, { dueMs: number; fn: () => void }>();
  const gains: any[] = [];
  const filters: any[] = [];
  const oscillators: any[] = [];

  const finishEndedOscillators = () => {
    for (const osc of oscillators) {
      if (!osc.ended && osc.stopAt !== null && osc.stopAt <= nowSec + 1e-9) {
        osc.ended = true;
        osc.onended?.();
      }
    }
  };

  const sampleBounds = () => {
    const unended = oscillators.filter((osc) => !osc.ended).length;
    const active = oscillators.filter((osc) => (
      osc.startAt !== null
      && osc.stopAt !== null
      && osc.startAt <= nowSec
      && osc.stopAt - 0.025 > nowSec
    )).length;
    maxUnendedVoices = Math.max(maxUnendedVoices, unended);
    maxActiveVoices = Math.max(maxActiveVoices, active);
    maxPendingTimers = Math.max(maxPendingTimers, timers.size);
  };

  const ctx = {
    get currentTime() {
      return nowSec;
    },
    state: 'running',
    destination: makeNode('destination'),
    createGain() {
      const node = { ...makeNode('gain'), gain: makeParam(1) };
      gains.push(node);
      return node;
    },
    createBiquadFilter() {
      const node = { ...makeNode('filter'), type: 'lowpass', frequency: makeParam(350) };
      filters.push(node);
      return node;
    },
    createOscillator() {
      const node = {
        ...makeNode('oscillator'),
        type: 'sine',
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

  const schedule = (fn: () => void, ms: number): number => {
    const id = nextTimerId;
    nextTimerId += 1;
    timers.set(id, { dueMs: nowMs + ms, fn });
    sampleBounds();
    return id;
  };

  const cancelSchedule = (id: number) => {
    cancelCalls += 1;
    timers.delete(id);
  };

  const skipMs = (ms: number) => {
    nowMs += ms;
    nowSec = nowMs / 1000;
    finishEndedOscillators();
    sampleBounds();
  };

  const advanceMs = (ms: number) => {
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
      finishEndedOscillators();
      sampleBounds();
    }
    nowMs = targetMs;
    nowSec = nowMs / 1000;
    finishEndedOscillators();
    sampleBounds();
  };

  sampleBounds();
  return {
    ctx: ctx as SynthAudioContextLike,
    gains,
    filters,
    oscillators,
    schedule,
    cancelSchedule,
    advanceMs,
    skipMs,
    sampleBounds,
    pendingTimerCount: () => timers.size,
    cancelCalls: () => cancelCalls,
    bounds: () => ({ maxUnendedVoices, maxActiveVoices, maxPendingTimers }),
  };
}

function snapshotOscillators(oscillators: any[]): CapturedOscillator[] {
  return oscillators.map((osc) => {
    const env = osc.connections[0];
    return {
      wave: osc.type,
      frequency: osc.frequency.value,
      createdAt: osc.createdAt,
      startAt: osc.startAt,
      stopAt: osc.stopAt,
      gainEvents: env?.gain?.events ? [...env.gain.events] : [],
    };
  });
}

function layerOf(osc: CapturedOscillator): 'pad' | 'bass' | 'lead' {
  const duration = osc.stopAt - osc.startAt;
  if (duration >= 1.5) return 'pad';
  if (osc.frequency < 240) return 'bass';
  return 'lead';
}

function peakFromEvents(events: ParamEvent[]): number {
  return events.reduce((peak, event) => {
    if (event.method === 'linear' || event.method === 'exponential') return Math.max(peak, event.value);
    return peak;
  }, 0);
}

function analyzeMode(mode: BgmMode, harness: ReturnType<typeof createAudioHarness>, simulatedSeconds: number): ModeCapture {
  const oscillators = snapshotOscillators(harness.oscillators);
  const layerCounts = { pad: 0, bass: 0, lead: 0 };
  const bassFreqs = new Set<number>();
  const leadFreqs = new Set<number>();
  const padStarts = new Map<number, number>();

  for (const osc of oscillators) {
    const layer = layerOf(osc);
    layerCounts[layer] += 1;
    if (layer === 'pad') {
      const key = round(osc.startAt, 3);
      padStarts.set(key, (padStarts.get(key) ?? 0) + 1);
    }
    if (layer === 'bass') bassFreqs.add(round(osc.frequency, 1));
    if (layer === 'lead') leadFreqs.add(round(osc.frequency, 1));
    assert.ok(Number.isFinite(osc.startAt), `${mode}: every BGM oscillator has a finite start time`);
    assert.ok(Number.isFinite(osc.stopAt), `${mode}: every BGM oscillator has a finite stop time`);
    assert.ok(osc.stopAt > osc.startAt, `${mode}: every BGM oscillator stop is after its start`);
    assert.ok(osc.startAt + 1e-9 >= osc.createdAt, `${mode}: no BGM oscillator is scheduled in the past`);
  }

  const padStartTimes = Array.from(padStarts.keys()).sort((a, b) => a - b);
  const barSpacings = padStartTimes.slice(1).map((start, index) => start - padStartTimes[index]);
  const medianSpacing = [...barSpacings].sort((a, b) => a - b)[Math.floor(barSpacings.length / 2)] ?? 0;
  const maxBarSpacingDeviation = barSpacings.reduce((max, spacing) => Math.max(max, Math.abs(spacing - medianSpacing)), 0);
  const minPadVoicesPerBar = Math.min(...Array.from(padStarts.values()));
  const master = harness.gains[0];
  const masterEvents: ParamEvent[] = master?.gain?.events ? [...master.gain.events] : [];
  const masterPeak = peakFromEvents(masterEvents);
  const voicePeaks = harness.gains.slice(1).map((gain) => peakFromEvents(gain.gain.events));
  const maxVoicePeak = Math.max(...voicePeaks);
  const bounds = harness.bounds();
  const minScheduleAhead = Math.min(...oscillators.map((osc) => osc.startAt - osc.createdAt));

  assert.ok(layerCounts.pad > 0, `${mode}: pad/chord layer is present`);
  assert.ok(layerCounts.bass > 0, `${mode}: bass/root-motion layer is present`);
  assert.ok(layerCounts.lead > 0, `${mode}: melodic/arp layer is present`);
  assert.ok(minPadVoicesPerBar >= 3, `${mode}: each scheduled bar has at least three pad voices`);
  assert.ok(bassFreqs.size >= 4, `${mode}: bass line has real root motion`);
  assert.ok(leadFreqs.size >= 4, `${mode}: lead/arp line has melodic variation`);
  assert.ok(maxBarSpacingDeviation <= 0.03, `${mode}: bar spacing remains grid-stable`);
  assert.ok(masterPeak <= 0.25, `${mode}: BGM master gain stays conservative`);
  assert.ok(maxVoicePeak <= 0.201, `${mode}: individual BGM voice gains stay bounded`);
  assert.ok(bounds.maxActiveVoices <= 8, `${mode}: simultaneous audible BGM voices stay bounded`);
  assert.ok(bounds.maxUnendedVoices <= 36, `${mode}: allocated lookahead BGM voices stay bounded`);
  assert.ok(bounds.maxPendingTimers <= 1, `${mode}: at most one sequencer timer is pending while playing`);
  assert.ok(minScheduleAhead >= -1e-9, `${mode}: scheduler never starts notes in the past`);
  assert.ok(harness.filters.some((filter) => filter.type === 'lowpass' && filter.frequency.value <= 2000), `${mode}: master lowpass softness is present`);

  return {
    summary: {
      simulatedSeconds,
      oscillatorCount: oscillators.length,
      layerCounts,
      padBarCount: padStarts.size,
      minPadVoicesPerBar,
      distinctBassFrequencies: bassFreqs.size,
      distinctLeadFrequencies: leadFreqs.size,
      medianBarSpacingSec: round(medianSpacing),
      maxBarSpacingDeviationSec: round(maxBarSpacingDeviation, 5),
      masterPeakGain: round(masterPeak, 5),
      maxVoicePeakGain: round(maxVoicePeak, 5),
      maxActiveVoices: bounds.maxActiveVoices,
      maxUnendedVoices: bounds.maxUnendedVoices,
      maxPendingTimers: bounds.maxPendingTimers,
      minScheduleAheadSec: round(minScheduleAhead, 5),
      lowpassHz: harness.filters[0]?.frequency.value,
    },
    oscillators,
    masterEvents,
    filterHz: harness.filters[0]?.frequency.value ?? 2000,
    masterPeak,
  };
}

function captureMode(mode: BgmMode, simulatedSeconds: number): ModeCapture {
  const harness = createAudioHarness();
  const core = new ProceduralAudioCore({
    getContext: () => harness.ctx,
    schedule: harness.schedule,
    cancelSchedule: harness.cancelSchedule,
    enableBgm: true,
  });
  core.startBgm(mode);
  assert.ok(harness.oscillators.length > 0, `${mode}: startBgm schedules audible structure`);
  assert.equal(harness.pendingTimerCount(), 1, `${mode}: exactly one sequencer timer starts`);
  harness.sampleBounds();
  harness.advanceMs(simulatedSeconds * 1000);
  const capture = analyzeMode(mode, harness, simulatedSeconds);
  const oscillatorCountAtStop = harness.oscillators.length;
  core.stopBgm(true);
  assert.equal(harness.pendingTimerCount(), 0, `${mode}: immediate stop leaves no pending timers`);
  harness.advanceMs(500);
  assert.equal(harness.oscillators.length, oscillatorCountAtStop, `${mode}: no new oscillators are allocated after stop`);
  core.dispose();
  return capture;
}

function verifySfxApi() {
  const harness = createAudioHarness();
  const core = new ProceduralAudioCore({
    getContext: () => harness.ctx,
    schedule: harness.schedule,
    cancelSchedule: harness.cancelSchedule,
    enableBgm: true,
  });
  core.playCatch(10);
  core.playMiss();
  core.playSlam();
  core.playLaneTick();
  core.playRecord();
  assert.equal(harness.oscillators.length, 11, 'SFX API still emits the expected finite tone count');
  for (const osc of harness.oscillators) {
    assert.equal(osc.startCount, 1, 'every SFX oscillator is started once');
    assert.ok(osc.stopCount >= 1, 'every SFX oscillator has a finite stop');
    assert.ok(osc.stopAt > osc.startAt, 'every SFX oscillator stops after starting');
  }
  core.dispose();
  return { toneCount: harness.oscillators.length, finiteStops: true };
}

function verifyLifecycleBounds() {
  const harness = createAudioHarness();
  const core = new ProceduralAudioCore({
    getContext: () => harness.ctx,
    schedule: harness.schedule,
    cancelSchedule: harness.cancelSchedule,
    enableBgm: true,
  });
  core.startBgm('game');
  harness.advanceMs(400);
  const countBeforeFade = harness.oscillators.length;
  core.stopBgm(false);
  assert.equal(harness.pendingTimerCount(), 1, 'fade stop leaves only its bounded cleanup timer');
  harness.advanceMs(300);
  assert.equal(harness.pendingTimerCount(), 0, 'fade cleanup timer completes');
  assert.equal(harness.oscillators.length, countBeforeFade, 'fading stop allocates no new oscillators');

  core.startBgm('game');
  harness.advanceMs(200);
  core.setMuted(true);
  assert.equal(harness.pendingTimerCount(), 0, 'mute leaves no pending sequencer timers');
  const countAtMute = harness.oscillators.length;
  harness.advanceMs(500);
  assert.equal(harness.oscillators.length, countAtMute, 'mute allocates no new oscillators');

  const switchingHarness = createAudioHarness();
  const switchingCore = new ProceduralAudioCore({
    getContext: () => switchingHarness.ctx,
    schedule: switchingHarness.schedule,
    cancelSchedule: switchingHarness.cancelSchedule,
    enableBgm: true,
  });
  switchingCore.startBgm('game');
  switchingHarness.advanceMs(120);
  switchingCore.startBgm('menu');
  switchingHarness.advanceMs(120);
  switchingCore.startBgm('game');
  switchingHarness.advanceMs(120);
  assert.equal(switchingHarness.pendingTimerCount(), 1, 'rapid mode switching keeps exactly one sequencer timer');
  switchingCore.stopBgm(true);
  assert.equal(switchingHarness.pendingTimerCount(), 0, 'rapid mode switching leaves no orphaned timer');
  switchingCore.dispose();

  const lateHarness = createAudioHarness();
  const lateCore = new ProceduralAudioCore({
    getContext: () => lateHarness.ctx,
    schedule: lateHarness.schedule,
    cancelSchedule: lateHarness.cancelSchedule,
    enableBgm: true,
  });
  lateCore.startBgm('game');
  lateHarness.advanceMs(100);
  lateHarness.skipMs(2500);
  lateHarness.advanceMs(0);
  assert.equal(lateHarness.pendingTimerCount(), 1, 'throttled sequencer recovers with one timer');
  assert.ok(
    lateHarness.oscillators.every((osc) => osc.startAt + 1e-9 >= osc.createdAt),
    'throttled sequencer never back-schedules notes in the past',
  );
  lateCore.stopBgm(true);
  lateCore.dispose();

  core.dispose();
  return { fadeCleanupTimerBounded: true, muteStopsSequencer: true, rapidSwitchTimerBounded: true, throttledRecoveryBounded: true, cancelCalls: harness.cancelCalls() };
}

function envelopeAt(events: ParamEvent[], startAt: number, stopAt: number, time: number): number {
  const linear = events.find((event) => event.method === 'linear');
  if (!linear) return 0;
  const peak = linear.value;
  const attackEnd = linear.time;
  const endAt = events.find((event) => event.method === 'exponential')?.time ?? stopAt;
  const hold = events.find((event) => event.method === 'set' && event.time > attackEnd + 0.001 && event.value >= peak * 0.99);
  if (time < startAt || time >= endAt) return 0;
  if (time < attackEnd) {
    const ratio = (time - startAt) / Math.max(0.0001, attackEnd - startAt);
    return 0.0001 + (peak - 0.0001) * ratio;
  }
  const releaseStart = hold?.time ?? attackEnd;
  if (time < releaseStart) return peak;
  const ratio = (time - releaseStart) / Math.max(0.0001, endAt - releaseStart);
  return peak * Math.pow(0.0001 / peak, Math.min(1, ratio));
}

function oscillatorSample(wave: SynthWave, phase: number): number {
  const x = phase - Math.floor(phase);
  if (wave === 'sine') return Math.sin(2 * Math.PI * x);
  if (wave === 'square') return x < 0.5 ? 1 : -1;
  if (wave === 'sawtooth') return 2 * x - 1;
  return (2 / Math.PI) * Math.asin(Math.sin(2 * Math.PI * x));
}

function masterGainAt(events: ParamEvent[], time: number, fallback: number): number {
  const ramp = events.find((event) => event.method === 'exponential' || event.method === 'linear');
  if (!ramp) return fallback;
  const start = events.find((event) => event.method === 'set' && event.time <= ramp.time);
  const startValue = Math.max(start?.value ?? 0.0001, 0.0001);
  const startTime = start?.time ?? 0;
  if (time >= ramp.time) return ramp.value;
  if (time <= startTime) return startValue;
  const ratio = (time - startTime) / Math.max(0.0001, ramp.time - startTime);
  return startValue * Math.pow(ramp.value / startValue, ratio);
}

function renderMode(capture: ModeCapture, durationSeconds: number, sampleRate: number): Float32Array {
  const samples = new Float32Array(Math.ceil(durationSeconds * sampleRate));
  for (const osc of capture.oscillators) {
    if (osc.startAt >= durationSeconds) continue;
    const startIndex = Math.max(0, Math.floor(osc.startAt * sampleRate));
    const endIndex = Math.min(samples.length, Math.ceil((osc.stopAt - 0.025) * sampleRate));
    for (let index = startIndex; index < endIndex; index += 1) {
      const time = index / sampleRate;
      const phase = osc.frequency * (time - osc.startAt);
      samples[index] += oscillatorSample(osc.wave, phase) * envelopeAt(osc.gainEvents, osc.startAt, osc.stopAt, time);
    }
  }

  const omega = (2 * Math.PI * capture.filterHz) / sampleRate;
  const q = 1;
  const alpha = Math.sin(omega) / (2 * q);
  const cosOmega = Math.cos(omega);
  const a0 = 1 + alpha;
  const b0 = ((1 - cosOmega) / 2) / a0;
  const b1 = (1 - cosOmega) / a0;
  const b2 = b0;
  const a1 = (-2 * cosOmega) / a0;
  const a2 = (1 - alpha) / a0;
  let x1 = 0;
  let x2 = 0;
  let y1 = 0;
  let y2 = 0;
  for (let index = 0; index < samples.length; index += 1) {
    const x0 = samples[index];
    const y0 = b0 * x0 + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1;
    x1 = x0;
    y2 = y1;
    y1 = y0;
    samples[index] = y0 * masterGainAt(capture.masterEvents, index / sampleRate, capture.masterPeak);
  }

  const fadeSamples = Math.min(Math.floor(sampleRate * 0.06), Math.floor(samples.length / 4));
  for (let index = 0; index < fadeSamples; index += 1) {
    const gain = index / Math.max(1, fadeSamples);
    samples[index] *= gain;
    samples[samples.length - 1 - index] *= gain;
  }
  return samples;
}

function measureSamples(samples: Float32Array) {
  let peak = 0;
  let squareSum = 0;
  for (const sample of samples) {
    peak = Math.max(peak, Math.abs(sample));
    squareSum += sample * sample;
  }
  return {
    peak: round(peak, 5),
    rms: round(Math.sqrt(squareSum / Math.max(1, samples.length)), 5),
  };
}

function concatenateWithGap(parts: Float32Array[], gapSeconds: number, sampleRate: number): Float32Array {
  const gap = Math.floor(gapSeconds * sampleRate);
  const total = parts.reduce((sum, part) => sum + part.length, 0) + gap * (parts.length - 1);
  const out = new Float32Array(total);
  let offset = 0;
  parts.forEach((part, index) => {
    out.set(part, offset);
    offset += part.length + (index < parts.length - 1 ? gap : 0);
  });
  return out;
}

function writeWav(filePath: string, samples: Float32Array, sampleRate: number): void {
  const buffer = Buffer.alloc(44 + samples.length * 2);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + samples.length * 2, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(samples.length * 2, 40);
  for (let index = 0; index < samples.length; index += 1) {
    const clamped = Math.max(-1, Math.min(1, samples[index]));
    buffer.writeInt16LE(Math.round(clamped * 32767), 44 + index * 2);
  }
  writeFileSync(filePath, buffer);
}

export function verifyAudioStructure() {
  const game = captureMode('game', 10);
  const menu = captureMode('menu', 14);
  const sfx = verifySfxApi();
  const lifecycle = verifyLifecycleBounds();

  const sampleRate = 22050;
  const gameLoopSeconds = Number(game.summary.medianBarSpacingSec) * 4 + 0.25;
  const menuLoopSeconds = Number(menu.summary.medianBarSpacingSec) * 4 + 0.25;
  const gameSamples = renderMode(game, gameLoopSeconds, sampleRate);
  const menuSamples = renderMode(menu, menuLoopSeconds, sampleRate);
  const combined = concatenateWithGap([menuSamples, gameSamples], 0.25, sampleRate);
  const menuMeasurement = measureSamples(menuSamples);
  const gameMeasurement = measureSamples(gameSamples);
  const previewMeasurement = measureSamples(combined);
  assert.ok(previewMeasurement.peak < 0.12, 'offline rendered BGM peak keeps clear headroom below SFX peak gain');

  return {
    game: game.summary,
    menu: menu.summary,
    sfx,
    lifecycle,
    preview: {
      sampleRate,
      menuSeconds: round(menuLoopSeconds, 3),
      gameSeconds: round(gameLoopSeconds, 3),
      totalSeconds: round(combined.length / sampleRate, 3),
      menu: menuMeasurement,
      game: gameMeasurement,
      combined: previewMeasurement,
    },
    renderPreview: () => combined,
  };
}

function writeEvidence(summary: ReturnType<typeof verifyAudioStructure>): void {
  const outDir = path.resolve('docs/evidence/2026-12-10-procedural-bgm');
  mkdirSync(outDir, { recursive: true });
  const { renderPreview, ...jsonSummary } = summary;
  writeFileSync(path.join(outDir, 'audio-structure.json'), `${JSON.stringify(jsonSummary, null, 2)}\n`);

  const wavPath = path.join(outDir, 'procedural-bgm-menu-game-preview.wav');
  const mp3Path = path.join(outDir, 'procedural-bgm-menu-game-preview.mp3');
  writeWav(wavPath, summary.renderPreview(), summary.preview.sampleRate);
  try {
    execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-i', wavPath, '-codec:a', 'libmp3lame', '-b:a', '32k', '-ac', '1', mp3Path], { stdio: 'pipe' });
    rmSync(wavPath);
  } catch {
    if (!existsSync(wavPath)) throw new Error('preview encoding failed and no WAV fallback exists');
  }
}

const isMain = process.argv[1] ? import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href : false;
if (isMain) {
  const summary = verifyAudioStructure();
  if (process.argv.includes('--write-evidence')) writeEvidence(summary);
  const { renderPreview: _renderPreview, ...printable } = summary;
  console.log(JSON.stringify(printable, null, 2));
  console.log('PASS: layered procedural BGM structure, bounded voices/timers, lifecycle, and finite SFX verified.');
}
