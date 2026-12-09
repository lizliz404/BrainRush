import type { WorldId } from '../../types';
import {
  Canvas2DLike,
  drawArcadeButton,
  drawModalScrim,
  drawPanel,
  drawRoundRect,
  HitRegistry,
  SANS_FONT,
} from '../canvas-kit/primitives';
import { drawStudioCharacter } from '../game/characterSprites';
import { CHARACTER_ROSTER, CharacterId, resolveCharacter } from '../game/constants';
import { getCharacterUnlockStatus, getWorldUnlockStatus } from '../game/progression';
import { ARENA_THEMES, getArenaTheme, WORLD_ORDER } from '../game/themes';
import { getShellCopy } from './copy';
import type { ShellPlatformAdapter, ShellViewState } from './types';

export interface DockRenderActions {
  onSetDockTab: (tab: 'heroes' | 'worlds') => void;
  onSelectHero: (charId: CharacterId) => void;
  onSelectWorld: (worldId: WorldId) => void;
  onCloseRankModal: () => void;
  onShareGroupRank: () => void;
}

export function renderHeroWorldDock(
  ctx: Canvas2DLike,
  registry: HitRegistry,
  state: ShellViewState,
  panelW: number,
  isWide: boolean,
  actions: DockRenderActions,
  timeMs: number,
): void {
  const { viewport: vp, lang } = state;
  const theme = getArenaTheme(state.progress.selectedWorld);
  const copy = getShellCopy(lang);
  const activeChar = resolveCharacter(state.avatar);
  const isHovered = (id: string) => state.hoverHitId === id;

  const dockW = isWide ? Math.min(720, vp.width - 40) : panelW;
  const dockX = (vp.width - dockW) / 2;
  const dockH = isWide ? 114 : 148;
  const dockY = vp.height - vp.safeBottom - dockH - (isWide ? 10 : 6);

  drawPanel(ctx, dockX, dockY, dockW, dockH, {
    fill: theme.uiPanelBg,
    border: theme.uiPanelBorder,
    lineWidth: 1,
    radius: 16,
  });

  drawArcadeButton(ctx, registry, {
    id: 'tab-heroes',
    x: dockX + 10,
    y: dockY + 9,
    w: 84,
    h: 25,
    label: copy.heroesTab,
    fill: state.dockTab === 'heroes' ? theme.accent : theme.uiSurfaceBg,
    textColor: state.dockTab === 'heroes' ? theme.accentText : theme.uiMuted,
    radius: 7,
    fontSize: 12,
    onTap: () => actions.onSetDockTab('heroes'),
  });
  drawArcadeButton(ctx, registry, {
    id: 'tab-worlds',
    x: dockX + 100,
    y: dockY + 9,
    w: 84,
    h: 25,
    label: copy.worldsTab,
    fill: state.dockTab === 'worlds' ? theme.accent : theme.uiSurfaceBg,
    textColor: state.dockTab === 'worlds' ? theme.accentText : theme.uiMuted,
    radius: 7,
    fontSize: 12,
    onTap: () => actions.onSetDockTab('worlds'),
  });

  ctx.fillStyle = theme.uiMuted;
  ctx.font = `600 11px ${SANS_FONT}`;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  ctx.fillText(
    `${activeChar.label[lang]} · ${theme.label[lang]}`,
    dockX + dockW - 12,
    dockY + 21.5,
    dockW - 210,
  );

  if (state.dockTab === 'heroes') {
    const cols = isWide ? 8 : 4;
    const cellW = (dockW - 20 - (cols - 1) * 6) / cols;
    const cellH = isWide ? 64 : 46;
    CHARACTER_ROSTER.forEach((ch, idx) => {
      const row = Math.floor(idx / cols);
      const col = idx % cols;
      const bx = dockX + 10 + col * (cellW + 6);
      const by = dockY + 40 + row * (cellH + 6);
      const st = getCharacterUnlockStatus(ch.id, state.progress);
      const sel = activeChar.id === ch.id;

      drawPanel(ctx, bx, by, cellW, cellH, {
        fill: sel ? `${theme.accent}2E` : theme.uiSurfaceBg,
        border: sel ? theme.accent : isHovered(`hero-${ch.id}`) ? theme.uiText : theme.uiSurfaceBorder,
        lineWidth: sel ? 1.8 : 1,
        radius: 9,
      });

      ctx.save();
      drawRoundRect(ctx, bx + 1, by + 1, cellW - 2, cellH - 2, 8);
      ctx.clip();
      if (!st.unlocked) ctx.globalAlpha = 0.42;
      drawStudioCharacter(ctx as unknown as CanvasRenderingContext2D, {
        x: bx + cellW / 2,
        y: by + (isWide ? 42 : 27),
        size: isWide ? 30 : 22,
        avatar: ch.avatar,
        mood: sel ? 'idle' : 'waiting',
        timeMs: sel ? timeMs : 0,
        showShadow: false,
      });
      ctx.restore();

      ctx.fillStyle = sel ? theme.accent : st.unlocked ? theme.uiText : theme.uiMuted;
      ctx.font = `700 10px ${SANS_FONT}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'bottom';
      ctx.fillText(
        st.unlocked ? ch.label[lang] : `🔒 ${ch.label[lang]}`,
        bx + cellW / 2,
        by + cellH - 3,
        cellW - 6,
      );

      registry.add({
        id: `hero-${ch.id}`,
        x: bx,
        y: by,
        w: cellW,
        h: cellH,
        onTap: () => actions.onSelectHero(ch.id),
      });
    });
  } else {
    const cols = isWide ? 4 : 2;
    const cellW = (dockW - 20 - (cols - 1) * 6) / cols;
    const cellH = isWide ? 64 : 46;
    WORLD_ORDER.forEach((wid, idx) => {
      const row = Math.floor(idx / cols);
      const col = idx % cols;
      const bx = dockX + 10 + col * (cellW + 6);
      const by = dockY + 40 + row * (cellH + 6);
      const wTheme = ARENA_THEMES[wid];
      const st = getWorldUnlockStatus(wid, state.progress);
      const sel = state.progress.selectedWorld === wid;

      drawPanel(ctx, bx, by, cellW, cellH, {
        fill: sel ? `${theme.accent}2E` : theme.uiSurfaceBg,
        border: sel ? theme.accent : isHovered(`world-${wid}`) ? theme.uiText : theme.uiSurfaceBorder,
        lineWidth: sel ? 1.8 : 1,
        radius: 9,
      });

      wTheme.swatch.forEach((hex, si) => {
        ctx.beginPath();
        ctx.arc(bx + 15 + si * 14, by + 17, 5, 0, Math.PI * 2);
        ctx.fillStyle = hex;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      });

      ctx.fillStyle = sel ? theme.accent : st.unlocked ? theme.uiText : theme.uiMuted;
      ctx.font = `700 12px ${SANS_FONT}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'bottom';
      ctx.fillText(
        st.unlocked ? wTheme.label[lang] : `🔒 ${wTheme.label[lang]}`,
        bx + 10,
        by + cellH - (isWide ? 10 : 6),
        cellW - 20,
      );

      registry.add({
        id: `world-${wid}`,
        x: bx,
        y: by,
        w: cellW,
        h: cellH,
        onTap: () => actions.onSelectWorld(wid),
      });
    });
  }
}

export function renderRankModal(
  ctx: Canvas2DLike,
  registry: HitRegistry,
  state: ShellViewState,
  platform: ShellPlatformAdapter,
  actions: Pick<DockRenderActions, 'onCloseRankModal' | 'onShareGroupRank'>,
): void {
  const { viewport: vp, lang } = state;
  const theme = getArenaTheme(state.progress.selectedWorld);
  const copy = getShellCopy(lang);

  registry.clear();
  drawModalScrim(ctx, vp.width, vp.height, 0.72, registry, actions.onCloseRankModal);
  const rw = Math.round(Math.min(330, vp.width - 40));
  const rh = 330;
  const rx = (vp.width - rw) / 2;
  const ry = (vp.height - rh) / 2 - 20;
  const shared = platform.getSharedOverlayCanvas?.();
  if (shared && shared.width > 0 && shared.height > 0) {
    ctx.drawImage(shared, 0, 0, shared.width, shared.height, rx, ry, rw, rh);
  }
  drawArcadeButton(ctx, registry, {
    id: 'share-group-rank',
    x: rx,
    y: ry + rh + 12,
    w: (rw - 10) / 2,
    h: 40,
    label: copy.shareGroup,
    fill: theme.gold,
    textColor: '#1A1204',
    fontSize: 13,
    onTap: actions.onShareGroupRank,
  });
  drawArcadeButton(ctx, registry, {
    id: 'close-rank',
    x: rx + (rw + 10) / 2,
    y: ry + rh + 12,
    w: (rw - 10) / 2,
    h: 40,
    label: copy.close,
    fill: theme.uiSurfaceBg,
    textColor: theme.uiText,
    border: theme.uiSurfaceBorder,
    fontSize: 13,
    onTap: actions.onCloseRankModal,
  });
}
