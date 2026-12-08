import atlasUrl from '../assets/characters-atlas.webp';
import { AvatarConfig } from '../../types';
import { resolveCharacter, STUDIO_PALETTE } from './constants';

export type CharacterMood = 'idle' | 'waiting' | 'run' | 'happy' | 'fever' | 'hurt' | 'miss';

const ATLAS_CELL = 256;
const ATLAS_COUNT = 8;

let atlasImage: HTMLImageElement | null = null;
let atlasLoaded = false;

export const getCharactersAtlasUrl = (): string => atlasUrl;

export const ensureCharactersAtlasLoaded = (onLoad?: () => void): HTMLImageElement | null => {
  if (typeof Image === 'undefined') return null;
  if (!atlasImage) {
    atlasImage = new Image();
    atlasImage.decoding = 'async';
    atlasImage.onload = () => {
      atlasLoaded = true;
      onLoad?.();
    };
    atlasImage.src = atlasUrl;
  } else if (atlasLoaded) {
    onLoad?.();
  } else if (onLoad) {
    atlasImage.addEventListener('load', onLoad, { once: true });
  }
  return atlasImage;
};

export interface DrawCharacterOptions {
  x: number;
  y: number; // Ground feet baseline Y
  size: number; // Visual height in CSS px
  avatar: AvatarConfig;
  mood?: CharacterMood;
  timeMs?: number;
  vx?: number; // Horizontal velocity (-1..1 normalized) for lean & facing
  facing?: 1 | -1;
  squashX?: number;
  squashY?: number;
  feverLevel?: 0 | 1 | 2;
  showShadow?: boolean;
}

const drawFallbackBadge = (
  ctx: CanvasRenderingContext2D,
  size: number,
  accent: string,
) => {
  const r = size * 0.34;
  ctx.fillStyle = accent;
  ctx.strokeStyle = STUDIO_PALETTE.ink;
  ctx.lineWidth = Math.max(2, size * 0.035);
  ctx.beginPath();
  ctx.arc(0, -size * 0.45, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#FFFFFF';
  ctx.beginPath();
  ctx.arc(-r * 0.28, -size * 0.48, r * 0.16, 0, Math.PI * 2);
  ctx.arc(r * 0.28, -size * 0.48, r * 0.16, 0, Math.PI * 2);
  ctx.fill();
};

const drawSparkle = (ctx: CanvasRenderingContext2D, cx: number, cy: number, r: number, color: string) => {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(cx, cy - r);
  ctx.quadraticCurveTo(cx + r * 0.18, cy - r * 0.18, cx + r, cy);
  ctx.quadraticCurveTo(cx + r * 0.18, cy + r * 0.18, cx, cy + r);
  ctx.quadraticCurveTo(cx - r * 0.18, cy + r * 0.18, cx - r, cy);
  ctx.quadraticCurveTo(cx - r * 0.18, cy - r * 0.18, cx, cy - r);
  ctx.closePath();
  ctx.fill();
};

export const drawStudioCharacter = (
  ctx: CanvasRenderingContext2D,
  {
    x,
    y,
    size,
    avatar,
    mood = 'waiting',
    timeMs = 0,
    vx = 0,
    facing = 1,
    squashX = 1,
    squashY = 1,
    feverLevel = 0,
    showShadow = true,
  }: DrawCharacterOptions,
) => {
  const charDef = resolveCharacter(avatar);
  const img = ensureCharactersAtlasLoaded();
  const t = timeMs / 1000;

  const isRunning = Math.abs(vx) > 0.08;
  const speedRatio = Math.min(1, Math.abs(vx));

  // Procedural secondary motion (breath, sprint bounce, celebration hop, hurt recoil)
  let hopOffset = 0;
  let tilt = vx * 0.18;
  let animScaleX = squashX;
  let animScaleY = squashY;
  let shakeX = 0;

  if (mood === 'happy') {
    const hop = Math.abs(Math.sin(t * Math.PI * 4.2));
    hopOffset = hop * size * 0.22;
    animScaleX *= 1 - hop * 0.06;
    animScaleY *= 1 + hop * 0.09;
    tilt += Math.sin(t * 16) * 0.06;
  } else if (mood === 'hurt') {
    shakeX = Math.sin(t * 72) * size * 0.055;
    animScaleX *= 1.12;
    animScaleY *= 0.86;
    tilt += -facing * 0.16;
  } else if (mood === 'miss') {
    animScaleX *= 1.05;
    animScaleY *= 0.93;
    tilt += facing * 0.08;
  } else if (isRunning) {
    const stride = Math.abs(Math.sin(t * 15.5));
    hopOffset = stride * size * 0.09 * speedRatio;
    animScaleX *= 1 + (0.5 - stride) * 0.06 * speedRatio;
    animScaleY *= 1 - (0.5 - stride) * 0.07 * speedRatio;
  } else {
    // Gentle studio idle breathing
    const breath = Math.sin(t * 3.4);
    animScaleX *= 1 - breath * 0.018;
    animScaleY *= 1 + breath * 0.022;
  }

  ctx.save();
  ctx.translate(x + shakeX, y);

  // 1. Grounded contact shadow (scales subtly with jump height)
  if (showShadow) {
    const heightScale = Math.max(0.62, 1 - hopOffset / (size * 0.65));
    ctx.fillStyle = 'rgba(21, 24, 33, 0.16)';
    ctx.beginPath();
    ctx.ellipse(0, 1, size * 0.34 * heightScale, size * 0.085 * heightScale, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // 2. Fever / Flow grounded golden energy ring
  if (feverLevel > 0 || mood === 'fever') {
    const pulse = 0.88 + Math.sin(t * 8) * 0.12;
    ctx.save();
    ctx.strokeStyle = feverLevel >= 2 ? STUDIO_PALETTE.amber : 'rgba(240, 154, 26, 0.65)';
    ctx.lineWidth = feverLevel >= 2 ? 3 : 2;
    ctx.beginPath();
    ctx.ellipse(0, 1, size * 0.44 * pulse, size * 0.115 * pulse, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 3. Character sprite transform anchored cleanly at feet center
  ctx.translate(0, -hopOffset);
  ctx.rotate(tilt);
  ctx.scale(facing * animScaleX, animScaleY);

  const drawSize = size * 1.12;
  if (img && img.complete && img.naturalWidth >= ATLAS_CELL * ATLAS_COUNT) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    const sx = charDef.atlasIndex * ATLAS_CELL;
    ctx.drawImage(
      img,
      sx,
      0,
      ATLAS_CELL,
      ATLAS_CELL,
      -drawSize / 2,
      -drawSize + size * 0.05,
      drawSize,
      drawSize,
    );
  } else {
    drawFallbackBadge(ctx, size, charDef.accent);
  }

  ctx.restore();

  // 4. Crisp comic mood FX accents (always upright, never mirrored)
  if (mood === 'happy' || feverLevel >= 2) {
    const sp1 = (t * 2.4) % 1;
    const sp2 = (t * 2.4 + 0.5) % 1;
    ctx.save();
    ctx.globalAlpha = 1 - sp1 * 0.85;
    drawSparkle(ctx, x - size * 0.44, y - size * (0.72 + sp1 * 0.3), size * 0.095, STUDIO_PALETTE.amber);
    ctx.globalAlpha = 1 - sp2 * 0.85;
    drawSparkle(ctx, x + size * 0.46, y - size * (0.65 + sp2 * 0.34), size * 0.08, STUDIO_PALETTE.primary);
    ctx.restore();
  } else if (mood === 'miss') {
    const dropT = (t * 2.1) % 1;
    const dx = x + size * 0.36;
    const dy = y - size * 0.86 + dropT * size * 0.18;
    ctx.save();
    ctx.globalAlpha = 1 - dropT * 0.7;
    ctx.fillStyle = '#38BDF8';
    ctx.strokeStyle = STUDIO_PALETTE.ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(dx, dy - size * 0.08);
    ctx.quadraticCurveTo(dx + size * 0.07, dy + size * 0.02, dx, dy + size * 0.07);
    ctx.quadraticCurveTo(dx - size * 0.07, dy + size * 0.02, dx, dy - size * 0.08);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  } else if (mood === 'hurt') {
    const flash = Math.floor(t * 24) % 2 === 0;
    if (flash) {
      ctx.save();
      drawSparkle(ctx, x - size * 0.42, y - size * 0.88, size * 0.11, STUDIO_PALETTE.coral);
      drawSparkle(ctx, x + size * 0.44, y - size * 0.72, size * 0.09, STUDIO_PALETTE.amber);
      ctx.restore();
    }
  }
};
