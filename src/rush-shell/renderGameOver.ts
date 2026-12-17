import { PlayMode, WorldId } from '../../types';
import { drawCanvasIcon } from '../canvas-kit/icons';
import {
  ARCADE_FONT,
  type ArcadeButtonOptions,
  Canvas2DLike,
  DISPLAY_FONT,
  drawArcadeButton,
  drawModalScrim,
  drawPanel,
  HitRegistry,
  MONO_FONT,
} from '../canvas-kit/primitives';
import { CharacterId, getCharacterById } from '../game/constants';
import { computeRunRank } from '../game/progression';
import type { SimHudSnapshot } from '../game/simulation';
import { ARENA_THEMES, getArenaTheme } from '../game/themes';
import { getShellCopy } from './copy';
import type { GameOverModalActions, ShellPlatformAdapter, ShellViewState } from './types';

declare const __WX_CN_RELEASE__: boolean | undefined;

interface GoCopy {
  rivalWon: (s: number, t: number) => string; rivalLost: (s: number, t: number) => string;
  runComplete: string; outOfLives: string; drillComplete: string; drillPartial: string; newBest: string;
  solved: string; accuracy: string; maxStreak: string; best: string;
  gapToBest: (n: number) => string; gapToRank: (n: number, g: string) => string;
  unlockedBanner: string; equip: string; equipped: string; revengeDrill: (n: number) => string;
  rescueTimed: string; rescueClassic: string; playAgain: string; duelFriend: string;
}

const EN_GO_COPY: GoCopy = {
  rivalWon: (s, t) => `You beat it: ${s} vs ${t}`, rivalLost: (s, t) => `Didn't beat it: ${s} vs ${t}`,
  runComplete: 'Sprint Complete', outOfLives: 'Out of Lives', drillComplete: 'Mistakes Cleared', drillPartial: 'Drill Complete',
  newBest: 'NEW BEST', solved: 'SOLVED', accuracy: 'ACCURACY', maxStreak: 'STREAK', best: 'BEST',
  gapToBest: (n) => `Only ${n} away from Personal Best!`, gapToRank: (n, g) => `Only ${n} more for ${g}-Rank!`,
  unlockedBanner: 'NEW UNLOCK!', equip: 'Equip', equipped: 'Active',
  revengeDrill: (n) => `Revenge Drill (${n} ${n === 1 ? 'mistake' : 'mistakes'})`,
  rescueTimed: '▶ Watch Ad · +15s Overtime', rescueClassic: '▶ Watch Ad · Revive & Continue',
  playAgain: 'Play Again', duelFriend: 'Challenge a friend',
};

const ZH_GO_COPY: GoCopy = {
  rivalWon: (s, t) => `超过了：${s} : ${t}`, rivalLost: (s, t) => `没超过：${s} : ${t}`,
  runComplete: '本局结算', outOfLives: '没命了', drillComplete: '错题清零', drillPartial: '巩固结算',
  newBest: '破纪录', solved: '答对', accuracy: '正确率', maxStreak: '最高连击', best: '最高分',
  gapToBest: (n) => `只差 ${n} 题打破个人纪录！`, gapToRank: (n, g) => `再多答 ${n} 题冲上 ${g} 级！`,
  unlockedBanner: '新解锁！', equip: '立即换上', equipped: '已装备',
  revengeDrill: (n) => `错题复仇（${n} 题）`,
  rescueTimed: '▶ 看视频 +15 秒加时冲刺', rescueClassic: '▶ 看视频满血复活继续',
  playAgain: '再来一局', duelFriend: '好友同题 PK',
};

/** Spacing scale for the end card. Roomy is the default; snug is the fallback when the
 *  roomy card would not fit the viewport (short phones, WeChat chrome, rescue + unlocks).
 *  Every tappable row stays at least 44px tall in both. */
interface EndCardSpacing {
  pad: number; block: number; tight: number;
  header: number; metric: number; unlock: number; revenge: number; cta: number; quiet: number;
}
const ROOMY: EndCardSpacing = { pad: 24, block: 22, tight: 12, header: 56, metric: 84, unlock: 64, revenge: 48, cta: 52, quiet: 48 };
const SNUG: EndCardSpacing = { pad: 18, block: 14, tight: 8, header: 50, metric: 70, unlock: 54, revenge: 44, cta: 48, quiet: 44 };
const CTA_DEPTH = 3;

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
  const goCopy =
    (typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__) || lang === 'zh'
      ? ZH_GO_COPY
      : EN_GO_COPY;
  const copy = { ...getShellCopy(lang), ...goCopy };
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

  const mw = Math.min(420, vp.width - 24);
  const mx = (vp.width - mw) / 2;
  const button = (opts: Omit<ArcadeButtonOptions, 'hovered' | 'pressed'>) =>
    drawArcadeButton(ctx, registry, { ...opts, hovered: state.hoverHitId === opts.id, pressed: state.pressedHitId === opts.id });
  const text = (str: string, x: number, y: number, font: string, color: string, align: 'left' | 'center' = 'center', base: 'top' | 'middle' = 'middle', maxW?: number) => {
    ctx.font = font; ctx.fillStyle = color; ctx.textAlign = align; ctx.textBaseline = base;
    ctx.fillText(str, x, y, maxW);
  };

  registry.clear();
  drawModalScrim(ctx, vp.width, vp.height, 0.68);

  // Rows are built first so the panel height and the drawing can never drift
  // apart. Every state-dependent row contributes its own exact height.
  const buildRows = (sp: EndCardSpacing): OverlayRow[] => {
    const innerX = mx + sp.pad;
    const innerW = mw - sp.pad * 2;
    const rows: OverlayRow[] = [];
    const heading =
      state.endReason === 'drill'
        ? (hasMistakes ? copy.drillPartial : copy.drillComplete)
        : isTimed
          ? copy.runComplete
          : copy.outOfLives;

    rows.push({
      height: sp.header,
      gap: 0,
      render: (top) => {
        const textW = innerW - sp.header - 16;
        text(heading, innerX, top + 2, `700 20px ${ARCADE_FONT}`, theme.uiText, 'left', 'top', textW);
        const subTop = top + sp.header - 22;
        if (state.isNewRecord && snap.score > 0) {
          ctx.font = `700 12px ${MONO_FONT}`;
          const chipW = Math.max(64, ctx.measureText(copy.newBest).width + 20);
          drawPanel(ctx, innerX, subTop, chipW, 22, { fill: `${theme.gold}24`, border: theme.gold, lineWidth: 1, radius: 11 });
          text(copy.newBest, innerX + chipW / 2, subTop + 11.5, ctx.font, theme.gold);
        } else {
          text(rank.label[lang], innerX, subTop + 11.5, `600 13px ${ARCADE_FONT}`, theme.uiMuted, 'left', 'middle', textW);
        }
        const bs = sp.header;
        drawPanel(ctx, innerX + innerW - bs, top, bs, bs, { fill: `${rank.color}1A`, border: `${rank.color}CC`, lineWidth: 1.2, radius: 14 });
        text(rank.grade, innerX + innerW - bs / 2, top + bs / 2 + 1, `700 ${Math.round(bs * 0.46)}px ${DISPLAY_FONT}`, rank.color);
      },
    });

    if (state.activeRivalRun) {
      const target = state.activeRivalRun.targetScore;
      rows.push({
        height: 34,
        gap: sp.tight,
        render: (top) => {
          const tone = beatRival ? theme.emerald : theme.coral;
          drawPanel(ctx, innerX, top, innerW, 34, { fill: `${tone}1A`, border: `${tone}AA`, radius: 11 });
          text(beatRival ? copy.rivalWon(snap.score, target) : copy.rivalLost(snap.score, target), mx + mw / 2, top + 17.5, `700 12.5px ${ARCADE_FONT}`, tone, 'center', 'middle', innerW - 20);
        },
      });
    }

    if (hasSurpass && shared) {
      rows.push({
        height: 44,
        gap: sp.tight,
        render: (top) => ctx.drawImage(shared, 0, 0, shared.width, shared.height, innerX, top, innerW, 44),
      });
    }

    rows.push({
      height: sp.metric,
      gap: sp.block,
      render: (top) => {
        drawPanel(ctx, innerX, top, innerW, sp.metric, { fill: theme.uiSurfaceBg, border: theme.uiSurfaceBorder, radius: 16 });
        const colW = innerW / 3;
        const stats = [
          { k: copy.solved, v: String(snap.score), c: theme.uiText },
          { k: copy.accuracy, v: `${snap.accuracy}%`, c: theme.emerald },
          { k: isTimed ? copy.maxStreak : copy.best, v: isTimed ? `×${snap.bestStreak}` : String(bestScore), c: theme.uiText },
        ];
        const valuePx = sp.metric >= 80 ? 25 : 22;
        const blockH = 13 + 8 + valuePx;
        const labelTop = top + (sp.metric - blockH) / 2;
        ctx.fillStyle = theme.uiSurfaceBorder;
        for (let i = 1; i < 3; i += 1) ctx.fillRect(Math.round(innerX + colW * i), top + 18, 1, sp.metric - 36);
        stats.forEach((st, i) => {
          const cx = innerX + colW * i + colW / 2;
          text(st.k, cx, labelTop, `600 12px ${ARCADE_FONT}`, theme.uiMuted, 'center', 'top', colW - 12);
          text(st.v, cx, labelTop + 21, `700 ${valuePx}px ${MONO_FONT}`, st.c, 'center', 'top', colW - 12);
        });
      },
    });

    if (nudgeText) {
      rows.push({
        height: 20,
        gap: sp.tight,
        render: (top) => text(nudgeText, mx + mw / 2, top + 10, `600 13px ${ARCADE_FONT}`, theme.accent, 'center', 'middle', innerW),
      });
    }

    if (unlockItems.length > 0) {
      const itemGap = 8;
      rows.push({
        height: unlockItems.length * sp.unlock + (unlockItems.length - 1) * itemGap,
        gap: sp.block,
        render: (top) => {
          unlockItems.forEach((item, idx) => {
            const rowTop = top + idx * (sp.unlock + itemGap);
            const key = `${item.kind}:${item.id}`;
            const id = `equip-${key}`;
            const equipped = Boolean(state.equippedUnlockKeys[key]);
            drawPanel(ctx, innerX, rowTop, innerW, sp.unlock, { fill: `${theme.gold}12`, border: `${theme.gold}55`, radius: 16 });
            const tx = innerX + 16, btnW = 96, btnH = 44;
            drawCanvasIcon(ctx, 'star', tx, rowTop + sp.unlock * 0.31 - 7, 14, theme.gold);
            text(copy.unlockedBanner, tx + 20, rowTop + sp.unlock * 0.31 + 0.5, `700 12px ${ARCADE_FONT}`, theme.gold, 'left', 'middle', innerW - btnW - 56);
            text(item.label, tx, rowTop + sp.unlock * 0.68 + 0.5, `700 15px ${ARCADE_FONT}`, theme.uiText, 'left', 'middle', innerW - btnW - 44);
            button({
              id,
              x: innerX + innerW - btnW - (sp.unlock - btnH) / 2,
              y: rowTop + (sp.unlock - btnH) / 2,
              w: btnW,
              h: btnH,
              label: equipped ? copy.equipped : copy.equip,
              fill: equipped ? `${theme.emerald}22` : `${theme.gold}22`,
              textColor: equipped ? theme.emerald : theme.gold,
              border: equipped ? theme.emerald : theme.gold,
              radius: 12,
              fontSize: 13,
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
        height: sp.revenge,
        gap: sp.block,
        render: (top) => {
          button({
            id: 'go-revenge', x: innerX, y: top, w: innerW, h: sp.revenge,
            label: copy.revengeDrill(state.sessionMistakes.length),
            fill: `${theme.gold}14`, textColor: theme.gold, border: `${theme.gold}99`,
            radius: 14, fontSize: 14, onTap: actions.onPracticeMistakes,
          });
        },
      });
    }

    if (canRescue) {
      rows.push({
        height: sp.revenge,
        gap: sp.block,
        render: (top) => {
          button({
            id: 'go-rescue-ad', x: innerX, y: top, w: innerW, h: sp.revenge,
            label: isTimed ? copy.rescueTimed : copy.rescueClassic,
            fill: theme.emerald, textColor: '#052E16', radius: 14, fontSize: 14, onTap: actions.onRescueAd,
          });
        },
      });
    }

    rows.push({
      height: sp.cta + CTA_DEPTH,
      gap: sp.block,
      render: (top) => {
        button({
          id: 'go-play-again', x: innerX, y: top, w: innerW, h: sp.cta,
          label: copy.playAgain, kbdHint: showKbd ? 'Space' : undefined,
          fill: theme.accent, textColor: theme.accentText, depthColor: theme.accentDeep,
          radius: 15, fontSize: 17, onTap: actions.onPlayAgain,
        });
      },
    });

    // One primary above. Two quiet actions below, each wide enough to read.
    // The score image is a poster of numbers the card already shows.
    rows.push({
      height: sp.quiet,
      gap: sp.tight,
      render: (top) => {
        const gap = 10;
        const halfW = (innerW - gap) / 2;
        const quiet = (id: string, x: number, label: string, onTap: () => void) =>
          button({
            id, x, y: top, w: halfW, h: sp.quiet, label,
            fill: theme.uiSurfaceBg, textColor: theme.uiText, border: theme.uiSurfaceBorder,
            radius: 14, fontSize: 14, onTap,
          });
        quiet('go-share', innerX, copy.duelFriend, actions.onShareDuel);
        quiet('go-menu', innerX + halfW + gap, copy.mainMenu, actions.onMainMenu);
      },
    });
    return rows;
  };

  const heightOf = (sp: EndCardSpacing, rows: OverlayRow[]) =>
    sp.pad * 2 + rows.reduce((sum, row) => sum + row.gap + row.height, 0);
  const roomyRows = buildRows(ROOMY);
  const fitsRoomy = heightOf(ROOMY, roomyRows) <= vp.height - vp.safeTop - vp.safeBottom - 32;
  const sp = fitsRoomy ? ROOMY : SNUG;
  const rows = fitsRoomy ? roomyRows : buildRows(SNUG);
  const mh = heightOf(sp, rows);
  const my = Math.max(vp.safeTop + 8, Math.round(vp.safeTop + (vp.height - vp.safeTop - vp.safeBottom - mh) / 2));

  // Two passes of the translucent panel token make the card read as solid paper,
  // so arena tiles settling behind it never bleed through the numbers.
  drawPanel(ctx, mx, my, mw, mh, { fill: theme.uiPanelBg, radius: 24 });
  drawPanel(ctx, mx, my, mw, mh, {
    fill: theme.uiPanelBg,
    border: theme.uiPanelBorder,
    lineWidth: 1.5,
    radius: 24,
  });

  let cursor = my + sp.pad;
  for (const row of rows) {
    cursor += row.gap;
    row.render(cursor);
    cursor += row.height;
  }
}
