import { Difficulty, PlayMode, SubjectMode, WorldId } from '../../types';
import { ARCADE_FONT, Canvas2DLike, DISPLAY_FONT, drawArcadeButton, drawPanel, drawRoundRect, fitFontPx, HitRegistry, MONO_FONT } from '../canvas-kit/primitives';
import { drawCanvasIcon, type CanvasIconName } from '../canvas-kit/icons';
import { CharacterId, DIFFICULTY_CONFIG } from '../game/constants';
import { renderMenuBackdrop } from '../game/backdrop';
import { ArenaTheme, getArenaTheme } from '../game/themes';
import { getShellCopy } from './copy';
import type { ShellDockRenderers, ShellPlatformAdapter, ShellViewState } from './types';

declare const __WX_CN_RELEASE__: boolean | undefined;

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
  ['mode-daily', PlayMode.DAILY_60, 'calendar'],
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
  const safeLeft = vp.safeLeft ?? 0;
  const safeRight = vp.safeRight ?? 0;
  const safeWidth = Math.max(200, vp.width - safeLeft - safeRight);
  const centerX = safeLeft + safeWidth / 2;
  // Landscape gets the calmer two-column layout whenever it has real width; short
  // landscape (phone rotated, small window) compresses chrome instead of clipping.
  const isWide = vp.width >= 600 && vp.width > vp.height;
  const shortLandscape = isWide && vp.height < 560;
  const isWechat = platform.platform === 'wechat';
  const isHovered = (id: string) => state.hoverHitId === id;
  const isPressed = (id: string) => state.pressedHitId === id;
  const modeColor = modeColorOf(state.playMode, theme);
  const text = (str: string, x: number, y: number, font: string, color: string, align: 'left' | 'center' = 'center', base: 'top' | 'middle' = 'middle', maxW?: number) => {
    ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = base;
    ctx.fillText(str, x, y, maxW);
  };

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
  const barY = vp.safeTop + (shortLandscape ? 4 : isWide ? 12 : 10);
  const iconBtn = (id: string, x: number, icon: CanvasIconName, color: string, onTap: () => void) => {
    const pressed = isPressed(id);
    const dy = barY + (pressed ? 1 : 0);
    drawPanel(ctx, x, dy, 36, 32, { fill: theme.uiPanelBg, border: theme.uiPanelBorder, lineWidth: 1.4, radius: 10 });
    if (isHovered(id) && !pressed) drawPanel(ctx, x, dy, 36, 32, { fill: 'rgba(255,255,255,0.08)', radius: 10 });
    drawCanvasIcon(ctx, icon, x + 9, barY + 7 + (pressed ? 1 : 0), 18, color);
    // Pad touch target asymmetrically clear into the corner without overlapping neighbours.
    registry.add({ id, x: x - 3, y: barY - 6, w: 42, h: 44, onTap });
  };

  if (isWechat || (typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__)) {
    let lx = 14;
    if (platform.canShowLeaderboard) {
      const sh = isPressed('top-rank') ? 1 : 0;
      drawPanel(ctx, lx, barY + sh, 84, 32, { fill: theme.uiPanelBg, border: theme.uiPanelBorder, lineWidth: 1.2, radius: 10 });
      if (isHovered('top-rank') && !sh) drawPanel(ctx, lx, barY, 84, 32, { fill: 'rgba(255,255,255,0.06)', radius: 10 });
      drawCanvasIcon(ctx, 'rank', lx + 10, barY + sh + 8.5, 15, theme.gold);
      text(copy.rankBtn, lx + 31, barY + sh + 16.5, `700 12px ${ARCADE_FONT}`, theme.gold, 'left', 'middle', 45);
      registry.add({ id: 'top-rank', x: lx, y: barY - 6, w: 84, h: 44, onTap: actions.onOpenRankModal });
      lx += 92;
    }
    iconBtn('top-mute', lx, muted ? 'speaker-off' : 'speaker-on', muted ? theme.uiMuted : theme.uiText, actions.onToggleMute);
    iconBtn('top-tune', lx + 44, 'sliders', theme.uiMuted, actions.onOpenTuning);
  } else {
    const gx = vp.width - safeRight - (isWide ? 20 : 14) - 44, p = isPressed('top-settings') ? 1 : 0;
    drawPanel(ctx, gx, barY + p, 44, 44, { fill: theme.uiPanelBg, border: theme.uiPanelBorder, lineWidth: 1.4, radius: 12 });
    if (isHovered('top-settings') && !p) drawPanel(ctx, gx, barY, 44, 44, { fill: 'rgba(255,255,255,0.08)', radius: 12 });
    drawCanvasIcon(ctx, 'gear', gx + 12, barY + 12 + p, 20, theme.uiText);
    // 48px touch floor on a 44px glyph, kept inside the right safe edge.
    registry.add({ id: 'top-settings', x: gx - 2, y: barY - 2, w: 48, h: 48, onTap: actions.onOpenTuning });
  }

  // 2. Brand Title & Single-line Stat
  const utilityBottom = Math.max(barY + 32, isWechat ? vp.capsuleBottom : 0);
  const hasRival = Boolean(state.rivalChallenge);
  // Four densities: short landscape, roomy (tall phones), snug (<740px tall), tight (snug + rival).
  const compact = !shortLandscape && (hasRival || vp.height < 740);
  const tight = compact && (hasRival || vp.height < 640);
  const topY = shortLandscape
    ? vp.safeTop + 4
    : isWide
      ? Math.max(48, vp.safeTop + 12)
      : utilityBottom + (tight ? 8 : compact ? 12 : 22);
  const titleSize = shortLandscape
    ? Math.max(21, Math.min(30, vp.height * 0.062))
    : isWide
      ? Math.min(40, Math.max(28, vp.height * 0.05))
      : compact ? 25 : 32;
  const appTitleStr = platform.appTitle(lang), titleFont = `700 ${titleSize}px ${DISPLAY_FONT}`;
  const titleMaxW = shortLandscape ? Math.max(120, safeWidth - 140) : Math.max(120, safeWidth - 32);
  text(appTitleStr, centerX, topY + (isWide && !shortLandscape ? 3 : 2), titleFont, theme.isLight ? 'rgba(15,23,42,0.14)' : 'rgba(0,0,0,0.55)', 'center', 'top', titleMaxW);
  text(appTitleStr, centerX, topY, titleFont, theme.uiText, 'center', 'top', titleMaxW);
  const barW = Math.min(112, Math.max(64, titleSize * 2.4));
  ctx.fillStyle = modeColor; ctx.fillRect(centerX - barW / 2, topY + titleSize + 4, barW, 2.5);
  const statY = shortLandscape
    ? topY + titleSize + 8
    : isWide
      ? topY + titleSize + (compact ? 8 : 10)
      : topY + titleSize + (compact ? 11 : 13);
  text(`${isWide && !shortLandscape ? `${copy.tagline} · ` : ''}${copy.bestLabel(state.bestScores[state.subjectMode])}${state.progress.dailyStreak > 0 ? ` · ${copy.dailyStreak(state.progress.dailyStreak)}` : ''}`, centerX, statY, `500 12px ${MONO_FONT}`, theme.uiMuted, 'center', 'top', titleMaxW);
  const headerBottom = statY + (shortLandscape ? 11 : 18);

  // 3. Spacing scale (4px rhythm) + responsive 2-column landscape vs portrait stack
  const dockGap = isWide ? 16 : 12;
  const dockTop = vp.height - vp.safeBottom - 48 - dockGap;
  const rivalH = 62, rivalGap = tight ? 10 : 12;
  const padIn = shortLandscape ? 10 : isWide ? 22 : tight ? 14 : compact ? 16 : 18;
  const gap = shortLandscape ? 4 : isWide ? 14 : tight ? 10 : compact ? 12 : 14;
  const ctaGap = shortLandscape ? 4 : isWide ? 18 : tight ? 12 : compact ? 16 : 18;
  const cueH = shortLandscape ? 12 : tight ? 16 : 18;
  const subH = shortLandscape ? 48 : 48;
  const modeH = shortLandscape ? 50 : isWide ? 70 : tight ? 58 : compact ? 60 : 66;
  const diffH = shortLandscape ? 48 : 48;
  const ctaH = shortLandscape ? 48 : isWide || !compact ? 52 : 48;
  const cardH = padIn * 2 + cueH + subH + modeH + diffH + ctaH + gap * 3 + ctaGap;

  let panelW: number, panelX: number, cursorY: number;
  let stageBounds: { x: number; y: number; w: number; h: number; compact: boolean };

  if (shortLandscape) {
    // Phone landscape / short small window: one compact header row, two columns,
    // every row >= 48 px, everything above the bottom dock.
    const wsW = Math.min(840, Math.max(320, safeWidth - 32));
    const wsX = safeLeft + (safeWidth - wsW) / 2;
    const colGap = Math.min(32, Math.max(20, Math.round(wsW * 0.045)));
    panelW = Math.min(440, Math.round((wsW - colGap) * 0.52));
    const leftW = wsW - colGap - panelW;
    const top = headerBottom + 4;
    const availH = Math.max(cardH, dockTop - 6 - top);
    const rightH = cardH;
    stageBounds = { x: wsX, y: top, w: leftW, h: availH, compact: true };
    panelX = wsX + leftW + colGap;
    cursorY = top + Math.max(0, (availH - rightH) / 2);
  } else if (isWide) {
    const wsW = Math.min(840, Math.max(320, safeWidth - 32));
    const wsX = safeLeft + (safeWidth - wsW) / 2;
    const colGap = Math.min(44, Math.max(24, Math.round(wsW * 0.05)));
    panelW = Math.min(440, Math.round((wsW - colGap) * 0.55));
    const leftW = wsW - colGap - panelW;
    const rightH = cardH + (hasRival ? rivalH + rivalGap : 0);
    const availH = Math.max(rightH, dockTop - 20 - (headerBottom + 20));
    const stageH = Math.max(rightH, Math.min(380, availH - 12));
    const wsY = headerBottom + 20 + Math.max(0, (availH - stageH) / 2);
    stageBounds = { x: wsX, y: wsY, w: leftW, h: stageH, compact: false };
    panelX = wsX + leftW + colGap;
    cursorY = wsY + Math.max(0, (stageH - rightH) / 2);
  } else {
    panelW = Math.min(366, Math.max(240, safeWidth - 24));
    panelX = safeLeft + (safeWidth - panelW) / 2;
    const headGap = tight ? 4 : compact ? 8 : 12;
    const stGap = tight ? 10 : compact ? 14 : 20;
    const availH = dockTop - (tight ? 10 : 16) - (headerBottom + headGap);
    const belowH = cardH + (hasRival ? rivalH + rivalGap : 0);
    // The stage takes the free height minus a calm reserve, capped where the hero stops gaining.
    const free = availH - belowH - stGap;
    const stageH = Math.max(84, Math.min(232, free - Math.min(56, free * 0.3)));
    // Spare height splits 2:3 above the stage and below the card so the stack floats calmly.
    const stackTop = headerBottom + headGap + Math.max(0, (availH - (stageH + stGap + belowH)) * 0.4);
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

  // 5. Optional ?ch= Rival Duel Banner (short landscape floats it over the stage
  // column so the 48px command rows still fit above the dock)
  if (state.rivalChallenge) {
    const ch = state.rivalChallenge;
    const rivalX = shortLandscape ? stageBounds.x : panelX;
    const rivalW = shortLandscape ? stageBounds.w : panelW;
    const rivalY = shortLandscape ? stageBounds.y : cursorY;
    drawPanel(ctx, rivalX, rivalY, rivalW, rivalH, { fill: theme.uiPanelBg, border: theme.gold, lineWidth: 1.5, radius: 16 });
    text(`${copy.rivalBannerTitle} · ${copy.rivalBannerSub(ch.targetScore)}`, rivalX + 14, rivalY + 9, `700 12.5px ${ARCADE_FONT}`, theme.gold, 'left', 'top', rivalW - 48);
    drawArcadeButton(ctx, registry, { id: 'rival-dismiss', x: rivalX + rivalW - 30, y: rivalY + 6, w: 22, h: 22, label: copy.dismiss, fill: theme.uiSurfaceBg, textColor: theme.uiMuted, radius: 6, fontSize: 13, onTap: actions.onDismissRival });
    drawArcadeButton(ctx, registry, { id: 'rival-accept', x: rivalX + 14, y: rivalY + 31, w: rivalW - 28, h: 25, label: copy.acceptDuel, fill: theme.gold, textColor: '#1A1204', radius: 8, fontSize: 12, hovered: isHovered('rival-accept'), pressed: isPressed('rival-accept'), onTap: actions.onAcceptRival });
    if (!shortLandscape) cursorY += rivalH + rivalGap;
  }

  // 6. Guiding-Companion Main Command Card: one card, borderless tracks, one bordered selection per row.
  drawPanel(ctx, panelX, cursorY, panelW, cardH, { fill: theme.uiPanelBg, border: theme.uiPanelBorder, lineWidth: 1, radius: 22 });
  const ix = panelX + padIn, iw = panelW - padIn * 2;
  let ry = cursorY + padIn;
  const thumb = (x: number, y: number, w: number, h: number, color: string, r: number) => {
    drawPanel(ctx, x, y + 2, w, h, { fill: `${color}52`, radius: r });
    drawPanel(ctx, x, y, w, h, { fill: `${color}22`, border: `${color}D9`, lineWidth: 1.4, radius: r });
  };

  // Contextual 1-line Guiding-Companion Micro-Cue
  const cue = state.progress.totalSolved === 0 && state.progress.completedTimedRuns === 0
    ? copy.cueFirstTime
    : state.playMode === PlayMode.QUICK_60 ? (isWechat ? copy.cueQuick60Wechat : copy.cueQuick60)
      : state.playMode === PlayMode.DAILY_60 ? copy.cueDaily60
        : copy.cueClassic(DIFFICULTY_CONFIG[state.difficulty].lives);
  const cuePx = fitFontPx(ctx, cue, MONO_FONT, iw - 14, 12, 10, 500);
  ctx.font = `500 ${cuePx}px ${MONO_FONT}`;
  const cueStartX = panelX + (panelW - (Math.min(iw - 14, ctx.measureText(cue).width) + 12)) / 2;
  ctx.fillStyle = modeColor; ctx.beginPath(); ctx.arc(cueStartX + 3, ry + cueH / 2, 3, 0, Math.PI * 2); ctx.fill();
  text(cue, cueStartX + 12, ry + cueH / 2 + 0.5, ctx.font, theme.uiMuted, 'left', 'middle', iw - 14);
  ry += cueH + gap;

  // Row 1: Subject segmented control (sub-math, sub-word)
  drawPanel(ctx, ix, ry, iw, subH, { fill: theme.uiSurfaceBg, radius: 14 });
  const segW = (iw - 8) / 2, sh = subH - 8;
  [SubjectMode.MATH, SubjectMode.WORD].forEach((sub, idx) => {
    const active = state.subjectMode === sub, id = sub === SubjectMode.MATH ? 'sub-math' : 'sub-word';
    const sx = ix + 4 + idx * segW, sy = ry + 4;
    if (active) thumb(sx, sy, segW, sh, theme.accent, 10);
    else if (isHovered(id)) drawPanel(ctx, sx, sy, segW, sh, { fill: 'rgba(127,127,127,0.08)', radius: 10 });
    const label = sub === SubjectMode.WORD && state.loadingWordPack ? copy.loadingWord : sub === SubjectMode.MATH ? copy.mathBtn : copy.wordBtn;
    const color = active ? theme.accent : theme.uiMuted, maxW = Math.max(24, segW - 38);
    const fpx = fitFontPx(ctx, label, ARCADE_FONT, maxW, 14, 10, 700);
    ctx.font = `700 ${fpx}px ${ARCADE_FONT}`;
    const iSz = 18, startX = sx + Math.max(8, (segW - (iSz + 8 + Math.min(maxW, ctx.measureText(label).width))) / 2);
    drawCanvasIcon(ctx, sub === SubjectMode.MATH ? 'math' : 'word', startX, sy + (sh - iSz) / 2, iSz, color);
    text(label, startX + iSz + 8, sy + sh / 2 + 0.5, ctx.font, color, 'left', 'middle', maxW);
    registry.add({ id, x: sx, y: ry, w: segW, h: subH, onTap: () => actions.onSelectSubject(sub) });
  });
  ry += subH + gap;

  // Row 2: Mode tiles sit straight on the card (mode-60, mode-daily, mode-classic)
  const tileGap = 8, tileW = (iw - tileGap * 2) / 3;
  const modeLabels = [copy.sprint60, copy.dailyMode, copy.classicMode];
  MODES.forEach(([id, mode, icon], idx) => {
    const tx = ix + idx * (tileW + tileGap), ty = ry + (isPressed(id) ? 1 : 0);
    const active = state.playMode === mode, color = modeColorOf(mode, theme);
    if (active) thumb(tx, ty, tileW, modeH, color, 14);
    else drawPanel(ctx, tx, ty, tileW, modeH, { fill: theme.uiSurfaceBg, border: isHovered(id) ? `${color}66` : undefined, lineWidth: 1, radius: 14 });
    const iSz = modeH < 62 ? 17 : 19, lPx = 12, g = modeH < 62 ? 6 : 8;
    const stTop = ty + (modeH - (iSz + g + lPx)) / 2;
    drawCanvasIcon(ctx, icon, tx + (tileW - iSz) / 2, stTop, iSz, active ? color : theme.uiMuted);
    text(modeLabels[idx], tx + tileW / 2, stTop + iSz + g, `700 ${lPx}px ${ARCADE_FONT}`, active ? color : theme.uiText, 'center', 'top', tileW - 10);
    registry.add({ id, x: tx, y: ry, w: tileW, h: modeH, onTap: () => actions.onSelectMode(mode) });
  });
  ry += modeH + gap;

  // Row 3: Difficulty segmented control (diff-easy, diff-normal, diff-hard, diff-devil)
  drawPanel(ctx, ix, ry, iw, diffH, { fill: theme.uiSurfaceBg, radius: 13 });
  const pillW = (iw - 8) / 4, pillH = diffH - 8;
  DIFFS.forEach(([id, diff], idx) => {
    const px = ix + 4 + idx * pillW, py = ry + 4, active = state.difficulty === diff;
    if (active) thumb(px, py, pillW, pillH, modeColor, 9);
    else if (isHovered(id)) drawPanel(ctx, px, py, pillW, pillH, { fill: 'rgba(127,127,127,0.08)', radius: 9 });
    text(DIFFICULTY_CONFIG[diff].label[lang], px + pillW / 2, py + pillH / 2 + 0.5, `700 12px ${ARCADE_FONT}`, active ? modeColor : theme.uiMuted, 'center', 'middle', pillW - 8);
    registry.add({ id, x: px, y: ry, w: pillW, h: diffH, onTap: () => actions.onSelectDifficulty(diff) });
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
    fill: ctaFill, textColor: ctaText, depthColor: ctaDepth, radius: 15,
    hovered: isHovered('start-primary'), pressed: ctaPressed, onTap: actions.onStartSelected,
  });
  const sp = ((timeMs / 1000) % 3.4) / 0.85, sx = ix - 48 + sp * (iw + 96);
  if (sp < 1 && ctx.clip) {
    ctx.save(); drawRoundRect(ctx, ix, ry + (ctaPressed ? 2 : 0), iw, ctaH, 15); ctx.clip();
    ctx.fillStyle = 'rgba(255,255,255,.26)'; ctx.beginPath();
    ctx.moveTo(sx, ry); ctx.lineTo(sx + 32, ry); ctx.lineTo(sx + 8, ry + ctaH); ctx.lineTo(sx - 24, ry + ctaH);
    ctx.fill(); ctx.restore();
  }
  const kbdRes = showKbd ? 56 : 0, maxCtaW = Math.max(60, iw - kbdRes - 52);
  const ctaPx = fitFontPx(ctx, ctaLabel, ARCADE_FONT, maxCtaW, 17, 13, 700);
  ctx.font = `700 ${ctaPx}px ${ARCADE_FONT}`;
  const ctaStartX = ix + Math.max(14, (iw - kbdRes - (26 + Math.min(maxCtaW, ctx.measureText(ctaLabel).width))) / 2);
  const ctaMidY = ry + (ctaPressed ? 2 : 0) + ctaH / 2;
  drawCanvasIcon(ctx, 'play', ctaStartX - 1, ctaMidY - 9, 18, ctaText);
  text(ctaLabel, ctaStartX + 26, ctaMidY + 0.5, ctx.font, ctaText, 'left', 'middle', maxCtaW);

  // 7. Collapsible Bottom Heroes / Worlds Pixel Dock & optional WeChat Rank Modal
  dockView?.renderHeroWorldDock(ctx, registry, state, panelW, isWide, actions, timeMs);
  if (state.rankModalOpen && platform.canShowLeaderboard) {
    dockView?.renderRankModal(ctx, registry, state, platform, actions);
  }
}
