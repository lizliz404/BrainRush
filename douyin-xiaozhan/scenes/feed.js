// Feed scene (Douyin container rule: exactly one file, portrait, independent
// single taps only — no drag, long-press, double-tap or combo judgement).
//
// What the player sees while swiping the feed: the current question and its
// answer tiles rendered by the real arena renderer (same character, theme and
// tiles as the Web/WeChat game), frozen at spawn. One tap on a tile answers
// immediately with in-canvas feedback (tile outlines + cue-line text, never a
// popup/toast/panel); the next tap spawns the next question from the shared
// RushSimulation. Entering the detail page is the platform main button's job,
// not a custom button here. Score feeds the shared best-score cloud archive.

import {
  createSim,
  drawArena,
  drawHudPill,
  drawQuestionBoard,
  getBands,
  getTheme,
  outlineRect,
  pointInRect,
  tileRects,
  uiScale,
} from '../shared.js';
import * as core from '../brainrush-core.js';

export function createFeedScene(env) {
  const { W, H } = env;
  const sim = createSim(W, H, { timed: false });
  let chosenId = null;
  let feedback = null; // { correct: boolean, answer: string }

  function bands() {
    return getBands(W, H, env.insets());
  }

  function draw(ctx, timeMs) {
    const theme = getTheme();
    const b = bands();
    drawArena(ctx, sim, W, H, env.insets(), timeMs);
    drawHudPill(ctx, W, b, {
      score: sim.score,
      streak: sim.streak,
      rightLabel: '最高',
      rightValue: env.progress.best,
    });
    drawQuestionBoard(ctx, W, b, sim.currentQuestion?.text ?? '');

    const rects = tileRects(sim, W, H, env.insets());
    if (feedback) {
      for (const r of rects) {
        if (r.block.id === chosenId) outlineRect(ctx, r, feedback.correct ? theme.emerald : theme.coral, 4);
        else if (!feedback.correct && r.block.isCorrect) outlineRect(ctx, r, theme.emerald, 4);
      }
    }

    const fonts = core.uiFonts();
    const s = uiScale(W);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.font = `700 ${Math.round(17 * s)}px ${fonts.sans}`;
    if (feedback) {
      ctx.fillStyle = feedback.correct ? theme.emerald : theme.coral;
      ctx.fillText(
        feedback.correct ? '答对了！点任意处下一题' : `答错了，正确答案 ${feedback.answer} · 点任意处下一题`,
        W / 2,
        b.cueBaseline,
        W - b.contentInset * 2,
      );
    } else {
      ctx.fillStyle = theme.uiMuted;
      ctx.fillText('点一个答案', W / 2, b.cueBaseline, W - b.contentInset * 2);
    }
    ctx.restore();
  }

  function handleTap(uv) {
    const px = uv.x * W;
    const py = uv.y * H;
    if (feedback) {
      feedback = null;
      chosenId = null;
      sim.playerX = 50;
      sim.spawnNextWave(W, H);
      return true;
    }
    const rects = tileRects(sim, W, H, env.insets());
    const hit = rects.find((r) => pointInRect(px, py, r.hit));
    if (!hit) return false;

    const block = hit.block;
    chosenId = block.id;
    sim.attempts += 1;
    sim.playerX = block.x;
    if (block.isCorrect) {
      sim.score += 1;
      sim.correct += 1;
      sim.streak += 1;
      sim.bestStreak = Math.max(sim.bestStreak, sim.streak);
      sim.mood = 'happy';
      feedback = { correct: true, answer: block.correctAnswer };
      env.audio.play(`catch${Math.min(Math.max(1, sim.streak), 10)}`);
      env.audio.vibrate('short');
      env.progress.record(sim.score);
    } else {
      sim.streak = 0;
      sim.mood = 'hurt';
      feedback = { correct: false, answer: block.correctAnswer };
      env.audio.play('miss');
      env.audio.vibrate('short');
    }
    return true;
  }

  return { draw, handleTap };
}
