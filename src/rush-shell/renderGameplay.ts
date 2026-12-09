import { GameState, PlayMode } from '../../types';
import {
  Canvas2DLike,
  drawArcadeButton,
  drawModalScrim,
  drawPanel,
  drawRoundRect,
  fitFontPx,
  HitRegistry,
  MONO_FONT,
  SANS_FONT,
} from '../canvas-kit/primitives';
import { renderArena } from '../game/renderer';
import type { RushSimulation } from '../game/simulation';
import { getArenaTheme } from '../game/themes';
import { getShellCopy } from './copy';
import type { ShellPlatformAdapter, ShellViewState } from './types';

export interface GameplayRenderActions {
  onExit: () => void;
  onTogglePause: () => void;
  onResume: () => void;
  onRestart: () => void;
  onToggleMute: () => void;
}

export function renderGameplayView(
  ctx: Canvas2DLike,
  registry: HitRegistry,
  state: ShellViewState,
  sim: RushSimulation,
  platform: ShellPlatformAdapter,
  actions: GameplayRenderActions,
  timeMs: number,
): void {
  const { viewport: vp, lang } = state;
  const theme = getArenaTheme(state.progress.selectedWorld);
  const copy = getShellCopy(lang);
  const showLaneKeys = !vp.isTouch && state.inputDevice !== 'touch';
  const isWide = vp.width >= 760 && vp.width > vp.height;

  // 1. Live 60fps Arena Canvas
  renderArena({
    ctx: ctx as unknown as CanvasRenderingContext2D,
    sim,
    width: vp.width,
    height: vp.height,
    avatar: state.avatar,
    subjectMode: state.subjectMode,
    worldId: state.progress.selectedWorld,
    showLaneKeys,
    timeMs,
  });

  const snap = sim.getHudSnapshot();
  const isTimed = state.playMode === PlayMode.QUICK_60 || state.playMode === PlayMode.DAILY_60;
  const isDrill = state.playMode === PlayMode.MISTAKE_DRILL;
  const hudY = vp.safeTop + 4;
  const edgePad = isWide ? 20 : 12;

  // 2. Top-Left HUD: Back + Score / Fever Pill
  drawArcadeButton(ctx, registry, {
    id: 'hud-exit',
    x: edgePad,
    y: hudY,
    w: 34,
    h: 32,
    label: '‹',
    fill: theme.uiPanelBg,
    textColor: theme.uiText,
    border: theme.uiPanelBorder,
    radius: 9,
    fontSize: 20,
    hovered: state.hoverHitId === 'hud-exit',
    onTap: actions.onExit,
  });

  const scorePillW = snap.streak >= 3 ? 112 : 86;
  drawPanel(ctx, edgePad + 40, hudY, scorePillW, 32, {
    fill: theme.uiPanelBg,
    border: snap.feverLevel >= 2 ? theme.gold : theme.uiPanelBorder,
    lineWidth: snap.feverLevel >= 2 ? 1.5 : 1,
    radius: 9,
  });
  ctx.fillStyle = snap.feverLevel >= 2 ? theme.gold : theme.uiText;
  ctx.font = `700 14px ${MONO_FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const scoreStr =
    snap.streak >= 3
      ? `${snap.score} 🔥×${snap.streak}`
      : lang === 'zh'
        ? `${snap.score} 题`
        : `${snap.score}`;
  ctx.fillText(scoreStr, edgePad + 40 + scorePillW / 2, hudY + 16.5, scorePillW - 10);

  // 3. Top-Right HUD (capsule-safe on WeChat; sound + pause on Web)
  const rightEdge =
    platform.platform === 'wechat'
      ? Math.min(vp.capsuleLeft - 8, vp.width - edgePad)
      : vp.width - edgePad;

  let rx = rightEdge;
  rx -= 32;
  drawArcadeButton(ctx, registry, {
    id: 'hud-pause',
    x: rx,
    y: hudY,
    w: 32,
    h: 32,
    label: '❚❚',
    fill: theme.uiPanelBg,
    textColor: theme.uiText,
    border: theme.uiPanelBorder,
    radius: 9,
    fontSize: 12,
    hovered: state.hoverHitId === 'hud-pause',
    onTap: actions.onTogglePause,
  });
  rx -= 6;

  if (platform.platform === 'web') {
    rx -= 46;
    drawArcadeButton(ctx, registry, {
      id: 'hud-mute',
      x: rx,
      y: hudY,
      w: 46,
      h: 32,
      label: platform.audio.isMuted() ? copy.soundOff : copy.soundOn,
      fill: theme.uiPanelBg,
      textColor: theme.uiMuted,
      border: theme.uiPanelBorder,
      radius: 9,
      fontSize: 11,
      hovered: state.hoverHitId === 'hud-mute',
      onTap: actions.onToggleMute,
    });
    rx -= 6;
  }

  const timerW = 74;
  rx -= timerW;
  const urgent = isTimed && snap.timeLeftSec <= 10;
  drawPanel(ctx, rx, hudY, timerW, 32, {
    fill: urgent ? theme.coral : theme.uiPanelBg,
    border: urgent ? theme.coral : theme.uiPanelBorder,
    lineWidth: 1,
    radius: 9,
  });
  ctx.fillStyle = urgent ? '#FFFFFF' : theme.uiText;
  ctx.font = `700 14px ${MONO_FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const statusText = isTimed
    ? `${snap.timeLeftSec}s`
    : isDrill
      ? `${snap.drillRemaining}/${snap.drillTotal}`
      : `♥ ${snap.lives}`;
  ctx.fillText(statusText, rx + timerW / 2, hudY + 16.5, timerW - 8);

  // 4. Center Question Prompt Board (clears top bar cleanly + clipped 60s progress bar)
  const pW = isWide ? Math.min(360, vp.width - 380) : Math.min(296, vp.width - 28);
  const pX = (vp.width - pW) / 2;
  const pY = isWide ? hudY : vp.capsuleBottom + 4;
  const pH = isWide ? 48 : 44;

  drawRoundRect(ctx, pX, pY, pW, pH, 13);
  ctx.fillStyle = theme.promptBg;
  ctx.fill();

  if (isTimed) {
    const pct = Math.max(0, Math.min(1, snap.timeLeftMs / 60000));
    ctx.save();
    drawRoundRect(ctx, pX, pY, pW, pH, 13);
    ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(pX, pY + pH - 4, pW, 4);
    ctx.fillStyle = urgent ? theme.coral : theme.gold;
    ctx.fillRect(pX, pY + pH - 4, pW * pct, 4);
    ctx.restore();
  }

  drawRoundRect(ctx, pX, pY, pW, pH, 13);
  ctx.strokeStyle = snap.feverLevel >= 2 ? theme.gold : theme.promptBorder;
  ctx.lineWidth = snap.feverLevel >= 2 ? 2 : 1.5;
  ctx.stroke();

  const qText = snap.questionText || '…';
  const qFontSize = fitFontPx(ctx, qText, MONO_FONT, pW - 24, isWide ? 26 : 23, 14, 700);
  ctx.fillStyle = theme.promptText;
  ctx.font = `700 ${qFontSize}px ${MONO_FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(qText, vp.width / 2, pY + pH / 2 - (isTimed ? 1 : 0), pW - 20);

  // 5. Live Rival Ghost Pace Strip OR Wrong-Answer Reveal Pill
  let subStripY = pY + pH + 12;
  if (state.activeRivalRun && isTimed) {
    const elapsed = Math.max(0, Math.min(1, (60000 - snap.timeLeftMs) / 60000));
    const ghost = Math.floor(state.activeRivalRun.targetScore * elapsed);
    const delta = snap.score - ghost;
    ctx.fillStyle = delta >= 0 ? theme.emerald : theme.coral;
    ctx.font = `700 12px ${SANS_FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const paceLabel =
      delta > 0 ? copy.rivalAhead(delta) : delta < 0 ? copy.rivalBehind(delta) : copy.rivalTied;
    ctx.fillText(paceLabel, vp.width / 2, subStripY);
    subStripY += 18;
  }

  if (snap.answerReveal) {
    const revText = `${snap.answerReveal.question} → ${snap.answerReveal.answer}`;
    const revW = Math.min(260, vp.width - 48);
    drawPanel(ctx, (vp.width - revW) / 2, subStripY - 10, revW, 24, {
      fill: 'rgba(15, 23, 42, 0.88)',
      border: theme.coral,
      lineWidth: 1,
      radius: 8,
    });
    ctx.fillStyle = '#F8FAFC';
    ctx.font = `700 12px ${MONO_FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(revText, vp.width / 2, subStripY + 2, revW - 14);
  }

  // 6. Adaptive Bottom Controls Hint (subtle whisper on Web & desktop WeChat)
  if (state.gameState === GameState.PLAYING) {
    const hintText = showLaneKeys
      ? state.inputDevice === 'wasd'
        ? copy.hintWasd
        : copy.hintArrows
      : copy.hintTouch;
    ctx.save();
    ctx.globalAlpha = 0.62;
    ctx.fillStyle = theme.uiMuted;
    ctx.font = `600 11px ${SANS_FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(hintText, vp.width / 2, vp.height - vp.safeBottom - 6, vp.width - 24);
    ctx.restore();
  }

  // 7. Pause Overlay Modal
  if (state.gameState === GameState.PAUSED) {
    registry.clear();
    drawModalScrim(ctx, vp.width, vp.height, 0.62);
    const mw = Math.min(300, vp.width - 40);
    const mh = 228;
    const mx = (vp.width - mw) / 2;
    const my = (vp.height - mh) / 2;

    drawPanel(ctx, mx, my, mw, mh, {
      fill: theme.uiPanelBg,
      border: theme.uiPanelBorder,
      lineWidth: 1.5,
      radius: 18,
    });

    ctx.fillStyle = theme.uiText;
    ctx.font = `700 22px ${SANS_FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(copy.pausedTitle, vp.width / 2, my + 18);

    ctx.fillStyle = theme.uiMuted;
    ctx.font = `600 12px ${SANS_FONT}`;
    ctx.fillText(copy.pausedSub, vp.width / 2, my + 48, mw - 28);

    drawArcadeButton(ctx, registry, {
      id: 'pause-resume',
      x: mx + 18,
      y: my + 78,
      w: mw - 36,
      h: 44,
      label: copy.resume,
      kbdHint: showLaneKeys ? 'Space' : undefined,
      fill: theme.accent,
      textColor: theme.accentText,
      depthColor: theme.accentDeep,
      radius: 11,
      fontSize: 15,
      hovered: state.hoverHitId === 'pause-resume',
      onTap: actions.onResume,
    });

    drawArcadeButton(ctx, registry, {
      id: 'pause-restart',
      x: mx + 18,
      y: my + 132,
      w: mw - 36,
      h: 38,
      label: copy.restart,
      fill: theme.uiSurfaceBg,
      textColor: theme.uiText,
      border: theme.uiSurfaceBorder,
      radius: 10,
      fontSize: 13,
      hovered: state.hoverHitId === 'pause-restart',
      onTap: actions.onRestart,
    });

    drawArcadeButton(ctx, registry, {
      id: 'pause-menu',
      x: mx + 18,
      y: my + 178,
      w: mw - 36,
      h: 34,
      label: copy.mainMenu,
      fill: 'transparent',
      textColor: theme.uiMuted,
      radius: 9,
      fontSize: 12,
      hovered: state.hoverHitId === 'pause-menu',
      onTap: actions.onExit,
    });
  }
}
