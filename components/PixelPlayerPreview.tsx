import React, { useEffect, useRef } from 'react';
import { AvatarConfig } from '../types';
import { CharacterMood, drawStudioCharacter, ensureCharactersAtlasLoaded } from '../src/game/characterSprites';

interface PixelPlayerPreviewProps {
  avatar: AvatarConfig;
  className?: string;
  size?: number;
  animated?: boolean;
  mood?: CharacterMood;
}

const PixelPlayerPreview: React.FC<PixelPlayerPreviewProps> = ({
  avatar,
  className = '',
  size = 136,
  animated = true,
  mood = 'waiting' as CharacterMood,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId = 0;
    const render = (timeMs: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, size, size);
      drawStudioCharacter(ctx, {
        x: size / 2,
        y: size * 0.89,
        size: size * 0.72,
        avatar,
        mood,
        timeMs: animated ? timeMs : 0,
        showShadow: true,
      });
      if (animated) {
        frameId = requestAnimationFrame(render);
      }
    };

    ensureCharactersAtlasLoaded(() => {
      if (!animated) render(0);
    });

    render(0);
    return () => {
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [avatar, animated, size, mood]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
};

export default PixelPlayerPreview;
