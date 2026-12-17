import type { WorldId } from '../../types';
import { drawCanvasIcon } from '../canvas-kit/icons';
import {
  ARCADE_FONT,
  Canvas2DLike,
  drawArcadeButton,
  drawModalScrim,
  drawPanel,
  drawRoundRect,
  HitRegistry,
} from '../canvas-kit/primitives';
import { drawStudioCharacter } from '../game/characterSprites';
import { CHARACTER_ROSTER, CharacterId, resolveCharacter } from '../game/constants';
import { getCharacterUnlockStatus, getWorldUnlockStatus } from '../game/progression';
import { ARENA_THEMES, getArenaTheme, WORLD_ORDER } from '../game/themes';
import { getShellCopy } from './copy';
import type { ShellPlatformAdapter, ShellViewState } from './types';

export interface DockRenderActions {
  onSetDockTab: (tab: 'heroes' | 'worlds') => void;
  onToggleDock: () => void;
  onCloseDock: () => void;
  onSelectHero: (charId: CharacterId) => void;
  onSelectWorld: (worldId: WorldId) => void;
  onCloseRankModal: () => void;
  onShareGroupRank: () => void;
}

function truncateToWidth(ctx: Canvas2DLike, text: string, maxWidth: number): string {
  if (ctx.measureText(text).width <= maxWidth) return text;
  const chars = Array.from(text);
  while (chars.length > 1) {
    chars.pop();
    const next = `${chars.join('')}…`;
    if (ctx.measureText(next).width <= maxWidth) return next;
  }
  return '…';
}

/** Draw a lock icon + label as one group that stays inside maxWidth. */
function drawLockedLabel(
  ctx: Canvas2DLike,
  label: string,
  x: number,
  maxWidth: number,
  centerX: number | null,
  textY: number,
  baseline: 'middle' | 'bottom',
  fontSize: number,
  color: string,
): void {
  const iconSize = fontSize;
  const gap = 3;
  const textMaxW = Math.max(0, maxWidth - iconSize - gap);
  const text = truncateToWidth(ctx, label, textMaxW);
  const textW = Math.min(textMaxW, ctx.measureText(text).width);
  const groupW = iconSize + gap + textW;
  const startX = centerX === null ? x : centerX - groupW / 2;
  const middleY = baseline === 'middle' ? textY : textY - fontSize * 0.5;
  ctx.fillStyle = color;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  drawCanvasIcon(ctx, 'lock', startX, middleY - iconSize / 2, iconSize, color);
  ctx.fillText(text, startX + iconSize + gap, middleY + 0.5, textMaxW);
}

function drawWorldMiniScene(
  ctx: Canvas2DLike,
  wid: WorldId,
  x: number,
  y: number,
  w: number,
  h: number,
  timeMs: number,
  unlocked: boolean,
): void {
  const wt = ARENA_THEMES[wid];
  const t = timeMs / 1000;
  ctx.save();
  drawRoundRect(ctx, x, y, w, h, 6);
  ctx.clip();
  if (!unlocked) ctx.globalAlpha = 0.48;
  ctx.fillStyle = wt.skyTop;
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = wt.skyBottom;
  ctx.fillRect(x, y + h * 0.52, w, h * 0.48);

  if (wid === 'cosmic') {
    const pts = [0.18, 0.24, 0.42, 0.16, 0.74, 0.28, 0.86, 0.14];
    for (let i = 0; i < pts.length; i += 2) {
      ctx.fillStyle = `rgba(248,250,252,${(0.55 + 0.45 * Math.sin(t * 3 + i)).toFixed(2)})`;
      ctx.fillRect(x + w * pts[i], y + h * pts[i + 1], 2, 2);
    }
    const ty = y + h * 0.34 + Math.sin(t * 2.4) * 1.5;
    ctx.fillStyle = wt.tileFace;
    ctx.fillRect(x + w * 0.44, ty, 10, 6);
    ctx.fillStyle = wt.accent;
    ctx.fillRect(x + w * 0.44, ty + 5, 10, 1.5);
  } else if (wid === 'espresso') {
    const cx = x + w * 0.38;
    const cy = y + h * 0.44;
    ctx.fillStyle = '#F5EBE0';
    ctx.fillRect(cx, cy, 10, 8);
    ctx.fillStyle = '#F59E0B';
    ctx.fillRect(cx + 2, cy + 2, 6, 3);
    ctx.strokeStyle = '#F5EBE0';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(cx + 11, cy + 4, 2.2, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    const s = (t * 2.4) % 1;
    ctx.fillStyle = 'rgba(254,243,199,0.78)';
    ctx.fillRect(cx + 2, cy - 3 - s * 4, 2, 2);
    ctx.fillRect(cx + 6, cy - 2 - ((s + 0.5) % 1) * 4, 2, 2);
  } else if (wid === 'paper') {
    ctx.strokeStyle = 'rgba(37,99,235,0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let gx = x + 7; gx < x + w; gx += 7) { ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); }
    for (let gy = y + 6; gy < y + h; gy += 6) { ctx.moveTo(x, gy); ctx.lineTo(x + w, gy); }
    ctx.stroke();
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(x + w - 9, y + 7, 4, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const sx = x + w * 0.5;
    const hy = y + h * 0.54;
    ctx.fillStyle = '#F472B6';
    ctx.beginPath();
    ctx.arc(sx, hy - 1, 6, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = 'rgba(34,211,238,0.68)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (const dy of [0, 4, 9]) { ctx.moveTo(x, hy + dy); ctx.lineTo(x + w, hy + dy); }
    for (let i = -2; i <= 2; i += 1) { ctx.moveTo(sx + i * 5, hy); ctx.lineTo(sx + i * 14, y + h); }
    ctx.stroke();
  }
  if (wid !== 'neon') {
    ctx.fillStyle = wt.floorLine;
    ctx.fillRect(x, y + h - 4, w, 2);
  }
  ctx.restore();
  drawRoundRect(ctx, x, y, w, h, 6);
  ctx.strokeStyle = unlocked ? 'rgba(255,255,255,0.28)' : 'rgba(148,163,184,0.22)';
  ctx.lineWidth = 1;
  ctx.stroke();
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

  // Collapsed: one row. The stage already shows the character and the sky,
  // so the bar does not draw them again.
  if (!state.dockOpen) {
    const barW = isWide ? Math.min(340, panelW) : panelW;
    const barH = 48;
    const barX = (vp.width - barW) / 2;
    const barY = vp.height - vp.safeBottom - barH - (isWide ? 16 : 12);
    const hovered = isHovered('dock-toggle');

    drawPanel(ctx, barX, barY, barW, barH, {
      fill: theme.uiPanelBg,
      border: hovered ? theme.accent : theme.uiPanelBorder,
      lineWidth: 1,
      radius: 14,
    });

    const chipW = 84;
    const chipH = 32;
    const chipX = barX + barW - chipW - 8;
    const chipY = barY + (barH - chipH) / 2;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = theme.uiText;
    ctx.font = `700 14px ${ARCADE_FONT}`;
    ctx.fillText(activeChar.label[lang], barX + 16, barY + barH / 2 + 0.5, chipX - barX - 24);

    drawPanel(ctx, chipX, chipY, chipW, chipH, {
      fill: theme.uiSurfaceBg,
      border: theme.uiSurfaceBorder,
      lineWidth: 1,
      radius: 9,
    });
    const dotX = chipX + 15;
    const dotY = chipY + chipH / 2;
    ctx.save();
    ctx.beginPath();
    ctx.arc(dotX, dotY, 6, 0, Math.PI * 2);
    ctx.fillStyle = theme.swatch[0];
    ctx.fill();
    ctx.beginPath();
    ctx.arc(dotX, dotY, 6, -Math.PI * 0.25, Math.PI * 0.75);
    ctx.fillStyle = theme.swatch[1];
    ctx.fill();
    ctx.beginPath();
    ctx.arc(dotX, dotY, 6, 0, Math.PI * 2);
    ctx.strokeStyle = theme.isLight ? 'rgba(15,23,42,0.2)' : 'rgba(255,255,255,0.28)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();
    ctx.fillStyle = theme.accent;
    ctx.font = `700 13px ${ARCADE_FONT}`;
    ctx.textAlign = 'center';
    ctx.fillText(copy.customizeBtn, chipX + 53, chipY + chipH / 2 + 0.5, chipW - 30);

    registry.add({
      id: 'dock-toggle',
      x: barX,
      y: barY,
      w: barW,
      h: barH,
      onTap: actions.onToggleDock,
    });
    return;
  }

  // Expanded drawer overlay with tap-outside scrim dismiss
  registry.clear();
  drawModalScrim(ctx, vp.width, vp.height, 0.58, registry, actions.onCloseDock);

  const dockW = isWide ? Math.min(720, vp.width - 40) : Math.min(360, vp.width - 20);
  const dockX = (vp.width - dockW) / 2;
  const dockH = isWide ? 140 : 186;
  const dockY = vp.height - vp.safeBottom - dockH - (isWide ? 16 : 12);

  drawPanel(ctx, dockX, dockY, dockW, dockH, {
    fill: theme.uiPanelBg,
    border: theme.uiPanelBorder,
    lineWidth: 1.2,
    radius: 18,
  });
  // Swallow taps inside drawer panel so they don't bubble to scrim
  registry.add({
    id: 'dock-panel',
    x: dockX,
    y: dockY,
    w: dockW,
    h: dockH,
    onTap: () => {},
  });

  drawArcadeButton(ctx, registry, {
    id: 'tab-heroes',
    x: dockX + 12,
    y: dockY + 12,
    w: 86,
    h: 30,
    label: copy.heroesTab,
    fill: state.dockTab === 'heroes' ? theme.accent : theme.uiSurfaceBg,
    textColor: state.dockTab === 'heroes' ? theme.accentText : theme.uiMuted,
    radius: 9,
    fontSize: 12,
    onTap: () => actions.onSetDockTab('heroes'),
  });
  drawArcadeButton(ctx, registry, {
    id: 'tab-worlds',
    x: dockX + 106,
    y: dockY + 12,
    w: 86,
    h: 30,
    label: copy.worldsTab,
    fill: state.dockTab === 'worlds' ? theme.accent : theme.uiSurfaceBg,
    textColor: state.dockTab === 'worlds' ? theme.accentText : theme.uiMuted,
    radius: 9,
    fontSize: 12,
    onTap: () => actions.onSetDockTab('worlds'),
  });
  drawArcadeButton(ctx, registry, {
    id: 'dock-close',
    x: dockX + dockW - 42,
    y: dockY + 12,
    w: 30,
    h: 30,
    label: '×',
    fill: theme.uiSurfaceBg,
    textColor: theme.uiMuted,
    border: theme.uiSurfaceBorder,
    radius: 9,
    fontSize: 16,
    onTap: actions.onCloseDock,
  });

  if (state.dockTab === 'heroes') {
    const cols = isWide ? 8 : 4;
    const cellW = (dockW - 24 - (cols - 1) * 8) / cols;
    const cellH = isWide ? 76 : 58;
    CHARACTER_ROSTER.forEach((ch, idx) => {
      const row = Math.floor(idx / cols);
      const col = idx % cols;
      const bx = dockX + 12 + col * (cellW + 8);
      const by = dockY + 52 + row * (cellH + 8);
      const st = getCharacterUnlockStatus(ch.id, state.progress);
      const sel = activeChar.id === ch.id;

      drawPanel(ctx, bx, by, cellW, cellH, {
        fill: sel ? `${theme.accent}2E` : theme.uiSurfaceBg,
        border: sel ? theme.accent : isHovered(`hero-${ch.id}`) ? theme.uiText : theme.uiSurfaceBorder,
        lineWidth: sel ? 1.8 : 1,
        radius: 10,
      });

      ctx.save();
      drawRoundRect(ctx, bx + 1, by + 1, cellW - 2, cellH - 2, 9);
      ctx.clip();
      if (!st.unlocked) ctx.globalAlpha = 0.42;
      drawStudioCharacter(ctx as unknown as CanvasRenderingContext2D, {
        x: bx + cellW / 2,
        y: by + (isWide ? 48 : 34),
        size: isWide ? 32 : 24,
        avatar: ch.avatar,
        mood: sel ? 'idle' : 'waiting',
        timeMs: sel ? timeMs : 0,
        showShadow: false,
      });
      ctx.restore();

      const heroColor = sel ? theme.accent : st.unlocked ? theme.uiText : theme.uiMuted;
      ctx.fillStyle = heroColor;
      ctx.font = `700 11px ${ARCADE_FONT}`;
      if (st.unlocked) {
        ctx.textAlign = 'center';
        ctx.textBaseline = 'bottom';
        ctx.fillText(ch.label[lang], bx + cellW / 2, by + cellH - 5, cellW - 8);
      } else {
        drawLockedLabel(ctx, ch.label[lang], bx, cellW - 8, bx + cellW / 2, by + cellH - 5, 'bottom', 11, heroColor);
      }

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
    const cellW = (dockW - 24 - (cols - 1) * 8) / cols;
    const cellH = isWide ? 76 : 58;
    WORLD_ORDER.forEach((wid, idx) => {
      const row = Math.floor(idx / cols);
      const col = idx % cols;
      const bx = dockX + 12 + col * (cellW + 8);
      const by = dockY + 52 + row * (cellH + 8);
      const wTheme = ARENA_THEMES[wid];
      const st = getWorldUnlockStatus(wid, state.progress);
      const sel = state.progress.selectedWorld === wid;

      drawPanel(ctx, bx, by, cellW, cellH, {
        fill: sel ? `${theme.accent}2E` : theme.uiSurfaceBg,
        border: sel ? theme.accent : isHovered(`world-${wid}`) ? theme.uiText : theme.uiSurfaceBorder,
        lineWidth: sel ? 1.8 : 1,
        radius: 10,
      });

      const miniW = isWide ? 48 : 42;
      const miniH = isWide ? 28 : 26;
      drawWorldMiniScene(ctx, wid, bx + 10, by + (isWide ? 10 : 16), miniW, miniH, timeMs, st.unlocked);

      const worldColor = sel ? theme.accent : st.unlocked ? theme.uiText : theme.uiMuted;
      const worldFont = isWide ? 13 : 12;
      const worldMaxW = isWide ? cellW - 20 : cellW - miniW - 24;
      const textX = isWide ? bx + 10 : bx + miniW + 18;
      const textY = isWide ? by + cellH - 10 : by + cellH / 2 + 1;
      ctx.fillStyle = worldColor;
      ctx.font = `700 ${worldFont}px ${ARCADE_FONT}`;
      if (st.unlocked) {
        ctx.textAlign = 'left';
        ctx.textBaseline = isWide ? 'bottom' : 'middle';
        ctx.fillText(wTheme.label[lang], textX, textY, worldMaxW);
      } else {
        drawLockedLabel(
          ctx,
          wTheme.label[lang],
          textX,
          worldMaxW,
          null,
          textY,
          isWide ? 'bottom' : 'middle',
          worldFont,
          worldColor,
        );
      }
      if (isWide) {
        ctx.fillStyle = theme.uiMuted;
        ctx.font = `700 11px ${ARCADE_FONT}`;
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(
          st.unlocked ? (sel ? '✓' : '') : `${st.progress}/${st.target}`,
          bx + miniW + 18,
          by + 16,
          cellW - miniW - 26,
        );
      }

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
    h: 44,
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
    h: 44,
    label: copy.close,
    fill: theme.uiSurfaceBg,
    textColor: theme.uiText,
    border: theme.uiSurfaceBorder,
    fontSize: 13,
    onTap: actions.onCloseRankModal,
  });
}
