// Detail scene: the full 60-second BrainRush run, driven by the real shared
// RushSimulation.step() loop (falling answer tiles, player movement, slam on
// tap, streaks/fever, particles). Touch tapping a tile is the original Web /
// WeChat touch-first input (sim.handleArenaTap snaps the runner to the tile
// lane and slams); the keyboard A/D lane move from the desktop build is not
// carried over because the Douyin container is touch-only here.
//
// States: 'ready' (title + 开始 button over the live arena backdrop) ->
// 'playing' -> 'over' (canvas-drawn settlement card + 再来一局). The sim is
// created fresh for every run; the best score is shared with Feed through
// the cloud archive (env.progress).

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
  const { W, H } = env;
  let sim = createSim(W, H, { timed: true });
  sim.blocks = []; // ready screen shows backdrop + character only, no frozen tiles
  let state = 'ready'; // ready | playing | over
  let endedRecorded = false;

  function bands() {
    return getBands(W, H, env.insets());
  }

  function startRun() {
    sim = createSim(W, H, { timed: true });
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

  function startButtonRect(b) {
    const s = uiScale(W);
    const w = Math.min(W * 0.62, 340);
    const h = Math.max(72 * s, 64);
    return { x: (W - w) / 2, y: Math.min(H * 0.74, b.cueTop - h - 12), w, h };
  }

  function draw(ctx, timeMs) {
    const theme = getTheme();
    const fonts = core.uiFonts();
    const b = bands();
    drawArena(ctx, sim, W, H, env.insets(), timeMs);

    if (state === 'ready') {
      const s = uiScale(W);
      ctx.save();
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = theme.gold;
      ctx.font = `700 ${Math.round(38 * s)}px ${fonts.display}`;
      ctx.fillText('速算狂飙', W / 2, H * 0.3);
      ctx.fillStyle = theme.uiText;
      ctx.font = `700 ${Math.round(18 * s)}px ${fonts.sans}`;
      ctx.fillText('60 秒 · 点中答案砖', W / 2, H * 0.3 + 48 * s);
      if (env.progress.best > 0) {
        ctx.fillStyle = theme.uiMuted;
        ctx.fillText(`最高分 ${env.progress.best}`, W / 2, H * 0.3 + 80 * s);
      }
      ctx.restore();
      const btn = startButtonRect(b);
      core.drawRoundRect(ctx, btn.x, btn.y, btn.w, btn.h, 14 * s);
      ctx.fillStyle = theme.accent;
      ctx.fill();
      ctx.save();
      ctx.fillStyle = theme.accentText;
      ctx.font = `700 ${Math.round(24 * s)}px ${fonts.display}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('开始', W / 2, btn.y + btn.h / 2 + 1);
      ctx.restore();
      return;
    }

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
    const events = sim.step(dtMs, W, H);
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
    const px = uv.x * W;
    const py = uv.y * H;
    const b = bands();
    if (state === 'ready') {
      const btn = startButtonRect(b);
      const hit = { x: btn.x, y: btn.y + btn.h / 2 - Math.max(btn.h, 88) / 2, w: btn.w, h: Math.max(btn.h, 88) };
      if (pointInRect(px, py, hit)) {
        startRun();
        return true;
      }
      return false;
    }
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
