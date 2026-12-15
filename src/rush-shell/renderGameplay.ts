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
import { drawCanvasIcon } from '../canvas-kit/icons';
import { renderArena } from '../game/renderer';
import type { RushSimulation, SimHudSnapshot } from '../game/simulation';
import { resolveArenaBands } from '../game/simulation';
import { getArenaTheme } from '../game/themes';
import { getShellCopy } from './copy';
import type { ShellPlatformAdapter, ShellViewState } from './types';

export interface GameplayRenderActions {
  onExit: () => void;
  onTogglePause: () => void;
  onResume: () => void;
  onRestart: () => void;
}

export interface GameplayHudLayout {
  pause: { x: number; y: number; w: number; h: number };
  pill: { x: number; y: number; w: number; h: number; urgent: boolean; fever: boolean };
  leftX: number;
  dividerX: number;
  rightX: number;
  scoreText: string;
  scoreW: number;
  streakText: string;
  streakW: number;
  showStreak: boolean;
  statusText: string;
  statusW: number;
  showHeart: boolean;
  iconSize: number;
  iconGap: number;
  padX: number;
  segGap: number;
  rightLimit: number;
}

/**
 * Geometry for the gameplay top HUD: the top-left pause button and the single
 * top-center pill that merges score/fever with the run status. Kept pure so the
 * layout check can assert the pill never collides with pause or the WeChat capsule.
 */
export function resolveGameplayHudLayout(
  ctx: Canvas2DLike,
  vpWidth: number,
  capsuleLeft: number,
  platformName: string,
  snap: SimHudSnapshot,
  isTimed: boolean,
  isDrill: boolean,
  edgePad: number,
  hudY: number,
): GameplayHudLayout {
  const iconSize = 14;
  const iconGap = 3;
  const padX = 10;
  const segGap = 8;
  const showStreak = snap.streak >= 3;
  const showHeart = !isTimed && !isDrill;
  const statusText = isTimed
    ? `${snap.timeLeftSec}s`
    : isDrill
      ? `${snap.drillRemaining}/${snap.drillTotal}`
      : String(snap.lives);
  const scoreText = String(snap.score);
  const streakText = `×${snap.streak}`;

  ctx.save();
  ctx.font = `700 14px ${MONO_FONT}`;
  const scoreNaturalW = ctx.measureText(scoreText).width;
  const streakNaturalW = showStreak ? ctx.measureText(streakText).width : 0;
  const statusNaturalW = ctx.measureText(statusText).width;
  ctx.restore();

  const leftIconW = showStreak ? iconSize + iconGap + 4 : 0;
  const rightIconW = showHeart ? iconSize + iconGap : 0;
  const naturalPillW =
    padX * 2 + segGap * 2 + 1 + scoreNaturalW + leftIconW + streakNaturalW + rightIconW + statusNaturalW;

  const pause = { x: edgePad, y: hudY, w: 32, h: 32 };
  const leftLimit = pause.x + pause.w + 8;
  const rightLimit =
    platformName === 'wechat'
      ? Math.min(capsuleLeft - 8, vpWidth - edgePad)
      : vpWidth - edgePad;
  const availW = Math.max(0, rightLimit - leftLimit);
  const pillW = Math.min(naturalPillW, availW);

  // Only applies on viewports too narrow for the natural pill; shortens text via maxWidth.
  const contentAvailW = Math.max(0, pillW - padX * 2 - segGap * 2 - 1 - leftIconW - rightIconW);
  const naturalTextW = scoreNaturalW + streakNaturalW + statusNaturalW;
  const textScale = naturalTextW > contentAvailW && naturalTextW > 0 ? contentAvailW / naturalTextW : 1;
  const scoreW = scoreNaturalW * textScale;
  const streakW = streakNaturalW * textScale;
  const statusW = statusNaturalW * textScale;

  const centeredX = (vpWidth - pillW) / 2;
  const pillX = Math.max(leftLimit, Math.min(centeredX, rightLimit - pillW));
  const leftX = pillX + padX;
  const dividerX = Math.round(leftX + scoreW + leftIconW + streakW + segGap);
  const rightX = dividerX + 1 + segGap;

  return {
    pause,
    pill: {
      x: pillX,
      y: hudY,
      w: pillW,
      h: 32,
      urgent: isTimed && snap.timeLeftSec <= 10,
      fever: snap.feverLevel >= 2,
    },
    leftX,
    dividerX,
    rightX,
    scoreText,
    scoreW,
    streakText,
    streakW,
    showStreak,
    statusText,
    statusW,
    showHeart,
    iconSize,
    iconGap,
    padX,
    segGap,
    rightLimit,
  };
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

  // One band contract drives every piece of chrome below; the arena renderer clips the
  // tile layer to the same bands, so geometry cannot drift between them.
  const insets = {
    safeTop: vp.safeTop,
    safeBottom: vp.safeBottom,
    capsuleBottom: vp.capsuleBottom,
  };
  const bands = resolveArenaBands(vp.width, vp.height, insets);

  // 1. Live 60fps Arena Canvas (smooth 3s settle fade after GameOver so hit FX never freeze)
  let impactFade = 1;
  if (state.gameState === GameState.GAME_OVER && state.gameOverAtMs > 0) {
    const elapsed = Math.max(0, platform.nowMs() - state.gameOverAtMs);
    const linear = Math.max(0, 1 - elapsed / 3000);
    impactFade = linear * linear;
  }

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
    impactFade,
    insets,
  });

  const snap = sim.getHudSnapshot();
  const isTimed = state.playMode === PlayMode.QUICK_60 || state.playMode === PlayMode.DAILY_60;
  const isDrill = state.playMode === PlayMode.MISTAKE_DRILL;
  const hudY = bands.hudTop;
  const edgePad = bands.contentInset;
  const roundOver = state.gameState === GameState.GAME_OVER;

  // Once the round is over the result card is the only UI. The pause button and
  // the question are the round, and they stop drawing with it.
  if (!roundOver) {
    // 2. Top-Left HUD: Pause only (Main Menu exit lives in the pause modal).
    const hud = resolveGameplayHudLayout(
      ctx,
      vp.width,
      vp.capsuleLeft,
      platform.platform,
      snap,
      isTimed,
      isDrill,
      edgePad,
      hudY,
    );
    const { pause, pill } = hud;

    drawArcadeButton(ctx, registry, {
      id: 'hud-pause',
      x: pause.x,
      y: pause.y,
      w: pause.w,
      h: pause.h,
      label: '',
      fill: theme.uiPanelBg,
      textColor: theme.uiText,
      border: theme.uiPanelBorder,
      radius: 9,
      hovered: state.hoverHitId === 'hud-pause',
      onTap: actions.onTogglePause,
    });
    drawCanvasIcon(ctx, 'pause', pause.x + 8, pause.y + 8, 16, theme.uiText);

    // 3. Top-Center HUD: one compact pill merging score (+fever streak) and run status.
    const urgent = pill.urgent;
    const fever = pill.fever;
    drawPanel(ctx, pill.x, pill.y, pill.w, pill.h, {
      fill: urgent ? theme.coral : theme.uiPanelBg,
      border: fever ? theme.gold : urgent ? theme.coral : theme.uiPanelBorder,
      lineWidth: fever ? 1.5 : 1,
      radius: 9,
    });

    const midY = pill.y + pill.h / 2 + 0.5;
    const scoreColor = urgent ? '#FFFFFF' : fever ? theme.gold : theme.uiText;
    const streakColor = urgent ? '#FFFFFF' : fever ? theme.gold : theme.coral;
    let lx = hud.leftX;
    ctx.fillStyle = scoreColor;
    ctx.font = `700 14px ${MONO_FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(hud.scoreText, lx, midY, hud.scoreW);
    lx += hud.scoreW;
    if (hud.showStreak) {
      lx += 4;
      drawCanvasIcon(ctx, 'fire', lx, pill.y + (pill.h - hud.iconSize) / 2, hud.iconSize, streakColor);
      lx += hud.iconSize + hud.iconGap;
      ctx.fillStyle = streakColor;
      ctx.font = `700 14px ${MONO_FONT}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(hud.streakText, lx, midY, hud.streakW);
    }

    ctx.fillStyle = theme.uiSurfaceBorder;
    ctx.fillRect(hud.dividerX, pill.y + 9, 1, 14);

    let rx = hud.rightX;
    const statusColor = urgent ? '#FFFFFF' : theme.uiText;
    if (hud.showHeart) {
      drawCanvasIcon(
        ctx,
        'heart',
        rx,
        pill.y + (pill.h - hud.iconSize) / 2,
        hud.iconSize,
        urgent ? '#FFFFFF' : theme.coral,
      );
      rx += hud.iconSize + hud.iconGap;
    }
    ctx.fillStyle = statusColor;
    ctx.font = `700 14px ${MONO_FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(hud.statusText, rx, midY, hud.statusW);

    // 4. Center Question Prompt Board (clears top bar cleanly + clipped 60s progress bar).
    // The merged pill now owns the top-center slot on landscape too, so wide layouts
    // stack the board under the HUD row; only a viewport too short to stack slots it
    // beside the pill in the top row.
    let pW = isWide ? Math.min(360, vp.width - 380) : Math.min(296, vp.width - bands.contentInset * 2);
    let pX = (vp.width - pW) / 2;
    let pH = bands.questionBottom - bands.questionTop;
    let pY = bands.questionTop;
    if (isWide) {
      const stackedY = bands.hudBottom + 8;
      const stackedH = bands.trackTop - stackedY - 8;
      if (stackedH >= 40) {
        pY = stackedY;
        pH = Math.min(48, stackedH);
      } else {
        const sideX = pill.x + pill.w + 12;
        const sideW = hud.rightLimit - sideX;
        if (sideW >= 200) {
          pX = sideX;
          pW = sideW;
          pY = hudY;
          pH = 32;
        }
      }
    }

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
    const qMaxFont = pH < 40 ? 20 : isWide ? 26 : 23;
    const qFontSize = fitFontPx(ctx, qText, MONO_FONT, pW - 24, qMaxFont, 14, 700);
    ctx.fillStyle = theme.promptText;
    ctx.font = `700 ${qFontSize}px ${MONO_FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(qText, pX + pW / 2, pY + pH / 2 - (isTimed ? 1 : 0), pW - 20);
  }

  // 5. No live rival pace strip. A ghost score computed from the challenge target
  // and elapsed time tells a player nothing they can act on mid-run: the rival is
  // not on screen, cannot be checked, and the result is already stated once on the
  // game-over card. The challenge link itself says "same questions" in plain words.

  // 6. Bottom Cue Band — desktop keyboard hint, or a one-wave touch hint for brand-new players.
  const showDesktopCue = state.gameState === GameState.PLAYING && showLaneKeys && vp.isDesktop;
  const showFirstWaveTouchCue =
    state.gameState === GameState.PLAYING &&
    state.progress.totalSolved === 0 &&
    snap.score === 0 &&
    sim.waveId <= 1 &&
    (!showLaneKeys || !vp.isDesktop);
  if (showDesktopCue || showFirstWaveTouchCue) {
    const hintText = showDesktopCue
      ? state.inputDevice === 'wasd'
        ? copy.hintWasd
        : copy.hintArrows
      : copy.hintTouchWave1;
    ctx.save();
    ctx.globalAlpha = showDesktopCue ? 0.72 : 0.78;
    ctx.fillStyle = theme.uiMuted;
    ctx.font = `600 12px ${SANS_FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(hintText, vp.width / 2, bands.cueBaseline, vp.width - bands.contentInset * 2);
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
    ctx.fillText(copy.pausedTitle, vp.width / 2, my + 24);

    drawArcadeButton(ctx, registry, {
      id: 'pause-resume',
      x: mx + 18,
      y: my + 64,
      w: mw - 36,
      h: 44,
      label: copy.resume,
      kbdHint: showLaneKeys && vp.isDesktop ? 'Space' : undefined,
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
      y: my + 116,
      w: mw - 36,
      h: 44,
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
      y: my + 168,
      w: mw - 36,
      h: 44,
      label: copy.mainMenu,
      fill: theme.uiSurfaceBg,
      textColor: theme.uiMuted,
      border: theme.uiSurfaceBorder,
      radius: 9,
      fontSize: 12,
      hovered: state.hoverHitId === 'pause-menu',
      onTap: actions.onExit,
    });
  }
}
