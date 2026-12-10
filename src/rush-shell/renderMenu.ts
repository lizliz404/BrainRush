import { Difficulty, PlayMode, SubjectMode, WorldId } from '../../types';
import {
  Canvas2DLike,
  DISPLAY_FONT,
  drawArcadeButton,
  drawPanel,
  drawRoundRect,
  fitFontPx,
  HitRegistry,
  SANS_FONT,
} from '../canvas-kit/primitives';
import { drawCanvasIcon, type CanvasIconName } from '../canvas-kit/icons';
import { CharacterId, DIFFICULTY_CONFIG } from '../game/constants';
import { renderMenuBackdrop } from '../game/renderer';
import { ArenaTheme, getArenaTheme } from '../game/themes';
import { getShellCopy, ShellCopy } from './copy';
import type { ShellDockRenderers, ShellPlatformAdapter, ShellViewState } from './types';

export interface MenuRenderActions {
  onSelectSubject: (subject: SubjectMode) => void;
  onStartMode: (mode: PlayMode) => void;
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

function drawSubjectToggle(
  ctx: Canvas2DLike,
  registry: HitRegistry,
  state: ShellViewState,
  copy: ShellCopy,
  theme: ArenaTheme,
  x: number,
  y: number,
  w: number,
  h: number,
  actions: Pick<MenuRenderActions, 'onSelectSubject'>,
): void {
  drawPanel(ctx, x, y, w, h, {
    fill: theme.uiSurfaceBg,
    border: theme.uiSurfaceBorder,
    lineWidth: 1,
    radius: 14,
  });
  const pad = 4;
  const segW = (w - pad * 2) / 2;
  const subjects = [SubjectMode.MATH, SubjectMode.WORD];
  subjects.forEach((subject, idx) => {
    const active = state.subjectMode === subject;
    const id = subject === SubjectMode.MATH ? 'sub-math' : 'sub-word';
    const sx = x + pad + idx * segW;
    const sy = y + pad;
    const sh = h - pad * 2;
    if (active) {
      drawPanel(ctx, sx, sy, segW, sh, {
        fill: `${theme.accent}2E`,
        border: theme.accent,
        lineWidth: 1.3,
        radius: 11,
      });
    } else if (state.hoverHitId === id) {
      drawPanel(ctx, sx, sy, segW, sh, {
        fill: 'rgba(255,255,255,0.045)',
        radius: 11,
      });
    }

    const rawLabel = subject === SubjectMode.MATH ? copy.mathBtn : copy.wordBtn;
    const label = subject === SubjectMode.WORD && state.loadingWordPack ? copy.loadingWord : rawLabel;
    const color = active ? theme.accent : theme.uiMuted;
    const icon = subject === SubjectMode.MATH ? 'math' : 'word';
    const iconSize = 18;
    const maxTextW = Math.max(24, segW - iconSize - 20);
    const fontSize = fitFontPx(ctx, label, SANS_FONT, maxTextW, 14, 10, 700);
    ctx.font = `700 ${fontSize}px ${SANS_FONT}`;
    const textW = Math.min(maxTextW, ctx.measureText(label).width);
    const totalW = iconSize + 7 + textW;
    const startX = sx + Math.max(7, (segW - totalW) / 2);
    drawCanvasIcon(ctx, icon, startX, sy + (sh - iconSize) / 2, iconSize, color);
    ctx.fillStyle = color;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, startX + iconSize + 7, sy + sh / 2 + 0.5, maxTextW);

    registry.add({ id, x: sx, y: sy, w: segW, h: sh, onTap: () => actions.onSelectSubject(subject) });
  });
}

function drawModeGroup(
  ctx: Canvas2DLike,
  registry: HitRegistry,
  state: ShellViewState,
  copy: ShellCopy,
  theme: ArenaTheme,
  x: number,
  y: number,
  w: number,
  h: number,
  actions: Pick<MenuRenderActions, 'onStartMode'>,
): void {
  drawPanel(ctx, x, y, w, h, {
    fill: theme.uiSurfaceBg,
    border: theme.uiSurfaceBorder,
    lineWidth: 1,
    radius: 14,
  });
  const pad = 5;
  const gap = 5;
  const tileW = (w - pad * 2 - gap * 2) / 3;
  const tileH = h - pad * 2;
  const modes: Array<[string, PlayMode, CanvasIconName, string, string]> = [
    ['start-60', PlayMode.QUICK_60, 'timer', copy.sprint60, theme.accent],
    ['start-daily', PlayMode.DAILY_60, 'daily', copy.dailyMode, theme.gold],
    ['start-classic', PlayMode.CLASSIC, 'flag', copy.classicMode, theme.uiMuted],
  ];

  modes.forEach(([id, mode, icon, label, color], idx) => {
    const tx = x + pad + idx * (tileW + gap);
    const ty = y + pad;
    const hovered = state.hoverHitId === id;
    const pressed = state.pressedHitId === id;
    drawPanel(ctx, tx, ty + (pressed ? 1 : 0), tileW, tileH, {
      fill: idx === 0 ? `${theme.accent}18` : theme.uiPanelBg,
      border: idx === 0 || hovered ? theme.accent : theme.uiSurfaceBorder,
      lineWidth: idx === 0 ? 1.4 : 1,
      radius: 11,
    });

    // Icon above one label, centred as a pair: the tile states the choice and
    // nothing else. The old 9px sub-copy was unreadable at 390px.
    const compact = tileH < 64;
    const iconSize = compact ? 16 : 18;
    const labelPx = compact ? 12 : 13;
    const stackH = iconSize + 12 + labelPx;
    const stackTop = ty + Math.max(6, (tileH - stackH) / 2);
    drawCanvasIcon(ctx, icon, tx + (tileW - iconSize) / 2, stackTop, iconSize, color);

    ctx.fillStyle = idx === 0 ? theme.accent : theme.uiText;
    ctx.font = `700 ${labelPx}px ${SANS_FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(label, tx + tileW / 2, stackTop + iconSize + 10, tileW - 10);

    registry.add({ id, x: tx, y: ty, w: tileW, h: tileH, onTap: () => actions.onStartMode(mode) });
  });
}

function drawDifficultyRoller(
  ctx: Canvas2DLike,
  registry: HitRegistry,
  state: ShellViewState,
  theme: ArenaTheme,
  x: number,
  y: number,
  w: number,
  h: number,
  onSelectDifficulty: (d: Difficulty) => void,
): void {
  const diffs = [Difficulty.EASY, Difficulty.NORMAL, Difficulty.HARD, Difficulty.DEVIL];
  const maxIndex = diffs.length - 1;
  const activeIndex = Math.max(0, diffs.indexOf(state.difficulty));
  const drag = state.difficultyDrag;
  const position = drag ? drag.position : activeIndex;
  const selectedIndex = Math.max(0, Math.min(maxIndex, Math.round(position)));
  const centerX = x + w / 2;
  const centerY = y + h / 2;
  const spacing = Math.min(74, (w - 28) / 3);
  const windowW = Math.min(98, w * 0.32);
  const pressed = state.pressedHitId === 'diff-roller';
  const hovered = state.hoverHitId === 'diff-roller';

  drawPanel(ctx, x, y, w, h, {
    fill: theme.uiSurfaceBg,
    border: hovered || pressed ? theme.accent : theme.uiSurfaceBorder,
    lineWidth: pressed ? 1.5 : 1,
    radius: 13,
  });
  drawPanel(ctx, centerX - windowW / 2, y + 4, windowW, h - 8, {
    fill: `${theme.accent}24`,
    border: `${theme.accent}66`,
    lineWidth: 1,
    radius: 10,
  });

  ctx.save();
  drawRoundRect(ctx, x + 1, y + 1, w - 2, h - 2, 12);
  ctx.clip();
  diffs.forEach((d, idx) => {
    const dist = Math.abs(idx - position);
    const labelX = centerX + (idx - position) * spacing;
    const active = idx === selectedIndex;
    // Neighbours fade out with distance and the far end of the roller is not
    // drawn at all: a half-cut label at the clip edge reads as a rendering bug
    // rather than as "there is one more level to the right".
    const fade = 1 - dist * 0.62;
    if (fade <= 0.02) return;
    ctx.globalAlpha = Math.min(1, fade);
    ctx.fillStyle = active ? theme.accent : theme.uiMuted;
    ctx.font = `700 ${active ? (h < 44 ? 11 : 13) : 10}px ${SANS_FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(DIFFICULTY_CONFIG[d].label[state.lang], labelX, centerY - 1, windowW - 14);
  });
  // A one-glyph nudge on each side, only when a neighbour exists: the far end
  // of the roller is not drawn (a cut label reads as a bug), so this keeps the
  // hidden levels discoverable without adding a caption.
  ctx.fillStyle = theme.uiMuted;
  ctx.font = `600 14px ${SANS_FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.globalAlpha = 0.55;
  if (selectedIndex > 0) ctx.fillText('‹', x + 9, centerY);
  if (selectedIndex < maxIndex) ctx.fillText('›', x + w - 9, centerY);
  ctx.globalAlpha = 1;
  ctx.restore();

  ctx.save();
  ctx.strokeStyle = theme.accent;
  ctx.lineWidth = 1.2;
  drawRoundRect(ctx, centerX - windowW / 2, y + 4, windowW, h - 8, 10);
  ctx.stroke();
  ctx.restore();

  const clampIndex = (v: number) => Math.max(0, Math.min(maxIndex, v));
  registry.add({
    id: 'diff-roller', x, y, w, h,
    onTap: () => {},
    onPress: (px) => {
      state.difficultyDrag = { startX: px, startIndex: activeIndex, position: activeIndex };
    },
    onDrag: (px) => {
      const activeDrag = state.difficultyDrag;
      if (!activeDrag) return;
      activeDrag.position = clampIndex(activeDrag.startIndex - (px - activeDrag.startX) / spacing);
      onSelectDifficulty(diffs[clampIndex(Math.round(activeDrag.position))]);
    },
    onRelease: (px) => {
      const activeDrag = state.difficultyDrag;
      if (!activeDrag) return;
      const tapIndex = clampIndex(Math.round(activeDrag.startIndex + (px - centerX) / spacing));
      const nextIndex = Math.abs(px - activeDrag.startX) < 8
        ? tapIndex
        : clampIndex(Math.round(activeDrag.position));
      onSelectDifficulty(diffs[nextIndex]);
      state.difficultyDrag = null;
    },
  });
}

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
  const isWide = vp.width >= 760 && vp.width > vp.height;
  const isHovered = (id: string) => state.hoverHitId === id;
  const isPressed = (id: string) => state.pressedHitId === id;

  const isPortrait = vp.height > vp.width;
  const stageFloorRatio = isPortrait ? 0.69 : 0.775;
  const backdropFloorRatio = isPortrait ? 0.635 : 0.775;
  const sceneHeight = vp.height * (stageFloorRatio / backdropFloorRatio);
  renderMenuBackdrop({
    ctx: ctx as unknown as CanvasRenderingContext2D,
    width: vp.width,
    height: sceneHeight,
    avatar: state.avatar,
    subjectMode: state.subjectMode,
    worldId: state.progress.selectedWorld,
    mood: platform.nowMs() < state.menuCheerUntil ? 'happy' : 'waiting',
    timeMs,
  });

  // 1. Minimal top utility bar (calm, breathable spacing; zero Hub chrome overlap)
  const isWechat = platform.platform === 'wechat';
  const audioMuted = platform.audio.isMuted();
  const barY = vp.safeTop + (isWide ? 10 : 8);
  const smallIconButton = (id: string, x: number, icon: CanvasIconName, color: string, onTap: () => void) => {
    const pressed = isPressed(id);
    drawArcadeButton(ctx, registry, {
      id, x, y: barY, w: 36, h: 32, label: '',
      fill: theme.uiPanelBg,
      textColor: color,
      border: theme.uiPanelBorder,
      radius: 10,
      hovered: isHovered(id),
      pressed,
      onTap,
    });
    drawCanvasIcon(ctx, icon, x + 9, barY + 7 + (pressed ? 1 : 0), 18, color);
  };
  if (isWechat) {
    let lx = 14;
    if (platform.canShowLeaderboard) {
      const rankPressed = isPressed('top-rank');
      const rankShift = rankPressed ? 1 : 0;
      drawPanel(ctx, lx, barY + rankShift, 84, 32, {
        fill: theme.uiPanelBg,
        border: theme.uiPanelBorder,
        lineWidth: 1.2,
        radius: 10,
      });
      if (isHovered('top-rank') && !rankPressed) {
        drawPanel(ctx, lx, barY + rankShift, 84, 32, { fill: 'rgba(255,255,255,0.06)', radius: 10 });
      }
      drawCanvasIcon(ctx, 'rank', lx + 10, barY + rankShift + 8.5, 15, theme.gold);
      ctx.fillStyle = theme.gold;
      ctx.font = `700 12px ${SANS_FONT}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(copy.rankBtn, lx + 31, barY + rankShift + 16.5, 45);
      registry.add({ id: 'top-rank', x: lx, y: barY, w: 84, h: 32, onTap: actions.onOpenRankModal });
      lx += 92;
    }
    smallIconButton('top-mute', lx, audioMuted ? 'speaker-off' : 'speaker-on', audioMuted ? theme.uiMuted : theme.uiText, actions.onToggleMute);
    lx += 44;
    smallIconButton('top-tune', lx, 'tune', theme.uiMuted, actions.onOpenTuning);
  } else {
    const pad = isWide ? 20 : 14;
    const totalMistakes =
      state.mistakeBook[SubjectMode.MATH].length + state.mistakeBook[SubjectMode.WORD].length;
    const topButton = (
      id: string,
      x: number,
      w: number,
      label: string,
      onTap: () => void,
      opts: Partial<{ fill: string; textColor: string; border: string }> = {},
    ) => drawArcadeButton(ctx, registry, {
      id, x, y: barY, w, h: 32, label,
      fill: theme.uiPanelBg,
      textColor: theme.uiText,
      border: theme.uiPanelBorder,
      radius: 10,
      fontSize: 12,
      hovered: isHovered(id),
      pressed: isPressed(id),
      onTap,
      ...opts,
    });
    let lx = pad;
    const tuneW = isWide ? 62 : 52;
    topButton('top-tune', lx, tuneW, copy.tuneBtn, actions.onOpenTuning);
    lx += tuneW + 8;

    const mW = isWide ? 94 : totalMistakes > 0 ? 74 : 62;
    topButton('top-mistakes', lx, mW, copy.mistakesBtn(totalMistakes), () => actions.onOpenNativeModal('mistakes'), {
      fill: totalMistakes > 0 ? `${theme.gold}28` : theme.uiPanelBg,
      textColor: totalMistakes > 0 ? theme.gold : theme.uiText,
      border: totalMistakes > 0 ? theme.gold : theme.uiPanelBorder,
    });

    let rx = vp.width - pad;
    const infoW = isWide ? 56 : 48;
    rx -= infoW;
    topButton('top-feedback', rx, infoW, copy.feedbackBtn, () => actions.onOpenNativeModal('feedback'), {
      textColor: theme.uiMuted,
    });
    rx -= 8;

    if (platform.allowLangToggle) {
      rx -= 46;
      topButton('top-lang', rx, 46, copy.langToggle, actions.onToggleLang, { textColor: theme.accent });
      rx -= 8;
    }

    rx -= 36;
    smallIconButton('top-mute', rx, audioMuted ? 'speaker-off' : 'speaker-on', audioMuted ? theme.uiMuted : theme.uiText, actions.onToggleMute);
  }

  // 2. Brand Title & Single-line Stat (zero subtitle clutter on mobile)
  const utilityBottom = barY + 32;
  const topY = isWide ? 56 : utilityBottom + 24;
  const titleSize = isWide ? 36 : 28;
  ctx.fillStyle = theme.uiText;
  ctx.font = `700 ${titleSize}px ${lang === 'en' ? DISPLAY_FONT : SANS_FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText(platform.appTitle(lang), vp.width / 2, topY, vp.width - 32);

  const streakNote =
    state.progress.dailyStreak > 0 ? ` · ${copy.dailyStreak(state.progress.dailyStreak)}` : '';
  const statLine = isWide
    ? `${copy.tagline} · ${copy.bestLabel(state.bestScores[state.subjectMode])}${streakNote}`
    : `${copy.bestLabel(state.bestScores[state.subjectMode])}${streakNote}`;
  ctx.fillStyle = theme.uiMuted;
  ctx.font = `500 13px ${SANS_FONT}`;
  ctx.fillText(statLine, vp.width / 2, topY + (isWide ? 44 : 36), vp.width - 32);

  const panelW = isWide ? Math.min(440, vp.width - 48) : Math.min(356, vp.width - 28);
  const panelX = (vp.width - panelW) / 2;
  const compactCard = Boolean(state.rivalChallenge) || vp.height < 700;
  const padIn = compactCard ? 12 : 18;
  const sectionGap = compactCard ? 12 : 20;
  const subH = compactCard ? 46 : 56;
  const modeH = compactCard ? 62 : 76;
  const hintH = 16;
  const diffH = compactCard ? 44 : 50;
  const cardH = padIn + subH + sectionGap + modeH + sectionGap + hintH + 8 + diffH + padIn;
  const naturalCardY = topY + (isWide ? 74 : 76);
  let cursorY = naturalCardY;

  // 3. Incoming ?ch= Rival Duel Banner
  if (state.rivalChallenge) {
    const ch = state.rivalChallenge;
    drawPanel(ctx, panelX, cursorY, panelW, 66, {
      fill: theme.uiPanelBg,
      border: theme.gold,
      lineWidth: 1.5,
      radius: 14,
    });
    ctx.fillStyle = theme.gold;
    ctx.font = `700 13px ${SANS_FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(
      `${copy.rivalBannerTitle} · ${copy.rivalBannerSub(ch.targetScore, ch.targetAccuracy)}`,
      panelX + 14,
      cursorY + 10,
      panelW - 46,
    );
    drawArcadeButton(ctx, registry, {
      id: 'rival-dismiss',
      x: panelX + panelW - 30,
      y: cursorY + 7,
      w: 22,
      h: 22,
      label: copy.dismiss,
      fill: theme.uiSurfaceBg,
      textColor: theme.uiMuted,
      radius: 6,
      fontSize: 13,
      onTap: actions.onDismissRival,
    });
    drawArcadeButton(ctx, registry, {
      id: 'rival-accept',
      x: panelX + 14,
      y: cursorY + 34,
      w: panelW - 28,
      h: 26,
      label: copy.acceptDuel,
      fill: theme.gold,
      textColor: '#1A1204',
      radius: 8,
      fontSize: 12,
      hovered: isHovered('rival-accept'),
      pressed: isPressed('rival-accept'),
      onTap: actions.onAcceptRival,
    });
    cursorY += 78;
  }

  // 4. Clean Main Command Card (grouped sections, generous padding, zero sample-text noise)
  drawPanel(ctx, panelX, cursorY, panelW, cardH, {
    fill: theme.uiPanelBg,
    border: theme.uiPanelBorder,
    lineWidth: 1,
    radius: 18,
  });

  // No section labels: three grouped controls state their own choice. The one
  // gray line left on the card is the lives count, because lives are the
  // difference between difficulties and you cannot see them after you start.
  const innerX = panelX + padIn;
  const innerW = panelW - padIn * 2;
  const subY = cursorY + padIn;
  drawSubjectToggle(ctx, registry, state, copy, theme, innerX, subY, innerW, subH, actions);

  const modeY = subY + subH + sectionGap;
  drawModeGroup(ctx, registry, state, copy, theme, innerX, modeY, innerW, modeH, actions);

  const hintY = modeY + modeH + sectionGap;
  ctx.fillStyle = theme.uiMuted;
  ctx.font = `500 12px ${SANS_FONT}`;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText(copy.difficultyLives(DIFFICULTY_CONFIG[state.difficulty].lives), innerX + innerW, hintY + hintH / 2);
  const diffY = hintY + hintH + 8;
  drawDifficultyRoller(ctx, registry, state, theme, innerX, diffY, innerW, diffH, actions.onSelectDifficulty);

  // 5. Collapsible Bottom Heroes / Worlds Pixel Dock (compact bar by default; drawer on tap).
  // The dock is its own chunk, so the first frames of the menu simply skip it.
  dockView?.renderHeroWorldDock(ctx, registry, state, panelW, isWide, actions, timeMs);

  // 6. Optional WeChat Friend / Group OpenDataContext Leaderboard Modal
  if (state.rankModalOpen && platform.canShowLeaderboard) {
    dockView?.renderRankModal(ctx, registry, state, platform, actions);
  }
}
