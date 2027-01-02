// Feed scene (Douyin container rule: exactly one file, portrait, independent
// single taps only — no drag, long-press, double-tap or combo judgement).
//
// What the player sees while swiping the feed: the current question and its
// answer tiles rendered by the real arena renderer (same character, theme and
// tiles as the Web/WeChat game), frozen at spawn. One tap on a tile answers
// immediately with full tactile feedback (outline + burst + popup + audio +
// haptic); feedback auto-advances or a tap anywhere/on the next tile keeps the
// rhythm. A single custom detail-entry button (openplay.json
// customDetailEntryButton: true) calls dy.enterDetail(), and is laid out inside
// the host safe frame + symmetric avoid-area band. Score feeds the shared
// best-score cloud archive.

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

const CTA_LABEL = '开始 60 秒挑战';
const NOOP_REGISTRY = { add() {} };

function computeLayout(env) {
  const W = env.W;
  const H = env.H;
  const s = uiScale(W);
  const frame = env.safeFrame();
  const ctaH = Math.max(48, Math.round(52 * s));
  const margin = Math.max(12, Math.round(16 * s));
  const ctaBottom = frame.bottom - margin;
  const ctaTop = ctaBottom - ctaH;
  const gap = Math.max(8, Math.round(10 * s));
  // Reserve the cue + CTA band above the host bottom overlay so tiles,
  // character floor, cue and CTA never collide.
  const contentBottom = ctaTop - gap;
  const insets = env.insets(contentBottom);
  const band = env.symmetricBand(ctaTop, ctaBottom, 8);
  const ctaW = Math.max(1, Math.min(Math.round(340 * s), band.width));
  const cta = { x: band.cx - ctaW / 2, y: ctaTop, w: ctaW, h: ctaH };
  const hitPad = 4;
  const hitTop = Math.max(frame.top, ctaTop - hitPad);
  const hitBottom = Math.min(frame.bottom, ctaBottom + hitPad);
  const ctaHit = { x: cta.x, y: hitTop, w: cta.w, h: Math.max(1, hitBottom - hitTop) };
  return { W, H, s, insets, cta, ctaHit };
}

export function createFeedScene(env) {
  const sim = createSim(env.W, env.H, { timed: false, insets: computeLayout(env).insets });
  let chosenId = null;
  let feedback = null; // { correct: boolean, answer: string, leftMs: number }
  let lastInsetsKey = '';

  function layout() {
    return computeLayout(env);
  }

  function advance() {
    feedback = null;
    chosenId = null;
    sim.playerX = 50;
    sim.spawnNextWave(env.W, env.H);
  }

  function drawCta(ctx, L, timeMs) {
    const { cta, s } = L;
    const theme = getTheme();
    const pulse = 0.5 + 0.5 * Math.sin(timeMs / 420);
    // Soft outer halo drawn as a solid-alpha stroke (zero per-frame gradient).
    core.drawRoundRect(ctx, cta.x - 3, cta.y - 3, cta.w + 6, cta.h + 6, 16);
    ctx.strokeStyle = `rgba(56, 189, 248, ${(0.2 + 0.22 * pulse).toFixed(3)})`;
    ctx.lineWidth = 2.5;
    ctx.stroke();
    core.drawArcadeButton(ctx, NOOP_REGISTRY, {
      id: 'feed-detail',
      x: cta.x,
      y: cta.y,
      w: cta.w,
      h: cta.h,
      label: '',
      fill: theme.accent,
      textColor: theme.accentText,
      depthColor: theme.accentDeep,
      radius: 14,
      fontSize: 16,
    });

    const fonts = core.uiFonts();
    const fontPx = Math.round(16 * s);
    const iconSize = Math.round(17 * s);
    ctx.save();
    ctx.font = `700 ${fontPx}px ${fonts.display}`;
    const textW = ctx.measureText(CTA_LABEL).width;
    const gap = 8 * s;
    const total = iconSize + gap + Math.min(textW, cta.w - 28 * s);
    const startX = cta.x + (cta.w - total) / 2;
    const midY = cta.y + cta.h / 2 + 0.5;
    core.drawCanvasIcon(ctx, 'play', startX, midY - iconSize / 2, iconSize, theme.accentText);
    ctx.fillStyle = theme.accentText;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(CTA_LABEL, startX + iconSize + gap, midY, cta.w - 24 * s - iconSize - gap);
    ctx.restore();
  }

  function draw(ctx, timeMs) {
    const L = layout();
    const { W, H, s, insets } = L;
    const theme = getTheme();
    const b = getBands(W, H, insets);
    const insetsKey = `${insets.safeTop}|${insets.safeBottom}|${insets.safeLeft}|${insets.safeRight}`;
    if (insetsKey !== lastInsetsKey) {
      const firstLayout = lastInsetsKey === '';
      lastInsetsKey = insetsKey;
      sim.setChromeInsets(insets);
      // The async safe-area snapshot landed after fallback first frame: reposition
      // the untouched opening wave below the real top chrome.
      if (!firstLayout && sim.score === 0 && !feedback) sim.spawnNextWave(W, H);
    }

    drawArena(ctx, sim, W, H, insets, timeMs);
    drawHudPill(ctx, W, b, {
      score: sim.score,
      streak: sim.streak,
      rightLabel: '最高',
      rightValue: env.progress.best,
    });
    drawQuestionBoard(ctx, W, b, sim.currentQuestion?.text ?? '');

    const rects = tileRects(sim, W, H, insets);
    if (feedback) {
      for (const r of rects) {
        if (r.block.id === chosenId) outlineRect(ctx, r, feedback.correct ? theme.emerald : theme.coral, 4);
        else if (!feedback.correct && r.block.isCorrect) outlineRect(ctx, r, theme.emerald, 4);
      }
    }

    const fonts = core.uiFonts();
    ctx.save();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.font = `700 ${Math.round(16 * s)}px ${fonts.sans}`;
    let cue = '点一个答案';
    let cueColor = theme.uiMuted;
    if (feedback) {
      if (feedback.correct) {
        cue = sim.streak >= 3 ? `答对了 +1 · 连击 ×${sim.streak}` : '答对了 +1';
        cueColor = theme.emerald;
      } else {
        cue = `答错了，正确答案 ${feedback.answer}`;
        cueColor = theme.coral;
      }
    }
    ctx.fillStyle = cueColor;
    ctx.fillText(cue, W / 2, b.cueBaseline, W - b.contentInset * 2);
    ctx.restore();

    drawCta(ctx, L, timeMs);
  }

  function update(dtMs) {
    sim.stepEffects(dtMs);
    if (feedback) {
      feedback.leftMs -= dtMs;
      if (feedback.leftMs <= 0) advance();
    }
  }

  function handleTap(uv) {
    const px = uv.x * env.W;
    const py = uv.y * env.H;
    const L = layout();
    if (pointInRect(px, py, L.ctaHit)) {
      env.enterDetail();
      return true;
    }
    // A tap during visible feedback advances immediately and still counts as an
    // answer tap if it lands on the freshly spawned wave (rapid single-tap flow).
    if (feedback) advance();

    const rects = tileRects(sim, env.W, env.H, L.insets);
    const hit = rects.find((r) => pointInRect(px, py, r.hit));
    if (!hit) return false;

    const block = hit.block;
    chosenId = block.id;
    const correct = sim.resolveQuickAnswer(block);
    feedback = { correct, answer: block.correctAnswer, leftMs: correct ? 520 : 1000 };
    if (correct) {
      env.audio.play(`catch${Math.min(Math.max(1, sim.streak), 10)}`);
      env.audio.vibrate('short');
      env.progress.record(sim.score);
    } else {
      env.audio.play('miss');
      env.audio.vibrate('short');
    }
    return true;
  }

  return { draw, update, handleTap };
}
