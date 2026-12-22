/**
 * Douyin Xiaozhan platform bridge for the shared BrainRush core.
 *
 * This is the ONLY file that pulls in the repository's shared TypeScript modules
 * (src/game/*, src/canvas-kit/*, services/mathService.ts). `npm run build:dy` bundles
 * this entry into `douyin-xiaozhan/brainrush-core.js`, an ESM re-export consumed by
 * `shared.js` / `scenes/*.js`. The Douyin container never sees TypeScript or paths
 * outside the project directory.
 *
 * No gameplay logic is re-implemented here: simulation, renderer, themes, rank and
 * UI primitives stay byte-for-byte the Web/WeChat shared core.
 */

import * as primitives from '../../src/canvas-kit/primitives';

export { RushSimulation, resolveArenaBands, computeArenaMetrics, resolveAnswerTileBounds } from '../../src/game/simulation';
export { renderArena } from '../../src/game/renderer';
export { getArenaTheme, ARENA_THEMES } from '../../src/game/themes';
export { drawWorldBackdrop } from '../../src/game/backdrop';
export { computeRunRank } from '../../src/game/progression';
export { GameState, PlayMode, SubjectMode, Difficulty, OperationFocus, NumberRangeMode } from '../../types';
export {
  QUICK_60_MATH_TUNING,
  DEFAULT_WORD_TUNING,
  DEFAULT_FEEL_TUNING,
  DEFAULT_AVATAR,
  DIFFICULTY_CONFIG,
} from '../../src/game/constants';
export {
  setSpriteImageLoader,
  setSpriteAtlasImage,
  ensureCharactersAtlasLoaded,
} from '../../src/game/characterSprites';
export {
  drawRoundRect,
  drawPanel,
  drawArcadeButton,
  fitFontPx,
  registerPlatformUiFont,
} from '../../src/canvas-kit/primitives';
export { drawCanvasIcon } from '../../src/canvas-kit/icons';

/** Live font stacks after registerPlatformUiFont(); read at draw time. */
export function uiFonts() {
  return {
    display: primitives.DISPLAY_FONT,
    arcade: primitives.ARCADE_FONT,
    mono: primitives.MONO_FONT,
    sans: primitives.SANS_FONT,
  };
}

/** Register the bundled TTF family (dy.loadFont / FontFace) into the shared stacks. */
export function applyUiFont(family: string | null | undefined): void {
  primitives.registerPlatformUiFont(family);
}
