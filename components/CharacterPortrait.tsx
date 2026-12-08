import React from 'react';
import { CharacterDef } from '../src/game/constants';
import { getCharactersAtlasUrl } from '../src/game/characterSprites';

interface CharacterPortraitProps {
  character: CharacterDef;
  selected?: boolean;
  onClick?: () => void;
  sizeClass?: string;
  showLabel?: boolean;
  lang?: 'en' | 'zh';
}

export const CharacterPortrait: React.FC<CharacterPortraitProps> = ({
  character,
  selected = false,
  onClick,
  sizeClass = 'w-14 h-14',
  showLabel = false,
  lang = 'en',
}) => {
  const atlasUrl = getCharactersAtlasUrl();
  // 8 sprites in a horizontal strip (2048x256): each frame is 1/8 = 12.5% width.
  // For CSS background-position-x percentage: pos = index / (count - 1) * 100%.
  const bgPosX = `${(character.atlasIndex / 7) * 100}%`;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={character.label[lang]}
      aria-pressed={selected}
      className={`group relative flex flex-col items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-studio-primary rounded-xl transition-transform duration-100 active:scale-95 cursor-pointer`}
    >
      <div
        className={`relative overflow-hidden rounded-xl border-2 transition-all duration-150 ${sizeClass} ${
          selected
            ? 'border-studio-ink ring-2 ring-studio-primary ring-offset-2 ring-offset-white shadow-[0_3px_0_#151821] -translate-y-0.5'
            : 'border-studio-border hover:border-studio-ink'
        }`}
        style={{ backgroundColor: character.tintBg }}
      >
        <div
          className="w-full h-full transition-transform duration-150 group-hover:scale-105"
          style={{
            backgroundImage: `url("${atlasUrl}")`,
            backgroundSize: '800% 100%',
            backgroundPosition: `${bgPosX} 12%`,
            backgroundRepeat: 'no-repeat',
            transform: 'scale(1.26) translateY(9%)',
            transformOrigin: 'center top',
          }}
        />
      </div>
      {showLabel && (
        <span
          className={`text-[11px] leading-none font-bold tracking-tight ${
            selected ? 'text-studio-primary' : 'text-studio-muted group-hover:text-studio-ink'
          }`}
        >
          {character.label[lang]}
        </span>
      )}
    </button>
  );
};
