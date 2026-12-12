import { Canvas2DLike } from './primitives';

export type CanvasIconName =
  | 'speaker-on'
  | 'speaker-off'
  | 'math'
  | 'word'
  | 'rank'
  | 'tune'
  | 'info'
  | 'timer'
  | 'daily'
  | 'flag';

/**
 * Tiny original vector/pixel UI icons drawn directly in Canvas.
 * Coordinates are authored on a 16×16 grid so they stay crisp at small sizes.
 */
export function drawCanvasIcon(
  ctx: Canvas2DLike,
  name: CanvasIconName,
  x: number,
  y: number,
  size: number,
  color: string,
): void {
  const u = size / 16;
  const px = (v: number) => x + v * u;
  const py = (v: number) => y + v * u;
  const rect = (gx: number, gy: number, gw: number, gh: number) => {
    ctx.fillRect(
      Math.round(px(gx)),
      Math.round(py(gy)),
      Math.max(1, Math.round(gw * u)),
      Math.max(1, Math.round(gh * u)),
    );
  };
  const speakerBody = () => {
    ctx.beginPath();
    ctx.moveTo(px(1.5), py(6));
    ctx.lineTo(px(5), py(6));
    ctx.lineTo(px(9.5), py(2));
    ctx.lineTo(px(9.5), py(14));
    ctx.lineTo(px(5), py(10));
    ctx.lineTo(px(1.5), py(10));
    ctx.closePath();
    ctx.fill();
  };

  ctx.save();
  ctx.fillStyle = color;
  ctx.strokeStyle = color;
  ctx.lineWidth = Math.max(1.2, u * 1.55);

  if (name === 'speaker-on' || name === 'speaker-off') {
    speakerBody();
    if (name === 'speaker-on') {
      ctx.beginPath();
      ctx.arc(px(9), py(8), 3.6 * u, -0.78, 0.78);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(px(9), py(8), 6 * u, -0.72, 0.72);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(px(11), py(5));
      ctx.lineTo(px(15), py(11));
      ctx.moveTo(px(15), py(5));
      ctx.lineTo(px(11), py(11));
      ctx.stroke();
    }
  } else if (name === 'math') {
    rect(3, 1, 10, 1);
    rect(3, 14, 10, 1);
    rect(2, 2, 1, 12);
    rect(13, 2, 1, 12);
    rect(5, 4, 6, 2);
    rect(5, 8, 2, 2);
    rect(8, 8, 2, 2);
    rect(11, 8, 1, 2);
    rect(5, 11, 2, 2);
    rect(8, 11, 2, 2);
    rect(11, 11, 1, 2);
  } else if (name === 'word') {
    ctx.beginPath();
    ctx.moveTo(px(2), py(4));
    ctx.lineTo(px(7), py(5));
    ctx.lineTo(px(7), py(14));
    ctx.lineTo(px(2), py(13));
    ctx.closePath();
    ctx.moveTo(px(14), py(4));
    ctx.lineTo(px(9), py(5));
    ctx.lineTo(px(9), py(14));
    ctx.lineTo(px(14), py(13));
    ctx.closePath();
    ctx.stroke();
    rect(7.5, 5, 1, 9);
    rect(3.5, 7, 2.5, 0.8);
    rect(10, 7, 2.5, 0.8);
    rect(3.5, 9.5, 2.5, 0.8);
    rect(10, 9.5, 2.5, 0.8);
  } else if (name === 'rank') {
    rect(4, 2, 8, 2);
    rect(3, 4, 10, 4);
    rect(2, 4, 1, 3);
    rect(13, 4, 1, 3);
    rect(5, 8, 6, 1);
    rect(7, 9, 2, 3);
    rect(5, 12, 6, 1);
    rect(4, 13, 8, 1);
  } else if (name === 'tune') {
    rect(2, 4, 12, 1);
    rect(2, 8, 12, 1);
    rect(2, 12, 12, 1);
    rect(5, 2.8, 3, 3);
    rect(9, 6.8, 3, 3);
    rect(3, 10.8, 3, 3);
  } else if (name === 'info') {
    ctx.beginPath();
    ctx.arc(px(8), py(8), 6.2 * u, 0, Math.PI * 2);
    ctx.stroke();
    // A lowercase i: dot, then stem.
    rect(7.2, 6.6, 1.6, 1);
    rect(7.2, 8.8, 1.6, 4);
  } else if (name === 'timer') {
    rect(6, 1, 4, 1);
    rect(7, 2, 2, 2);
    ctx.beginPath();
    ctx.arc(px(8), py(9.2), 5.2 * u, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(px(8), py(9.2));
    ctx.lineTo(px(8), py(5.9));
    ctx.moveTo(px(8), py(9.2));
    ctx.lineTo(px(10.6), py(10.4));
    ctx.stroke();
  } else if (name === 'daily') {
    ctx.strokeRect(px(2.5), py(3.5), 11 * u, 10.5 * u);
    ctx.beginPath();
    ctx.moveTo(px(2.5), py(6.5));
    ctx.lineTo(px(13.5), py(6.5));
    ctx.stroke();
    rect(4.5, 1.5, 1.5, 3);
    rect(10, 1.5, 1.5, 3);
    ctx.beginPath();
    ctx.moveTo(px(5), py(9.3));
    ctx.lineTo(px(7.1), py(11.5));
    ctx.lineTo(px(11), py(8));
    ctx.stroke();
  } else if (name === 'flag') {
    rect(3, 2, 1, 13);
    rect(4, 2, 9, 2);
    rect(4, 4, 7, 2);
    rect(4, 6, 5, 2);
  }

  ctx.restore();
}
