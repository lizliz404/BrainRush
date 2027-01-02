import { Canvas2DLike } from './primitives';

// Chunky two-tone arcade vector icons on a 24×24 grid.
// Pure Canvas2D path calls (round caps/joins, solid fills + subtle duotone core tints):
// sharp at any DPR on Web and WeChat with zero DOM/SVG/image overhead.
//
// Each icon is a compact path program. Lowercase letters are commands; every other char is
// one number on a half-unit grid: value = (charCode - 35) / 2, '#' = 0, ';' = 12, 'K' = 20.
//   m x y · l x y · c x1 y1 x2 y2 x y · r x y w h radius · z close
//   o cx cy r a0 a1 (new arc) · a (continuing arc, angles in 30° steps)
//   t duotone tint fill + stroke · s stroke · f fill · b fill + stroke
export type CanvasIconName =
  | 'play' | 'pause' | 'sliders' | 'gear' | 'speaker-on' | 'speaker-off' | 'calendar' | 'flag'
  | 'timer' | 'math' | 'word' | 'rank' | 'star' | 'lock' | 'heart' | 'fire';

const ICONS: Record<CanvasIconName, string> = {
  play: 'm2-lH;2Izb',
  pause: 'r/-+?&br?-+?&b',
  sliders: 'm+0lK0m+;lK;m+FlKFsr=,,+&br07,+&br;B,+&b',
  gear: 'o;;*#;o;;1#;m;(l;-m;Il;Nm(;l-;mI;lN;m..l11mH.lE1m.Hl1EmHHlEEs',
  'speaker-on': 'm*6l26;.;H2@*@zbo<;*8>o<;18>s',
  'speaker-off': 'm*6l26;.;H2@*@zbmB5lLAmL5lBAs',
  calendar: 'r+.CA)tr+.C+&fm4*l40mB*lB0sm;;l=@B@>C?H;E7H8C4@9@zf',
  flag: 'm/,lH4/=ztm/Kl/,s',
  timer: 'o;>1#;tm;>l;6m;>lAAm6*l@*m;*l;0mF1lI.s',
  math: 'r*,EA*tm0;l:;m56l5@m?8lF8m?>lF>s',
  word: 'r)+88(tr8688(tm30l32m.3l83m06l7<m76l0<m>FlB<FFm@ClECs',
  rank: 'm1,lE,E6a;6-#/zto/3\' )5oG3\'5Am;@l;Im4JlBJs'.replace(/ /g, ''),
  star: 'm;*l@6M7C?FL;E0L3?)766zt',
  lock: 'r.8=6(tm48l43o;3*/;mB3lB8so;A&#;f',
  heart: 'm;Kc;K)A)5c)/-+3+c6+9-;0c=-@+C+cI+M/M5cMA;K;Kzt',
  fire: 'm;)c<0H5H@a;@0#/c.</917c2;4=6=c9=:;98c837.;)zt',
};

/** Draw a 24×24-grid two-tone vector icon into the box (x, y, size, size). */
export function drawCanvasIcon(
  ctx: Canvas2DLike,
  name: CanvasIconName,
  x: number,
  y: number,
  size: number,
  color: string,
): void {
  const k = size / 24;
  const d = ICONS[name];
  const n = () => (d.charCodeAt(i++) - 35) / 2;
  let i = 0;
  let op = '';
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(k, k);
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  // Tactile arcade weight (~2.2px at 24×24), staying legible at tiny badge sizes.
  ctx.lineWidth = Math.max(2.15, 1.15 / k);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  while (i < d.length) {
    if (d[i] >= 'a') op = d[i++];
    if (op === 'm') { ctx.moveTo(n(), n()); op = 'l'; }
    else if (op === 'l') ctx.lineTo(n(), n());
    else if (op === 'c') ctx.bezierCurveTo(n(), n(), n(), n(), n(), n());
    else if (op === 'o' || op === 'a') {
      const cx = n(), cy = n(), r = n(), a0 = (n() * Math.PI) / 6, a1 = (n() * Math.PI) / 6;
      if (op === 'o') ctx.moveTo(cx + r * Math.cos(a0), cy + r * Math.sin(a0));
      ctx.arc(cx, cy, r, a0, a1);
    } else if (op === 'r') {
      const bx = n(), by = n(), w = n(), h = n(), r = n();
      ctx.moveTo(bx + r, by);
      ctx.arcTo(bx + w, by, bx + w, by + h, r);
      ctx.arcTo(bx + w, by + h, bx, by + h, r);
      ctx.arcTo(bx, by + h, bx, by, r);
      ctx.arcTo(bx, by, bx + w, by, r);
      ctx.closePath();
    } else if (op === 'z') ctx.closePath();
    else {
      if (op === 't') {
        const a = ctx.globalAlpha;
        ctx.globalAlpha = a * 0.24;
        ctx.fill();
        ctx.globalAlpha = a;
      } else if (op !== 's') ctx.fill();
      if (op !== 'f') ctx.stroke();
      ctx.beginPath();
    }
  }
  ctx.restore();
}
