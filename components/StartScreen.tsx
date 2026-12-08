import React, { useState } from 'react';
import { AvatarConfig, Difficulty, GameTuning, SubjectMode, WordTuning } from '../types';
import {
  CHARACTER_ROSTER,
  DIFFICULTY_CONFIG,
  PEP_WORDS_URL,
  resolveCharacter,
} from '../src/game/constants';
import { DeviceState, isDesktopKeyboardHintVisible } from '../src/game/device';
import { COPY } from '../src/game/i18n';
import { Icon } from '../src/game/icons';
import { Language } from '../src/game/storage';
import { getLocalDateSeed } from '../utils/random';
import BrainRushLogoIcon from './BrainRushLogoIcon';
import { CharacterPortrait } from './CharacterPortrait';
import PepWordsLogoIcon from './PepWordsLogoIcon';
import PixelPlayerPreview from './PixelPlayerPreview';

interface StartScreenProps {
  lang: Language;
  onToggleLang: () => void;
  subjectMode: SubjectMode;
  onChangeSubject: (subject: SubjectMode) => void;
  difficulty: Difficulty;
  onChangeDifficulty: (diff: Difficulty) => void;
  avatar: AvatarConfig;
  onChangeAvatar: (avatar: AvatarConfig) => void;
  highScores: Record<SubjectMode, number>;
  mistakeCount: number;
  tuning: GameTuning;
  wordTuning: WordTuning;
  muted: boolean;
  onToggleMute: () => void;
  device: DeviceState;
  onStartQuick60: () => void;
  onStartClassic: () => void;
  onStartDaily60: () => void;
  onOpenTuning: () => void;
  onOpenMistakes: () => void;
  onOpenInfo: () => void;
  onExportData: () => void;
  onClearData: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = ({
  lang,
  onToggleLang,
  subjectMode,
  onChangeSubject,
  difficulty,
  onChangeDifficulty,
  avatar,
  onChangeAvatar,
  highScores,
  mistakeCount,
  muted,
  onToggleMute,
  device,
  onStartQuick60,
  onStartClassic,
  onStartDaily60,
  onOpenTuning,
  onOpenMistakes,
  onOpenInfo,
  onExportData,
  onClearData,
}) => {
  const t = COPY[lang];
  const [cheerUntil, setCheerUntil] = useState(0);
  const showDesktopKeys = isDesktopKeyboardHintVisible(device);
  const activeChar = resolveCharacter(avatar);
  const bestScore = highScores[subjectMode];
  const todayShort = getLocalDateSeed().slice(5).replace('-', '/');

  const triggerCheer = () => {
    const until = Date.now() + 650;
    setCheerUntil(until);
    window.setTimeout(() => {
      setCheerUntil((cur) => (cur === until ? 0 : cur));
    }, 680);
  };

  const sampleTiles =
    subjectMode === SubjectMode.MATH
      ? [
          { text: '72', active: false },
          { text: '84', active: true },
          { text: '96', active: false },
        ]
      : [
          { text: '敏捷', active: true },
          { text: '缓慢', active: false },
          { text: '安静', active: false },
        ];

  return (
    <div className="relative z-20 flex h-dvh w-full flex-col overflow-y-auto no-scrollbar bg-studio-paper text-studio-ink">
      {/* Subtle architectural dot backdrop */}
      <div
        className="pointer-events-none fixed inset-0 opacity-45"
        style={{
          backgroundImage: 'radial-gradient(rgba(21,24,33,0.11) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Top Utility Bar — top-left left deliberately clear so Hub .br-back never overlaps */}
      <header className="relative z-30 flex items-center justify-end gap-2 px-4 pt-2.5 pb-0.5 sm:px-6 sm:pt-4">
        <button
          type="button"
          onClick={onOpenMistakes}
          aria-label={t.mistakeBook}
          title={t.mistakeBook}
          className="relative inline-flex h-9 items-center gap-1.5 rounded-xl border-2 border-studio-border bg-white px-2.5 text-xs font-bold text-studio-ink transition hover:border-studio-ink active:translate-y-0.5 cursor-pointer"
        >
          <Icon name="book" size={16} />
          <span className="hidden sm:inline">{t.mistakesCount}</span>
          {mistakeCount > 0 && (
            <span className="inline-flex min-w-5 items-center justify-center rounded-md bg-studio-coral px-1.5 py-0.5 font-mono text-[11px] font-bold text-white tabular-nums">
              {mistakeCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? t.soundOff : t.soundOn}
          title={muted ? t.soundOff : t.soundOn}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-studio-border bg-white text-studio-ink transition hover:border-studio-ink active:translate-y-0.5 cursor-pointer"
        >
          <Icon name={muted ? 'soundOff' : 'soundOn'} size={17} />
        </button>

        <button
          type="button"
          onClick={onOpenInfo}
          aria-label={t.help}
          title={t.help}
          className="inline-flex h-9 w-9 items-center justify-center rounded-xl border-2 border-studio-border bg-white text-studio-ink transition hover:border-studio-ink active:translate-y-0.5 cursor-pointer"
        >
          <Icon name="help" size={17} />
        </button>

        <button
          type="button"
          onClick={onToggleLang}
          aria-label={lang === 'en' ? '切换到中文' : 'Switch to English'}
          className="inline-flex h-9 items-center justify-center rounded-xl border-2 border-studio-ink bg-studio-ink px-2.5 font-mono text-xs font-bold text-white transition hover:bg-studio-ink/90 active:translate-y-0.5 cursor-pointer"
        >
          {lang === 'en' ? '中文' : 'EN'}
        </button>
      </header>

      {/* Main Studio Deck */}
      <main className="relative z-20 mx-auto flex w-full max-w-[960px] flex-1 flex-col justify-center px-4 py-2 sm:px-6 sm:py-3">
        <div className="grid items-stretch gap-4 md:grid-cols-[1.18fr_0.82fr] md:gap-5">
          {/* LEFT COLUMN: Brand, Bold Math/Word Switcher, Actions, Difficulty */}
          <section className="rush-card flex flex-col justify-between rounded-2xl p-3.5 sm:p-6">
            <div>
              {/* Brand Row */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <BrainRushLogoIcon className="h-10 w-10 rounded-xl shadow-sm shrink-0" />
                  <div>
                    <h1 className="text-2xl font-bold tracking-tight text-studio-ink sm:text-[1.75rem] leading-none">
                      {t.brand}
                    </h1>
                    <p className="mt-1 text-xs font-medium text-studio-muted sm:text-sm">
                      {t.tagline}
                    </p>
                  </div>
                </div>

                {bestScore > 0 && (
                  <div className="inline-flex items-center gap-1.5 rounded-xl border-2 border-studio-ink bg-[#FEF4DC] px-2.5 py-1.5">
                    <Icon name="trophy" size={15} className="text-[#C57809]" />
                    <span className="font-mono text-sm font-bold text-studio-ink tabular-nums">
                      {bestScore}
                    </span>
                  </div>
                )}
              </div>

              {/* FIRST-CLASS BOLD MATH ↔ WORD MODE SWITCHER */}
              <div
                className="mt-4 grid grid-cols-2 gap-2.5"
                role="radiogroup"
                aria-label={lang === 'zh' ? '玩法科目' : 'Game Subject'}
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={subjectMode === SubjectMode.MATH}
                  onClick={() => onChangeSubject(SubjectMode.MATH)}
                  className={`relative flex flex-col items-start rounded-xl border-2 px-3.5 py-3 text-left transition-all cursor-pointer ${
                    subjectMode === SubjectMode.MATH
                      ? 'border-studio-ink bg-studio-ink text-white shadow-[0_4px_0_#2457f5]'
                      : 'border-studio-border bg-studio-paper/70 text-studio-ink hover:border-studio-ink hover:bg-white'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="text-sm font-bold sm:text-base">{t.mathMode}</span>
                    {showDesktopKeys && (
                      <span
                        className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                          subjectMode === SubjectMode.MATH
                            ? 'border-white/30 text-white/75'
                            : 'border-studio-border text-studio-muted'
                        }`}
                      >
                        1
                      </span>
                    )}
                  </div>
                  <span
                    className={`mt-1 font-mono text-xs font-semibold tabular-nums ${
                      subjectMode === SubjectMode.MATH ? 'text-[#93B4FF]' : 'text-studio-muted'
                    }`}
                  >
                    {t.mathSample}
                  </span>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={subjectMode === SubjectMode.WORD}
                  onClick={() => onChangeSubject(SubjectMode.WORD)}
                  className={`relative flex flex-col items-start rounded-xl border-2 px-3.5 py-3 text-left transition-all cursor-pointer ${
                    subjectMode === SubjectMode.WORD
                      ? 'border-studio-ink bg-studio-ink text-white shadow-[0_4px_0_#f09a1a]'
                      : 'border-studio-border bg-studio-paper/70 text-studio-ink hover:border-studio-ink hover:bg-white'
                  }`}
                >
                  <div className="flex w-full items-center justify-between">
                    <span className="text-sm font-bold sm:text-base">{t.wordMode}</span>
                    {showDesktopKeys && (
                      <span
                        className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border ${
                          subjectMode === SubjectMode.WORD
                            ? 'border-white/30 text-white/75'
                            : 'border-studio-border text-studio-muted'
                        }`}
                      >
                        2
                      </span>
                    )}
                  </div>
                  <span
                    className={`mt-1 text-xs font-semibold ${
                      subjectMode === SubjectMode.WORD ? 'text-[#FCD38D]' : 'text-studio-muted'
                    }`}
                  >
                    {t.wordSample}
                  </span>
                </button>
              </div>

              {/* Primary Play Action Stack */}
              <div className="mt-4 space-y-2.5">
                <button
                  type="button"
                  onClick={onStartQuick60}
                  className="rush-key-primary flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-base font-bold sm:py-4 sm:text-lg cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Icon name="timer" size={20} />
                    <span>{t.sprint60}</span>
                  </span>
                  {showDesktopKeys ? (
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-white/85">
                      <kbd className="rush-kbd border-white/50 bg-white/15 text-white">Space</kbd>
                    </span>
                  ) : (
                    <Icon name="play" size={18} />
                  )}
                </button>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={onStartClassic}
                    className="rush-key-amber flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold sm:py-3 cursor-pointer"
                  >
                    <Icon name="play" size={16} />
                    <span>{t.classicMode}</span>
                  </button>

                  <button
                    type="button"
                    onClick={onStartDaily60}
                    className="rush-key-surface flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold sm:py-3 cursor-pointer"
                  >
                    <Icon name="calendar" size={16} className="text-studio-primary" />
                    <span>{t.dailySprint}</span>
                    <span className="hidden sm:inline font-mono text-[11px] font-semibold text-studio-muted">
                      {todayShort}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Difficulty Segmented Bar (for Classic & Word progression) */}
            <div className="mt-4 pt-3.5 border-t border-studio-border/80">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-studio-muted">
                  {t.difficulty}
                </span>
                <button
                  type="button"
                  onClick={onOpenTuning}
                  className="inline-flex items-center gap-1 text-xs font-bold text-studio-primary hover:underline cursor-pointer"
                >
                  <Icon name="sliders" size={13} />
                  <span>{t.tuningTitle}</span>
                </button>
              </div>

              <div className="grid grid-cols-4 gap-1.5 rounded-xl bg-studio-track p-1">
                {Object.values(Difficulty).map((diff) => {
                  const active = difficulty === diff;
                  const lives = DIFFICULTY_CONFIG[diff].lives;
                  return (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => onChangeDifficulty(diff)}
                      className={`rounded-lg py-1.5 px-1 text-center transition cursor-pointer ${
                        active
                          ? 'bg-white text-studio-ink shadow-sm ring-1 ring-studio-ink/15'
                          : 'text-studio-muted hover:text-studio-ink'
                      }`}
                    >
                      <span className="block text-xs font-bold leading-tight">
                        {DIFFICULTY_CONFIG[diff].label[lang]}
                      </span>
                      <span className="mt-0.5 block font-mono text-[10px] font-medium text-studio-muted leading-none">
                        {t.livesUnit(lives)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {/* RIGHT COLUMN: Live Animated Character Showcase + All 8 Unlocked Rounded-Square Avatars */}
          <section className="rush-card flex flex-col justify-between rounded-2xl p-3.5 sm:p-5">
            {/* Mini Tactile Arena Stage Preview */}
            <div
              onClick={triggerCheer}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  triggerCheer();
                }
              }}
              aria-label={`${activeChar.label[lang]} · ${showDesktopKeys ? t.tapRunnerHint : t.tapRunnerHintTouch}`}
              className="relative flex flex-col items-center justify-between overflow-hidden rounded-xl border-2 border-studio-border bg-studio-paper px-3 pt-2.5 pb-2 cursor-pointer select-none group"
            >
              {/* Floating tactile sample keycap tiles */}
              <div className="hidden sm:flex w-full items-center justify-center gap-2">
                {sampleTiles.map((tile) => (
                  <div
                    key={tile.text}
                    className={`rounded-lg border-2 px-2.5 py-1 text-xs font-bold ${
                      subjectMode === SubjectMode.MATH ? 'font-mono' : ''
                    } ${
                      tile.active
                        ? 'border-studio-primary bg-white text-studio-primary shadow-[0_3px_0_#1a44c8] -translate-y-0.5'
                        : 'border-studio-ink/75 bg-white text-studio-ink shadow-[0_3px_0_#cfc6b6] opacity-85'
                    }`}
                  >
                    {tile.text}
                  </div>
                ))}
              </div>

              {/* Live Character Sprite */}
              <div className="relative my-0.5 sm:my-1 flex items-center justify-center">
                <PixelPlayerPreview
                  avatar={avatar}
                  size={showDesktopKeys ? 122 : 90}
                  animated={true}
                  mood={cheerUntil > 0 ? 'happy' : 'waiting'}
                />
              </div>

              {/* Floor Track Line + Active Character Name */}
              <div className="w-full border-t-2 border-studio-ink/85 pt-1.5 flex items-center justify-between text-xs">
                <span className="font-bold text-studio-ink">{activeChar.label[lang]}</span>
                <span className="text-[11px] font-medium text-studio-muted group-hover:text-studio-primary transition-colors">
                  {showDesktopKeys ? t.tapRunnerHint : t.tapRunnerHintTouch}
                </span>
              </div>
            </div>

            {/* All 8 Unlocked Rounded-Square Avatar Selector (Zero lock walls, zero bloat) */}
            <div className="mt-2.5 sm:mt-3.5">
              <div className="grid grid-cols-4 gap-1.5 sm:gap-2.5 justify-items-center">
                {CHARACTER_ROSTER.map((char) => (
                  <CharacterPortrait
                    key={char.id}
                    character={char}
                    selected={activeChar.id === char.id}
                    onClick={() => {
                      onChangeAvatar(char.avatar);
                      triggerCheer();
                    }}
                    sizeClass="w-12 h-12 sm:w-[58px] sm:h-[58px]"
                    showLabel={true}
                    lang={lang}
                  />
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* Quiet Grounded Footer: Companion tool + local data controls */}
        <footer className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1 text-[11px] font-medium text-studio-muted">
          <a
            href={PEP_WORDS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 hover:bg-studio-track hover:text-studio-ink transition-colors"
          >
            <PepWordsLogoIcon className="h-4 w-4 rounded-sm" />
            <span>{t.pepWordsTooltip}</span>
          </a>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onExportData}
              className="hover:text-studio-ink transition-colors cursor-pointer"
            >
              {t.exportData}
            </button>
            <span className="opacity-40">·</span>
            <button
              type="button"
              onClick={onClearData}
              className="hover:text-studio-coral transition-colors cursor-pointer"
            >
              {t.clearData}
            </button>
          </div>
        </footer>
      </main>
    </div>
  );
};
