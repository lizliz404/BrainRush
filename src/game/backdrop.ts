import { AvatarConfig, SubjectMode, WorldId } from '../../types';
import { CharacterMood, drawStudioCharacter } from './characterSprites';
import { ArenaTheme, getArenaTheme } from './themes';

export interface RenderMenuBackdropOptions {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  avatar: AvatarConfig;
  subjectMode: SubjectMode;
  worldId: WorldId;
  mood: CharacterMood;
  timeMs: number;
  /** When false, renders only the living sky/world atmosphere (3D stage draws its own runway & hero). */
  showStage?: boolean;
}

interface StarSeed {
  x: number;
  y: number;
  layer: 0 | 1 | 2;
  phase: number;
  size: number;
}

// Deterministic parallax ambient field (zero allocations per frame!)
const AMBIENT_SEEDS: readonly StarSeed[] = Array.from({ length: 64 }, (_, i) => {
  const s1 = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  const s2 = Math.sin(i * 269.5 + 183.3) * 43758.5453;
  const s3 = Math.sin(i * 419.2 + 74.1) * 43758.5453;
  const layer = (i % 3) as 0 | 1 | 2;
  return {
    x: s1 - Math.floor(s1),
    y: s2 - Math.floor(s2),
    layer,
    phase: (s3 - Math.floor(s3)) * Math.PI * 2,
    size: layer === 2 ? 3 : layer === 1 ? 2 : 1.5,
  };
});

interface BackdropGradientCache {
  key: string;
  sky: CanvasGradient;
  glow: CanvasGradient;
}

const BACKDROP_GRADIENT_CACHE = new WeakMap<object, BackdropGradientCache>();

/**
 * Shared living World Atmosphere renderer (used by BOTH active gameplay & live Menu stage!).
 * Pure backdrop helper with zero imports from simulation.ts or services/*.
 */
export const drawWorldBackdrop = (
  ctx: CanvasRenderingContext2D,
  theme: ArenaTheme,
  width: number,
  height: number,
  floorY: number,
  timeMs: number,
  fever: 0 | 1 | 2,
): void => {
  const t = timeMs / 1000;

  // 1-2. Sky gradient + horizon glow, cached per canvas/size/theme/floor so the
  // 60 fps frame loop never allocates CanvasGradient objects or churns native heap.
  const cacheKey = `${width}x${height}:${theme.id}:${Math.round(floorY * 2)}`;
  let gradients = BACKDROP_GRADIENT_CACHE.get(ctx);
  if (!gradients || gradients.key !== cacheKey) {
    const sky = ctx.createLinearGradient(0, 0, 0, height);
    sky.addColorStop(0, theme.skyTop);
    sky.addColorStop(0.55, theme.skyMid);
    sky.addColorStop(1, theme.skyBottom);
    const glow = ctx.createRadialGradient(
      width * 0.5,
      floorY,
      20,
      width * 0.5,
      floorY,
      Math.max(width, height) * 0.55,
    );
    glow.addColorStop(0, theme.horizonGlow);
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    gradients = { key: cacheKey, sky, glow };
    BACKDROP_GRADIENT_CACHE.set(ctx, gradients);
  }
  ctx.fillStyle = gradients.sky;
  ctx.fillRect(-16, -16, width + 32, height + 32);
  ctx.fillStyle = gradients.glow;
  ctx.fillRect(0, 0, width, height);

  // 3. Theme-specific architectural texture & parallax atmosphere
  if (theme.id === 'cosmic') {
    // 3-layer parallax twinkling pixel starfield
    const driftSpeeds = [4, 11, 22];
    const feverMul = fever >= 2 ? 2.6 : fever >= 1 ? 1.5 : 1;
    for (const s of AMBIENT_SEEDS) {
      const sy = ((s.y * height + t * driftSpeeds[s.layer] * feverMul) % (height - 10));
      const sx = s.x * width;
      const twinkle = 0.35 + 0.65 * Math.abs(Math.sin(t * (1.2 + s.layer * 0.8) + s.phase));
      ctx.fillStyle = s.layer === 2 ? '#93C5FD' : theme.ambientDotColor;
      ctx.globalAlpha = twinkle * (0.28 + s.layer * 0.24);
      const sz = Math.round(s.size);
      ctx.fillRect(Math.round(sx), Math.round(sy), sz, fever >= 2 && s.layer === 2 ? sz * 4 : sz);
    }
    ctx.globalAlpha = 1;
  } else if (theme.id === 'espresso') {
    // Cozy warm pixel wood-grain strips + drifting golden dust motes
    ctx.fillStyle = 'rgba(245, 197, 66, 0.025)';
    for (let y = 0; y < height; y += 24) {
      ctx.fillRect(0, y, width, 1);
    }
    for (const s of AMBIENT_SEEDS) {
      if (s.layer === 0) continue;
      const sx = (s.x * width + Math.sin(t * 0.5 + s.phase) * 18 + width) % width;
      const sy = ((s.y * height - t * (5 + s.layer * 4)) % height + height) % height;
      ctx.fillStyle = theme.ambientDotColor;
      ctx.globalAlpha = 0.14 + 0.16 * Math.abs(Math.sin(t + s.phase));
      ctx.fillRect(Math.round(sx), Math.round(sy), 2, 2);
    }
    ctx.globalAlpha = 1;
  } else if (theme.id === 'paper') {
    // Quiet sunlit classroom graph-paper texture (subtle sky-blue drafting grid)
    ctx.strokeStyle = 'rgba(37, 99, 235, 0.055)';
    ctx.lineWidth = 1;
    const step = 32;
    ctx.beginPath();
    for (let x = (width % step) / 2; x < width; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
    }
    for (let y = 0; y < height; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
    }
    ctx.stroke();

    // Soft floating sunlight pollen motes
    for (const s of AMBIENT_SEEDS) {
      if (s.layer !== 2) continue;
      const sx = (s.x * width + t * 8) % width;
      const sy = (s.y * floorY + Math.sin(t * 0.8 + s.phase) * 10);
      ctx.fillStyle = 'rgba(37, 99, 235, 0.13)';
      ctx.beginPath();
      ctx.arc(sx, sy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (theme.id === 'neon') {
    // Perspective synth grid beneath floor + vertical laser motes
    ctx.save();
    ctx.strokeStyle = 'rgba(244, 63, 94, 0.14)';
    ctx.lineWidth = 1;
    const horizonY = floorY - 6;
    const vanishX = width * 0.5;
    for (let i = -8; i <= 8; i++) {
      ctx.beginPath();
      ctx.moveTo(vanishX + i * 38, horizonY);
      ctx.lineTo(vanishX + i * 165, height + 20);
      ctx.stroke();
    }
    for (let j = 1; j <= 4; j++) {
      const gy = horizonY + ((j / 4) ** 1.6) * (height - horizonY + 12);
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.lineTo(width, gy);
      ctx.stroke();
    }
    ctx.restore();

    for (const s of AMBIENT_SEEDS) {
      const sy = ((s.y * floorY + t * (16 + s.layer * 18) * (fever >= 2 ? 2 : 1)) % floorY);
      ctx.fillStyle = s.layer === 2 ? '#22D3EE' : '#F472B6';
      ctx.globalAlpha = 0.22 + s.layer * 0.14;
      ctx.fillRect(Math.round(s.x * width), Math.round(sy), 2, fever >= 2 ? 12 : 4);
    }
    ctx.globalAlpha = 1;
  }
};

/**
 * Living full-bleed arcade backdrop for the Start Screen — zero sterile AI-HTML vibe!
 */
export const renderMenuBackdrop = ({
  ctx,
  width,
  height,
  avatar,
  worldId,
  mood,
  timeMs,
  showStage = true,
}: RenderMenuBackdropOptions): void => {
  const theme = getArenaTheme(worldId);
  const isPortrait = height > width;
  const floorY = isPortrait ? height * 0.635 : height * 0.775;

  drawWorldBackdrop(ctx, theme, width, height, floorY, timeMs, 0);

  if (!showStage) {
    const t = timeMs / 1000;
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = '700 22px monospace'; ctx.globalAlpha = 0.09;
    for (let i = 0; i < 6; i += 1) {
      const s = AMBIENT_SEEDS[i * 9];
      ctx.fillStyle = i & 1 ? theme.gold : theme.accent;
      ctx.fillText('+×7?A÷'[i], s.x * width + Math.sin(t + s.phase) * 12, (s.y * height + t * (12 + i * 3)) % (height + 36) - 18);
    }
    return ctx.restore();
  }

  // Subtle decorative arcade runway floor rail across the bottom band
  ctx.save();
  ctx.strokeStyle = theme.floorGlow;
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(0, floorY);
  ctx.lineTo(width, floorY);
  ctx.stroke();

  ctx.strokeStyle = theme.floorLine;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, floorY);
  ctx.lineTo(width, floorY);
  ctx.stroke();
  ctx.restore();

  // The character waits. A patrol walks the eye off the start control,
  // and sample answer tiles on the menu are answers you cannot catch.
  const charSize = isPortrait ? 52 : 66;
  drawStudioCharacter(ctx, {
    x: width * 0.5,
    y: floorY,
    size: charSize,
    avatar,
    mood: mood === 'happy' ? 'happy' : 'waiting',
    timeMs,
    vx: 0,
    facing: 1,
    showShadow: true,
    shadowColor: theme.isLight ? 'rgba(15, 23, 42, 0.16)' : 'rgba(0, 0, 0, 0.45)',
    feverColor: theme.gold,
  });
};
