import { Difficulty, PlayMode, SubjectMode, WorldId } from '../../types';
import {
  Canvas2DLike,
  DISPLAY_FONT,
  drawArcadeButton,
  drawPanel,
  HitRegistry,
  SANS_FONT,
} from '../canvas-kit/primitives';
import { CharacterId, DIFFICULTY_CONFIG } from '../game/constants';
import { getDailyIssueNumber } from '../game/progression';
import { renderMenuBackdrop } from '../game/renderer';
import { getArenaTheme } from '../game/themes';
import { getLocalDateSeed } from '../../utils/random';
import { getShellCopy } from './copy';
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
  const showKbd = !vp.isTouch && state.inputDevice !== 'touch';
  const isHovered = (id: string) => state.hoverHitId === id;
  const isPressed = (id: string) => state.pressedHitId === id;

  renderMenuBackdrop({
    ctx: ctx as unknown as CanvasRenderingContext2D,
    width: vp.width,
    height: vp.height,
    avatar: state.avatar,
    subjectMode: state.subjectMode,
    worldId: state.progress.selectedWorld,
    mood: platform.nowMs() < state.menuCheerUntil ? 'happy' : 'waiting',
    timeMs,
  });

  // 1. Minimal top utility bar (calm, breathable spacing; zero Hub chrome overlap)
  const barY = vp.safeTop + (isWide ? 10 : 8);
  if (platform.platform === 'wechat') {
    let lx = 84;
    if (platform.canShowLeaderboard) {
      drawArcadeButton(ctx, registry, {
        id: 'top-rank',
        x: lx,
        y: barY,
        w: 62,
        h: 30,
        label: copy.rankBtn,
        fill: theme.uiPanelBg,
        textColor: theme.gold,
        border: theme.gold,
        radius: 9,
        fontSize: 12,
        hovered: isHovered('top-rank'),
        pressed: isPressed('top-rank'),
        onTap: actions.onOpenRankModal,
      });
      lx += 68;
    }
    drawArcadeButton(ctx, registry, {
      id: 'top-mute',
      x: lx,
      y: barY,
      w: 48,
      h: 30,
      label: platform.audio.isMuted() ? copy.soundOff : copy.soundOn,
      fill: theme.uiPanelBg,
      textColor: theme.uiText,
      border: theme.uiPanelBorder,
      radius: 9,
      fontSize: 12,
      hovered: isHovered('top-mute'),
      pressed: isPressed('top-mute'),
      onTap: actions.onToggleMute,
    });
    lx += 54;
    if (lx + 48 < vp.capsuleLeft - 4) {
      drawArcadeButton(ctx, registry, {
        id: 'top-tune',
        x: lx,
        y: barY,
        w: 48,
        h: 30,
        label: copy.tuneBtn,
        fill: theme.uiPanelBg,
        textColor: theme.uiText,
        border: theme.uiPanelBorder,
        radius: 9,
        fontSize: 12,
        hovered: isHovered('top-tune'),
        pressed: isPressed('top-tune'),
        onTap: actions.onOpenTuning,
      });
    }
  } else {
    const pad = isWide ? 20 : 14;
    const totalMistakes =
      state.mistakeBook[SubjectMode.MATH].length + state.mistakeBook[SubjectMode.WORD].length;
    let lx = pad;
    const tuneW = isWide ? 62 : 52;
    drawArcadeButton(ctx, registry, {
      id: 'top-tune',
      x: lx,
      y: barY,
      w: tuneW,
      h: 32,
      label: copy.tuneBtn,
      fill: theme.uiPanelBg,
      textColor: theme.uiText,
      border: theme.uiPanelBorder,
      radius: 10,
      fontSize: 12,
      hovered: isHovered('top-tune'),
      pressed: isPressed('top-tune'),
      onTap: actions.onOpenTuning,
    });
    lx += tuneW + 8;

    const mW = isWide ? 94 : totalMistakes > 0 ? 74 : 62;
    drawArcadeButton(ctx, registry, {
      id: 'top-mistakes',
      x: lx,
      y: barY,
      w: mW,
      h: 32,
      label: copy.mistakesBtn(totalMistakes),
      fill: totalMistakes > 0 ? `${theme.gold}28` : theme.uiPanelBg,
      textColor: totalMistakes > 0 ? theme.gold : theme.uiText,
      border: totalMistakes > 0 ? theme.gold : theme.uiPanelBorder,
      radius: 10,
      fontSize: 12,
      hovered: isHovered('top-mistakes'),
      pressed: isPressed('top-mistakes'),
      onTap: () => actions.onOpenNativeModal('mistakes'),
    });

    let rx = vp.width - pad;
    const infoW = isWide ? 56 : 48;
    rx -= infoW;
    drawArcadeButton(ctx, registry, {
      id: 'top-feedback',
      x: rx,
      y: barY,
      w: infoW,
      h: 32,
      label: copy.feedbackBtn,
      fill: theme.uiPanelBg,
      textColor: theme.uiMuted,
      border: theme.uiPanelBorder,
      radius: 10,
      fontSize: 12,
      hovered: isHovered('top-feedback'),
      pressed: isPressed('top-feedback'),
      onTap: () => actions.onOpenNativeModal('feedback'),
    });
    rx -= 8;

    if (platform.allowLangToggle) {
      rx -= 46;
      drawArcadeButton(ctx, registry, {
        id: 'top-lang',
        x: rx,
        y: barY,
        w: 46,
        h: 32,
        label: copy.langToggle,
        fill: theme.uiPanelBg,
        textColor: theme.accent,
        border: theme.uiPanelBorder,
        radius: 10,
        fontSize: 12,
        hovered: isHovered('top-lang'),
        pressed: isPressed('top-lang'),
        onTap: actions.onToggleLang,
      });
      rx -= 8;
    }

    rx -= 48;
    drawArcadeButton(ctx, registry, {
      id: 'top-mute',
      x: rx,
      y: barY,
      w: 48,
      h: 32,
      label: platform.audio.isMuted() ? copy.soundOff : copy.soundOn,
      fill: theme.uiPanelBg,
      textColor: theme.uiText,
      border: theme.uiPanelBorder,
      radius: 10,
      fontSize: 12,
      hovered: isHovered('top-mute'),
      pressed: isPressed('top-mute'),
      onTap: actions.onToggleMute,
    });
  }

  // 2. Brand Title & Single-line Stat (zero subtitle clutter on mobile)
  const topY = isWide ? 56 : vp.capsuleBottom + 24;
  const titleSize = isWide ? 36 : 30;
  ctx.fillStyle = theme.uiText;
  ctx.font = `700 ${titleSize}px ${lang === 'en' ? DISPLAY_FONT : SANS_FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText(platform.appTitle(lang), vp.width / 2, topY, vp.width - 32);

  const dailyNum = getDailyIssueNumber(getLocalDateSeed());
  const streakNote =
    state.progress.dailyStreak > 0 ? ` · ${copy.dailyStreak(state.progress.dailyStreak)}` : '';
  const statLine = isWide
    ? `${copy.tagline} · ${copy.bestLabel(state.bestScores[state.subjectMode])}${streakNote}`
    : `${copy.bestLabel(state.bestScores[state.subjectMode])}${streakNote}`;
  ctx.fillStyle = theme.uiMuted;
  ctx.font = `500 ${isWide ? 13 : 13}px ${SANS_FONT}`;
  ctx.fillText(statLine, vp.width / 2, topY + (isWide ? 44 : 40), vp.width - 32);

  const panelW = isWide ? Math.min(440, vp.width - 48) : Math.min(344, vp.width - 28);
  const panelX = (vp.width - panelW) / 2;
  let cursorY = topY + (isWide ? 74 : 70);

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

  // 4. Clean Main Command Card (calm hierarchy, generous padding, zero sample-text noise)
  const padIn = 14;
  const subH = 38;
  const sprintH = 52;
  const modeH = 40;
  const diffH = 28;
  const cardH = padIn + subH + 12 + sprintH + 12 + modeH + 12 + diffH + padIn;
  drawPanel(ctx, panelX, cursorY, panelW, cardH, {
    fill: theme.uiPanelBg,
    border: theme.uiPanelBorder,
    lineWidth: 1,
    radius: 18,
  });

  const halfW = (panelW - padIn * 2 - 8) / 2;
  const subY = cursorY + padIn;
  drawArcadeButton(ctx, registry, {
    id: 'sub-math',
    x: panelX + padIn,
    y: subY,
    w: halfW,
    h: subH,
    label: copy.mathBtn,
    fill: state.subjectMode === SubjectMode.MATH ? `${theme.accent}2E` : theme.uiSurfaceBg,
    textColor: state.subjectMode === SubjectMode.MATH ? theme.accent : theme.uiMuted,
    border: state.subjectMode === SubjectMode.MATH ? theme.accent : theme.uiSurfaceBorder,
    radius: 11,
    fontSize: 14,
    hovered: isHovered('sub-math'),
    pressed: isPressed('sub-math'),
    onTap: () => actions.onSelectSubject(SubjectMode.MATH),
  });
  drawArcadeButton(ctx, registry, {
    id: 'sub-word',
    x: panelX + padIn + halfW + 8,
    y: subY,
    w: halfW,
    h: subH,
    label: state.loadingWordPack ? copy.loadingWord : copy.wordBtn,
    fill: state.subjectMode === SubjectMode.WORD ? `${theme.accent}2E` : theme.uiSurfaceBg,
    textColor: state.subjectMode === SubjectMode.WORD ? theme.accent : theme.uiMuted,
    border: state.subjectMode === SubjectMode.WORD ? theme.accent : theme.uiSurfaceBorder,
    radius: 11,
    fontSize: 14,
    hovered: isHovered('sub-word'),
    pressed: isPressed('sub-word'),
    onTap: () => actions.onSelectSubject(SubjectMode.WORD),
  });

  const sprintY = subY + subH + 12;
  drawArcadeButton(ctx, registry, {
    id: 'start-60',
    x: panelX + padIn,
    y: sprintY,
    w: panelW - padIn * 2,
    h: sprintH,
    label: copy.sprint60,
    kbdHint: showKbd ? 'Space' : undefined,
    fill: theme.accent,
    textColor: theme.accentText,
    depthColor: theme.accentDeep,
    radius: 13,
    fontSize: 17,
    hovered: isHovered('start-60'),
    pressed: isPressed('start-60'),
    onTap: () => actions.onStartMode(PlayMode.QUICK_60),
  });

  const modeY = sprintY + sprintH + 12;
  drawArcadeButton(ctx, registry, {
    id: 'start-daily',
    x: panelX + padIn,
    y: modeY,
    w: halfW,
    h: modeH,
    label: copy.dailyIssue(dailyNum),
    fill: theme.gold,
    textColor: '#1A1204',
    depthColor: theme.goldDeep,
    radius: 11,
    fontSize: 13,
    hovered: isHovered('start-daily'),
    pressed: isPressed('start-daily'),
    onTap: () => actions.onStartMode(PlayMode.DAILY_60),
  });
  drawArcadeButton(ctx, registry, {
    id: 'start-classic',
    x: panelX + padIn + halfW + 8,
    y: modeY,
    w: halfW,
    h: modeH,
    label: copy.classicMode,
    fill: theme.uiSurfaceBg,
    textColor: theme.uiText,
    border: theme.uiSurfaceBorder,
    radius: 11,
    fontSize: 13,
    hovered: isHovered('start-classic'),
    pressed: isPressed('start-classic'),
    onTap: () => actions.onStartMode(PlayMode.CLASSIC),
  });

  const diffY = modeY + modeH + 12;
  const diffs = [Difficulty.EASY, Difficulty.NORMAL, Difficulty.HARD, Difficulty.DEVIL];
  const diffW = (panelW - padIn * 2 - 18) / 4;
  diffs.forEach((d, idx) => {
    const active = state.difficulty === d;
    drawArcadeButton(ctx, registry, {
      id: `diff-${d}`,
      x: panelX + padIn + idx * (diffW + 6),
      y: diffY,
      w: diffW,
      h: diffH,
      label: DIFFICULTY_CONFIG[d].label[lang],
      fill: active ? `${theme.accent}2E` : 'transparent',
      textColor: active ? theme.accent : theme.uiMuted,
      border: active ? theme.accent : theme.uiSurfaceBorder,
      radius: 8,
      fontSize: 12,
      hovered: isHovered(`diff-${d}`),
      onTap: () => actions.onSelectDifficulty(d),
    });
  });

  // 5. Collapsible Bottom Heroes / Worlds Pixel Dock (compact bar by default; drawer on tap).
  // The dock is its own chunk, so the first frames of the menu simply skip it.
  dockView?.renderHeroWorldDock(ctx, registry, state, panelW, isWide, actions, timeMs);

  // 6. Optional WeChat Friend / Group OpenDataContext Leaderboard Modal
  if (state.rankModalOpen && platform.canShowLeaderboard) {
    dockView?.renderRankModal(ctx, registry, state, platform, actions);
  }
}
