import { Canvas2DLike } from './primitives';

// Geometric vector icons on a 24×24 grid, stroked at weight 2 with round caps and joins
// (the Lucide/Feather optical grid). Pure Canvas2D path calls: zero DOM, zero SVG, zero
// images, so they stay sharp at any DPR on the web and WeChat 2D canvases.
//
// Each icon is a tiny path program. Lowercase letters are commands; every other char is
// one number on a half-unit grid: value = (charCode - 35) / 2, so '#' = 0, '+' = 4,
// ';' = 12, 'K' = 20. Numbers after a command repeat it (m switches to l after one point).
//   m x y · l x y · c x1 y1 x2 y2 x y · r x y w h radius · z close
//   o cx cy r a0 a1 arc on a new subpath, a … arc continuing it (angles in 30° steps)
//   s stroke · f fill · b fill + stroke, each followed by a fresh path
// The readable program sits beside each packed string.

export type CanvasIconName =
  | 'play' | 'pause' | 'sliders' | 'speaker-on' | 'speaker-off' | 'info' | 'calendar' | 'flag'
  | 'timer' | 'math' | 'word' | 'rank' | 'star' | 'lock' | 'heart' | 'fire';

const ICONS: Record<CanvasIconName, string> = {
  play: 'm3.lH;3Hzb', // M8 5.5 L18.5 12 8 18.5 Z B
  pause: 'r0-*?%fr?-*?%f', // R6.5 5 3.5 14 1 F R14 5 3.5 14 1 F
  // M4 6 L12.5 6 M17.5 6 L20 6 M4 12 L5.5 12 M10.5 12 L20 12 M4 18 L10.5 18 M15.5 18 L20 18
  // O15 6 2.5 0 12 O8 12 2.5 0 12 O13 18 2.5 0 12 S
  sliders: 'm+/l</mF/lK/m+;l.;m8;lK;m+Gl8GmBGlKGoA/(#;o3;(#;o=G(#;s',
  // speaker: M3.5 9.5 L7 9.5 11.5 5.5 11.5 18.5 7 14.5 3.5 14.5 Z, then waves or a cross
  'speaker-on': 'm*6l16:.:H1@*@zo<;*8>o<;18>s', // O12.5 12 3.5 10.5 13.5 O12.5 12 7 10.5 13.5 S
  'speaker-off': 'm*6l16:.:H1@*@zmB6lL@mL6lB@s', // M15.5 9.5 L20.5 14.5 M20.5 9.5 L15.5 14.5 S
  info: "o;;5#;m;9l;Dso;2&#;f", // O12 12 9 0 12 M12 11 L12 16.5 S O12 7.5 1.5 0 12 F
  // R4 5.5 16 14.5 2.5 M4 10 L20 10 M8.5 3.5 L8.5 7 M15.5 3.5 L15.5 7 S O12 15 1.5 0 12 F
  calendar: 'r+.C@(m+7lK7m4*l41mB*lB1so;A&#;f',
  flag: 'm/Ll/,F,@5F=/=s', // M6 20.5 L6 4.5 17.5 4.5 14.5 9 17.5 13 6 13 S
  // O12 13.5 7.5 0 12 M12 13.5 L12 9.5 M12 13.5 L14.5 15 M9.5 3 L14.5 3 M12 3 L12 6 M18 6.5 L19.5 5 S
  timer: 'o;>2#;m;>l;6m;>l@Am6)l@)m;)l;/mG0lJ-s',
  // R5 3 14 18 2.5 M8.5 7.5 L15.5 7.5 S, then six O x y 1 0 12 key dots, F
  math: 'r-)?G(m42lB2so5;%#;o;;%#;oA;%#;o5C%#;o;C%#;oAC%#;f',
  // 文/A translate glyph: M2.5 5 L13.5 5 M7.5 2.5 L8.5 2.5 M5 8 L11 14 M4 14 L10 8 12 5
  // M12.5 21.5 L17 11.5 21.5 21.5 M14 18 L20 18 S
  word: 'm(-l>-m2(l4(m-3l9?m+?l73;-m<NlE:NNm?GlKGs',
  // M7 4 L17 4 17 9 A12 9 5 0 6 Z O6 8 2.5 3 9 O18 8 2.5 9 15 M12 14 L12 19.5 M8 20 L16 20 S
  rank: 'm1+lE+E5a;5-#/zo/3()5oG3(5Am;?l;Jm3KlCKs',
  // M12 3.5 L14.5 9.5 21 10 16 14 17.5 20.5 12 17 6.5 20.5 8 14 3 10 9.5 9.5 Z S
  star: 'm;*l@6M7C?FL;E0L3?)766zs',
  // R5 10.5 14 10 2.5 M8 10.5 L8 8 O12 8 4 6 12 M16 8 L16 10.5 S O12 15.5 1.5 0 12 F
  lock: 'r-8?7(m38l33o;3+/;mC3lC8so;B&#;f',
  // M12 20 C12 20 3 15 3 9 C3 6 5 4 8 4 C9.5 4 11 5 12 6.5 C13 5 14.5 4 16 4 C19 4 21 6 21 9
  // C21 15 12 20 12 20 Z S
  heart: 'm;Kc;K)A)5c)/-+3+c6+9-;0c=-@+C+cI+M/M5cMA;K;Kzs',
  // M12 3 C12.5 6.5 18.5 9 18.5 14.5 A12 14.5 6.5 0 6 C5.5 12.5 6 11 7 10 C7.5 12 8.5 13 9.5 13
  // C11 13 11.5 12 11 10.5 C10.5 8 10 5.5 12 3 Z S
  fire: 'm;)c<0H5H@a;@0#/c.</917c2;4=6=c9=:;98c837.;)zs',
};

/** Draw a 24×24-grid vector icon into the box (x, y, size, size). */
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
  // Keep at least ~1 CSS px of ink when an icon is drawn tiny (lock badges at 10px).
  ctx.lineWidth = Math.max(2, 1.1 / k);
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
      if (op !== 's') ctx.fill();
      if (op !== 'f') ctx.stroke();
      ctx.beginPath();
    }
  }
  ctx.restore();
}
