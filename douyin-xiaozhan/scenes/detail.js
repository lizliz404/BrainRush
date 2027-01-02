// Detail scene: the full 60-second BrainRush run, driven by the real shared
// RushSimulation.step() loop (falling answer tiles, player movement, slam on
// tap, streaks/fever, particles). Touch tapping a tile is the original Web /
// WeChat touch-first input (sim.handleArenaTap snaps the runner to the tile
// lane and slams); the keyboard A/D lane move from the desktop build is not
// carried over because the Douyin container is touch-only here.
//
// Entry starts the timer immediately (no second Start gate after the Feed CTA):
// 'playing' -> 'over' (canvas-drawn settlement card + 再来一局). The sim is
// created fresh for every run; the best score is shared with Feed through the
// cloud archive (env.progress). All geometry reads env.W/env.H live so a
// resize/rotation never resets the run or stretches the picture.

import {
  createSim,
  drawArena,
  drawHudPill,
  drawQuestionBoard,
  drawSettlement,
  getBands,
  getTheme,
  pointInRect,
  uiScale,
} from '../shared.js';
import * as core from '../brainrush-core.js';

export function createDetailScene(env) {
  let sim = createSim(env.W, env.H, { timed: true, insets: env.insets() });
  let state = 'playing'; // playing | over
  let endedRecorded = false;

  function bands() {
    return getBands(env.W, env.H, env.insets());
  }

  function startRun() {
    sim = createSim(env.W, env.H, { timed: true, insets: env.insets() });
    state = 'playing';
    endedRecorded = false;
  }

  function recordResult() {
    if (endedRecorded || !sim.ended) return;
    endedRecorded = true;
    const before = env.progress.best;
    env.progress.record(sim.score);
    if (sim.score > before && sim.score > 0) env.audio.play('record');
  }

  function isRecordNow() {
    return sim.score > 0 && sim.score >= env.progress.best && env.progress.best > 0;
  }

  function draw(ctx, timeMs) {
    const W = env.W;
    const H = env.H;
    const theme = getTheme();
    const fonts = core.uiFonts();
    const b = bands();
    drawArena(ctx, sim, W, H, env.insets(), timeMs);

    const snap = sim.getHudSnapshot();
    drawHudPill(ctx, W, b, {
      score: snap.score,
      streak: snap.streak,
      rightLabel: '',
      rightValue: `${snap.timeLeftSec}s`,
      urgent: snap.timeLeftSec <= 10 && state === 'playing',
      fever: snap.feverLevel >= 2,
    });
    drawQuestionBoard(ctx, W, b, snap.questionText, {
      timeLeftMs: state === 'playing' ? snap.timeLeftMs : null,
    });

    if (state === 'over') {
      recordResult();
      drawSettlement(ctx, W, H, b, {
        score: snap.score,
        correct: snap.correct,
        attempts: snap.attempts,
        best: Math.max(env.progress.best, snap.score),
        isRecord: isRecordNow(),
      });
      return;
    }

    const s = uiScale(W);
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillStyle = theme.uiMuted;
    ctx.font = `700 ${Math.round(15 * s)}px ${fonts.sans}`;
    ctx.fillText('点答案砖', W / 2, b.cueBaseline, W - b.contentInset * 2);
    ctx.restore();
  }

  function update(dtMs) {
    if (state !== 'playing') return;
    sim.setChromeInsets(env.insets());
    const events = sim.step(dtMs, env.W, env.H);
    env.audio.playEvents(events);
    for (const ev of events) {
      if (ev.type === 'catch') env.audio.vibrate('short');
      if (ev.type === 'gameover') {
        state = 'over';
        recordResult();
      }
    }
  }

  function handleTap(uv) {
    const W = env.W;
    const H = env.H;
    const px = uv.x * W;
    const py = uv.y * H;
    const b = bands();
    if (state === 'over') {
      // Recompute the settlement button from drawSettlement's layout inputs.
      const panelW = Math.min(W * 0.86, 540);
      const btnW = Math.min(panelW * 0.72, 320);
      const btnH = Math.max(64 * uiScale(W), 56);
      const panelH = Math.round(400 * uiScale(W));
      const panelY = Math.max(b.hudTop, (H - panelH) / 2);
      const btnX = (W - btnW) / 2;
      const btnY = panelY + panelH - btnH - 34 * uiScale(W);
      const hitH = Math.max(btnH, 88);
      if (pointInRect(px, py, { x: btnX, y: btnY + btnH / 2 - hitH / 2, w: btnW, h: hitH })) {
        startRun();
        return true;
      }
      return false;
    }
    // playing: same tap contract as Web/WeChat touch (snap + slam).
    const events = [];
    sim.handleArenaTap(uv.x * 100, uv.y * 100, W, H, events);
    env.audio.playEvents(events);
    return true;
  }

  return { draw, update, handleTap };
}
