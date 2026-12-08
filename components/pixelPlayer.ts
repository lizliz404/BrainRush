import { AvatarConfig } from '../types';
import { CharacterMood, drawStudioCharacter } from '../src/game/characterSprites';

export type PlayerMood = CharacterMood;

export interface DrawPixelPlayerOptions {
  x: number;
  y: number;
  size: number;
  avatar: AvatarConfig;
  mood?: PlayerMood;
  timeMs?: number;
  vx?: number;
  facing?: 1 | -1;
  squashX?: number;
  squashY?: number;
  feverLevel?: 0 | 1 | 2;
}

export const drawPixelPlayer = (
  ctx: CanvasRenderingContext2D,
  options: DrawPixelPlayerOptions,
) => {
  drawStudioCharacter(ctx, options);
};
