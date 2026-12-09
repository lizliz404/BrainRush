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
import { RushSimulation, SimEvent } from '../src/game/simulation';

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

console.log('Simulation invariants passed.');
