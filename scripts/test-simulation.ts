import assert from 'node:assert/strict';
import { Difficulty, PlayMode, SubjectMode } from '../types';
import {
  DEFAULT_FEEL_TUNING,
  DEFAULT_TUNING,
  DEFAULT_WORD_TUNING,
  PARTICLE_CONFIG,
} from '../src/game/constants';
import { isDesktopKeyboardHintVisible } from '../src/game/device';
import {
  applyRunToProgress,
  computeRunRank,
  DEFAULT_PROGRESS,
  encodeChallengeParam,
  getCharacterUnlockStatus,
  getDailyIssueNumber,
  getWorldUnlockStatus,
  parseChallengeParam,
} from '../src/game/progression';
import {
  canonicalItemKey,
  computeEntryDueScore,
  createEmptyMasteryState,
  createMemoryStorage,
  getTopDueWeakItems,
  getTopDueWeaknesses,
  getWavePhase,
  isItemCompatibleWithTuning,
  loadMasteryState,
  MAX_STORED_ITEMS,
  recordMasteryOutcome,
  saveMasteryState,
} from '../src/game/mastery';
import { RushSimulation, SimEvent } from '../src/game/simulation';
import {
  generateWordDistractorsForMistake,
  generateWordQuestionWithTuning,
} from '../services/wordService';

const WORD_PROVIDER = {
  generateWordQuestionWithTuning,
  generateWordDistractorsForMistake,
};

const baseConfig = {
  difficulty: Difficulty.NORMAL,
  playMode: PlayMode.QUICK_60,
  subjectMode: SubjectMode.MATH,
  tuning: DEFAULT_TUNING,
  wordTuning: DEFAULT_WORD_TUNING,
  feelTuning: DEFAULT_FEEL_TUNING,
  initialLives: 3,
};

// 1. Daily 60s & Rival Challenge seeded determinism
{
  const a = new RushSimulation({ ...baseConfig, playMode: PlayMode.DAILY_60, dailyDate: '2026-12-09' });
  const b = new RushSimulation({ ...baseConfig, playMode: PlayMode.DAILY_60, dailyDate: '2026-12-09' });
  assert.equal(a.currentQuestion?.text, b.currentQuestion?.text, 'Daily 60s first question must match');
  assert.deepEqual(
    a.blocks.map((blk) => blk.value),
    b.blocks.map((blk) => blk.value),
    'Daily 60s lane options must match',
  );

  const chEncoded = encodeChallengeParam({
    subjectMode: SubjectMode.MATH,
    seed: 'rival42',
    targetScore: 28,
    targetAccuracy: 96,
    rivalCharId: 'ninja',
  });
  const chParsed = parseChallengeParam(chEncoded);
  assert.ok(chParsed, 'Encoded rival challenge must parse cleanly');
  assert.equal(chParsed.targetScore, 28);
  assert.equal(chParsed.rivalCharId, 'ninja');
  assert.equal(parseChallengeParam('invalid-garbage'), null, 'Invalid challenge strings must return null');

  const r1 = new RushSimulation({ ...baseConfig, seedOverride: chParsed.seed });
  const r2 = new RushSimulation({ ...baseConfig, seedOverride: chParsed.seed });
  assert.equal(r1.currentQuestion?.text, r2.currentQuestion?.text, 'Rival duel players must receive identical questions');
  assert.ok(getDailyIssueNumber('2026-12-09') >= 39, 'Daily issue number must be positive and monotonic');
  console.log('✓ Daily 60s & Rival Challenge seeded determinism verified');
}

// 2. Fast-Drop Slam + Streak -> Flow (5) -> Fever (10) + Burst VFX + <=50 Particle Cap
{
  const sim = new RushSimulation({ ...baseConfig, playMode: PlayMode.QUICK_60 });
  for (let round = 1; round <= 11; round += 1) {
    const correctBlock = sim.blocks.find((blk) => blk.isCorrect);
    assert.ok(correctBlock, `Wave ${round} must contain a correct block`);

    sim.playerX = correctBlock.x;
    const slamEvents: SimEvent[] = [];
    assert.equal(sim.triggerSlam(slamEvents), true, 'Fast-drop slam should activate');
    assert.equal(slamEvents[0]?.type, 'slam');

    let caught = false;
    for (let step = 0; step < 90; step += 1) {
      const evs = sim.step(16.67, 1280, 720);
      assert.ok(
        sim.particles.length <= PARTICLE_CONFIG.maxParticles,
        `Particle count ${sim.particles.length} exceeded cap ${PARTICLE_CONFIG.maxParticles}`,
      );
      if (evs.some((e) => e.type === 'catch')) {
        caught = true;
        assert.ok(sim.bursts.length >= 1, 'Catch must spawn crisp 6-frame pixel burst VFX');
        break;
      }
    }
    assert.ok(caught, `Wave ${round} should catch quickly under Fast-Drop slam`);
    assert.equal(sim.score, round);
    assert.equal(sim.streak, round);
    if (round >= 5 && round < 10) assert.equal(sim.feverLevel, 1);
    if (round >= 10) assert.equal(sim.feverLevel, 2);
  }
  console.log('✓ Fast-Drop slam, pixel burst VFX, Flow/Fever, and <=50 particle cap verified');
}

// 3. Progression Unlocks (Worlds & Characters) + Rank Ladder
{
  assert.equal(getWorldUnlockStatus('cosmic', DEFAULT_PROGRESS).unlocked, true);
  assert.equal(getWorldUnlockStatus('espresso', DEFAULT_PROGRESS).unlocked, true);
  assert.equal(getWorldUnlockStatus('paper', DEFAULT_PROGRESS).unlocked, false);
  assert.equal(getCharacterUnlockStatus('ninja', DEFAULT_PROGRESS).unlocked, true);
  assert.equal(getCharacterUnlockStatus('hero', DEFAULT_PROGRESS).unlocked, false);

  const res = applyRunToProgress(DEFAULT_PROGRESS, {
    subjectMode: SubjectMode.MATH,
    solved: 15,
    bestStreak: 10,
    isTimed: true,
    dailyDate: '2026-12-09',
    beatRival: true,
  });
  assert.ok(res.unlockedWorlds.includes('paper'), '15 solved must unlock Sunny Desk (paper) world');
  assert.ok(res.unlockedWorlds.includes('neon'), '10 streak must unlock Synth Grid (neon) world');
  assert.ok(res.unlockedChars.includes('hero'), '5+ streak must unlock Mask Dude');
  assert.ok(res.unlockedChars.includes('robot'), '10+ streak must unlock Hop Bunny');
  assert.ok(res.unlockedChars.includes('boss'), 'Daily/Rival win must unlock Phantom');
  assert.equal(res.next.dailyStreak, 1);

  assert.equal(computeRunRank(42, 95).grade, 'S+');
  assert.equal(computeRunRank(31, 90).grade, 'S');
  assert.equal(computeRunRank(22, 85).grade, 'A');
  assert.equal(computeRunRank(12, 80).grade, 'B');
  assert.equal(computeRunRank(5, 70).grade, 'C');
  console.log('✓ World/Character unlock progression & competitive Rank ladder verified');
}

// 4. Mistake Revenge Drill rotates failures and completes when cleared
{
  const queue = [
    {
      id: 'm1',
      subjectMode: SubjectMode.MATH,
      questionText: '7 × 8 = ?',
      correctAnswer: '56',
      selectedAnswer: '54',
      timestamp: new Date().toISOString(),
    },
    {
      id: 'm2',
      subjectMode: SubjectMode.MATH,
      questionText: '9 × 6 = ?',
      correctAnswer: '54',
      selectedAnswer: '56',
      timestamp: new Date().toISOString(),
    },
  ];
  const sim = new RushSimulation({
    ...baseConfig,
    playMode: PlayMode.MISTAKE_DRILL,
    mistakeQueue: queue,
  });
  const wrongBlock = sim.blocks.find((blk) => !blk.isCorrect)!;
  sim.playerX = wrongBlock.x;
  sim.triggerSlam();
  let sawWrong = false;
  for (let i = 0; i < 90; i += 1) {
    if (sim.step(16.67, 1280, 720).some((e) => e.type === 'wrong')) {
      sawWrong = true;
      break;
    }
  }
  assert.ok(sawWrong);
  assert.equal(sim.currentQuestion?.text, '9 × 6 = ?');

  let endedReason: string | null = null;
  for (let pass = 0; pass < 2; pass += 1) {
    const right = sim.blocks.find((blk) => blk.isCorrect)!;
    sim.playerX = right.x;
    sim.triggerSlam();
    for (let i = 0; i < 90; i += 1) {
      const evs = sim.step(16.67, 1280, 720);
      const go = evs.find((e) => e.type === 'gameover');
      if (go && go.type === 'gameover') {
        endedReason = go.reason;
        break;
      }
      if (evs.some((e) => e.type === 'catch')) break;
    }
  }
  assert.equal(endedReason, 'drill');
  console.log('✓ Mistake Revenge Drill rotation & completion verified');
}

// 5. Device adaptive visibility invariant
{
  assert.equal(
    isDesktopKeyboardHintVisible({ mode: 'Touch', family: 'arrows', isTouchDevice: true }),
    false,
  );
  assert.equal(
    isDesktopKeyboardHintVisible({ mode: 'KeyboardWASD', family: 'wasd', isTouchDevice: false }),
    true,
  );
  console.log('✓ Adaptive desktop vs touch keyboard-hint gate verified');
}

// 6. SM-2-lite mastery memory, half-life decay, storage round-trip & bounded item cap
{
  const storage = createMemoryStorage();
  let clock = 1_000_000;
  let state = createEmptyMasteryState();

  state = recordMasteryOutcome(state, {
    subjectMode: SubjectMode.MATH,
    questionText: '7 × 8 = ?',
    correctAnswer: '56',
    correct: false,
    nowMs: clock,
  });
  state = recordMasteryOutcome(state, {
    subjectMode: SubjectMode.MATH,
    questionText: '3 + 4 = ?',
    correctAnswer: '7',
    correct: true,
    nowMs: clock,
  });

  const dueNow = getTopDueWeaknesses(state, { subjectMode: SubjectMode.MATH, nowMs: clock });
  assert.equal(dueNow[0]?.tag, 'skill:table_6_9', 'Missed table_6_9 must rank as top due math weakness');
  assert.ok(dueNow[0].entry.halfLifeMs < 120_000, 'Miss should shorten half-life');

  const dueScoreAtMiss = computeEntryDueScore(dueNow[0].entry, clock);
  const dueScoreLater = computeEntryDueScore(dueNow[0].entry, clock + 120_000);
  assert.ok(dueScoreLater > dueScoreAtMiss, 'Half-life decay + overdue timer must raise dueScore over time');

  // Successful streak increases half-life and interval
  let s = state.skills['op:add_sub'];
  const initialHalfLife = s.halfLifeMs;
  state = recordMasteryOutcome(state, {
    subjectMode: SubjectMode.MATH,
    questionText: '2 + 3 = ?',
    correctAnswer: '5',
    correct: true,
    nowMs: clock + 5_000,
  });
  state = recordMasteryOutcome(state, {
    subjectMode: SubjectMode.MATH,
    questionText: '4 + 5 = ?',
    correctAnswer: '9',
    correct: true,
    nowMs: clock + 10_000,
  });
  s = state.skills['op:add_sub'];
  assert.ok(s.streak >= 3 && s.halfLifeMs > initialHalfLife, 'Consecutive hits must grow streak and half-life');

  // Persist & reload via KeyValueStorage
  saveMasteryState(state, storage);
  const reloaded = loadMasteryState(storage);
  assert.equal(reloaded.skills['skill:table_6_9']?.misses, 1);
  assert.equal(Object.keys(reloaded.items).length, 4);

  // Bounded item cap enforcement
  let bigState = createEmptyMasteryState();
  for (let i = 0; i < MAX_STORED_ITEMS + 25; i += 1) {
    bigState = recordMasteryOutcome(bigState, {
      subjectMode: SubjectMode.MATH,
      questionText: `${i + 1} + 1 = ?`,
      correctAnswer: String(i + 2),
      correct: i !== 0,
      nowMs: clock + i * 100,
    });
  }
  assert.equal(Object.keys(bigState.items).length, MAX_STORED_ITEMS, 'Mastery items must stay bounded');
  assert.ok(
    bigState.items[canonicalItemKey(SubjectMode.MATH, '1 + 1 = ?')],
    'Weak item with misses must be retained across eviction',
  );
  console.log('✓ SM-2-lite mastery memory, half-life decay & KeyValueStorage verified');
}

// 7. 60s Pacing Arc progression across waves 0..17 + Daily/Rival fairness isolation + Quick60 injection
{
  assert.equal(getWavePhase(0), 'warm-up');
  assert.equal(getWavePhase(2), 'warm-up');
  assert.equal(getWavePhase(3), 'ramp');
  assert.equal(getWavePhase(8), 'ramp');
  assert.equal(getWavePhase(9), 'pattern-spike');
  assert.equal(getWavePhase(14), 'pattern-spike');
  assert.equal(getWavePhase(15), 'review-clutch');

  // Seed skewed mastery storage heavily biased toward skill:borrow and a missed word item
  const emptyStorage = createMemoryStorage();
  const skewedStorage = createMemoryStorage();
  let skewed = createEmptyMasteryState();
  for (let k = 0; k < 4; k += 1) {
    skewed = recordMasteryOutcome(skewed, {
      subjectMode: SubjectMode.MATH,
      questionText: '83 - 47 = ?',
      correctAnswer: '36',
      correct: false,
      nowMs: 1_000_000 + k * 1000,
    });
    skewed = recordMasteryOutcome(skewed, {
      subjectMode: SubjectMode.WORD,
      questionText: 'epiphany',
      correctAnswer: '顿悟',
      correct: false,
      nowMs: 1_000_000 + k * 1000,
    });
  }
  saveMasteryState(skewed, skewedStorage);

  const playWaves = (sim: RushSimulation, count: number) => {
    const trace: Array<{ text: string; phase: string | undefined; tag: string | undefined; blocks: string[] }> = [];
    for (let w = 0; w < count && !sim.ended; w += 1) {
      trace.push({
        text: sim.currentQuestion?.text ?? '',
        phase: sim.currentQuestion?.wavePhase,
        tag: sim.currentQuestion?.skillTag,
        blocks: sim.blocks.map((b) => b.value),
      });
      const target = sim.blocks.find((b) => b.isCorrect)!;
      sim.playerX = target.x;
      sim.triggerSlam();
      for (let s = 0; s < 90; s += 1) {
        if (sim.step(16.67, 1280, 720).some((e) => e.type === 'catch')) break;
      }
    }
    return trace;
  };

  const nowAfterWait = () => 1_060_000;

  // Daily #N must produce 100% identical trace regardless of skewed local mastery
  const dailyClean = new RushSimulation({
    ...baseConfig,
    playMode: PlayMode.DAILY_60,
    dailyDate: '2026-12-10',
    masteryStorage: emptyStorage,
    masteryNowMs: nowAfterWait,
  });
  const dailySkewed = new RushSimulation({
    ...baseConfig,
    playMode: PlayMode.DAILY_60,
    dailyDate: '2026-12-10',
    masteryStorage: skewedStorage,
    masteryNowMs: nowAfterWait,
  });
  const traceClean = playWaves(dailyClean, 18);
  const traceSkewed = playWaves(dailySkewed, 18);
  assert.deepEqual(traceClean, traceSkewed, 'Daily #N wave trace must ignore local mastery history');

  // Verify pacing arc phases appeared in order & Daily still recorded mastery updates!
  assert.equal(traceClean[0].phase, 'warm-up');
  assert.equal(traceClean[3].phase, 'ramp');
  assert.equal(traceClean[9].phase, 'pattern-spike');
  assert.equal(traceClean[15].phase, 'review-clutch');
  assert.ok(traceClean.slice(9, 11).every((t) => t.tag === 'skill:complement100'), 'Waves 9-10 should form complement100 family');
  assert.ok(traceClean.slice(11, 13).every((t) => t.tag === 'skill:table_6_9'), 'Waves 11-12 should form 6-9 table family');
  assert.ok(Object.keys(dailyClean.getMasteryState().skills).length >= 3, 'Daily #N must still record mastery updates');

  // Rival duel (?ch=) Word mode must also stay 100% identical despite skewed mastery
  const rivalWordClean = new RushSimulation({
    ...baseConfig,
    subjectMode: SubjectMode.WORD,
    seedOverride: 'duel99',
    wordProvider: WORD_PROVIDER,
    masteryStorage: createMemoryStorage(),
    masteryNowMs: nowAfterWait,
  });
  const rivalWordSkewed = new RushSimulation({
    ...baseConfig,
    subjectMode: SubjectMode.WORD,
    seedOverride: 'duel99',
    wordProvider: WORD_PROVIDER,
    masteryStorage: skewedStorage,
    masteryNowMs: nowAfterWait,
  });
  assert.deepEqual(
    playWaves(rivalWordClean, 18),
    playWaves(rivalWordSkewed, 18),
    'Rival Word duel must remain 100% deterministic across divergent mastery histories',
  );

  // Non-seeded QUICK_60 DOES inject due weaknesses in eligible waves (ramp/clutch)
  const quickMathWeak = new RushSimulation({
    ...baseConfig,
    playMode: PlayMode.QUICK_60,
    masteryStorage: skewedStorage,
    masteryNowMs: nowAfterWait,
  });
  let sawInjectedMath = false;
  for (let w = 0; w < 18 && !quickMathWeak.ended; w += 1) {
    if (quickMathWeak.currentPacingPlan?.weaknessInjected) {
      sawInjectedMath = true;
      assert.equal(quickMathWeak.currentQuestion?.skillTag, 'skill:borrow');
    }
    const target = quickMathWeak.blocks.find((b) => b.isCorrect)!;
    quickMathWeak.playerX = target.x;
    quickMathWeak.triggerSlam();
    for (let s = 0; s < 90; s += 1) {
      if (quickMathWeak.step(16.67, 1280, 720).some((e) => e.type === 'catch')) break;
    }
  }
  assert.ok(sawInjectedMath, 'Non-seeded QUICK_60 Math must inject due weakness from mastery storage');

  const quickWordWeak = new RushSimulation({
    ...baseConfig,
    playMode: PlayMode.QUICK_60,
    subjectMode: SubjectMode.WORD,
    wordProvider: WORD_PROVIDER,
    masteryStorage: skewedStorage,
    masteryNowMs: nowAfterWait,
  });
  let sawInjectedWordItem = false;
  for (let w = 0; w < 18 && !quickWordWeak.ended; w += 1) {
    if (
      quickWordWeak.currentPacingPlan?.weaknessInjected &&
      quickWordWeak.currentQuestion?.text === 'epiphany'
    ) {
      sawInjectedWordItem = true;
    }
    const target = quickWordWeak.blocks.find((b) => b.isCorrect)!;
    quickWordWeak.playerX = target.x;
    quickWordWeak.triggerSlam();
    for (let s = 0; s < 90; s += 1) {
      if (quickWordWeak.step(16.67, 1280, 720).some((e) => e.type === 'catch')) break;
    }
  }
  assert.ok(sawInjectedWordItem, 'Non-seeded QUICK_60 Word must inject due weak word item');

  console.log('✓ 60s Pacing Arc, Daily/Rival fairness isolation & QUICK_60 weakness injection verified');
}

// 8. Inverse-algebra & multi-step SRS indexing + DEVIL Q1 no-warmup guarantee
{
  assert.equal(getWavePhase(0, Difficulty.DEVIL), 'pattern-spike', 'DEVIL Q1 must skip warm-up');
  assert.equal(getWavePhase(0, Difficulty.HARD), 'ramp', 'HARD Q1 must skip warm-up');

  let srsState = createEmptyMasteryState();
  const t0 = 2_000_000;
  const invCases: Array<[string, string, string]> = [
    ['? + 7 = 15', '8', 'skill:inverse_add_sub'],
    ['8 × ? = 72', '9', 'skill:inverse_mul_div'],
    ['(4 + 6) × 3 = ?', '30', 'skill:parens'],
    ['3x + 5 = 20, x = ?', '5', 'skill:linear_eq'],
  ];
  for (let i = 0; i < invCases.length; i += 1) {
    const [q, a, expectedTag] = invCases[i]!;
    srsState = recordMasteryOutcome(srsState, {
      subjectMode: SubjectMode.MATH,
      questionText: q,
      correctAnswer: a,
      correct: false,
      nowMs: t0 + i * 500,
    });
    const stored = srsState.items[canonicalItemKey(SubjectMode.MATH, q)];
    assert.ok(stored, `Mistake item ${q} must not be dropped by binary regex`);
    assert.equal(stored.skillTag, expectedTag, `Skill inference mismatch for ${q}`);
    assert.equal(isItemCompatibleWithTuning(stored, DEFAULT_TUNING), true, `${q} must stay compatible with DEFAULT_TUNING`);
  }

  const due = getTopDueWeakItems(srsState, {
    subjectMode: SubjectMode.MATH,
    nowMs: t0 + 90_000,
    limit: 5,
    tuning: DEFAULT_TUNING,
  });
  assert.equal(due.length, invCases.length, 'All inverse-algebra & multi-step items must surface in due replay');

  const devilWordSim = new RushSimulation({
    ...baseConfig,
    difficulty: Difficulty.DEVIL,
    playMode: PlayMode.QUICK_60,
    subjectMode: SubjectMode.WORD,
    wordProvider: WORD_PROVIDER,
    seedOverride: 'devil-q1-sim-check',
  });
  assert.equal(devilWordSim.currentQuestion?.gradeBand, 'G7-9');
  assert.ok(devilWordSim.currentQuestion?.secondarySkills?.includes('cefr:B1'));
  console.log('✓ Inverse-algebra & multi-step SRS indexing + DEVIL Q1 no-warmup verified');
}

{
  // Quick-answer feedback surface (Douyin Feed): same score/streak/juice contract, no physics.
  const sim = new RushSimulation({ ...baseConfig, playMode: PlayMode.QUICK_60 });
  const right = sim.blocks.find((blk) => blk.isCorrect)!;
  const wrong = sim.blocks.find((blk) => !blk.isCorrect)!;
  assert.equal(sim.resolveQuickAnswer(right), true, 'Correct quick answer must resolve true');
  assert.equal(sim.score, 1);
  assert.equal(sim.streak, 1);
  assert.ok(sim.particles.length > 0 && sim.particles.length <= PARTICLE_CONFIG.maxParticles, 'Burst stays bounded');
  assert.equal(sim.bursts.length, 1, 'Quick catch spawns one pixel burst');
  assert.ok(sim.popups.some((p) => p.text === '+1'), 'Quick catch spawns +1 popup');
  for (let i = 0; i < 20; i += 1) sim.stepEffects(50);
  assert.equal(sim.bursts.length, 0, 'Burst cleans up after its lifetime');
  assert.equal(sim.resolveQuickAnswer(wrong), false, 'Wrong quick answer must resolve false');
  assert.equal(sim.score, 1);
  assert.equal(sim.streak, 0);
  assert.ok(sim.popups.some((p) => p.text === 'MISS'), 'Quick wrong spawns MISS popup');
  console.log('✓ Quick-answer feedback shares score/streak/juice and cleans up');
}

console.log('Simulation invariants passed.');
