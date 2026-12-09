import { PlayMode, WorldId } from '../../types';
import {
  Canvas2DLike,
  DISPLAY_FONT,
  drawArcadeButton,
  drawModalScrim,
  drawPanel,
  HitRegistry,
  MONO_FONT,
  SANS_FONT,
} from '../canvas-kit/primitives';
import { drawStudioCharacter } from '../game/characterSprites';
import { CharacterId, getCharacterById } from '../game/constants';
import { computeRunRank } from '../game/progression';
import type { SimHudSnapshot } from '../game/simulation';
import { ARENA_THEMES, getArenaTheme } from '../game/themes';
import { getShellCopy } from './copy';
import type { ShellPlatformAdapter, ShellViewState } from './types';

export interface GameOverModalActions {
  onPlayAgain: () => void;
  onShareDuel: () => void;
  onSaveCard: () => void;
  onPracticeMistakes: () => void;
  onEquipWorld: (wid: WorldId) => void;
  onEquipChar: (cid: CharacterId) => void;
  onRescueAd: () => void;
  onMainMenu: () => void;
}

export function renderGameOverModal(
  ctx: Canvas2DLike,
  registry: HitRegistry,
  state: ShellViewState,
  snap: SimHudSnapshot,
  platform: ShellPlatformAdapter,
  actions: GameOverModalActions,
  timeMs: number,
): void {
  const { viewport: vp, lang } = state;
  const theme = getArenaTheme(state.progress.selectedWorld);
  const copy = getShellCopy(lang);
  const isTimed = state.playMode === PlayMode.QUICK_60 || state.playMode === PlayMode.DAILY_60;
  const showKbd = !vp.isTouch && state.inputDevice !== 'touch';
  const rank = computeRunRank(snap.score, snap.accuracy);
  const beatRival = state.activeRivalRun ? snap.score > state.activeRivalRun.targetScore : false;
  const bestScore = state.bestScores[state.subjectMode];
  const gapToPb = !state.isNewRecord && bestScore > snap.score ? bestScore - snap.score : 0;
  const nudgeText =
    gapToPb > 0 && gapToPb <= 4
      ? copy.gapToBest(gapToPb)
      : rank.nextGrade && rank.gapToNext <= 6
        ? copy.gapToRank(rank.gapToNext, rank.nextGrade)
        : null;

  const canRescue = !state.rescueUsedThisRun && Boolean(platform.canOfferRescueAd?.());
  const unlockItems: Array<{ kind: 'world' | 'char'; id: string; label: string }> = [
    ...state.newlyUnlockedWorlds.map((w) => ({
      kind: 'world' as const,
      id: w,
      label: ARENA_THEMES[w].label[lang],
    })),
    ...state.newlyUnlockedChars.map((c) => ({
      kind: 'char' as const,
      id: c,
      label: getCharacterById(c).label[lang],
    })),
  ].slice(0, 2);

  const hasMistakes = state.sessionMistakes.length > 0;
  const shared = platform.getSharedOverlayCanvas?.();
  const hasSurpass = Boolean(shared && state.surpassBannerActive && shared.width > 0 && shared.height > 0);

  registry.clear();
  drawModalScrim(ctx, vp.width, vp.height, 0.68);

  const mw = Math.min(410, vp.width - 28);
  const mh =
    264 +
    (state.activeRivalRun ? 34 : 0) +
    (nudgeText ? 30 : 0) +
    (unlockItems.length > 0 ? 28 + unlockItems.length * 30 : 0) +
    (hasSurpass ? 52 : 0) +
    (hasMistakes ? 42 : 0) +
    (canRescue ? 50 : 0);

  const mx = (vp.width - mw) / 2;
  const my = Math.max(vp.safeTop + 10, (vp.height - mh) / 2);

  drawPanel(ctx, mx, my, mw, mh, {
    fill: theme.uiPanelBg,
    border: theme.uiPanelBorder,
    lineWidth: 1.5,
    radius: 18,
  });

  // Top Header: Animated Pixel Hero (celebrates for up to 3s, then settles into calm idle!) + Title + Rank Stamp
  drawPanel(ctx, mx + 14, my + 14, 54, 54, {
    fill: theme.uiSurfaceBg,
    border: theme.uiSurfaceBorder,
    radius: 12,
  });
  const sinceGameOverMs = state.gameOverAtMs > 0 ? Math.max(0, platform.nowMs() - state.gameOverAtMs) : 0;
  const heroCelebrating =
    sinceGameOverMs < 3000 &&
    snap.score > 0 &&
    (state.isNewRecord || beatRival || snap.accuracy >= 85);
  drawStudioCharacter(ctx as unknown as CanvasRenderingContext2D, {
    x: mx + 41,
    y: my + 60,
    size: 40,
    avatar: state.avatar,
    mood: heroCelebrating ? 'happy' : 'waiting',
    timeMs,
    showShadow: false,
  });

  const heading =
    state.endReason === 'drill'
      ? copy.drillComplete
      : isTimed
        ? copy.runComplete
        : copy.outOfLives;
  ctx.fillStyle = theme.uiText;
  ctx.font = `700 19px ${SANS_FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(heading, mx + 78, my + 17, mw - 166);

  if (state.isNewRecord && snap.score > 0) {
    drawPanel(ctx, mx + 78, my + 43, 66, 19, { fill: theme.gold, radius: 5 });
    ctx.fillStyle = '#1A1204';
    ctx.font = `700 10px ${MONO_FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(copy.newBest, mx + 111, my + 52.5);
  } else {
    ctx.fillStyle = theme.uiMuted;
    ctx.font = `600 11px ${SANS_FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(rank.label[lang], mx + 78, my + 44, mw - 166);
  }

  // Competitive Pixel Rank Stamp (S+ / S / A / B / C)
  drawPanel(ctx, mx + mw - 74, my + 14, 60, 54, {
    fill: `${rank.color}24`,
    border: rank.color,
    lineWidth: 1.5,
    radius: 12,
  });
  ctx.fillStyle = rank.color;
  ctx.font = `700 26px ${DISPLAY_FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(rank.grade, mx + mw - 44, my + 42);

  let ry = my + 78;

  if (state.activeRivalRun) {
    drawPanel(ctx, mx + 14, ry, mw - 28, 28, {
      fill: beatRival ? `${theme.emerald}22` : `${theme.coral}22`,
      border: beatRival ? theme.emerald : theme.coral,
      radius: 9,
    });
    ctx.fillStyle = beatRival ? theme.emerald : theme.coral;
    ctx.font = `700 12px ${SANS_FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(
      beatRival
        ? copy.rivalWon(snap.score, state.activeRivalRun.targetScore)
        : copy.rivalLost(snap.score, state.activeRivalRun.targetScore),
      vp.width / 2,
      ry + 14.5,
      mw - 40,
    );
    ry += 34;
  }

  // 3-Column Stat Strip
  drawPanel(ctx, mx + 14, ry, mw - 28, 56, {
    fill: theme.uiSurfaceBg,
    border: theme.uiSurfaceBorder,
    radius: 12,
  });
  const colW = (mw - 28) / 3;
  const stats = [
    { k: copy.solved, v: String(snap.score), c: theme.uiText },
    { k: copy.accuracy, v: `${snap.accuracy}%`, c: theme.emerald },
    {
      k: isTimed ? copy.maxStreak : copy.best,
      v: isTimed ? `×${snap.bestStreak}` : String(bestScore),
      c: theme.accent,
    },
  ];
  stats.forEach((st, i) => {
    const cx = mx + 14 + colW * i + colW / 2;
    ctx.fillStyle = theme.uiMuted;
    ctx.font = `700 10px ${SANS_FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(st.k, cx, ry + 8);
    ctx.fillStyle = st.c;
    ctx.font = `700 22px ${MONO_FONT}`;
    ctx.fillText(st.v, cx, ry + 24);
  });
  ry += 64;

  if (nudgeText) {
    drawPanel(ctx, mx + 14, ry, mw - 28, 24, { fill: `${theme.accent}1C`, radius: 8 });
    ctx.fillStyle = theme.accent;
    ctx.font = `700 11px ${SANS_FONT}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`⚡ ${nudgeText}`, vp.width / 2, ry + 12.5, mw - 38);
    ry += 30;
  }

  if (hasSurpass && shared) {
    ctx.drawImage(shared, 0, 0, shared.width, shared.height, mx + 14, ry, mw - 28, 44);
    ry += 52;
  }

  if (unlockItems.length > 0) {
    const boxH = 22 + unlockItems.length * 30;
    drawPanel(ctx, mx + 14, ry, mw - 28, boxH, {
      fill: `${theme.gold}1E`,
      border: theme.gold,
      radius: 11,
    });
    ctx.fillStyle = theme.gold;
    ctx.font = `700 11px ${SANS_FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(`★ ${copy.unlockedBanner}`, mx + 24, ry + 6);

    unlockItems.forEach((item, idx) => {
      const iy = ry + 22 + idx * 30;
      const key = `${item.kind}:${item.id}`;
      const equipped = Boolean(state.equippedUnlockKeys[key]);
      ctx.fillStyle = theme.uiText;
      ctx.font = `700 12px ${SANS_FONT}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(item.label, mx + 24, iy + 13, mw - 130);
      drawArcadeButton(ctx, registry, {
        id: `equip-${key}`,
        x: mx + mw - 92,
        y: iy + 2,
        w: 68,
        h: 22,
        label: equipped ? copy.equipped : copy.equip,
        fill: equipped ? theme.emerald : theme.gold,
        textColor: '#1A1204',
        radius: 6,
        fontSize: 11,
        onTap: () => {
          if (item.kind === 'world') actions.onEquipWorld(item.id as WorldId);
          else actions.onEquipChar(item.id as CharacterId);
        },
      });
    });
    ry += boxH + 6;
  }

  if (hasMistakes) {
    drawArcadeButton(ctx, registry, {
      id: 'go-revenge',
      x: mx + 14,
      y: ry,
      w: mw - 28,
      h: 34,
      label: `⚡ ${copy.revengeDrill(state.sessionMistakes.length)}`,
      fill: `${theme.gold}28`,
      textColor: theme.gold,
      border: theme.gold,
      radius: 10,
      fontSize: 12,
      onTap: actions.onPracticeMistakes,
    });
    ry += 42;
  }

  if (canRescue) {
    drawArcadeButton(ctx, registry, {
      id: 'go-rescue-ad',
      x: mx + 14,
      y: ry,
      w: mw - 28,
      h: 42,
      label: isTimed ? copy.rescueTimed : copy.rescueClassic,
      fill: theme.emerald,
      textColor: '#052E16',
      radius: 11,
      fontSize: 13,
      onTap: actions.onRescueAd,
    });
    ry += 50;
  }

  drawArcadeButton(ctx, registry, {
    id: 'go-play-again',
    x: mx + 14,
    y: ry,
    w: mw - 28,
    h: 44,
    label: copy.playAgain,
    kbdHint: showKbd ? 'Space' : undefined,
    fill: theme.accent,
    textColor: theme.accentText,
    depthColor: theme.accentDeep,
    radius: 12,
    fontSize: 16,
    hovered: state.hoverHitId === 'go-play-again',
    onTap: actions.onPlayAgain,
  });
  ry += 54;

  const innerW = mw - 28;
  if (platform.saveScoreCard) {
    const gap = 8;
    const wDuel = Math.round(innerW * 0.41);
    const wCard = Math.round(innerW * 0.34);
    const wMenu = innerW - wDuel - wCard - gap * 2;
    drawArcadeButton(ctx, registry, {
      id: 'go-share',
      x: mx + 14,
      y: ry,
      w: wDuel,
      h: 38,
      label: copy.duelFriend,
      fill: theme.gold,
      textColor: '#1A1204',
      depthColor: theme.goldDeep,
      radius: 10,
      fontSize: 12,
      hovered: state.hoverHitId === 'go-share',
      onTap: actions.onShareDuel,
    });
    drawArcadeButton(ctx, registry, {
      id: 'go-save-card',
      x: mx + 14 + wDuel + gap,
      y: ry,
      w: wCard,
      h: 38,
      label: copy.saveCard,
      fill: theme.uiSurfaceBg,
      textColor: theme.uiText,
      border: theme.uiSurfaceBorder,
      radius: 10,
      fontSize: 12,
      hovered: state.hoverHitId === 'go-save-card',
      onTap: actions.onSaveCard,
    });
    drawArcadeButton(ctx, registry, {
      id: 'go-menu',
      x: mx + 14 + wDuel + wCard + gap * 2,
      y: ry,
      w: wMenu,
      h: 38,
      label: copy.mainMenu,
      fill: theme.uiSurfaceBg,
      textColor: theme.uiText,
      border: theme.uiSurfaceBorder,
      radius: 10,
      fontSize: 12,
      hovered: state.hoverHitId === 'go-menu',
      onTap: actions.onMainMenu,
    });
  } else {
    const halfW = (innerW - 8) / 2;
    drawArcadeButton(ctx, registry, {
      id: 'go-share',
      x: mx + 14,
      y: ry,
      w: halfW,
      h: 40,
      label: copy.duelFriend,
      fill: theme.gold,
      textColor: '#1A1204',
      depthColor: theme.goldDeep,
      radius: 10,
      fontSize: 13,
      onTap: actions.onShareDuel,
    });
    drawArcadeButton(ctx, registry, {
      id: 'go-menu',
      x: mx + 22 + halfW,
      y: ry,
      w: halfW,
      h: 40,
      label: copy.mainMenu,
      fill: theme.uiSurfaceBg,
      textColor: theme.uiText,
      border: theme.uiSurfaceBorder,
      radius: 10,
      fontSize: 13,
      onTap: actions.onMainMenu,
    });
  }
}
