import { Difficulty, PlayMode, SubjectMode, WorldId } from '../../types';
import { Canvas2DLike, DISPLAY_FONT, drawArcadeButton, drawPanel, fitFontPx, HitRegistry, SANS_FONT } from '../canvas-kit/primitives';
import { drawCanvasIcon, type CanvasIconName } from '../canvas-kit/icons';
import { CharacterId, DIFFICULTY_CONFIG } from '../game/constants';
import { renderMenuBackdrop } from '../game/renderer';
import { ArenaTheme, getArenaTheme } from '../game/themes';
import { getShellCopy } from './copy';
import type { ShellDockRenderers, ShellPlatformAdapter, ShellViewState } from './types';

export interface MenuRenderActions {
  onSelectSubject: (subject: SubjectMode) => void;
  onSelectMode: (mode: PlayMode) => void;
  onStartSelected: () => void;
  onTapCube: () => void;
  onAcceptRival: () => void;
  onDismissRival: () => void;
  onSelectDifficulty: (d: Difficulty) => void;
  onSetDockTab: (tab: 'heroes' | 'worlds') => void;
  onToggleDock: () => void;
  onCloseDock: () => void;
  onSelectHero: (charId: CharacterId) => void;
  onSelectWorld: (worldId: WorldId) => void;
  onToggleMute: () => void;
  onToggleLang: () => void;
  onOpenTuning: () => void;
  onOpenNativeModal: (kind: 'mistakes' | 'data' | 'feedback') => void;
  onOpenRankModal: () => void;
  onCloseRankModal: () => void;
  onShareGroupRank: () => void;
}

const MODES: ReadonlyArray<readonly [string, PlayMode, CanvasIconName]> = [
  ['mode-60', PlayMode.QUICK_60, 'timer'],
  ['mode-daily', PlayMode.DAILY_60, 'daily'],
  ['mode-classic', PlayMode.CLASSIC, 'flag'],
];

const DIFFS: ReadonlyArray<readonly [string, Difficulty]> = [
  ['diff-easy', Difficulty.EASY],
  ['diff-normal', Difficulty.NORMAL],
  ['diff-hard', Difficulty.HARD],
  ['diff-devil', Difficulty.DEVIL],
];

const modeColorOf = (mode: PlayMode, t: ArenaTheme) =>
  mode === PlayMode.DAILY_60 ? t.gold : mode === PlayMode.CLASSIC ? t.emerald : t.accent;

export function renderMenuView(
  ctx: Canvas2DLike,
  registry: HitRegistry,
  state: ShellViewState,
  platform: ShellPlatformAdapter,
  actions: MenuRenderActions,
  timeMs: number,
  dockView: ShellDockRenderers | null,
): void {
  const { viewport: vp, lang } = state;
  const theme = getArenaTheme(state.progress.selectedWorld);
  const copy = getShellCopy(lang);
  const now = platform.nowMs();
  const isWide = vp.width >= 760 && vp.width > vp.height;
  const isWechat = platform.platform === 'wechat';
  const isHovered = (id: string) => state.hoverHitId === id;
  const isPressed = (id: string) => state.pressedHitId === id;
  const modeColor = modeColorOf(state.playMode, theme);
  const surf = (x: number, y: number, w: number, h: number, radius: number) =>
    drawPanel(ctx, x, y, w, h, { fill: theme.uiSurfaceBg, border: theme.uiSurfaceBorder, lineWidth: 1, radius });

  renderMenuBackdrop({
    ctx: ctx as unknown as CanvasRenderingContext2D,
    width: vp.width,
    height: vp.height,
    avatar: state.avatar,
    subjectMode: state.subjectMode,
    worldId: state.progress.selectedWorld,
    mood: now < state.menuCheerUntil ? 'happy' : 'waiting',
    timeMs,
    showStage: false,
  });

  // 1. Minimal top utility bar
  const muted = platform.audio.isMuted();
  const barY = vp.safeTop + (isWide ? 10 : 8);
  const iconBtn = (id: string, x: number, icon: CanvasIconName, color: string, onTap: () => void) => {
    const pressed = isPressed(id);
    drawArcadeButton(ctx, registry, {
      id, x, y: barY, w: 36, h: 32, label: '',
      fill: theme.uiPanelBg, textColor: color, border: theme.uiPanelBorder,
      radius: 10, hovered: isHovered(id), pressed, onTap,
    });
    drawCanvasIcon(ctx, icon, x + 9, barY + 7 + (pressed ? 1 : 0), 18, color);
  };

  if (isWechat) {
    let lx = 14;
    if (platform.canShowLeaderboard) {
      const sh = isPressed('top-rank') ? 1 : 0;
      drawPanel(ctx, lx, barY + sh, 84, 32, { fill: theme.uiPanelBg, border: theme.uiPanelBorder, lineWidth: 1.2, radius: 10 });
      if (isHovered('top-rank') && !sh) drawPanel(ctx, lx, barY, 84, 32, { fill: 'rgba(255,255,255,0.06)', radius: 10 });
      drawCanvasIcon(ctx, 'rank', lx + 10, barY + sh + 8.5, 15, theme.gold);
      ctx.fillStyle = theme.gold; ctx.font = `700 12px ${SANS_FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
      ctx.fillText(copy.rankBtn, lx + 31, barY + sh + 16.5, 45);
      registry.add({ id: 'top-rank', x: lx, y: barY, w: 84, h: 32, onTap: actions.onOpenRankModal });
      lx += 92;
    }
    iconBtn('top-mute', lx, muted ? 'speaker-off' : 'speaker-on', muted ? theme.uiMuted : theme.uiText, actions.onToggleMute);
    iconBtn('top-tune', lx + 44, 'tune', theme.uiMuted, actions.onOpenTuning);
  } else {
    const pad = isWide ? 20 : 14;
    const topBtn = (id: string, x: number, w: number, label: string, onTap: () => void, textColor = theme.uiText) =>
      drawArcadeButton(ctx, registry, {
        id, x, y: barY, w, h: 32, label, fill: theme.uiPanelBg, textColor, border: theme.uiPanelBorder,
        radius: 10, fontSize: 12, hovered: isHovered(id), pressed: isPressed(id), onTap,
      });
    iconBtn('top-tune', pad, 'tune', theme.uiMuted, actions.onOpenTuning);
    topBtn('top-mistakes', pad + 44, isWide ? 94 : 70, copy.mistakesBtn, () => actions.onOpenNativeModal('mistakes'));
    let rx = vp.width - pad - 36;
    iconBtn('top-feedback', rx, 'info', theme.uiMuted, () => actions.onOpenNativeModal('feedback'));
    if (platform.allowLangToggle) {
      rx -= 54;
      topBtn('top-lang', rx, 46, copy.langToggle, actions.onToggleLang, theme.accent);
    }
    iconBtn('top-mute', rx - 44, muted ? 'speaker-off' : 'speaker-on', muted ? theme.uiMuted : theme.uiText, actions.onToggleMute);
  }

  // 2. Brand Title & Single-line Stat
  const utilityBottom = Math.max(barY + 32, isWechat ? vp.capsuleBottom : 0);
  const compact = Boolean(state.rivalChallenge) || vp.height < 740;
  const topY = isWide ? 50 : utilityBottom + (compact ? 6 : 12);
  const titleSize = isWide ? 34 : compact ? 24 : 27;
  ctx.fillStyle = theme.uiText;
  ctx.font = `700 ${titleSize}px ${lang === 'en' ? DISPLAY_FONT : SANS_FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText(platform.appTitle(lang), vp.width / 2, topY, vp.width - 32);

  const streakNote = state.progress.dailyStreak > 0 ? ` · ${copy.dailyStreak(state.progress.dailyStreak)}` : '';
  const statLine = `${isWide ? `${copy.tagline} · ` : ''}${copy.bestLabel(state.bestScores[state.subjectMode])}${streakNote}`;
  const statY = topY + (isWide ? 42 : titleSize + 5);
  ctx.fillStyle = theme.uiMuted;
  ctx.font = `500 13px ${SANS_FONT}`;
  ctx.fillText(statLine, vp.width / 2, statY, vp.width - 32);
  const headerBottom = statY + 18;

  // 3. Responsive 2-column desktop workspace vs compact portrait stack
  const dockTop = vp.height - vp.safeBottom - 48 - (isWide ? 16 : 12);
  const hasRival = Boolean(state.rivalChallenge);
  const rivalH = 62, rivalGap = 8;
  const padIn = isWide ? 16 : compact ? 10 : 13;
  const cueH = compact && !isWide ? 15 : 16;
  const gap = isWide ? 12 : compact ? 8 : 10;
  const subH = isWide ? 46 : compact ? 40 : 44;
  const modeH = isWide ? 66 : compact ? 54 : 62;
  const diffH = isWide ? 40 : compact ? 36 : 38;
  const ctaGap = isWide ? 14 : compact ? 10 : 12;
  const ctaH = 48;
  const cardH = padIn * 2 + cueH + subH + modeH + diffH + ctaH + gap * 3 + ctaGap;

  let panelW: number, panelX: number, cursorY: number;
  let stageBounds: { x: number; y: number; w: number; h: number; compact: boolean };

  if (isWide) {
    const wsW = Math.min(820, vp.width - 48);
    const colGap = Math.min(36, Math.max(20, Math.round(wsW * 0.04)));
    panelW = Math.min(436, Math.round((wsW - colGap) * 0.55));
    const leftW = wsW - colGap - panelW, wsX = (vp.width - wsW) / 2;
    const rightH = cardH + (hasRival ? rivalH + rivalGap : 0);
    const availH = Math.max(rightH, dockTop - 16 - (headerBottom + 14));
    const stageH = Math.max(rightH, Math.min(368, availH - 12));
    const wsY = headerBottom + 14 + Math.max(0, (availH - stageH) / 2);
    stageBounds = { x: wsX, y: wsY, w: leftW, h: stageH, compact: false };
    panelX = wsX + leftW + colGap;
    cursorY = wsY + Math.max(0, (stageH - rightH) / 2);
  } else {
    panelW = Math.min(358, vp.width - 24);
    panelX = (vp.width - panelW) / 2;
    const availH = dockTop - 8 - (headerBottom + 6);
    const belowH = cardH + (hasRival ? rivalH + rivalGap : 0);
    const stGap = compact ? 8 : 10;
    const stageH = Math.max(92, Math.min(compact ? 142 : 176, availH - belowH - stGap));
    const stackTop = headerBottom + 6 + Math.max(0, (availH - (stageH + stGap + belowH)) * 0.35);
    stageBounds = { x: panelX, y: stackTop, w: panelW, h: stageH, compact: true };
    cursorY = stackTop + stageH + stGap;
  }

  // 4. Interactive Theme-Reactive 3D Centerpiece + Pixel Hero + World Swatches
  if (dockView) {
    dockView.renderMenu3DStage(ctx, registry, state, stageBounds, { onTapCube: actions.onTapCube, onSelectWorld: actions.onSelectWorld }, timeMs, now);
  } else {
    const fy = stageBounds.y + Math.max(36, stageBounds.h - 28);
    ctx.strokeStyle = theme.floorLine;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(stageBounds.x + stageBounds.w * 0.12, fy);
    ctx.lineTo(stageBounds.x + stageBounds.w * 0.88, fy);
    ctx.stroke();
  }

  // 5. Optional ?ch= Rival Duel Banner
  if (state.rivalChallenge) {
    const ch = state.rivalChallenge;
    drawPanel(ctx, panelX, cursorY, panelW, rivalH, { fill: theme.uiPanelBg, border: theme.gold, lineWidth: 1.5, radius: 14 });
    ctx.fillStyle = theme.gold; ctx.font = `700 12.5px ${SANS_FONT}`; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.fillText(`${copy.rivalBannerTitle} · ${copy.rivalBannerSub(ch.targetScore)}`, panelX + 12, cursorY + 9, panelW - 44);
    drawArcadeButton(ctx, registry, { id: 'rival-dismiss', x: panelX + panelW - 28, y: cursorY + 6, w: 22, h: 22, label: copy.dismiss, fill: theme.uiSurfaceBg, textColor: theme.uiMuted, radius: 6, fontSize: 13, onTap: actions.onDismissRival });
    drawArcadeButton(ctx, registry, { id: 'rival-accept', x: panelX + 12, y: cursorY + 31, w: panelW - 24, h: 25, label: copy.acceptDuel, fill: theme.gold, textColor: '#1A1204', radius: 8, fontSize: 12, hovered: isHovered('rival-accept'), pressed: isPressed('rival-accept'), onTap: actions.onAcceptRival });
    cursorY += rivalH + rivalGap;
  }

  // 6. Guiding-Companion Main Command Card
  drawPanel(ctx, panelX, cursorY, panelW, cardH, { fill: theme.uiPanelBg, border: theme.uiPanelBorder, lineWidth: 1, radius: 18 });
  const ix = panelX + padIn, iw = panelW - padIn * 2;
  let ry = cursorY + padIn;

  // Contextual 1-line Guiding-Companion Micro-Cue
  const cue = state.progress.totalSolved === 0 && state.progress.completedTimedRuns === 0
    ? copy.cueFirstTime
    : state.playMode === PlayMode.QUICK_60 ? copy.cueQuick60
      : state.playMode === PlayMode.DAILY_60 ? copy.cueDaily60
        : copy.cueClassic(DIFFICULTY_CONFIG[state.difficulty].lives);
  const cuePx = fitFontPx(ctx, cue, SANS_FONT, iw - 14, 12, 10, 500);
  ctx.font = `500 ${cuePx}px ${SANS_FONT}`;
  const cueStartX = panelX + (panelW - (Math.min(iw - 14, ctx.measureText(cue).width) + 10)) / 2;
  ctx.fillStyle = modeColor; ctx.beginPath(); ctx.arc(cueStartX + 3, ry + cueH / 2, 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = theme.uiMuted; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(cue, cueStartX + 10, ry + cueH / 2 + 0.5, iw - 14);
  ry += cueH + gap;

  // Row 1: Subject Toggle (sub-math, sub-word)
  surf(ix, ry, iw, subH, 13);
  const segW = (iw - 8) / 2, sh = subH - 8;
  [SubjectMode.MATH, SubjectMode.WORD].forEach((sub, idx) => {
    const active = state.subjectMode === sub, id = sub === SubjectMode.MATH ? 'sub-math' : 'sub-word';
    const sx = ix + 4 + idx * segW, sy = ry + 4;
    if (active) drawPanel(ctx, sx, sy, segW, sh, { fill: `${theme.accent}2E`, border: theme.accent, lineWidth: 1.3, radius: 10 });
    else if (isHovered(id)) drawPanel(ctx, sx, sy, segW, sh, { fill: 'rgba(255,255,255,0.045)', radius: 10 });
    const label = sub === SubjectMode.WORD && state.loadingWordPack ? copy.loadingWord : sub === SubjectMode.MATH ? copy.mathBtn : copy.wordBtn;
    const color = active ? theme.accent : theme.uiMuted, maxW = Math.max(24, segW - 35);
    const fpx = fitFontPx(ctx, label, SANS_FONT, maxW, 14, 10, 700);
    ctx.font = `700 ${fpx}px ${SANS_FONT}`;
    const startX = sx + Math.max(7, (segW - (24 + Math.min(maxW, ctx.measureText(label).width))) / 2);
    drawCanvasIcon(ctx, sub === SubjectMode.MATH ? 'math' : 'word', startX, sy + (sh - 17) / 2, 17, color);
    ctx.fillStyle = color; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText(label, startX + 24, sy + sh / 2 + 0.5, maxW);
    registry.add({ id, x: sx, y: sy, w: segW, h: sh, onTap: () => actions.onSelectSubject(sub) });
  });
  ry += subH + gap;

  // Row 2: Pure Mode Selector (mode-60, mode-daily, mode-classic)
  surf(ix, ry, iw, modeH, 13);
  const tileW = (iw - 18) / 3, tileH = modeH - 8;
  const modeLabels = [copy.sprint60, copy.dailyMode, copy.classicMode];
  MODES.forEach(([id, mode, icon], idx) => {
    const tx = ix + 4 + idx * (tileW + 5), ty = ry + 4;
    const active = state.playMode === mode, color = modeColorOf(mode, theme);
    drawPanel(ctx, tx, ty + (isPressed(id) ? 1 : 0), tileW, tileH, {
      fill: active ? `${color}26` : theme.uiPanelBg,
      border: active ? color : isHovered(id) ? `${color}88` : theme.uiSurfaceBorder,
      lineWidth: active ? 1.6 : 1, radius: 10,
    });
    const tight = tileH < 56, iSz = tight ? 15 : 17, lPx = tight ? 11.5 : 12.5, g = tight ? 6 : 8;
    const stTop = ty + Math.max(4, (tileH - (iSz + g + lPx)) / 2);
    drawCanvasIcon(ctx, icon, tx + (tileW - iSz) / 2, stTop, iSz, active ? color : theme.uiMuted);
    ctx.fillStyle = active ? color : theme.uiText; ctx.font = `700 ${lPx}px ${SANS_FONT}`; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText(modeLabels[idx], tx + tileW / 2, stTop + iSz + g, tileW - 8);
    registry.add({ id, x: tx, y: ty, w: tileW, h: tileH, onTap: () => actions.onSelectMode(mode) });
  });
  ry += modeH + gap;

  // Row 3: Open 4-Pill Difficulty Selector (diff-easy, diff-normal, diff-hard, diff-devil)
  surf(ix, ry, iw, diffH, 12);
  const pillW = (iw - 20) / 4, pillH = diffH - 8;
  DIFFS.forEach(([id, diff], idx) => {
    const px = ix + 4 + idx * (pillW + 4), py = ry + 4, active = state.difficulty === diff;
    if (active) drawPanel(ctx, px, py, pillW, pillH, { fill: `${modeColor}26`, border: modeColor, lineWidth: 1.4, radius: 9 });
    else if (isHovered(id)) drawPanel(ctx, px, py, pillW, pillH, { fill: 'rgba(255,255,255,0.05)', radius: 9 });
    ctx.fillStyle = active ? modeColor : theme.uiMuted;
    ctx.font = `700 ${diffH < 38 ? 12 : 13}px ${SANS_FONT}`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(DIFFICULTY_CONFIG[diff].label[lang], px + pillW / 2, py + pillH / 2 + 0.5, pillW - 6);
    registry.add({ id, x: px, y: py, w: pillW, h: pillH, onTap: () => actions.onSelectDifficulty(diff) });
  });
  ry += diffH + ctaGap;

  // Row 4: Giant Primary Play CTA (start-primary)
  const isDaily = state.playMode === PlayMode.DAILY_60, isClassic = state.playMode === PlayMode.CLASSIC;
  const ctaFill = isDaily ? theme.gold : isClassic ? theme.emerald : theme.accent;
  const ctaDepth = isDaily ? theme.goldDeep : isClassic ? (theme.isLight ? '#047857' : '#059669') : theme.accentDeep;
  const ctaText = isDaily ? '#1A1204' : isClassic ? (theme.isLight ? '#FFFFFF' : '#052E16') : theme.accentText;
  const ctaLabel = isDaily ? copy.startDaily60 : isClassic ? copy.startClassic : copy.startQuick60;
  const showKbd = isWide && !vp.isTouch && state.inputDevice !== 'touch';
  const ctaPressed = isPressed('start-primary');

  drawArcadeButton(ctx, registry, {
    id: 'start-primary', x: ix, y: ry, w: iw, h: ctaH, label: '',
    kbdHint: showKbd ? 'Space' : undefined,
    fill: ctaFill, textColor: ctaText, depthColor: ctaDepth, radius: 13,
    hovered: isHovered('start-primary'), pressed: ctaPressed, onTap: actions.onStartSelected,
  });
  const kbdRes = showKbd ? 56 : 0, maxCtaW = Math.max(60, iw - kbdRes - 48);
  const ctaPx = fitFontPx(ctx, ctaLabel, SANS_FONT, maxCtaW, 16, 13, 700);
  ctx.font = `700 ${ctaPx}px ${SANS_FONT}`;
  const ctaStartX = ix + Math.max(14, (iw - kbdRes - (24 + Math.min(maxCtaW, ctx.measureText(ctaLabel).width))) / 2);
  const ctaMidY = ry + (ctaPressed ? 2 : 0) + ctaH / 2;
  drawCanvasIcon(ctx, 'play', ctaStartX, ctaMidY - 8, 16, ctaText);
  ctx.fillStyle = ctaText; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.fillText(ctaLabel, ctaStartX + 24, ctaMidY + 0.5, maxCtaW);

  // 7. Collapsible Bottom Heroes / Worlds Pixel Dock & optional WeChat Rank Modal
  dockView?.renderHeroWorldDock(ctx, registry, state, panelW, isWide, actions, timeMs);
  if (state.rankModalOpen && platform.canShowLeaderboard) {
    dockView?.renderRankModal(ctx, registry, state, platform, actions);
  }
}
