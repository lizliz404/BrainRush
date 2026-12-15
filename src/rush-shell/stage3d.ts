import { Difficulty, PlayMode, SubjectMode, WorldId } from '../../types';
import { drawCanvasIcon } from '../canvas-kit/icons';
import { Canvas2DLike, HitRegistry, MONO_FONT, SANS_FONT } from '../canvas-kit/primitives';
import { drawStudioCharacter } from '../game/characterSprites';
import { getWorldUnlockStatus } from '../game/progression';
import { ARENA_THEMES, getArenaTheme, WORLD_ORDER } from '../game/themes';
import type { ShellViewState, Stage3dMotion } from './types';

export interface Menu3DStageBounds { x: number; y: number; w: number; h: number; compact: boolean; }
export interface Menu3DStageActions { onTapCube: () => void; onSelectWorld: (worldId: WorldId) => void; }

type V3 = readonly [number, number, number];
type Rgb = readonly [number, number, number];

const { sin: S, cos: C, min: MN, max: MX, hypot: HY, PI } = Math;
const TAU = PI * 2;
const CAM = 4.4;
const SPD: Record<Difficulty, number> = { [Difficulty.EASY]: 0.55, [Difficulty.NORMAL]: 1, [Difficulty.HARD]: 1.32, [Difficulty.DEVIL]: 1.65 };
// 8 unit cube vertices from bitmask: x=bit0, y=bit1, z=bit2 -> 6 outward CCW quad faces
const FACES = ['4576', '1023', '5137', '0462', '0154', '6732'];

export const createStage3dMotion = (): Stage3dMotion =>
  ({ yaw: 0.52, pitch: 0.34, vyaw: 0, vpitch: 0, bounce: 0, vbounce: 0, lastMs: 0, drag: null });

export const kickStage3d = (m: Stage3dMotion, vyaw = 2.8, vbounce = 4.2): void => {
  m.vyaw += vyaw;
  m.vbounce = MX(m.vbounce, vbounce);
};

const hexRgb = (h: string): Rgb =>
  h.length === 7 && h[0] === '#'
    ? [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]
    : [236, 240, 246];

const mix = (a: Rgb, b: Rgb, t: number, al = 1): string => {
  const k = t < 0 ? 0 : t > 1 ? 1 : t;
  const r = (a[0] + (b[0] - a[0]) * k) | 0, g = (a[1] + (b[1] - a[1]) * k) | 0, bl = (a[2] + (b[2] - a[2]) * k) | 0;
  return al < 1 ? `rgba(${r},${g},${bl},${al.toFixed(2)})` : `rgb(${r},${g},${bl})`;
};

const rot = (x: number, y: number, z: number, p: number, yaw: number, r: number): V3 => {
  const cp = C(p), sp = S(p), cy = C(yaw), sy = S(yaw), cr = C(r), sr = S(r);
  const y1 = y * cp - z * sp, z1 = y * sp + z * cp, x2 = x * cy + z1 * sy;
  return [x2 * cr - y1 * sr, x2 * sr + y1 * cr, -x * sy + z1 * cy];
};

const proj = (v: V3, cx: number, cy: number, s: number) => {
  const k = CAM / (CAM - v[2]);
  return { x: cx + v[0] * s * k, y: cy + v[1] * s * k, z: v[2], k };
};

export function renderMenu3DStage(
  ctx: Canvas2DLike, registry: HitRegistry, state: ShellViewState,
  bounds: Menu3DStageBounds, actions: Menu3DStageActions, timeMs: number, nowMs: number,
): void {
  const { x, y, w, h, compact } = bounds;
  const theme = getArenaTheme(state.progress.selectedWorld);
  const m = state.stage3d;
  const spd = SPD[state.difficulty] ?? 1;
  const modeColor = state.playMode === PlayMode.DAILY_60 ? theme.gold : state.playMode === PlayMode.CLASSIC ? theme.emerald : theme.accent;
  const hovered = state.hoverHitId === 'menu-3d-cube';
  const dt = m.lastMs > 0 ? MN(0.05, MX(0, (timeMs - m.lastMs) / 1000)) : 0.016;
  m.lastMs = timeMs;
  const t = timeMs / 1000;

  if (!m.drag) {
    m.vyaw *= Math.exp(-3.4 * dt);
    m.vpitch = (m.vpitch + ((hovered ? 0.24 : 0.34) + S(t * 0.9 * spd) * 0.07 - m.pitch) * 7.5 * dt) * Math.exp(-4.6 * dt);
    m.yaw += (0.52 * spd + m.vyaw) * dt;
    m.pitch = MX(-1.05, MN(1.05, m.pitch + m.vpitch * dt));
  }
  m.vbounce = (m.vbounce - 48 * m.bounce * dt) * Math.exp(-7.2 * dt);
  m.bounce = MX(-0.35, MN(0.85, m.bounce + m.vbounce * dt));

  const swH = 28, visH = MX(66, h - swH - 6), floorY = y + visH - (compact ? 8 : 18);
  const depth = compact ? MN(38, visH * 0.42) : MN(72, visH * 0.26);
  const cubeR = compact ? MX(19, MN(27, visH * 0.26)) : MX(36, MN(54, MN(w, visH) * 0.175));
  const cubeCx = compact ? x + w * 0.39 : x + w * 0.46;
  const bob = S(t * 2.1 * spd) * (compact ? 3.5 : 6.5) + m.bounce * (compact ? 9 : 14);
  const cubeCy = y + visH * (compact ? 0.44 : 0.46) - bob;

  const line = (x0: number, y0: number, x1: number, y1: number) => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); };
  const circ = (cx: number, cy: number, r: number, a0 = 0, a1 = TAU) => { ctx.beginPath(); ctx.arc(cx, cy, r, a0, a1); };
  const fillEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string) => {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(rx > 1 ? rx : 1, ry > 1 ? ry : 1);
    circ(0, 0, 1); ctx.restore(); ctx.fillStyle = fill; ctx.fill();
  };

  // 1. Perspective runway ground grid
  const rcx = x + w * 0.5, hy = floorY - depth, th = w * 0.28, bh = w * 0.48;
  ctx.save();
  fillEllipse(rcx, hy + depth * 0.35, w * 0.44, depth * 0.85, theme.horizonGlow);
  ctx.strokeStyle = theme.laneDivider; ctx.lineWidth = 1;
  for (let i = -3; i <= 3; i += 1) line(rcx + (i / 3) * th, hy, rcx + (i / 3) * bh, floorY + 8);
  for (let j = 1; j <= 3; j += 1) {
    const p = j / 3, q = p * p, half = th + q * (bh - th);
    ctx.globalAlpha = 0.28 + p * 0.42;
    line(rcx - half, hy + q * depth, rcx + half, hy + q * depth);
  }
  ctx.globalAlpha = 0.34; ctx.strokeStyle = modeColor; ctx.lineWidth = 4; line(rcx - bh * 0.88, floorY, rcx + bh * 0.88, floorY);
  ctx.globalAlpha = 0.88; ctx.strokeStyle = theme.floorLine; ctx.lineWidth = 1.8; line(rcx - bh * 0.92, floorY, rcx + bh * 0.92, floorY);
  ctx.restore();

  // 2. Dynamic ground drop shadow
  const sh = MX(0.62, MN(1.16, 1 - bob * 0.016));
  fillEllipse(cubeCx, floorY - 2, cubeR * 1.15 * sh, cubeR * 0.28 * sh,
    theme.isLight ? `rgba(15,23,42,${(0.14 * sh).toFixed(2)})` : `rgba(0,0,0,${(0.38 * sh).toFixed(2)})`);

  // 3. Tilted equatorial halo + 3 orbiting micro-satellites (depth sorted)
  const rp = 0.62 + m.pitch * 0.24, rr = -0.25 + S(t * 0.55) * 0.08;
  const ringPt = (a: number) => proj(rot(C(a) * 1.66, 0, S(a) * 1.66, rp, 0, rr), cubeCx, cubeCy, cubeR);
  const ring: ReturnType<typeof ringPt>[] = [];
  for (let i = 0; i < 32; i += 1) ring.push(ringPt((i / 32) * TAU));
  const satColors = [modeColor, theme.gold, theme.coral];
  const sats = satColors.map((c, i) => ({ p: ringPt(t * 1.15 * spd + m.yaw * 0.4 + (i * TAU) / 3), c }));

  const drawOrbit = (front: boolean) => {
    ctx.save(); ctx.strokeStyle = modeColor; ctx.lineWidth = front ? (hovered ? 2.4 : 1.9) : 1.3; ctx.globalAlpha = front ? (hovered ? 0.92 : 0.72) : 0.26;
    for (let i = 0; i < 32; i += 1) {
      const a = ring[i], b = ring[(i + 1) & 31];
      if (((a.z + b.z) * 0.5 >= 0) === front) line(a.x, a.y, b.x, b.y);
    }
    for (const { p: s, c } of sats) {
      if ((s.z >= 0) !== front) continue;
      const r = (compact ? 3.2 : 4.6) * s.k;
      ctx.fillStyle = c; ctx.globalAlpha = front ? 0.28 : 0.14; circ(s.x, s.y, r * 1.85); ctx.fill();
      ctx.globalAlpha = front ? 0.96 : 0.45;
      ctx.beginPath(); ctx.moveTo(s.x, s.y - r); ctx.lineTo(s.x + r, s.y); ctx.lineTo(s.x, s.y + r); ctx.lineTo(s.x - r, s.y); ctx.closePath(); ctx.fill();
    }
    ctx.restore();
  };
  drawOrbit(false);

  // 4. 3D beveled prism with directional Lambert shading derived from ArenaTheme tokens
  const sy = 1 + m.bounce * 0.2, sx = 1 / Math.sqrt(sy > 0.7 ? sy : 0.7), roll = S(t * 0.65 * spd) * 0.11;
  const rotV: V3[] = [];
  for (let i = 0; i < 8; i += 1) rotV.push(rot((i & 1 ? 1 : -1) * sx, (i & 2 ? 1 : -1) * sy, (i & 4 ? 1 : -1) * sx, m.pitch, m.yaw, roll));
  const pv = rotV.map((v) => proj(v, cubeCx, cubeCy, cubeR));
  const fRgb = hexRgb(theme.tileFace), aRgb = hexRgb(theme.tileFaceActive), pRgb = hexRgb(theme.tilePlinth), mRgb = hexRgb(modeColor), tRgb = hexRgb(theme.tileTextActive);

  const vis: Array<{ pts: typeof pv; z: number; diff: number; dot: number }> = [];
  for (const fs of FACES) {
    const i0 = +fs[0], i1 = +fs[1], i2 = +fs[2], i3 = +fs[3];
    const v0 = rotV[i0], v1 = rotV[i1], v2 = rotV[i2], v3 = rotV[i3];
    const nx = (v1[1] - v0[1]) * (v3[2] - v0[2]) - (v1[2] - v0[2]) * (v3[1] - v0[1]);
    const ny = (v1[2] - v0[2]) * (v3[0] - v0[0]) - (v1[0] - v0[0]) * (v3[2] - v0[2]);
    const nz = (v1[0] - v0[0]) * (v3[1] - v0[1]) - (v1[1] - v0[1]) * (v3[0] - v0[0]);
    const nl = HY(nx, ny, nz) || 1, ux = nx / nl, uy = ny / nl, uz = nz / nl;
    const fx = (v0[0] + v1[0] + v2[0] + v3[0]) * 0.25, fy = (v0[1] + v1[1] + v2[1] + v3[1]) * 0.25, fz = (v0[2] + v1[2] + v2[2] + v3[2]) * 0.25;
    const dot = (ux * -fx + uy * -fy + uz * (CAM - fz)) / (HY(-fx, -fy, CAM - fz) || 1);
    if (dot > 0) vis.push({ pts: [pv[i0], pv[i1], pv[i2], pv[i3]], z: fz, diff: MX(0, MN(1, ux * -0.45 + uy * -0.74 + uz * 0.5)), dot });
  }
  vis.sort((a, b) => a.z - b.z);

  let top = vis[0] ?? null;
  const poly = (pts: typeof pv, cx: number, cy: number, k: number) => {
    ctx.beginPath();
    for (let i = 0; i < 4; i += 1) {
      const px = cx + (pts[i].x - cx) * k, py = cy + (pts[i].y - cy) * k;
      if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
    }
    ctx.closePath();
  };
  for (const f of vis) {
    if (f.dot > top.dot) top = f;
    const lit = 0.24 + f.diff * 0.76, cx = (f.pts[0].x + f.pts[1].x + f.pts[2].x + f.pts[3].x) * 0.25, cy = (f.pts[0].y + f.pts[1].y + f.pts[2].y + f.pts[3].y) * 0.25;
    poly(f.pts, cx, cy, 1);
    ctx.fillStyle = mix(pRgb, fRgb, lit * 0.88); ctx.fill();
    ctx.strokeStyle = mix(pRgb, mRgb, 0.35 + f.diff * 0.55, hovered ? 0.9 : 0.72); ctx.lineWidth = compact ? 1.2 : 1.5; ctx.stroke();
    poly(f.pts, cx, cy, 0.84);
    ctx.fillStyle = mix(pRgb, f.diff > 0.5 ? aRgb : fRgb, lit + 0.14); ctx.fill();
    ctx.save(); ctx.globalAlpha = 0.2 + f.diff * 0.36; ctx.strokeStyle = theme.tileSheen; ctx.lineWidth = 1; ctx.stroke(); ctx.restore();
  }

  if (top && top.dot > 0.34) {
    const [p0, p1, p2, p3] = top.pts;
    const span = MN(HY(p1.x - p0.x, p1.y - p0.y), HY(p3.x - p0.x, p3.y - p0.y));
    if (span > 16) {
      const isMath = state.subjectMode === SubjectMode.MATH, fs = MX(9, Math.round(span * (isMath ? 0.27 : 0.24)));
      ctx.save();
      ctx.translate((p0.x + p1.x + p2.x + p3.x) * 0.25, (p0.y + p1.y + p2.y + p3.y) * 0.25);
      ctx.rotate(Math.atan2(p1.y - p0.y, p1.x - p0.x));
      ctx.globalAlpha = 0.88 * MN(1, (top.dot - 0.34) / 0.34);
      ctx.fillStyle = mix(tRgb, mRgb, theme.isLight ? 0.25 : 0.35);
      ctx.font = `700 ${fs}px ${isMath ? MONO_FONT : SANS_FONT}`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(isMath ? '+ ×' : 'Aa', 0, -fs * 0.56);
      ctx.fillText(isMath ? '÷ =' : 'A⇄中', 0, fs * 0.56);
      ctx.restore();
    }
  }
  drawOrbit(true);

  drawStudioCharacter(ctx as unknown as CanvasRenderingContext2D, {
    x: compact ? x + w * 0.72 : x + w * 0.78, y: floorY, size: compact ? MX(40, MN(50, visH * 0.46)) : 60,
    avatar: state.avatar, mood: nowMs < state.menuCheerUntil ? 'happy' : 'waiting',
    timeMs, vx: 0, facing: -1, showShadow: true,
    shadowColor: theme.isLight ? 'rgba(15,23,42,0.16)' : 'rgba(0,0,0,0.42)', feverColor: theme.gold,
  });

  const hitR = cubeR * 1.95, hitTop = MX(y, cubeCy - hitR);
  const fireTap = () => { kickStage3d(m, 3.1, 5.2); actions.onTapCube(); };
  registry.add({
    id: 'menu-3d-cube', x: MX(x, cubeCx - hitR), y: hitTop, w: MN(w, hitR * 2), h: MX(44, MN(y + visH, cubeCy + hitR) - hitTop),
    onTap: fireTap,
    onPress: (px, py) => { m.drag = { startX: px, startY: py, lastX: px, lastY: py, moved: false }; m.vyaw = 0; m.vpitch = 0; },
    onDrag: (px, py) => {
      const d = m.drag; if (!d) return;
      const dx = px - d.lastX, dy = py - d.lastY;
      if (HY(px - d.startX, py - d.startY) > 6) d.moved = true;
      m.yaw += dx * 0.015; m.pitch = MX(-1.1, MN(1.1, m.pitch - dy * 0.013));
      m.vyaw = dx * 0.28; m.vpitch = -dy * 0.22;
      d.lastX = px; d.lastY = py;
    },
    onRelease: () => { const tap = !m.drag?.moved; m.drag = null; if (tap) fireTap(); },
  });

  const swW = 32, swGap = 10, swX0 = rcx - (WORLD_ORDER.length * swW + (WORLD_ORDER.length - 1) * swGap) / 2, swY = y + h - swH;
  WORLD_ORDER.forEach((wid, i) => {
    const wt = ARENA_THEMES[wid], st = getWorldUnlockStatus(wid, state.progress);
    const active = state.progress.selectedWorld === wid, id = `world-swatch-${wid}`;
    const bx = swX0 + i * (swW + swGap), scx = bx + swW / 2, scy = swY + swH / 2;
    ctx.save();
    if (active || state.hoverHitId === id) {
      circ(scx, scy, 12); ctx.strokeStyle = active ? theme.accent : theme.uiMuted; ctx.lineWidth = active ? 2 : 1.2; ctx.stroke();
    }
    if (!st.unlocked) ctx.globalAlpha = 0.45;
    circ(scx, scy, 9); ctx.fillStyle = wt.swatch[0]; ctx.fill();
    circ(scx, scy, 9, -PI * 0.25, PI * 0.75); ctx.fillStyle = wt.swatch[1]; ctx.fill();
    circ(scx, scy, 9); ctx.strokeStyle = theme.isLight ? 'rgba(15,23,42,0.22)' : 'rgba(255,255,255,0.28)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.restore();
    if (!st.unlocked) drawCanvasIcon(ctx, 'lock', scx - 5, scy - 5, 10, theme.uiText);
    registry.add({ id, x: bx, y: swY, w: swW, h: swH, onTap: () => actions.onSelectWorld(wid) });
  });
}
