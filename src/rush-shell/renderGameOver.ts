import { PlayMode, WorldId } from '../../types';
import {
  Canvas2DLike,
  DISPLAY_FONT,
  drawArcadeButton,
  drawModalScrim,
  drawPanel,
  drawRoundRect,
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
import type { GameOverModalActions, ShellPlatformAdapter, ShellViewState } from './types';

/** Panel padding and the rhythm between groups. One scale, used everywhere. */
const PAD = 18;
const GAP_BLOCK = 16;
const GAP_TIGHT = 12;

/** One row of the overlay, in reading order. */
interface OverlayRow {
  height: number;
  /** Empty space above this row (never below the panel's last row). */
  gap: number;
  render: (top: number) => void;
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
  const hasBottomCards = Boolean(platform.saveScoreCard);

  const mw = Math.min(410, vp.width - 28);
  const mx = (vp.width - mw) / 2;
  const innerX = mx + PAD;
  const innerW = mw - PAD * 2;

  registry.clear();
  drawModalScrim(ctx, vp.width, vp.height, 0.68);

  // Rows are built first so the panel height and the drawing can never drift
  // apart. Every state-dependent row contributes its own exact height.
  const rows: OverlayRow[] = [];

  const pushHeader = () => {
    const heading =
      state.endReason === 'drill'
        ? copy.drillComplete
        : isTimed
          ? copy.runComplete
          : copy.outOfLives;
    rows.push({
      height: 54,
      gap: 0,
      render: (top) => {
        drawPanel(ctx, innerX, top, 54, 54, {
          fill: theme.uiSurfaceBg,
          border: theme.uiSurfaceBorder,
          radius: 13,
        });
        const sinceGameOverMs = state.gameOverAtMs > 0 ? Math.max(0, platform.nowMs() - state.gameOverAtMs) : 0;
        const heroCelebrating =
          sinceGameOverMs < 3000 &&
          snap.score > 0 &&
          (state.isNewRecord || beatRival || snap.accuracy >= 85);
        // The celebration pose draws sparks past the sprite box; keep them in
        // the tile so the header stays a quiet badge.
        ctx.save();
        drawRoundRect(ctx, innerX, top, 54, 54, 13);
        ctx.clip();
        drawStudioCharacter(ctx as unknown as CanvasRenderingContext2D, {
          x: innerX + 27,
          y: top + 46,
          size: 36,
          avatar: state.avatar,
          mood: heroCelebrating ? 'happy' : 'waiting',
          timeMs,
          showShadow: false,
        });
        ctx.restore();

        const textX = innerX + 68;
        const textW = innerW - 68 - 68;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillStyle = theme.uiText;
        ctx.font = `700 18px ${SANS_FONT}`;
        ctx.fillText(heading, textX, top + 10, textW);

        if (state.isNewRecord && snap.score > 0) {
          ctx.font = `700 9px ${MONO_FONT}`;
          const chipW = Math.max(52, ctx.measureText(copy.newBest).width + 16);
          drawPanel(ctx, textX, top + 36, chipW, 17, {
            fill: `${theme.gold}24`,
            border: theme.gold,
            lineWidth: 1,
            radius: 5,
          });
          ctx.fillStyle = theme.gold;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(copy.newBest, textX + chipW / 2, top + 45);
        } else {
          ctx.fillStyle = theme.uiMuted;
          ctx.font = `600 12px ${SANS_FONT}`;
          ctx.fillText(rank.label[lang], textX, top + 36, textW);
        }

        // Rank stamp: the run's one stamp of judgement, kept quiet in the corner.
        drawPanel(ctx, innerX + innerW - 56, top, 56, 54, {
          fill: `${rank.color}1A`,
          border: `${rank.color}CC`,
          lineWidth: 1.2,
          radius: 13,
        });
        ctx.fillStyle = rank.color;
        ctx.font = `700 24px ${DISPLAY_FONT}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(rank.grade, innerX + innerW - 28, top + 28);
      },
    });
  };

  pushHeader();

  if (state.activeRivalRun) {
    rows.push({
      height: 30,
      gap: GAP_TIGHT,
      render: (top) => {
        drawPanel(ctx, innerX, top, innerW, 30, {
          fill: beatRival ? `${theme.emerald}1A` : `${theme.coral}1A`,
          border: `${beatRival ? theme.emerald : theme.coral}AA`,
          radius: 9,
        });
        ctx.fillStyle = beatRival ? theme.emerald : theme.coral;
        ctx.font = `700 12px ${SANS_FONT}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(
          beatRival
            ? copy.rivalWon(snap.score, state.activeRivalRun!.targetScore)
            : copy.rivalLost(snap.score, state.activeRivalRun!.targetScore),
          mx + mw / 2,
          top + 15.5,
          innerW - 20,
        );
      },
    });
  }

  if (hasSurpass && shared) {
    rows.push({
      height: 44,
      gap: GAP_TIGHT,
      render: (top) => ctx.drawImage(shared, 0, 0, shared.width, shared.height, innerX, top, innerW, 44),
    });
  }

  rows.push({
    height: 62,
    gap: GAP_BLOCK,
    render: (top) => {
      drawPanel(ctx, innerX, top, innerW, 62, {
        fill: theme.uiSurfaceBg,
        border: theme.uiSurfaceBorder,
        radius: 12,
      });
      const colW = innerW / 3;
      const stats = [
        { k: copy.solved, v: String(snap.score), c: theme.uiText },
        { k: copy.accuracy, v: `${snap.accuracy}%`, c: theme.emerald },
        {
          k: isTimed ? copy.maxStreak : copy.best,
          v: isTimed ? `×${snap.bestStreak}` : String(bestScore),
          c: theme.uiText,
        },
      ];
      stats.forEach((st, i) => {
        const cx = innerX + colW * i + colW / 2;
        ctx.fillStyle = theme.uiMuted;
        ctx.font = `600 10px ${SANS_FONT}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(st.k, cx, top + 13);
        ctx.fillStyle = st.c;
        ctx.font = `700 21px ${MONO_FONT}`;
        ctx.fillText(st.v, cx, top + 29);
      });
    },
  });

  if (nudgeText) {
    rows.push({
      height: 18,
      gap: GAP_TIGHT,
      render: (top) => {
        ctx.fillStyle = theme.accent;
        ctx.font = `600 11.5px ${SANS_FONT}`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(nudgeText, mx + mw / 2, top + 9, innerW);
      },
    });
  }

  if (unlockItems.length > 0) {
    rows.push({
      height: 18 + unlockItems.length * 30,
      gap: GAP_BLOCK,
      render: (top) => {
        ctx.fillStyle = theme.gold;
        ctx.font = `700 10px ${SANS_FONT}`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(`★ ${copy.unlockedBanner}`, innerX + 2, top);

        unlockItems.forEach((item, idx) => {
          const rowTop = top + 20 + idx * 30;
          const key = `${item.kind}:${item.id}`;
          const equipped = Boolean(state.equippedUnlockKeys[key]);
          ctx.fillStyle = theme.uiText;
          ctx.font = `700 13px ${SANS_FONT}`;
          ctx.textAlign = 'left';
          ctx.textBaseline = 'middle';
          ctx.fillText(item.label, innerX + 2, rowTop + 12, innerW - 86);
          drawArcadeButton(ctx, registry, {
            id: `equip-${key}`,
            x: innerX + innerW - 68,
            y: rowTop,
            w: 68,
            h: 26,
            label: equipped ? copy.equipped : copy.equip,
            fill: equipped ? `${theme.emerald}22` : `${theme.gold}1E`,
            textColor: equipped ? theme.emerald : theme.gold,
            border: equipped ? theme.emerald : theme.gold,
            radius: 7,
            fontSize: 11,
            onTap: () => {
              if (item.kind === 'world') actions.onEquipWorld(item.id as WorldId);
              else actions.onEquipChar(item.id as CharacterId);
            },
          });
        });
      },
    });
  }

  if (hasMistakes) {
    rows.push({
      height: 38,
      gap: GAP_BLOCK,
      render: (top) => {
        drawArcadeButton(ctx, registry, {
          id: 'go-revenge',
          x: innerX,
          y: top,
          w: innerW,
          h: 38,
          label: copy.revengeDrill(state.sessionMistakes.length),
          fill: `${theme.gold}14`,
          textColor: theme.gold,
          border: `${theme.gold}AA`,
          radius: 10,
          fontSize: 12.5,
          hovered: state.hoverHitId === 'go-revenge',
          pressed: state.pressedHitId === 'go-revenge',
          onTap: actions.onPracticeMistakes,
        });
      },
    });
  }

  if (canRescue) {
    rows.push({
      height: 44,
      gap: GAP_BLOCK,
      render: (top) => {
        drawArcadeButton(ctx, registry, {
          id: 'go-rescue-ad',
          x: innerX,
          y: top,
          w: innerW,
          h: 44,
          label: isTimed ? copy.rescueTimed : copy.rescueClassic,
          fill: theme.emerald,
          textColor: '#052E16',
          radius: 11,
          fontSize: 13,
          hovered: state.hoverHitId === 'go-rescue-ad',
          pressed: state.pressedHitId === 'go-rescue-ad',
          onTap: actions.onRescueAd,
        });
      },
    });
  }

  rows.push({
    height: 48,
    gap: GAP_BLOCK,
    render: (top) => {
      drawArcadeButton(ctx, registry, {
        id: 'go-play-again',
        x: innerX,
        y: top,
        w: innerW,
        h: 48,
        label: copy.playAgain,
        kbdHint: showKbd ? 'Space' : undefined,
        fill: theme.accent,
        textColor: theme.accentText,
        depthColor: theme.accentDeep,
        radius: 12,
        fontSize: 16,
        hovered: state.hoverHitId === 'go-play-again',
        pressed: state.pressedHitId === 'go-play-again',
        onTap: actions.onPlayAgain,
      });
    },
  });

  // Secondary actions stay below the primary one and lose their fills, so the
  // overlay has exactly one loud control.
  rows.push({
    height: 38,
    gap: GAP_TIGHT,
    render: (top) => {
      const gap = 8;
      if (hasBottomCards) {
        const wDuel = Math.round(innerW * 0.42);
        const wCard = Math.round(innerW * 0.3);
        const wMenu = innerW - wDuel - wCard - gap * 2;
        drawArcadeButton(ctx, registry, {
          id: 'go-share',
          x: innerX,
          y: top,
          w: wDuel,
          h: 38,
          label: copy.duelFriend,
          fill: `${theme.gold}14`,
          textColor: theme.gold,
          border: `${theme.gold}AA`,
          radius: 10,
          fontSize: 12,
          hovered: state.hoverHitId === 'go-share',
          pressed: state.pressedHitId === 'go-share',
          onTap: actions.onShareDuel,
        });
        drawArcadeButton(ctx, registry, {
          id: 'go-save-card',
          x: innerX + wDuel + gap,
          y: top,
          w: wCard,
          h: 38,
          label: copy.saveCard,
          fill: theme.uiSurfaceBg,
          textColor: theme.uiText,
          border: theme.uiSurfaceBorder,
          radius: 10,
          fontSize: 12,
          hovered: state.hoverHitId === 'go-save-card',
          pressed: state.pressedHitId === 'go-save-card',
          onTap: actions.onSaveCard,
        });
        drawArcadeButton(ctx, registry, {
          id: 'go-menu',
          x: innerX + wDuel + wCard + gap * 2,
          y: top,
          w: wMenu,
          h: 38,
          label: copy.mainMenu,
          fill: theme.uiSurfaceBg,
          textColor: theme.uiText,
          border: theme.uiSurfaceBorder,
          radius: 10,
          fontSize: 12,
          hovered: state.hoverHitId === 'go-menu',
          pressed: state.pressedHitId === 'go-menu',
          onTap: actions.onMainMenu,
        });
      } else {
        const halfW = (innerW - gap) / 2;
        drawArcadeButton(ctx, registry, {
          id: 'go-share',
          x: innerX,
          y: top,
          w: halfW,
          h: 38,
          label: copy.duelFriend,
          fill: `${theme.gold}14`,
          textColor: theme.gold,
          border: `${theme.gold}AA`,
          radius: 10,
          fontSize: 13,
          hovered: state.hoverHitId === 'go-share',
          pressed: state.pressedHitId === 'go-share',
          onTap: actions.onShareDuel,
        });
        drawArcadeButton(ctx, registry, {
          id: 'go-menu',
          x: innerX + halfW + gap,
          y: top,
          w: halfW,
          h: 38,
          label: copy.mainMenu,
          fill: theme.uiSurfaceBg,
          textColor: theme.uiText,
          border: theme.uiSurfaceBorder,
          radius: 10,
          fontSize: 13,
          hovered: state.hoverHitId === 'go-menu',
          pressed: state.pressedHitId === 'go-menu',
          onTap: actions.onMainMenu,
        });
      }
    },
  });

  const bodyH = rows.reduce((sum, row) => sum + row.gap + row.height, 0);
  const mh = PAD * 2 + bodyH;
  const my = Math.max(vp.safeTop + 8, Math.round((vp.height - mh) / 2));

  drawPanel(ctx, mx, my, mw, mh, {
    fill: theme.uiPanelBg,
    border: theme.uiPanelBorder,
    lineWidth: 1.5,
    radius: 18,
  });

  let cursor = my + PAD;
  for (const row of rows) {
    cursor += row.gap;
    row.render(cursor);
    cursor += row.height;
  }
}
