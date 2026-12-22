#!/usr/bin/env node
// Offline renderer for BrainRush's former runtime-synthesized SFX.
//
// The Web / WeChat dialects drive src/canvas-kit/audioCore.ts with live oscillators.
// Douyin Xiaozhan only allows packaged pre-rendered audio (44.1 kHz MP3), so this script
// bakes the exact same tone recipes (f0/f1/duration/gain/wave/delay from audioCore.ts)
// to WAV with pure JS DSP and converts them with ffmpeg. Run it once to refresh the
// bundled assets; the generated .mp3 files are committed as static source assets.
//
// Usage: node douyin-xiaozhan/scripts/render-sfx.mjs

import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const scriptDir = dirname(fileURLToPath(import.meta.url));
const assetsDir = resolve(scriptDir, '..', 'assets');
const SAMPLE_RATE = 44100;

// Mirrors src/canvas-kit/audioTypes.ts STREAK_SCALE_HZ (C-major pentatonic climb).
const STREAK_SCALE_HZ = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51, 1567.98];

function waveSample(wave, phase) {
  if (wave === 'sine') return Math.sin(phase);
  // Triangle: 2/π asin(sin(x)) gives a clean band-limited-enough arcade tone.
  return (2 / Math.PI) * Math.asin(Math.sin(phase));
}

// One ProceduralAudioCore.tone() voice: exponential pitch glide + attack/exp decay envelope.
function renderTone(buf, { f0, f1, durSec, gain, wave = 'triangle', delaySec = 0, attackSec = 0.012 }) {
  const start = Math.floor(delaySec * SAMPLE_RATE);
  const total = Math.floor((durSec + 0.025) * SAMPLE_RATE);
  let phase = 0;
  for (let i = 0; i < total; i += 1) {
    const idx = start + i;
    if (idx >= buf.length) break;
    const t = i / SAMPLE_RATE;
    const u = Math.min(1, t / durSec);
    const f = f0 * Math.pow(f1 / f0, u);
    phase += (2 * Math.PI * f) / SAMPLE_RATE;
    let env;
    if (t <= attackSec) env = 0.0001 + (gain - 0.0001) * (t / attackSec);
    else if (t <= durSec) env = gain * Math.pow(0.0001 / gain, (t - attackSec) / (durSec - attackSec));
    else env = 0;
    buf[idx] += waveSample(wave, phase) * env;
  }
}

function bake(durationSec, voices) {
  const buf = new Float32Array(Math.ceil(durationSec * SAMPLE_RATE) + Math.floor(0.06 * SAMPLE_RATE));
  for (const v of voices) renderTone(buf, v);
  return buf;
}

function toWav(buf) {
  const header = Buffer.alloc(44);
  const data = Buffer.alloc(buf.length * 2);
  for (let i = 0; i < buf.length; i += 1) {
    const s = Math.max(-1, Math.min(1, buf[i]));
    data.writeInt16LE(Math.round(s * 32767), i * 2);
  }
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + data.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(1, 22);
  header.writeUInt32LE(SAMPLE_RATE, 24);
  header.writeUInt32LE(SAMPLE_RATE * 2, 28);
  header.writeUInt16LE(2, 32);
  header.writeUInt16LE(16, 34);
  header.write('data', 36);
  header.writeUInt32LE(data.length, 40);
  return Buffer.concat([header, data]);
}

function catchVoices(streak) {
  const idx = Math.min(Math.max(0, streak - 1), STREAK_SCALE_HZ.length - 1);
  const root = STREAK_SCALE_HZ[idx];
  const voices = [
    { f0: root, f1: root * 1.01, durSec: 0.15, gain: 0.36, wave: 'triangle' },
    { f0: root * 1.5, f1: root * 1.5, durSec: 0.13, gain: streak >= 5 ? 0.22 : 0.14, wave: 'sine', delaySec: 0.042 },
  ];
  if (streak >= 10) {
    voices.push({ f0: root * 2, f1: root * 2, durSec: 0.18, gain: 0.16, wave: 'sine', delaySec: 0.078 });
  }
  return { durationSec: 0.32, voices };
}

const SFX = [
  // playCatch(streak): one file per streak step; 10 = fever tier (streak >= 10).
  ...Array.from({ length: 9 }, (_, i) => [`sfx-catch-${i + 1}.mp3`, catchVoices(i + 1)]),
  ['sfx-catch-10.mp3', catchVoices(10)],
  ['sfx-miss.mp3', {
    durationSec: 0.3,
    voices: [
      { f0: 195, f1: 108, durSec: 0.17, gain: 0.4, wave: 'triangle' },
      { f0: 130, f1: 82, durSec: 0.15, gain: 0.24, wave: 'sine', delaySec: 0.03 },
    ],
  }],
  ['sfx-slam.mp3', { durationSec: 0.16, voices: [{ f0: 340, f1: 175, durSec: 0.085, gain: 0.19, wave: 'sine' }] }],
  ['sfx-lane-tick.mp3', { durationSec: 0.1, voices: [{ f0: 680, f1: 520, durSec: 0.028, gain: 0.08, wave: 'triangle' }] }],
  ['sfx-record.mp3', {
    durationSec: 0.52,
    voices: [523.25, 659.25, 783.99, 1046.5].map((frequency, index) => ({
      f0: frequency,
      f1: frequency,
      durSec: 0.24,
      gain: 0.26,
      wave: 'triangle',
      delaySec: index * 0.062,
    })),
  }],
];

const ffmpeg = process.env.FFMPEG || 'ffmpeg';
const work = mkdtempSync(join(tmpdir(), 'brainrush-sfx-'));
mkdirSync(assetsDir, { recursive: true });
let ok = 0;
for (const [file, spec] of SFX) {
  const wavPath = join(work, file.replace(/\.mp3$/, '.wav'));
  writeFileSync(wavPath, toWav(bake(spec.durationSec, spec.voices)));
  const outPath = join(assetsDir, file);
  const res = spawnSync(
    ffmpeg,
    ['-y', '-loglevel', 'error', '-i', wavPath, '-ar', '44100', '-ac', '1', '-codec:a', 'libmp3lame', '-b:a', '64k', outPath],
    { encoding: 'utf8' },
  );
  if (res.status !== 0) {
    console.error(`ffmpeg failed for ${file}: ${res.stderr}`);
    process.exitCode = 1;
  } else {
    ok += 1;
  }
}
rmSync(work, { recursive: true, force: true });
console.log(`rendered ${ok}/${SFX.length} sfx -> ${assetsDir}`);
// Kick the BGM bed into the bundle inventory too; it is already a packaged 44.1kHz MP3.
for (const f of ['sfx-catch-1.mp3', 'sfx-record.mp3', 'bgm-bed.mp3']) {
  const p = join(assetsDir, f);
  console.log(`${f}: ${readFileSync(p).length} bytes`);
}
