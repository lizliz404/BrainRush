import { AvatarConfig, SubjectMode } from '../../types';
import { STUDIO_PALETTE } from './constants';
import { drawStudioCharacter } from './characterSprites';
import { computeArenaMetrics, RushSimulation } from './simulation';

const MONO_STACK = '"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, monospace';
const SANS_STACK = '"Space Grotesk Variable", "Space Grotesk", "PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei", sans-serif';

export interface RenderArenaOptions {
  ctx: CanvasRenderingContext2D;
  sim: RushSimulation;
  width: number;
  height: number;
  avatar: AvatarConfig;
  subjectMode: SubjectMode;
  showLaneKeys: boolean;
  timeMs: number;
}

const drawRoundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) => {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, radius);
  } else {
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }
};

const fitFontPx = (
  ctx: CanvasRenderingContext2D,
  text: string,
  family: string,
  maxWidth: number,
  maxPx: number,
  minPx: number,
): number => {
  let size = Math.floor(maxPx);
  while (size > minPx) {
    ctx.font = `700 ${size}px ${family}`;
    if (ctx.measureText(text).width <= maxWidth) return size;
    size -= 1;
  }
  return minPx;
};

export const renderArena = ({
  ctx,
  sim,
  width,
  height,
  avatar,
  subjectMode,
  showLaneKeys,
  timeMs,
}: RenderArenaOptions): void => {
  const metrics = computeArenaMetrics(width, height, sim.laneCount);
  const fever = sim.feverLevel;
  const t = timeMs / 1000;

  // Quadratic camera trauma shake
  let shakeX = 0;
  let shakeY = 0;
  if (sim.trauma > 0.01) {
    const mag = sim.trauma * sim.trauma * 9;
    shakeX = (Math.sin(t * 77) * 0.7 + Math.cos(t * 113) * 0.3) * mag;
    shakeY = (Math.cos(t * 89) * 0.7 + Math.sin(t * 61) * 0.3) * mag;
  }

  ctx.save();
  ctx.translate(shakeX, shakeY);

  // 1. Studio Paper Background
  ctx.fillStyle = STUDIO_PALETTE.paper;
  ctx.fillRect(-16, -16, width + 32, height + 32);

  // Subtle architectural dot grid outside/across studio paper
  ctx.fillStyle = 'rgba(21, 24, 33, 0.045)';
  const gridStep = 28;
  for (let gx = (width % gridStep) / 2; gx < width; gx += gridStep) {
    for (let gy = 84; gy < height - 20; gy += gridStep) {
      ctx.fillRect(gx, gy, 1.5, 1.5);
    }
  }

  // 2. Centered Architectural Runway & Recessed Lane Tracks
  const runwayX = (metrics.horizontalPaddingPct / 100) * width;
  const runwayW = ((100 - metrics.horizontalPaddingPct * 2) / 100) * width;
  const laneW = runwayW / metrics.laneCount;
  const trackTop = metrics.isPortrait ? 132 : Math.max(100, height * 0.145);
  const floorY = (metrics.playerFeetYPct / 100) * height;

  // Soft Fever edge energy glow (periphery only — never obscures falling tiles!)
  if (fever >= 1) {
    const glowAlpha = fever >= 2 ? 0.14 + Math.sin(t * 7) * 0.04 : 0.08;
    const leftGrad = ctx.createLinearGradient(runwayX - 36, 0, runwayX + 24, 0);
    leftGrad.addColorStop(0, `rgba(240, 154, 26, 0)`);
    leftGrad.addColorStop(0.6, `rgba(240, 154, 26, ${glowAlpha})`);
    leftGrad.addColorStop(1, `rgba(240, 154, 26, 0)`);
    ctx.fillStyle = leftGrad;
    ctx.fillRect(runwayX - 36, trackTop, 60, floorY - trackTop);

    const rightGrad = ctx.createLinearGradient(runwayX + runwayW - 24, 0, runwayX + runwayW + 36, 0);
    rightGrad.addColorStop(0, `rgba(240, 154, 26, 0)`);
    rightGrad.addColorStop(0.4, `rgba(240, 154, 26, ${glowAlpha})`);
    rightGrad.addColorStop(1, `rgba(240, 154, 26, 0)`);
    ctx.fillStyle = rightGrad;
    ctx.fillRect(runwayX + runwayW - 24, trackTop, 60, floorY - trackTop);
  }

  // Runway frame backdrop
  drawRoundedRect(ctx, runwayX - 6, trackTop, runwayW + 12, floorY - trackTop + 8, 16);
  ctx.fillStyle = STUDIO_PALETTE.track;
  ctx.fill();
  ctx.strokeStyle = fever >= 1 ? 'rgba(240, 154, 26, 0.55)' : STUDIO_PALETTE.trackDivider;
  ctx.lineWidth = fever >= 2 ? 2 : 1.5;
  ctx.stroke();

  // Individual lane columns + active-lane alignment highlight
  for (let i = 0; i < metrics.laneCount; i += 1) {
    const lx = runwayX + i * laneW;
    const isActive = i === sim.activeLaneIndex;

    if (isActive) {
      const laneGrad = ctx.createLinearGradient(0, trackTop, 0, floorY);
      laneGrad.addColorStop(0, 'rgba(36, 87, 245, 0.02)');
      laneGrad.addColorStop(0.75, 'rgba(36, 87, 245, 0.08)');
      laneGrad.addColorStop(1, 'rgba(36, 87, 245, 0.14)');
      ctx.fillStyle = laneGrad;
      ctx.fillRect(lx + 2, trackTop + 2, laneW - 4, floorY - trackTop - 2);
    }

    if (i > 0) {
      ctx.strokeStyle = 'rgba(21, 24, 33, 0.07)';
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(lx, trackTop + 10);
      ctx.lineTo(lx, floorY - 8);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // Danger Zone telegraphing when closest tile drops past 62% height
  const maxBlockY = sim.blocks.reduce((acc, b) => Math.max(acc, b.y + b.height), 0);
  const dangerRatio = Math.max(0, Math.min(1, (maxBlockY - 62) / 22));
  if (dangerRatio > 0.02) {
    const dangerH = height * 0.14;
    const dangerGrad = ctx.createLinearGradient(0, floorY - dangerH, 0, floorY);
    dangerGrad.addColorStop(0, 'rgba(224, 62, 54, 0)');
    dangerGrad.addColorStop(1, `rgba(224, 62, 54, ${0.18 * dangerRatio})`);
    ctx.fillStyle = dangerGrad;
    ctx.fillRect(runwayX, floorY - dangerH, runwayW, dangerH);
  }

  // Grounded Architectural Floor Line + Active Reticle Chevron
  ctx.strokeStyle = dangerRatio > 0.45 ? STUDIO_PALETTE.coral : STUDIO_PALETTE.ink;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(runwayX - 6, floorY + 2);
  ctx.lineTo(runwayX + runwayW + 6, floorY + 2);
  ctx.stroke();

  if (sim.activeLaneIndex >= 0 && sim.activeLaneIndex < metrics.laneCount) {
    const cx = runwayX + sim.activeLaneIndex * laneW + laneW / 2;
    ctx.fillStyle = fever >= 2 ? STUDIO_PALETTE.amber : STUDIO_PALETTE.primary;
    ctx.fillRect(cx - laneW * 0.28, floorY + 1, laneW * 0.56, 3.5);
  }

  // 3. Fever Rising Speed Streaks (quiet background depth)
  if (fever >= 2) {
    ctx.save();
    ctx.strokeStyle = 'rgba(240, 154, 26, 0.26)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 6; i += 1) {
      const sx = runwayX + ((i * 197 + 43) % Math.max(100, Math.floor(runwayW)));
      const sy = floorY - (((t * 260 + i * 110) % (floorY - trackTop)));
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx, sy + 22);
      ctx.stroke();
    }
    ctx.restore();
  }

  // 4. Tactile Mechanical Keycap Falling Tiles
  const isMath = subjectMode === SubjectMode.MATH;
  const fontFamily = isMath ? MONO_STACK : SANS_STACK;

  for (const block of sim.blocks) {
    const bx = (block.x / 100) * width;
    const by = (block.y / 100) * height;
    const bW = (block.width / 100) * width;
    const bH = (block.height / 100) * height;
    const left = bx - bW / 2;
    const plinthH = Math.max(5, Math.min(7, bH * 0.1));
    const radius = 11;
    const isTargeted = block.laneIndex === sim.activeLaneIndex;

    // Fast-Drop slam speed lines behind tile
    if (sim.slamActive) {
      ctx.save();
      ctx.strokeStyle = isTargeted ? 'rgba(36, 87, 245, 0.35)' : 'rgba(21, 24, 33, 0.16)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(left + 10, by - 4);
      ctx.lineTo(left + 10, by - 34);
      ctx.moveTo(left + bW - 10, by - 4);
      ctx.lineTo(left + bW - 10, by - 28);
      ctx.stroke();
      ctx.restore();
    }

    // Soft grounded drop shadow beneath tile
    drawRoundedRect(ctx, left + 1, by + plinthH + 3, bW - 2, bH, radius);
    ctx.fillStyle = isTargeted ? 'rgba(36, 87, 245, 0.14)' : 'rgba(21, 24, 33, 0.09)';
    ctx.fill();

    // 3D Mechanical Keycap Plinth (bottom solid lip)
    drawRoundedRect(ctx, left, by + plinthH, bW, bH, radius);
    ctx.fillStyle = isTargeted ? STUDIO_PALETTE.tilePlinthActive : STUDIO_PALETTE.tilePlinth;
    ctx.fill();
    ctx.strokeStyle = STUDIO_PALETTE.ink;
    ctx.lineWidth = 2;
    ctx.stroke();

    // Keycap Top Face
    drawRoundedRect(ctx, left, by, bW, bH, radius);
    ctx.fillStyle = isTargeted ? '#F4F7FF' : STUDIO_PALETTE.tileFace;
    ctx.fill();

    // Subtle sculpted inner keycap rim highlight (clean inside rounded path)
    ctx.save();
    drawRoundedRect(ctx, left + 2, by + 2, bW - 4, bH - 4, Math.max(4, radius - 2));
    ctx.strokeStyle = isTargeted ? 'rgba(36, 87, 245, 0.18)' : 'rgba(255, 255, 255, 0.9)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // Crisp outer ink / target-lock border
    drawRoundedRect(ctx, left, by, bW, bH, radius);
    ctx.strokeStyle = isTargeted ? STUDIO_PALETTE.primary : STUDIO_PALETTE.ink;
    ctx.lineWidth = isTargeted ? 2.5 : 2;
    ctx.stroke();

    // Subtle desktop lane shortcut pip (1..5) — hidden on touch/mobile!
    if (showLaneKeys) {
      ctx.save();
      ctx.font = `700 10px ${MONO_STACK}`;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillStyle = isTargeted ? STUDIO_PALETTE.primary : 'rgba(21, 24, 33, 0.34)';
      ctx.fillText(String(block.laneIndex + 1), left + 8, by + 7);
      ctx.restore();
    }

    // High-contrast optically centered Answer Text
    const label = block.value.toString();
    const maxTextW = bW * 0.84;
    const maxFont = isMath ? bH * 0.56 : bH * 0.44;
    const minFont = isMath ? 15 : 12;
    const fontPx = fitFontPx(ctx, label, fontFamily, maxTextW, maxFont, minFont);

    ctx.font = `700 ${fontPx}px ${fontFamily}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = isTargeted ? '#0E2469' : STUDIO_PALETTE.ink;
    ctx.fillText(label, bx, by + bH / 2 + (isMath ? 1 : 0.5));
  }

  // 5. Fever Motion Afterimages
  for (const ghost of sim.afterimages) {
    ctx.save();
    ctx.globalAlpha = ghost.alpha * 0.55;
    drawStudioCharacter(ctx, {
      x: (ghost.x / 100) * width,
      y: (ghost.y / 100) * height,
      size: metrics.playerSizePx,
      avatar,
      mood: 'run',
      timeMs,
      facing: ghost.facing,
      showShadow: false,
    });
    ctx.restore();
  }

  // 6. Grounded Studio Character
  const playerPxX = (sim.playerX / 100) * width;
  const normVx = Math.max(-1, Math.min(1, sim.playerVx / 75));
  drawStudioCharacter(ctx, {
    x: playerPxX,
    y: floorY,
    size: metrics.playerSizePx,
    avatar,
    mood: sim.mood,
    timeMs,
    vx: normVx,
    facing: sim.facing,
    squashX: sim.squashX,
    squashY: sim.squashY,
    feverLevel: fever,
    showShadow: true,
  });

  // 7. Bounded Tactile Particles (shards + sprint dust)
  for (const p of sim.particles) {
    const alpha = Math.max(0, p.lifeMs / p.maxLifeMs);
    const px = (p.x / 100) * width;
    const py = (p.y / 100) * height;
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(px, py);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    if (p.kind === 'dust') {
      ctx.beginPath();
      ctx.arc(0, 0, p.sizePx * (0.5 + (1 - alpha) * 0.7), 0, Math.PI * 2);
      ctx.fill();
    } else {
      const s = p.sizePx * (0.55 + alpha * 0.45);
      ctx.fillRect(-s / 2, -s / 2, s, s);
    }
    ctx.restore();
  }

  // 8. Floating Score & Streak Callouts
  for (const pop of sim.popups) {
    const progress = 1 - pop.lifeMs / pop.maxLifeMs;
    const alpha = progress < 0.7 ? 1 : (1 - progress) / 0.3;
    const scale = progress < 0.16 ? 0.75 + (progress / 0.16) * 0.35 : 1.05 - progress * 0.1;
    const px = (pop.x / 100) * width;
    const py = (pop.y / 100) * height;

    ctx.save();
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.translate(px, py);
    ctx.scale(scale, scale);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.font = `800 22px ${MONO_STACK}`;
    ctx.lineWidth = 4;
    ctx.strokeStyle = STUDIO_PALETTE.paper;
    ctx.strokeText(pop.text, 0, 0);
    ctx.fillStyle = pop.color;
    ctx.fillText(pop.text, 0, 0);

    if (pop.subtext) {
      ctx.font = `700 12px ${SANS_STACK}`;
      ctx.strokeText(pop.subtext, 0, -20);
      ctx.fillStyle = STUDIO_PALETTE.ink;
      ctx.fillText(pop.subtext, 0, -20);
    }
    ctx.restore();
  }

  ctx.restore();
};
