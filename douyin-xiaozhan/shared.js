// Shared platform layer for scenes/feed.js and scenes/detail.js.
//
// Everything gameplay-facing (simulation, renderer, themes, sprites, UI
// primitives) comes from brainrush-core.js, the esbuild bundle of
// douyin-xiaozhan/src/core.ts over the repository's Web/WeChat shared core
// (src/game/*, src/canvas-kit/*). This file only adds Douyin-host concerns:
// safe-area layout helpers, HUD/question chrome, pre-rendered audio playback
// via dy.createInnerAudioContext, font/sprite registration, and canvas-drawn
// settlement UI for the detail scene. No gameplay rules are re-implemented
// here; the detail scene drives the real RushSimulation.step() loop, and the
// feed scene only reads/writes the sim's public score fields for its
// tap-to-answer mini-mode.

import * as core from './brainrush-core.js';

export const WORLD_ID = 'cosmic';
export const APP_TITLE = '速算狂飙';

export function getTheme() {
  return core.getArenaTheme(WORLD_ID);
}

export function createSim(W, H, { timed = true, insets } = {}) {
  return new core.RushSimulation(
    {
      difficulty: core.Difficulty.NORMAL,
      playMode: timed ? core.PlayMode.QUICK_60 : core.PlayMode.CLASSIC,
      subjectMode: core.SubjectMode.MATH,
      tuning: core.QUICK_60_MATH_TUNING,
      wordTuning: core.DEFAULT_WORD_TUNING,
      feelTuning: core.DEFAULT_FEEL_TUNING,
      initialLives: 3,
      chromeInsets: insets,
    },
    W,
    H,
  );
}

export function drawArena(ctx, sim, W, H, insets, timeMs) {
  core.renderArena({
    ctx,
    sim,
    width: W,
    height: H,
    avatar: core.DEFAULT_AVATAR,
    subjectMode: core.SubjectMode.MATH,
    worldId: WORLD_ID,
    showLaneKeys: false,
    timeMs,
    insets,
  });
}

export function getBands(W, H, insets) {
  return core.resolveArenaBands(W, H, insets);
}

// Tile rectangles in logical px, derived from the same geometry contract the
// renderer and sim.handleArenaTap use. `hit` expands the drawn face to at
// least 88x88 logical px (Feed hot-zone floor) without moving the face.
export function tileRects(sim, W, H, insets) {
  const metrics = core.computeArenaMetrics(W, H, sim.laneCount, insets);
  return sim.blocks.map((block) => {
    const b = core.resolveAnswerTileBounds(block, metrics, W);
    const w = (b.widthPct / 100) * W;
    const h = (b.heightPct / 100) * H;
    const x = (block.x / 100) * W - w / 2;
    const y = (b.topPct / 100) * H;
    const hitW = Math.max(w, 88);
    const hitH = Math.max(h, 88);
    return {
      block,
      x,
      y,
      w,
      h,
      hit: { x: x + w / 2 - hitW / 2, y: y + h / 2 - hitH / 2, w: hitW, h: hitH },
    };
  });
}

export function pointInRect(px, py, r) {
  return px >= r.x && px <= r.x + r.w && py >= r.y && py <= r.y + r.h;
}

export function uiScale(W) {
  return Math.max(0.85, Math.min(1.9, W / 390));
}

// Top-center HUD pill (score / streak / right-hand status), mirroring the
// Web/WeChat gameplay HUD language with theme tokens.
export function drawHudPill(ctx, W, bands, { score, streak, rightLabel, rightValue, urgent = false, fever = false }) {
  const theme = getTheme();
  const s = uiScale(W);
  const fonts = core.uiFonts();
  const scoreText = String(score ?? 0);
  const streakText = streak >= 3 ? `×${streak}` : '';
  const rightText = rightValue == null ? '' : `${rightLabel ?? ''} ${rightValue}`.trim();
  ctx.save();
  ctx.font = `700 ${Math.round(15 * s)}px ${fonts.mono}`;
  const scoreW = ctx.measureText(scoreText).width;
  const streakW = streakText ? ctx.measureText(streakText).width + 18 * s : 0;
  const rightW = rightText ? ctx.measureText(rightText).width : 0;
  ctx.restore();

  const padX = 14 * s;
  const segGap = 10 * s;
  const pillW = Math.min(W - bands.contentInset * 2, padX * 2 + scoreW + streakW + rightW + segGap * 2);
  const pillH = Math.round(36 * s);
  const pillX = (W - pillW) / 2;
  const pillY = bands.hudTop;
  core.drawPanel(ctx, pillX, pillY, pillW, pillH, {
    fill: urgent ? theme.coral : theme.uiPanelBg,
    border: fever ? theme.gold : urgent ? theme.coral : theme.uiPanelBorder,
    lineWidth: fever ? 1.5 : 1,
    radius: 10 * s,
  });
  const midY = pillY + pillH / 2 + 0.5;
  ctx.save();
  ctx.font = `700 ${Math.round(15 * s)}px ${fonts.mono}`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  let lx = pillX + padX;
  ctx.fillStyle = urgent ? '#FFFFFF' : fever ? theme.gold : theme.uiText;
  ctx.fillText(scoreText, lx, midY);
  lx += scoreW;
  if (streakText) {
    ctx.fillStyle = urgent ? '#FFFFFF' : fever ? theme.gold : theme.coral;
    ctx.fillText(streakText, lx + segGap + 14 * s, midY);
  }
  if (rightText) {
    ctx.fillStyle = urgent ? '#FFFFFF' : theme.uiText;
    ctx.textAlign = 'right';
    ctx.fillText(rightText, pillX + pillW - padX, midY + 0.5);
  }
  ctx.restore();
  return { x: pillX, y: pillY, w: pillW, h: pillH };
}

// Centered question board under the HUD pill, with the 60s progress strip
// while a timed detail run is live.
export function drawQuestionBoard(ctx, W, bands, questionText, { timeLeftMs = null } = {}) {
  const theme = getTheme();
  const fonts = core.uiFonts();
  const pW = Math.min(Math.max(W * 0.62, 260), 560, W - bands.contentInset * 2);
  const pX = (W - pW) / 2;
  const pY = bands.questionTop;
  const pH = bands.questionBottom - bands.questionTop;
  core.drawRoundRect(ctx, pX, pY, pW, pH, 13);
  ctx.fillStyle = theme.promptBg;
  ctx.fill();
  if (timeLeftMs != null) {
    const pct = Math.max(0, Math.min(1, timeLeftMs / 60000));
    const barPad = 8;
    const barW = Math.max(0, pW - barPad * 2);
    const barY = pY + pH - 5;
    core.drawRoundRect(ctx, pX + barPad, barY, barW, 3.5, 2);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fill();
    if (barW * pct > 1) {
      core.drawRoundRect(ctx, pX + barPad, barY, barW * pct, 3.5, 2);
      ctx.fillStyle = timeLeftMs <= 10000 ? theme.coral : theme.gold;
      ctx.fill();
    }
  }
  core.drawRoundRect(ctx, pX, pY, pW, pH, 13);
  ctx.strokeStyle = theme.promptBorder;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  const text = questionText || '…';
  const s = uiScale(W);
  const fontPx = core.fitFontPx(ctx, text, fonts.mono, pW - 24 * s, Math.round(26 * s), 14, 700);
  ctx.save();
  ctx.fillStyle = theme.promptText;
  ctx.font = `700 ${fontPx}px ${fonts.mono}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, pX + pW / 2, pY + pH / 2 - (timeLeftMs != null ? 1 : 0), pW - 20);
  ctx.restore();
  return { x: pX, y: pY, w: pW, h: pH };
}

export function outlineRect(ctx, r, color, lineWidth = 3) {
  ctx.save();
  core.drawRoundRect(ctx, r.x - 3, r.y - 3, r.w + 6, r.h + 6, 14);
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.stroke();
  ctx.restore();
}

// Canvas-drawn settlement card for the detail scene. Returns the restart
// button hit rect (drawn face expanded to at least 88px tall for tapping).
export function drawSettlement(ctx, W, H, bands, { score, correct, attempts, best, isRecord }) {
  const theme = getTheme();
  const fonts = core.uiFonts();
  const s = uiScale(W);
  ctx.save();
  ctx.fillStyle = 'rgba(2, 6, 23, 0.55)';
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  const panelW = Math.min(W * 0.86, 540);
  const panelH = Math.round(400 * s);
  const panelX = (W - panelW) / 2;
  const panelY = Math.max(bands.hudTop, (H - panelH) / 2);
  core.drawPanel(ctx, panelX, panelY, panelW, panelH, {
    fill: theme.uiPanelBg,
    border: isRecord ? theme.gold : theme.uiPanelBorder,
    lineWidth: isRecord ? 2 : 1.5,
    radius: 18 * s,
  });

  ctx.save();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  let y = panelY + 44 * s;
  ctx.fillStyle = theme.gold;
  ctx.font = `700 ${Math.round(26 * s)}px ${fonts.display}`;
  ctx.fillText(isRecord ? '新纪录！' : '时间到', W / 2, y);
  y += 64 * s;
  ctx.fillStyle = theme.uiText;
  ctx.font = `700 ${Math.round(64 * s)}px ${fonts.mono}`;
  ctx.fillText(String(score), W / 2, y);
  y += 52 * s;
  ctx.font = `700 ${Math.round(17 * s)}px ${fonts.sans}`;
  ctx.fillStyle = theme.uiMuted;
  const acc = attempts > 0 ? Math.round((correct / attempts) * 100) : 100;
  ctx.fillText(`答对 ${correct}/${attempts} 题 · 正确率 ${acc}%`, W / 2, y);
  y += 32 * s;
  ctx.fillText(`最高分 ${best}`, W / 2, y);
  ctx.restore();

  const btnW = Math.min(panelW * 0.72, 320);
  const btnH = Math.max(64 * s, 56);
  const btnX = (W - btnW) / 2;
  const btnY = panelY + panelH - btnH - 34 * s;
  core.drawRoundRect(ctx, btnX, btnY, btnW, btnH, 14 * s);
  ctx.fillStyle = theme.accent;
  ctx.fill();
  ctx.save();
  ctx.fillStyle = theme.accentText;
  ctx.font = `700 ${Math.round(22 * s)}px ${fonts.display}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('再来一局', W / 2, btnY + btnH / 2 + 1);
  ctx.restore();

  const hitH = Math.max(btnH, 88);
  return {
    x: btnX,
    y: btnY + btnH / 2 - hitH / 2,
    w: btnW,
    h: hitH,
    face: { x: btnX, y: btnY, w: btnW, h: btnH },
  };
}

// Pre-rendered audio only (Douyin rule): every sound is a packaged MP3 played
// through dy.createInnerAudioContext. The Web/WeChat live-synth recipes were
// baked offline by scripts/render-sfx.mjs; bgm-bed.mp3 is the original bed.
const SFX_FILES = {
  miss: 'assets/sfx-miss.mp3',
  slam: 'assets/sfx-slam.mp3',
  laneTick: 'assets/sfx-lane-tick.mp3',
  record: 'assets/sfx-record.mp3',
};
for (let i = 1; i <= 10; i += 1) SFX_FILES[`catch${i}`] = `assets/sfx-catch-${i}.mp3`;

export function sfxNameForEvent(ev) {
  if (!ev) return null;
  if (ev.type === 'catch') return `catch${Math.min(Math.max(1, ev.streak || 1), 10)}`;
  if (ev.type === 'wrong' || ev.type === 'miss') return 'miss';
  if (ev.type === 'slam') return 'slam';
  if (ev.type === 'laneSnap') return 'laneTick';
  return null;
}

export class DyAudio {
  constructor() {
    this.players = new Map();
    this.bgm = null;
    this.bgmStarted = false;
    this.unlocked = false;
  }

  playerFor(src, { loop = false, volume = 1 } = {}) {
    const key = `${src}|${loop}`;
    if (this.players.has(key)) return this.players.get(key);
    if (typeof dy === 'undefined' || typeof dy.createInnerAudioContext !== 'function') return null;
    let player = null;
    try {
      player = dy.createInnerAudioContext();
      player.loop = loop;
      player.volume = volume;
      player.src = src;
    } catch {
      return null;
    }
    this.players.set(key, player);
    return player;
  }

  unlock() {
    this.unlocked = true;
    this.startBgm();
  }

  startBgm() {
    if (!this.unlocked || this.bgmStarted) return;
    const bgm = this.playerFor('assets/bgm-bed.mp3', { loop: true, volume: 0.45 });
    if (!bgm) return;
    try {
      bgm.play();
      this.bgm = bgm;
      this.bgmStarted = true;
    } catch {}
  }

  play(name) {
    if (!this.unlocked || !name) return;
    const src = SFX_FILES[name];
    if (!src) return;
    const player = this.playerFor(src);
    if (!player) return;
    try {
      if (typeof player.seek === 'function') player.seek(0);
      player.play();
    } catch {}
  }

  playEvents(events) {
    if (!events) return;
    for (const ev of events) this.play(sfxNameForEvent(ev));
  }

  pauseAll() {
    for (const player of this.players.values()) {
      try {
        player.pause();
      } catch {}
    }
  }

  resumeBgm() {
    if (this.bgmStarted && this.bgm) {
      try {
        this.bgm.play();
      } catch {}
    }
  }

  vibrate(kind) {
    try {
      if (typeof dy !== 'undefined' && typeof dy.vibrateShort === 'function') dy.vibrateShort({});
      else if (typeof dy !== 'undefined' && kind === 'long' && typeof dy.vibrateLong === 'function') dy.vibrateLong({});
    } catch {}
  }
}

// Font + sprite atlas registration for the H5/dy host. FontFace covers the
// browser simulator; dy.loadFont (when the host offers it) wins on device.
export function initPlatformAssets() {
  core.setSpriteImageLoader((onReady, onError) => {
    let img;
    try {
      img = typeof dy !== 'undefined' && typeof dy.createImage === 'function' ? dy.createImage() : new Image();
    } catch {
      img = new Image();
    }
    img.onload = () => {
      core.setSpriteAtlasImage(img);
      onReady(img);
    };
    img.onerror = () => onError?.();
    img.src = 'assets/pixel-roster.png';
    return img;
  });
  core.ensureCharactersAtlasLoaded();

  try {
    if (typeof dy !== 'undefined' && typeof dy.loadFont === 'function') {
      const family = dy.loadFont('fonts/alimama-shuheiti-ui.ttf');
      if (typeof family === 'string' && family.trim()) core.applyUiFont(family);
    }
  } catch {}
  try {
    if (typeof FontFace !== 'undefined' && typeof document !== 'undefined' && document.fonts) {
      const face = new FontFace('Alimama ShuHeiTi', "url(fonts/alimama-shuheiti-ui.ttf)");
      face.load().then((loaded) => {
        document.fonts.add(loaded);
        core.applyUiFont('Alimama ShuHeiTi');
      }).catch(() => {});
    }
  } catch {}
}
