import assert from 'node:assert/strict';
import { Difficulty, PlayMode, SubjectMode } from '../types';
import {
  DEFAULT_FEEL_TUNING,
  DEFAULT_TUNING,
  DEFAULT_WORD_TUNING,
  PARTICLE_CONFIG,
} from '../src/game/constants';
import { isDesktopKeyboardHintVisible } from '../src/game/device';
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

// 1. Daily 60s determinism test
{
  const a = new RushSimulation({ ...baseConfig, playMode: PlayMode.DAILY_60, dailyDate: '2026-12-09' });
  const b = new RushSimulation({ ...baseConfig, playMode: PlayMode.DAILY_60, dailyDate: '2026-12-09' });
  assert.equal(a.currentQuestion?.text, b.currentQuestion?.text, 'Daily 60s first question must match deterministically');
  assert.deepEqual(
    a.blocks.map((blk) => blk.value),
    b.blocks.map((blk) => blk.value),
    'Daily 60s lane options must match deterministically',
  );
  console.log('✓ Daily 60s seeded determinism verified');
}

// 2. Fast-Drop Slam + Streak -> Flow (5) -> Fever (10) + Hard Particle Cap (<= 50)
{
  const sim = new RushSimulation({ ...baseConfig, playMode: PlayMode.QUICK_60 });
  for (let round = 1; round <= 11; round += 1) {
    const correctBlock = sim.blocks.find((blk) => blk.isCorrect);
    assert.ok(correctBlock, `Wave ${round} must contain a correct block`);

    // Align player directly beneath correct block and trigger Fast-Drop Slam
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
        break;
      }
    }
    assert.ok(caught, `Wave ${round} should catch quickly under Fast-Drop slam`);
    assert.equal(sim.score, round, 'Score should increment on each catch');
    assert.equal(sim.streak, round, 'Streak should climb continuously');
    if (round >= 5 && round < 10) assert.equal(sim.feverLevel, 1, 'Streak 5..9 must trigger Flow (level 1)');
    if (round >= 10) assert.equal(sim.feverLevel, 2, 'Streak 10+ must trigger Fever (level 2)');
  }
  console.log('✓ Fast-Drop slam, Flow/Fever escalation, and <=50 particle cap verified');
}

// 3. Mistake Revenge Drill rotates failures and completes when cleared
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
  assert.equal(sim.currentQuestion?.text, '7 × 8 = ?');

  // Deliberately hit wrong block on first question -> should rotate m1 behind m2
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
  assert.ok(sawWrong, 'Hitting wrong block should emit wrong event');
  assert.equal(sim.currentQuestion?.text, '9 × 6 = ?', 'Missed drill item should rotate to back');

  // Now solve both remaining items -> drill ends with reason 'drill'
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
  assert.equal(endedReason, 'drill', 'Mistake drill must finish cleanly once all mistakes are solved');
  console.log('✓ Mistake Revenge Drill rotation & completion verified');
}

// 4. Device adaptive visibility invariant
{
  assert.equal(
    isDesktopKeyboardHintVisible({ mode: 'Touch', family: 'arrows', isTouchDevice: true }),
    false,
    'Touch/mobile devices must never show keyboard hints',
  );
  assert.equal(
    isDesktopKeyboardHintVisible({ mode: 'KeyboardWASD', family: 'wasd', isTouchDevice: false }),
    true,
    'Desktop keyboard users should see adaptive key hints',
  );
  console.log('✓ Adaptive desktop vs touch keyboard-hint gate verified');
}

console.log('Simulation invariants passed.');
