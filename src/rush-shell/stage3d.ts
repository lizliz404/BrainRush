import { Difficulty, PlayMode, SubjectMode, WorldId } from '../../types';
import { drawCanvasIcon } from '../canvas-kit/icons';
import { Canvas2DLike, HitRegistry, SANS_FONT } from '../canvas-kit/primitives';
import { drawStudioCharacter } from '../game/characterSprites';
import { getWorldUnlockStatus } from '../game/progression';
import { ARENA_THEMES, getArenaTheme, WORLD_ORDER } from '../game/themes';
import type { ShellViewState, Stage3dMotion } from './types';

export interface Menu3DStageBounds { x: number; y: number; w: number; h: number; compact: boolean; }
export interface Menu3DStageActions { onTapCube: () => void; onSelectWorld: (worldId: WorldId) => void; }

type V3 = readonly [number, number, number];
type Rgb = readonly number[];
type Pt = { x: number; y: number };

const { sin: S, cos: C, min: MN, max: MX, hypot: HY, PI } = Math;
const TAU = PI * 2;
const QUARTER = PI / 2;
/** Camera distance in cube half-sizes: weak perspective keeps the affine face mapping exact to <2%. */
const CAM = 6;
/** Poised isometric tilt and the resting yaw that shows one dominant face plus its neighbour. */
const PITCH = 0.5;
const REST_YAW = -0.56;
/** Seconds per deliberate quarter turn at NORMAL, and the share of it spent turning. */
const TURN_PERIOD = 3.6;
const TURN_SHARE = 0.3;
const SPD: Record<Difficulty, number> = { [Difficulty.EASY]: 0.8, [Difficulty.NORMAL]: 1, [Difficulty.HARD]: 1.25, [Difficulty.DEVIL]: 1.5 };
/** Unit vector toward the key light: upper-left, slightly in front. */
const LIGHT: V3 = [-0.46, -0.74, 0.5];
// Vertex index bits: x = 1, y = 2 (screen down), z = 4 (toward camera).
// Faces list corners as [TL, TR, BR, BL] seen from outside: front, right, back, left, top.
const FACES: ReadonlyArray<readonly [number, number, number, number]> = [[4, 5, 7, 6], [5, 1, 3, 7], [1, 0, 2, 3], [0, 4, 6, 2], [0, 1, 5, 4]];
const TOP_FACE = 4;

export const createStage3dMotion = (): Stage3dMotion =>
  ({ yaw: 0, pitch: PITCH, vyaw: 0, vpitch: 0, bounce: 0, vbounce: 0, lastMs: 0, drag: null });

export const kickStage3d = (m: Stage3dMotion, vyaw = 2.8, vbounce = 4.2): void => {
  m.vyaw += vyaw;
  m.vbounce = MX(m.vbounce, vbounce);
};

/** Theme colour tokens used here are all #RRGGBB. */
const hexRgb = (h: string): Rgb => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lerp = (a: Rgb, b: Rgb, t: number): Rgb => a.map((v, i) => (v + (b[i] - v) * MN(1, t)) | 0);
const css = (c: Rgb, al = 1) => `rgba(${c},${al})`;
const mix = (a: Rgb, b: Rgb, t: number, al = 1) => css(lerp(a, b, t), al);

const smooth = (f: number) => f * f * (3 - 2 * f);

export function renderMenu3DStage(
  ctx: Canvas2DLike, registry: HitRegistry, state: ShellViewState,
  bounds: Menu3DStageBounds, actions: Menu3DStageActions, timeMs: number, nowMs: number,
): void {
  const { x, y, w, h, compact } = bounds;
  const theme = getArenaTheme(state.progress.selectedWorld);
  const g2 = ctx as unknown as CanvasRenderingContext2D; // gradients only
  const m = state.stage3d;
  const spd = SPD[state.difficulty];
  const isDaily = state.playMode === PlayMode.DAILY_60, isClassic = state.playMode === PlayMode.CLASSIC;
  const modeColor = isDaily ? theme.gold : isClassic ? theme.emerald : theme.accent;
  const modeText = isDaily ? '#1A1204' : isClassic ? (theme.isLight ? '#FFFFFF' : '#052E16') : theme.accentText;
  const hovered = state.hoverHitId === 'menu-3d-cube';
  const dt = m.lastMs > 0 ? MN(0.05, MX(0, (timeMs - m.lastMs) / 1000)) : 0.016;
  m.lastMs = timeMs;
  const t = timeMs / 1000;

  // Motion: free spin from taps/drags decays, then settles onto the nearest quarter so the
  // cube always comes to rest on its poised pose. No roll, ever.
  if (!m.drag) {
    m.vyaw *= Math.exp(-2.6 * dt);
    m.yaw += m.vyaw * dt;
    if (Math.abs(m.vyaw) < 0.6) m.yaw += (Math.round(m.yaw / QUARTER) * QUARTER - m.yaw) * MN(1, 3.2 * dt);
    m.pitch += ((hovered ? PITCH - 0.07 : PITCH) - m.pitch) * MN(1, 5 * dt);
  }
  m.vbounce = (m.vbounce - 48 * m.bounce * dt) * Math.exp(-7.2 * dt);
  m.bounce = MX(-0.35, MN(0.85, m.bounce + m.vbounce * dt));
  const ph = (t * spd) / TURN_PERIOD, turn = ph - Math.floor(ph);
  const yaw = REST_YAW + (Math.floor(ph) + (turn < TURN_SHARE ? smooth(turn / TURN_SHARE) : 1)) * QUARTER + m.yaw;

  const swH = 28, visH = MX(66, h - swH - 8), floorY = y + visH - (compact ? 4 : 14);
  const cubeR = compact ? MX(20, MN(42, visH * 0.21)) : MX(36, MN(56, MN(w, visH) * 0.16));
  const cubeCx = compact ? x + w * 0.4 : x + w * 0.45;
  const bob = S(t * 1.7) * (compact ? 3 : 5) + m.bounce * (compact ? 9 : 14) + (hovered ? 3 : 0);
  const cubeCy = floorY - cubeR * 2.55 - bob;
  const rcx = x + w * 0.5;
  const ink = hexRgb(theme.tileText), paper = hexRgb(theme.tileFace), plinth = hexRgb(theme.tilePlinth), acc = hexRgb(theme.accent);
  const shade = lerp(plinth, acc, theme.isLight ? 0.14 : 0.3);
  const ambient = theme.isLight ? 0.5 : 0.36;

  const ellipse = (cx: number, cy: number, rx: number, ry: number, fill: unknown) => {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(MX(1, rx), MX(1, ry));
    ctx.beginPath(); ctx.arc(0, 0, 1, 0, TAU); ctx.fillStyle = fill; ctx.fill(); ctx.restore();
  };
  const paint = (g: CanvasGradient, ...stops: string[]) => { stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)); return g; };
  const CLEAR = 'rgba(0,0,0,0)';
  const radial = (c: string) => paint(g2.createRadialGradient(0, 0, 0, 0, 0, 1), c, CLEAR);

  // 1. Calm ground: a soft light pool and one fading floor line for the hero to stand on.
  ellipse(rcx, floorY, w * 0.44, MX(10, visH * 0.12), radial(theme.horizonGlow));
  ctx.save(); ctx.globalAlpha = theme.isLight ? 0.4 : 0.55; ctx.lineWidth = 1.5;
  ctx.strokeStyle = paint(g2.createLinearGradient(x + w * 0.06, 0, x + w * 0.94, 0), CLEAR, theme.floorLine, CLEAR);
  ctx.beginPath(); ctx.moveTo(x + w * 0.06, floorY); ctx.lineTo(x + w * 0.94, floorY); ctx.stroke(); ctx.restore();

  // 2. Ambient contact shadow that tightens as the cube rises; a back glow on dark worlds.
  const lift = MX(0.6, MN(1.1, 1 - bob * 0.012));
  ellipse(cubeCx, floorY, cubeR * 1.55 * lift, cubeR * 0.3 * lift,
    radial(theme.isLight ? `rgba(15,23,42,${0.2 * lift})` : `rgba(0,0,0,${0.5 * lift})`));
  if (!theme.isLight) ellipse(cubeCx, cubeCy, cubeR * 2.6, cubeR * 2.6, radial(css(acc, 0.2)));

  // 3. Project the cube: yaw on a level turntable, then the fixed camera tilt.
  const sq = 1 + m.bounce * 0.16, sxz = 1 / Math.sqrt(MX(0.7, sq));
  const cy0 = C(yaw), sy0 = S(yaw), cp = C(m.pitch), sp = S(m.pitch);
  const rv: V3[] = [], pv: Pt[] = [];
  for (let i = 0; i < 8; i += 1) {
    const vx = (i & 1 ? 1 : -1) * sxz, vy = (i & 2 ? 1 : -1) * sq, vz = (i & 4 ? 1 : -1) * sxz;
    const x1 = vx * cy0 + vz * sy0, z1 = -vx * sy0 + vz * cy0;
    const v: V3 = [x1, vy * cp + z1 * sp, -vy * sp + z1 * cp];
    const k = CAM / (CAM - v[2]);
    rv.push(v); pv.push({ x: cubeCx + v[0] * cubeR * k, y: cubeCy + v[1] * cubeR * k });
  }

  const vis: Array<{ f: number; ids: readonly number[]; pts: Pt[]; facing: number; diff: number }> = [];
  FACES.forEach((ids, f) => {
    const pts = ids.map((i) => pv[i]);
    let area = 0;
    for (let i = 0; i < 4; i += 1) area += pts[i].x * pts[(i + 1) & 3].y - pts[(i + 1) & 3].x * pts[i].y;
    if (area <= 0) return;
    const a = rv[ids[0]], b = rv[ids[1]], d = rv[ids[3]];
    const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], wx = d[0] - a[0], wy = d[1] - a[1], wz = d[2] - a[2];
    const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx, nl = HY(nx, ny, nz) || 1;
    vis.push({ f, ids, pts, facing: nz / nl, diff: MX(0, (nx * LIGHT[0] + ny * LIGHT[1] + nz * LIGHT[2]) / nl) });
  });

  const path = (pts: Pt[]) => {
    ctx.beginPath(); ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < 4; i += 1) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
  };
  const rr = (bx: number, by: number, bw: number, bh: number, r: number) => {
    ctx.beginPath(); ctx.moveTo(bx + r, by);
    ctx.arcTo(bx + bw, by, bx + bw, by + bh, r); ctx.arcTo(bx + bw, by + bh, bx, by + bh, r);
    ctx.arcTo(bx, by + bh, bx, by, r); ctx.arcTo(bx, by, bx + bw, by, r); ctx.closePath();
  };
  const isMath = state.subjectMode === SubjectMode.MATH;
  const glyph = (color: string, ...pts: number[]) => {
    ctx.strokeStyle = color; ctx.beginPath();
    for (let i = 0; i + 3 < pts.length; i += 4) { ctx.moveTo(pts[i], pts[i + 1]); ctx.lineTo(pts[i + 2], pts[i + 3]); }
    ctx.stroke();
  };
  // Emblems live in a 200×200 face box (−100…100) so fonts stay at integer px everywhere.
  const drawEmblem = (faceFill: string) => {
    ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    if (isMath) {
      rr(-68, -68, 136, 136, 26); ctx.fillStyle = mix(paper, hexRgb(modeColor), 0.12); ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = mix(paper, hexRgb(modeColor), 0.3); ctx.stroke();
      glyph(mix(paper, ink, 0.2), 0, -52, 0, 52, -52, 0, 52, 0);
      ctx.lineWidth = 10;
      glyph(modeColor, -47, -34, -21, -34, -34, -47, -34, -21);
      glyph(mix(ink, paper, 0.1), 21, -34, 47, -34);
      glyph(mix(ink, paper, 0.1), -43, 25, -25, 43, -25, 25, -43, 43);
      glyph(modeColor, 21, 27, 47, 27, 21, 41, 47, 41);
    } else {
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      rr(-12, -70, 82, 82, 19); ctx.fillStyle = mix(ink, paper, 0.04); ctx.fill();
      ctx.fillStyle = theme.tileFace; ctx.font = `700 40px ${SANS_FONT}`; ctx.fillText('En', 30, -29);
      rr(-70, -12, 82, 82, 19); ctx.lineWidth = 11; ctx.strokeStyle = faceFill; ctx.stroke();
      ctx.fillStyle = modeColor; ctx.fill();
      ctx.fillStyle = modeText; ctx.font = `700 50px ${SANS_FONT}`; ctx.fillText('文', -29, 31);
    }
  };

  const edgeUse = new Map<number, number>();
  for (const v of vis) for (let i = 0; i < 4; i += 1) {
    const a = v.ids[i], b = v.ids[(i + 1) & 3], key = a < b ? a * 8 + b : b * 8 + a;
    edgeUse.set(key, (edgeUse.get(key) || 0) + 1);
  }
  for (const v of vis) {
    const top = v.f === TOP_FACE;
    const faceFill = mix(shade, paper, ambient + (1 - ambient) * v.diff + (top ? 0.06 : 0));
    path(v.pts); ctx.fillStyle = faceFill; ctx.fill();
    const [p0, p1, p2, p3] = v.pts;
    const span = MN(HY(p1.x - p0.x, p1.y - p0.y), HY(p3.x - p0.x, p3.y - p0.y));
    ctx.save(); path(v.pts); ctx.clip();
    ctx.transform(((p1.x - p0.x) + (p2.x - p3.x)) / 400, ((p1.y - p0.y) + (p2.y - p3.y)) / 400,
      ((p3.x - p0.x) + (p2.x - p1.x)) / 400, ((p3.y - p0.y) + (p2.y - p1.y)) / 400,
      (p0.x + p1.x + p2.x + p3.x) / 4, (p0.y + p1.y + p2.y + p3.y) / 4);
    ctx.fillStyle = paint(g2.createLinearGradient(0, -100, 0, 100), `rgba(255,255,255,${top ? 0.22 : 0.16})`, 'rgba(0,0,0,0.05)');
    ctx.fillRect(-100, -100, 200, 200);
    if (!top && span > 14 && v.facing > 0.1) { ctx.globalAlpha = MN(1, (v.facing - 0.1) / 0.28); drawEmblem(faceFill); }
    ctx.restore();
  }
  // Crisp bevels: a light rim on ridges between lit faces, a firm line on the silhouette.
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  edgeUse.forEach((n, key) => {
    const a = pv[key >> 3], b = pv[key & 7];
    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
    if (n > 1) { ctx.strokeStyle = theme.tileSheen; ctx.globalAlpha = theme.isLight ? 0.95 : 0.7; ctx.lineWidth = 1.4; }
    else { ctx.strokeStyle = mix(shade, ink, theme.isLight ? 0.25 : 0.1); ctx.globalAlpha = hovered ? 0.95 : 0.7; ctx.lineWidth = compact ? 1.25 : 1.5; }
    ctx.stroke();
  });
  ctx.restore();

  drawStudioCharacter(ctx as unknown as CanvasRenderingContext2D, {
    x: compact ? x + w * 0.74 : x + w * 0.78, y: floorY, size: compact ? MX(40, MN(52, visH * 0.4)) : 60,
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
      m.yaw += dx * 0.015; m.pitch = MX(0.18, MN(0.95, m.pitch + dy * 0.01));
      m.vyaw = dx * 0.28;
      d.lastX = px; d.lastY = py;
    },
    onRelease: () => { const tap = !m.drag?.moved; m.drag = null; if (tap) fireTap(); },
  });

  const swW = 32, swGap = 12, swX0 = rcx - (WORLD_ORDER.length * swW + (WORLD_ORDER.length - 1) * swGap) / 2, swY = y + h - swH;
  WORLD_ORDER.forEach((wid, i) => {
    const wt = ARENA_THEMES[wid], st = getWorldUnlockStatus(wid, state.progress);
    const active = state.progress.selectedWorld === wid, id = `world-swatch-${wid}`;
    const bx = swX0 + i * (swW + swGap), scx = bx + swW / 2, scy = swY + swH / 2;
    const circ = (r: number, a0 = 0, a1 = TAU) => { ctx.beginPath(); ctx.arc(scx, scy, r, a0, a1); };
    ctx.save();
    if (active || state.hoverHitId === id) {
      circ(12.5); ctx.strokeStyle = active ? theme.accent : theme.uiMuted; ctx.lineWidth = active ? 2 : 1.2; ctx.stroke();
    }
    if (!st.unlocked) ctx.globalAlpha = 0.45;
    circ(9); ctx.fillStyle = wt.swatch[0]; ctx.fill();
    circ(9, -PI * 0.25, PI * 0.75); ctx.fillStyle = wt.swatch[1]; ctx.fill();
    circ(9); ctx.strokeStyle = theme.isLight ? 'rgba(15,23,42,0.22)' : 'rgba(255,255,255,0.28)'; ctx.lineWidth = 1; ctx.stroke();
    ctx.restore();
    if (!st.unlocked) drawCanvasIcon(ctx, 'lock', scx - 5, scy - 5, 10, theme.uiText);
    registry.add({ id, x: bx, y: swY, w: swW, h: swH, onTap: () => actions.onSelectWorld(wid) });
  });
}
