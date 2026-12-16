import assert from 'node:assert/strict';
import { Difficulty, PlayMode, SubjectMode, WavePhase } from '../types';
import {
  DEFAULT_FEEL_TUNING,
  DEFAULT_TUNING,
  DEFAULT_WORD_TUNING,
  PARTICLE_CONFIG,
} from '../src/game/constants';
import { createMemoryStorage } from '../src/game/mastery';
import { RushSimulation, SimEvent } from '../src/game/simulation';
import { createSeededRng } from '../utils/random';
import {
  generateWordDistractorsForMistake,
  generateWordQuestionWithTuning,
} from '../services/wordService';

const WORD_PROVIDER = {
  generateWordQuestionWithTuning,
  generateWordDistractorsForMistake,
};

interface HumanBotProfile {
  id: 'slow' | 'normal' | 'fast';
  label: string;
  baseReadMs: number;
  readJitterMs: number;
  motorLatencyMs: number;
  slamProbability: number;
  errorRate: number;
  phaseReadBiasMs: Record<WavePhase, number>;
  expectedMathBand: readonly [minScore: number, maxScore: number];
  expectedWordBand: readonly [minScore: number, maxScore: number];
  minAccuracy: number;
}

const HUMAN_BOT_PROFILES: readonly HumanBotProfile[] = [
  {
    id: 'slow',
    label: 'Slow Beginner',
    baseReadMs: 1580,
    readJitterMs: 220,
    motorLatencyMs: 230,
    slamProbability: 0.3,
    errorRate: 0.16,
    phaseReadBiasMs: {
      'warm-up': -180,
      ramp: 40,
      'pattern-spike': 120,
      'review-clutch': 160,
    },
    expectedMathBand: [11, 20],
    expectedWordBand: [11, 20],
    minAccuracy: 65,
  },
  {
    id: 'normal',
    label: 'Normal Student',
    baseReadMs: 1040,
    readJitterMs: 160,
    motorLatencyMs: 145,
    slamProbability: 0.72,
    errorRate: 0.07,
    phaseReadBiasMs: {
      'warm-up': -120,
      ramp: 30,
      'pattern-spike': 100,
      'review-clutch': 130,
    },
    expectedMathBand: [23, 35],
    expectedWordBand: [22, 35],
    minAccuracy: 82,
  },
  {
    id: 'fast',
    label: 'Fast Veteran',
    baseReadMs: 510,
    readJitterMs: 85,
    motorLatencyMs: 80,
    slamProbability: 0.94,
    errorRate: 0.025,
    phaseReadBiasMs: {
      'warm-up': -60,
      ramp: 0,
      'pattern-spike': 40,
      'review-clutch': 65,
    },
    expectedMathBand: [40, 56],
    expectedWordBand: [40, 56],
    minAccuracy: 91,
  },
];

/**
 * Fixed human-bot seed set for the calibration gate. The aggregate assertions below are sample means,
 * so they must be taken over a frozen seed set — otherwise every process run samples a different
 * question/tile distribution and the accuracy floors flake.
 */
const HUMAN_BOT_SEEDS = [
  'gate-a',
  'gate-b',
  'gate-c',
  'gate-d',
  'gate-e',
  'gate-f',
  'gate-g',
  'gate-h',
] as const;

function assertWaveInvariants(label: string, sim: RushSimulation): void {
  const correctBlocks = sim.blocks.filter((b) => b.isCorrect);
  assert.equal(
    correctBlocks.length,
    1,
    `[${label}] Wave ${sim.waveId} (${sim.currentQuestion?.text}) must have exactly 1 correct block`,
  );
  const uniqueVals = new Set(sim.blocks.map((b) => b.value));
  assert.equal(
    uniqueVals.size,
    sim.blocks.length,
    `[${label}] Wave ${sim.waveId} has duplicate tile values: ${sim.blocks.map((b) => b.value).join(', ')}`,
  );
  for (const b of sim.blocks) {
    assert.ok(
      Number.isFinite(b.x) && b.x > 2 && b.x < 98,
      `[${label}] Wave ${sim.waveId} block x=${b.x} out of safe bounds`,
    );
  }
}

/**
 * Automated Speed-Runner Bot Verification Gate (inspired by niche-tasks/015 verify.mjs + measuring-difficulty).
 * Runs headless bot sessions across 30 consecutive Daily #N dates, all 4 difficulties, Rival Duel seeds,
 * and Word Sprint to prove 100% wave solvability, zero duplicate options, bounded entities, and calibrated QPM.
 */
function runBot60sSession(
  label: string,
  config: ConstructorParameters<typeof RushSimulation>[0],
  reactionMs: number,
  seed?: string,
): { score: number; attempts: number; maxParticles: number; wavesSeen: number } {
  // Seeded runs pin question/tile generation. Daily cases omit `seed` and stay pinned by `dailyDate`.
  const sim = new RushSimulation(seed ? { ...config, seedOverride: seed } : config, 390, 844);
  let maxParticles = 0;
  let wavesSeen = 0;
  let lastWaveId = 0;
  let waveReactAccumMs = 0;

  for (let tick = 0; tick < 3700 && !sim.ended; tick += 1) {
    if (sim.waveId !== lastWaveId) {
      lastWaveId = sim.waveId;
      wavesSeen += 1;
      waveReactAccumMs = 0;
      assertWaveInvariants(label, sim);
    }

    waveReactAccumMs += 16.67;
    if (waveReactAccumMs >= reactionMs && !sim.slamActive) {
      const target = sim.blocks.find((b) => b.isCorrect);
      if (target) {
        const events: SimEvent[] = [];
        sim.snapToLane(target.laneIndex, 390, 844, events);
        if (Math.abs(sim.playerX - target.x) < 12) {
          sim.triggerSlam(events);
        }
      }
    }

    sim.step(16.67, 390, 844);
    if (sim.particles.length > maxParticles) maxParticles = sim.particles.length;
    assert.ok(
      sim.particles.length <= PARTICLE_CONFIG.maxParticles,
      `[${label}] Particle cap breached: ${sim.particles.length} > ${PARTICLE_CONFIG.maxParticles}`,
    );
  }

  return {
    score: sim.score,
    attempts: sim.attempts,
    maxParticles,
    wavesSeen,
  };
}

interface HumanRunResult {
  score: number;
  correct: number;
  attempts: number;
  accuracy: number;
  wavesSeen: number;
  phaseCounts: Record<WavePhase, number>;
  skillTagsSeen: Set<string>;
}

function computeCognitiveExtraMs(sim: RushSimulation, subjectMode: SubjectMode): number {
  const tag = sim.currentQuestion?.skillTag ?? '';
  const optionPenalty = Math.max(0, sim.blocks.length - 3) * 35;
  if (subjectMode === SubjectMode.WORD) {
    const recallPenalty = tag === 'word:zh2en' ? 85 : 0;
    const levelPenalty = tag === 'word:level_middle' ? 95 : 0;
    return optionPenalty + recallPenalty + levelPenalty;
  }
  const hardMathPenalty =
    tag === 'skill:table_6_9' || tag === 'skill:borrow' || tag === 'skill:carry' || tag === 'skill:remainder'
      ? 110
      : 0;
  return optionPenalty + hardMathPenalty;
}

function runHumanBot60sSession(
  profile: HumanBotProfile,
  subjectMode: SubjectMode,
  seed: string,
): HumanRunResult {
  const label = `Human:${profile.id}:${subjectMode}:${seed}`;
  const rng = createSeededRng(`human-bot-${profile.id}-${subjectMode}-${seed}`);
  const sim = new RushSimulation(
    {
      difficulty: Difficulty.NORMAL,
      playMode: PlayMode.QUICK_60,
      subjectMode,
      tuning: DEFAULT_TUNING,
      wordTuning: DEFAULT_WORD_TUNING,
      feelTuning: DEFAULT_FEEL_TUNING,
      initialLives: 3,
      masteryStorage: createMemoryStorage(),
      masteryNowMs: () => 1_700_000_000_000,
      seedOverride: seed,
      wordProvider: subjectMode === SubjectMode.WORD ? WORD_PROVIDER : undefined,
    },
    390,
    844,
  );

  const phaseCounts: Record<WavePhase, number> = {
    'warm-up': 0,
    ramp: 0,
    'pattern-spike': 0,
    'review-clutch': 0,
  };
  const skillTagsSeen = new Set<string>();

  let lastWaveId = 0;
  let wavesSeen = 0;
  let waveAccumMs = 0;
  let decidedReadMs = 0;
  let chosenLane = -1;
  let laneSnapped = false;
  let willSlam = false;
  let slammed = false;

  for (let tick = 0; tick < 3700 && !sim.ended; tick += 1) {
    if (sim.waveId !== lastWaveId) {
      lastWaveId = sim.waveId;
      wavesSeen += 1;
      waveAccumMs = 0;
      chosenLane = -1;
      laneSnapped = false;
      slammed = false;

      assertWaveInvariants(label, sim);

      const phase: WavePhase = sim.currentQuestion?.wavePhase ?? 'warm-up';
      phaseCounts[phase] += 1;
      if (sim.currentQuestion?.skillTag) {
        skillTagsSeen.add(sim.currentQuestion.skillTag);
      }

      const jitter = (rng() - 0.5) * 2 * profile.readJitterMs;
      const extraCognitive = computeCognitiveExtraMs(sim, subjectMode);
      decidedReadMs = Math.max(240, profile.baseReadMs + profile.phaseReadBiasMs[phase] + extraCognitive + jitter);
      willSlam = rng() < profile.slamProbability;
    }

    waveAccumMs += 16.67;

    // Step 1: cognitive recognition completes -> pick target lane (with realistic phase-weighted error rate)
    if (chosenLane < 0 && waveAccumMs >= decidedReadMs) {
      const phase: WavePhase = sim.currentQuestion?.wavePhase ?? 'warm-up';
      const phaseErrMult = phase === 'warm-up' ? 0.65 : phase === 'pattern-spike' || phase === 'review-clutch' ? 1.15 : 1.0;
      const makeError = rng() < profile.errorRate * phaseErrMult;
      const correctBlk = sim.blocks.find((b) => b.isCorrect);
      const wrongBlks = sim.blocks.filter((b) => !b.isCorrect);
      if (makeError && wrongBlks.length > 0) {
        chosenLane = wrongBlks[Math.floor(rng() * wrongBlks.length)].laneIndex;
      } else if (correctBlk) {
        chosenLane = correctBlk.laneIndex;
      }
    }

    // Step 2: motor latency before player taps/moves to lane
    if (chosenLane >= 0 && !laneSnapped && waveAccumMs >= decidedReadMs + profile.motorLatencyMs) {
      laneSnapped = true;
      sim.snapToLane(chosenLane, 390, 844);
    }

    // Step 3: optional fast-drop slam after alignment
    if (laneSnapped && willSlam && !slammed && waveAccumMs >= decidedReadMs + profile.motorLatencyMs + 95) {
      const targetBlk = sim.blocks.find((b) => b.laneIndex === chosenLane);
      if (targetBlk && Math.abs(sim.playerX - targetBlk.x) < 12) {
        slammed = true;
        sim.triggerSlam();
      }
    }

    sim.step(16.67, 390, 844);
    assert.ok(
      sim.particles.length <= PARTICLE_CONFIG.maxParticles,
      `[${label}] Particle cap breached: ${sim.particles.length} > ${PARTICLE_CONFIG.maxParticles}`,
    );
  }

  const accuracy = sim.attempts > 0 ? Math.round((sim.correct / sim.attempts) * 100) : 100;
  return {
    score: sim.score,
    correct: sim.correct,
    attempts: sim.attempts,
    accuracy,
    wavesSeen,
    phaseCounts,
    skillTagsSeen,
  };
}

// 1. Verify 30 consecutive future Daily #N seeds (Math + Word) for 100% solvability & deterministic replay
const startDate = new Date('2026-12-09T00:00:00Z');
let totalDailyWaves = 0;
for (let offset = 0; offset < 30; offset += 1) {
  const d = new Date(startDate.getTime() + offset * 86400000).toISOString().slice(0, 10);
  const resMath = runBot60sSession(
    `DailyMath:${d}`,
    {
      difficulty: Difficulty.NORMAL,
      playMode: PlayMode.DAILY_60,
      subjectMode: SubjectMode.MATH,
      tuning: DEFAULT_TUNING,
      wordTuning: DEFAULT_WORD_TUNING,
      feelTuning: DEFAULT_FEEL_TUNING,
      initialLives: 3,
      dailyDate: d,
    },
    420,
  );
  assert.ok(resMath.score >= 25, `Daily Math ${d} bot should score >= 25 (got ${resMath.score})`);
  totalDailyWaves += resMath.wavesSeen;

  // Check deterministic first-wave equality on same date
  const a = new RushSimulation({
    difficulty: Difficulty.NORMAL,
    playMode: PlayMode.DAILY_60,
    subjectMode: SubjectMode.WORD,
    tuning: DEFAULT_TUNING,
    wordTuning: DEFAULT_WORD_TUNING,
    feelTuning: DEFAULT_FEEL_TUNING,
    initialLives: 3,
    dailyDate: d,
    wordProvider: WORD_PROVIDER,
  });
  const b = new RushSimulation({
    difficulty: Difficulty.NORMAL,
    playMode: PlayMode.DAILY_60,
    subjectMode: SubjectMode.WORD,
    tuning: DEFAULT_TUNING,
    wordTuning: DEFAULT_WORD_TUNING,
    feelTuning: DEFAULT_FEEL_TUNING,
    initialLives: 3,
    dailyDate: d,
    wordProvider: WORD_PROVIDER,
  });
  assert.equal(a.currentQuestion?.text, b.currentQuestion?.text, `Daily Word ${d} must be deterministic`);
}
assert.ok(totalDailyWaves >= 2033, `Expected >= 2033 verified Daily waves (got ${totalDailyWaves})`);
console.log(`✓ 30-day Daily #N bot calibration passed (${totalDailyWaves} waves verified 100% solvable)`);

// 2. Verify all 4 difficulties + Word Sprint 60s QPM & zero missed waves under brisk runner bot
for (const [diff, seed] of [
  [Difficulty.EASY, 'plain-easy'],
  [Difficulty.NORMAL, 'plain-normal'],
  [Difficulty.HARD, 'plain-hard'],
  [Difficulty.DEVIL, 'plain-devil'],
] as const) {
  const res = runBot60sSession(
    `Math:${diff}`,
    {
      difficulty: diff,
      playMode: PlayMode.QUICK_60,
      subjectMode: SubjectMode.MATH,
      tuning: DEFAULT_TUNING,
      wordTuning: DEFAULT_WORD_TUNING,
      feelTuning: DEFAULT_FEEL_TUNING,
      initialLives: 3,
    },
    360,
    seed,
  );
  assert.ok(res.score >= 25, `[Math:${diff}] bot QPM too low (${res.score})`);
}

const wordRes = runBot60sSession(
  'Word:NORMAL',
  {
    difficulty: Difficulty.NORMAL,
    playMode: PlayMode.QUICK_60,
    subjectMode: SubjectMode.WORD,
    tuning: DEFAULT_TUNING,
    wordTuning: DEFAULT_WORD_TUNING,
    feelTuning: DEFAULT_FEEL_TUNING,
    initialLives: 3,
    wordProvider: WORD_PROVIDER,
  },
  420,
  'plain-word-normal',
);
assert.ok(wordRes.score >= 25, `[Word:NORMAL] bot QPM too low (${wordRes.score})`);
const wordDevilRes = runBot60sSession(
  'Word:DEVIL',
  {
    difficulty: Difficulty.DEVIL,
    playMode: PlayMode.QUICK_60,
    subjectMode: SubjectMode.WORD,
    tuning: DEFAULT_TUNING,
    wordTuning: DEFAULT_WORD_TUNING,
    feelTuning: DEFAULT_FEEL_TUNING,
    initialLives: 3,
    wordProvider: WORD_PROVIDER,
  },
  360,
  'plain-word-devil',
);
assert.ok(wordDevilRes.score >= 25, `[Word:DEVIL] bot QPM too low (${wordDevilRes.score})`);
console.log(`✓ All 4 difficulties + Word NORMAL/DEVIL bot calibration passed (Word60=${wordRes.score}, WordDEVIL=${wordDevilRes.score})`);

// 3. Human-Calibrated Bot Gate across 3 profiles (slow beginner, normal student, fast veteran) x Math & Word

/**
 * Proves the seed set actually pins the run. If this fails, the fixed seed list is not controlling
 * question/tile generation and every calibration number below is a random sample again.
 */
function assertSeedPinsRun(subjectMode: SubjectMode): void {
  const seed = HUMAN_BOT_SEEDS[0];
  for (const profile of HUMAN_BOT_PROFILES) {
    const first = runHumanBot60sSession(profile, subjectMode, seed);
    const second = runHumanBot60sSession(profile, subjectMode, seed);
    assert.deepEqual(
      { score: first.score, accuracy: first.accuracy, attempts: first.attempts },
      { score: second.score, accuracy: second.accuracy, attempts: second.attempts },
      `[${subjectMode}/${profile.id}] seed "${seed}" produced two different runs — the bot calibration gate LOST DETERMINISM ` +
        `(seedOverride is not pinning question/tile generation)`,
    );
  }
}

assertSeedPinsRun(SubjectMode.MATH);
assertSeedPinsRun(SubjectMode.WORD);
console.log(
  `✓ Seeded human-bot runs reproduce identically (3 profiles x Math & Word, seed "${HUMAN_BOT_SEEDS[0]}", ${HUMAN_BOT_SEEDS.length} gate seeds)`,
);

for (const subjectMode of [SubjectMode.MATH, SubjectMode.WORD]) {
  const summaries: Array<{
    profile: HumanBotProfile;
    avgScore: number;
    minScore: number;
    maxScore: number;
    avgAccuracy: number;
    avgWaves: number;
    avgClutchWaves: number;
  }> = [];

  for (const profile of HUMAN_BOT_PROFILES) {
    const runs: HumanRunResult[] = [];
    for (const seed of HUMAN_BOT_SEEDS) {
      runs.push(runHumanBot60sSession(profile, subjectMode, seed));
    }

    const scores = runs.map((r) => r.score);
    const minScore = Math.min(...scores);
    const maxScore = Math.max(...scores);
    const avgScore = scores.reduce((a, b) => a + b, 0) / runs.length;
    const avgAccuracy = runs.reduce((a, r) => a + r.accuracy, 0) / runs.length;
    const avgWaves = runs.reduce((a, r) => a + r.wavesSeen, 0) / runs.length;
    const avgClutchWaves = runs.reduce((a, r) => a + r.phaseCounts['review-clutch'], 0) / runs.length;

    const [bandMin, bandMax] =
      subjectMode === SubjectMode.MATH ? profile.expectedMathBand : profile.expectedWordBand;

    console.log(
      `  [${subjectMode}] ${profile.label.padEnd(15)} score=${avgScore.toFixed(1)} (${minScore}-${maxScore}) ` +
        `acc=${avgAccuracy.toFixed(1)}% waves=${avgWaves.toFixed(1)} clutch=${avgClutchWaves.toFixed(1)}`,
    );

    assert.ok(
      avgScore >= bandMin && avgScore <= bandMax,
      `[${subjectMode}/${profile.id}] avgScore ${avgScore.toFixed(1)} outside target band [${bandMin}, ${bandMax}] (scores: ${scores.join(', ')})`,
    );
    assert.ok(
      avgAccuracy >= profile.minAccuracy,
      `[${subjectMode}/${profile.id}] avgAccuracy ${avgAccuracy.toFixed(1)}% below floor ${profile.minAccuracy}%`,
    );

    // Pacing distribution assertions per profile
    for (const r of runs) {
      assert.equal(r.phaseCounts['warm-up'], 3, `[${subjectMode}/${profile.id}] must always run 3 warm-up waves`);
      assert.ok(r.phaseCounts.ramp >= 5, `[${subjectMode}/${profile.id}] must reach ramp phase`);
      if (profile.id === 'slow') {
        assert.ok(r.attempts > r.correct, `[${subjectMode}/${profile.id}] slow beginner must exhibit realistic misses/errors`);
      }
      if (profile.id === 'normal' || profile.id === 'fast') {
        assert.equal(r.phaseCounts['pattern-spike'], 6, `[${subjectMode}/${profile.id}] must complete all 6 pattern-spike waves`);
        assert.ok(r.phaseCounts['review-clutch'] >= 3, `[${subjectMode}/${profile.id}] must enter review-clutch phase`);
      }
      if (subjectMode === SubjectMode.MATH && profile.id !== 'slow') {
        assert.ok(r.skillTagsSeen.has('skill:complement100'), 'Math pacing arc must include complement100');
        assert.ok(r.skillTagsSeen.has('skill:table_6_9'), 'Math pacing arc must include 6-9 tables');
        assert.ok(r.skillTagsSeen.has('skill:carry'), 'Math pacing arc must include carry');
        assert.ok(r.skillTagsSeen.has('skill:borrow'), 'Math pacing arc must include borrow');
      }
      if (subjectMode === SubjectMode.WORD && profile.id !== 'slow') {
        assert.ok(r.skillTagsSeen.has('word:en2zh'), 'Word pacing arc must include word:en2zh');
        assert.ok(r.skillTagsSeen.has('word:zh2en'), 'Word pacing arc must include word:zh2en');
      }
    }

    summaries.push({
      profile,
      avgScore,
      minScore,
      maxScore,
      avgAccuracy,
      avgWaves,
      avgClutchWaves,
    });
  }

  // Strict monotonic human skill progression: slow < normal < fast
  const [slowSum, normalSum, fastSum] = summaries;
  assert.ok(
    slowSum.avgScore < normalSum.avgScore && normalSum.avgScore < fastSum.avgScore,
    `[${subjectMode}] Score bands must separate monotonically: slow=${slowSum.avgScore}, normal=${normalSum.avgScore}, fast=${fastSum.avgScore}`,
  );
  assert.ok(
    slowSum.avgAccuracy <= normalSum.avgAccuracy && normalSum.avgAccuracy <= fastSum.avgAccuracy,
    `[${subjectMode}] Accuracy must improve across profiles`,
  );
}

console.log('✓ Human-calibrated 3-band bot gate (slow / normal / fast) & pacing distribution passed');
