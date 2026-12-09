import React, { useEffect, useRef } from 'react';
import { CharacterDef } from '../src/game/constants';
import { drawStudioCharacter, ensureCharactersAtlasLoaded } from '../src/game/characterSprites';
import { Icon } from '../src/game/icons';
import { ArenaTheme } from '../src/game/themes';

interface CharacterPortraitProps {
  character: CharacterDef;
  theme: ArenaTheme;
  selected?: boolean;
  unlocked?: boolean;
  onClick?: () => void;
  sizePx?: number;
  lang?: 'en' | 'zh';
}

/**
 * Crisp nearest-neighbor multi-frame 2D pixel portrait button.
 * Selected hero animates smoothly in-place; locked heroes show clean silhouette cue + lock badge.
 */
export const CharacterPortrait: React.FC<CharacterPortraitProps> = ({
  character,
  theme,
  selected = false,
  unlocked = true,
  onClick,
  sizePx = 48,
  lang = 'en',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(sizePx * dpr);
    canvas.height = Math.round(sizePx * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId = 0;
    const render = (timeMs: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, sizePx, sizePx);
      drawStudioCharacter(ctx, {
        x: sizePx / 2,
        y: sizePx * 0.9,
        size: sizePx * 0.66,
        avatar: character.avatar,
        mood: selected ? 'run' : 'waiting',
        timeMs: selected ? timeMs : 0,
        vx: selected ? 0.45 : 0,
        showShadow: false,
      });
      if (selected) {
        frameId = requestAnimationFrame(render);
      }
    };

    ensureCharactersAtlasLoaded(() => {
      if (!selected) render(0);
    });
    render(0);

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [character, selected, sizePx]);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={character.label[lang]}
      aria-pressed={selected}
      className="group relative flex flex-col items-center gap-1 rounded-xl p-1 transition-transform duration-100 active:scale-95 cursor-pointer focus:outline-none"
      style={{
        backgroundColor: selected ? `${theme.accent}24` : theme.uiSurfaceBg,
        border: `1.5px solid ${selected ? theme.accent : theme.uiSurfaceBorder}`,
        boxShadow: selected ? `0 0 0 1px ${theme.accent}66` : undefined,
      }}
    >
      <div className="relative flex items-center justify-center" style={{ width: sizePx, height: sizePx }}>
        <canvas
          ref={canvasRef}
          style={{
            width: sizePx,
            height: sizePx,
            opacity: unlocked ? 1 : 0.45,
            filter: unlocked ? 'none' : 'grayscale(0.75)',
          }}
          className="pixelated block"
          aria-hidden="true"
        />
        {!unlocked && (
          <span
            className="absolute right-0.5 top-0.5 inline-flex h-4 w-4 items-center justify-center rounded-md"
            style={{ backgroundColor: 'rgba(15, 23, 42, 0.78)', color: '#FACC15' }}
          >
            <Icon name="lock" size={10} />
          </span>
        )}
      </div>
      <span
        className="max-w-[66px] truncate text-[10px] font-bold leading-none tracking-tight"
        style={{ color: selected ? theme.accent : unlocked ? theme.uiText : theme.uiMuted }}
      >
        {character.label[lang]}
      </span>
    </button>
  );
};
