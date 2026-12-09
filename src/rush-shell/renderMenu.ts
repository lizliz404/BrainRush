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
import { renderHeroWorldDock, renderRankModal } from './renderDock';
import type { ShellPlatformAdapter, ShellViewState } from './types';

export interface MenuRenderActions {
  onSelectSubject: (subject: SubjectMode) => void;
  onStartMode: (mode: PlayMode) => void;
  onAcceptRival: () => void;
  onDismissRival: () => void;
  onSelectDifficulty: (d: Difficulty) => void;
  onSetDockTab: (tab: 'heroes' | 'worlds') => void;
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

  // 1. Top utility bar (capsule-safe on WeChat; clean bilingual chrome on Web)
  const barY = vp.safeTop + 4;
  if (platform.platform === 'wechat') {
    let lx = 84;
    if (platform.canShowLeaderboard) {
      drawArcadeButton(ctx, registry, {
        id: 'top-rank',
        x: lx,
        y: barY,
        w: 62,
        h: 28,
        label: copy.rankBtn,
        fill: theme.uiPanelBg,
        textColor: theme.gold,
        border: theme.gold,
        radius: 8,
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
      w: 46,
      h: 28,
      label: platform.audio.isMuted() ? copy.soundOff : copy.soundOn,
      fill: theme.uiPanelBg,
      textColor: theme.uiText,
      border: theme.uiPanelBorder,
      radius: 8,
      fontSize: 11,
      hovered: isHovered('top-mute'),
      pressed: isPressed('top-mute'),
      onTap: actions.onToggleMute,
    });
    lx += 52;
    if (lx + 46 < vp.capsuleLeft - 4) {
      drawArcadeButton(ctx, registry, {
        id: 'top-tune',
        x: lx,
        y: barY,
        w: 46,
        h: 28,
        label: copy.tuneBtn,
        fill: theme.uiPanelBg,
        textColor: theme.uiText,
        border: theme.uiPanelBorder,
        radius: 8,
        fontSize: 11,
        hovered: isHovered('top-tune'),
        pressed: isPressed('top-tune'),
        onTap: actions.onOpenTuning,
      });
    }
  } else {
    const pad = isWide ? 20 : 12;
    const totalMistakes =
      state.mistakeBook[SubjectMode.MATH].length + state.mistakeBook[SubjectMode.WORD].length;
    // Leave clean clearance on top-left for Hub conditional 28x28 `.br-back` arrow
    let lx = isWide ? 52 : 46;
    const tuneW = isWide ? 68 : 50;
    drawArcadeButton(ctx, registry, {
      id: 'top-tune',
      x: lx,
      y: barY,
      w: tuneW,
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
    lx += tuneW + 6;

    const mW = isWide ? 102 : totalMistakes > 0 ? 78 : 66;
    drawArcadeButton(ctx, registry, {
      id: 'top-mistakes',
      x: lx,
      y: barY,
      w: mW,
      h: 30,
      label: copy.mistakesBtn(totalMistakes),
      fill: totalMistakes > 0 ? `${theme.gold}28` : theme.uiPanelBg,
      textColor: totalMistakes > 0 ? theme.gold : theme.uiText,
      border: totalMistakes > 0 ? theme.gold : theme.uiPanelBorder,
      radius: 9,
      fontSize: 12,
      hovered: isHovered('top-mistakes'),
      pressed: isPressed('top-mistakes'),
      onTap: () => actions.onOpenNativeModal('mistakes'),
    });

    let rx = vp.width - pad;
    if (platform.allowLangToggle) {
      rx -= 48;
      drawArcadeButton(ctx, registry, {
        id: 'top-lang',
        x: rx,
        y: barY,
        w: 48,
        h: 30,
        label: copy.langToggle,
        fill: theme.uiPanelBg,
        textColor: theme.accent,
        border: theme.uiPanelBorder,
        radius: 9,
        fontSize: 12,
        hovered: isHovered('top-lang'),
        pressed: isPressed('top-lang'),
        onTap: actions.onToggleLang,
      });
      rx -= 6;
    }

    rx -= 52;
    drawArcadeButton(ctx, registry, {
      id: 'top-mute',
      x: rx,
      y: barY,
      w: 52,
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
    rx -= 6;

    const fw = isWide ? 54 : 44;
    rx -= fw;
    drawArcadeButton(ctx, registry, {
      id: 'top-feedback',
      x: rx,
      y: barY,
      w: fw,
      h: 30,
      label: copy.feedbackBtn,
      fill: theme.uiPanelBg,
      textColor: theme.uiMuted,
      border: theme.uiPanelBorder,
      radius: 9,
      fontSize: 11,
      hovered: isHovered('top-feedback'),
      pressed: isPressed('top-feedback'),
      onTap: () => actions.onOpenNativeModal('feedback'),
    });
    rx -= 6;

    const dw = isWide ? 54 : 44;
    if (isWide || rx - dw > lx + mW + 8) {
      rx -= dw;
      drawArcadeButton(ctx, registry, {
        id: 'top-data',
        x: rx,
        y: barY,
        w: dw,
        h: 30,
        label: copy.dataBtn,
        fill: theme.uiPanelBg,
        textColor: theme.uiMuted,
        border: theme.uiPanelBorder,
        radius: 9,
        fontSize: 11,
        hovered: isHovered('top-data'),
        pressed: isPressed('top-data'),
        onTap: () => actions.onOpenNativeModal('data'),
      });
    }
  }

  // 2. Brand Title & Tagline
  const topY = isWide ? 48 : vp.capsuleBottom + 8;
  const titleSize = isWide ? 34 : 28;
  ctx.fillStyle = theme.uiText;
  ctx.font = `700 ${titleSize}px ${lang === 'en' ? DISPLAY_FONT : SANS_FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText(platform.appTitle(lang), vp.width / 2, topY, vp.width - 32);

  const dailyNum = getDailyIssueNumber(getLocalDateSeed());
  const streakNote =
    state.progress.dailyStreak > 0 ? ` · ${copy.dailyStreak(state.progress.dailyStreak)}` : '';
  ctx.fillStyle = theme.uiMuted;
  ctx.font = `600 ${isWide ? 13 : 12}px ${SANS_FONT}`;
  ctx.fillText(
    `${copy.tagline} · ${copy.bestLabel(state.bestScores[state.subjectMode])}${streakNote}`,
    vp.width / 2,
    topY + (isWide ? 42 : 36),
    vp.width - 28,
  );

  const panelW = isWide ? Math.min(464, vp.width - 48) : Math.min(354, vp.width - 24);
  const panelX = (vp.width - panelW) / 2;
  let cursorY = topY + (isWide ? 66 : 58);

  // 3. Incoming ?ch= Rival Duel Banner
  if (state.rivalChallenge) {
    const ch = state.rivalChallenge;
    drawPanel(ctx, panelX, cursorY, panelW, 64, {
      fill: theme.uiPanelBg,
      border: theme.gold,
      lineWidth: 1.5,
      radius: 13,
    });
    ctx.fillStyle = theme.gold;
    ctx.font = `700 13px ${SANS_FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(
      `${copy.rivalBannerTitle} · ${copy.rivalBannerSub(ch.targetScore, ch.targetAccuracy)}`,
      panelX + 12,
      cursorY + 9,
      panelW - 44,
    );
    drawArcadeButton(ctx, registry, {
      id: 'rival-dismiss',
      x: panelX + panelW - 30,
      y: cursorY + 6,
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
      x: panelX + 12,
      y: cursorY + 32,
      w: panelW - 24,
      h: 26,
      label: copy.acceptDuel,
      fill: theme.gold,
      textColor: '#1A1204',
      radius: 7,
      fontSize: 12,
      hovered: isHovered('rival-accept'),
      pressed: isPressed('rival-accept'),
      onTap: actions.onAcceptRival,
    });
    cursorY += 72;
  }

  // 4. Main Command Card
  const cardH = isWide ? 204 : 198;
  drawPanel(ctx, panelX, cursorY, panelW, cardH, {
    fill: theme.uiPanelBg,
    border: theme.uiPanelBorder,
    lineWidth: 1,
    radius: 16,
  });

  const halfW = (panelW - 30) / 2;
  const subH = isWide ? 46 : 42;
  drawArcadeButton(ctx, registry, {
    id: 'sub-math',
    x: panelX + 12,
    y: cursorY + 12,
    w: halfW,
    h: subH,
    label: copy.mathBtn,
    sublabel: copy.mathSample,
    fill: state.subjectMode === SubjectMode.MATH ? `${theme.accent}2E` : theme.uiSurfaceBg,
    textColor: state.subjectMode === SubjectMode.MATH ? theme.accent : theme.uiText,
    subColor: theme.uiMuted,
    border: state.subjectMode === SubjectMode.MATH ? theme.accent : theme.uiSurfaceBorder,
    radius: 11,
    fontSize: 13,
    hovered: isHovered('sub-math'),
    pressed: isPressed('sub-math'),
    onTap: () => actions.onSelectSubject(SubjectMode.MATH),
  });
  drawArcadeButton(ctx, registry, {
    id: 'sub-word',
    x: panelX + 18 + halfW,
    y: cursorY + 12,
    w: halfW,
    h: subH,
    label: state.loadingWordPack ? copy.loadingWord : copy.wordBtn,
    sublabel: copy.wordSample,
    fill: state.subjectMode === SubjectMode.WORD ? `${theme.accent}2E` : theme.uiSurfaceBg,
    textColor: state.subjectMode === SubjectMode.WORD ? theme.accent : theme.uiText,
    subColor: theme.uiMuted,
    border: state.subjectMode === SubjectMode.WORD ? theme.accent : theme.uiSurfaceBorder,
    radius: 11,
    fontSize: 13,
    hovered: isHovered('sub-word'),
    pressed: isPressed('sub-word'),
    onTap: () => actions.onSelectSubject(SubjectMode.WORD),
  });

  const sprintY = cursorY + 12 + subH + 10;
  const sprintH = isWide ? 50 : 48;
  drawArcadeButton(ctx, registry, {
    id: 'start-60',
    x: panelX + 12,
    y: sprintY,
    w: panelW - 24,
    h: sprintH,
    label: copy.sprint60,
    kbdHint: showKbd ? 'Space' : undefined,
    fill: theme.accent,
    textColor: theme.accentText,
    depthColor: theme.accentDeep,
    radius: 12,
    fontSize: isWide ? 17 : 16,
    hovered: isHovered('start-60'),
    pressed: isPressed('start-60'),
    onTap: () => actions.onStartMode(PlayMode.QUICK_60),
  });

  const modeY = sprintY + sprintH + 10;
  drawArcadeButton(ctx, registry, {
    id: 'start-daily',
    x: panelX + 12,
    y: modeY,
    w: halfW,
    h: 40,
    label: copy.dailyIssue(dailyNum),
    fill: theme.gold,
    textColor: '#1A1204',
    depthColor: theme.goldDeep,
    radius: 10,
    fontSize: 13,
    hovered: isHovered('start-daily'),
    pressed: isPressed('start-daily'),
    onTap: () => actions.onStartMode(PlayMode.DAILY_60),
  });
  drawArcadeButton(ctx, registry, {
    id: 'start-classic',
    x: panelX + 18 + halfW,
    y: modeY,
    w: halfW,
    h: 40,
    label: `${copy.classicMode} (${DIFFICULTY_CONFIG[state.difficulty].label[lang]})`,
    fill: theme.uiSurfaceBg,
    textColor: theme.uiText,
    border: theme.uiSurfaceBorder,
    radius: 10,
    fontSize: 13,
    hovered: isHovered('start-classic'),
    pressed: isPressed('start-classic'),
    onTap: () => actions.onStartMode(PlayMode.CLASSIC),
  });

  const diffY = modeY + 46;
  const diffs = [Difficulty.EASY, Difficulty.NORMAL, Difficulty.HARD, Difficulty.DEVIL];
  const diffW = (panelW - 24 - 18) / 4;
  diffs.forEach((d, idx) => {
    const active = state.difficulty === d;
    drawArcadeButton(ctx, registry, {
      id: `diff-${d}`,
      x: panelX + 12 + idx * (diffW + 6),
      y: diffY,
      w: diffW,
      h: 22,
      label: DIFFICULTY_CONFIG[d].label[lang],
      fill: active ? theme.accent : theme.uiSurfaceBg,
      textColor: active ? theme.accentText : theme.uiMuted,
      radius: 6,
      fontSize: 11,
      hovered: isHovered(`diff-${d}`),
      onTap: () => actions.onSelectDifficulty(d),
    });
  });

  // 5. Bottom Heroes / Worlds Pixel Dock
  renderHeroWorldDock(ctx, registry, state, panelW, isWide, actions, timeMs);

  // 6. Optional WeChat Friend / Group OpenDataContext Leaderboard Modal
  if (state.rankModalOpen && platform.canShowLeaderboard) {
    renderRankModal(ctx, registry, state, platform, actions);
  }
}
