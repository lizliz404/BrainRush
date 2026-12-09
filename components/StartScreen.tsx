import React, { useState } from 'react';
import { AvatarConfig, Difficulty, RivalChallenge, SubjectMode, WorldId } from '../types';
import {
  CHARACTER_ROSTER,
  CharacterId,
  DIFFICULTY_CONFIG,
  getCharacterById,
  PEP_WORDS_URL,
  resolveCharacter,
} from '../src/game/constants';
import { DeviceState, isDesktopKeyboardHintVisible } from '../src/game/device';
import { COPY } from '../src/game/i18n';
import { Icon } from '../src/game/icons';
import {
  getCharacterUnlockStatus,
  getDailyIssueNumber,
  getWorldUnlockStatus,
  PlayerProgress,
} from '../src/game/progression';
import { Language } from '../src/game/storage';
import { ARENA_THEMES, getArenaTheme, WORLD_ORDER } from '../src/game/themes';
import { getLocalDateSeed } from '../utils/random';
import BrainRushLogoIcon from './BrainRushLogoIcon';
import { CharacterPortrait } from './CharacterPortrait';
import PepWordsLogoIcon from './PepWordsLogoIcon';

interface StartScreenProps {
  lang: Language;
  onToggleLang: () => void;
  subjectMode: SubjectMode;
  onChangeSubject: (subject: SubjectMode) => void;
  difficulty: Difficulty;
  onChangeDifficulty: (diff: Difficulty) => void;
  avatar: AvatarConfig;
  onChangeAvatar: (avatar: AvatarConfig) => void;
  worldId: WorldId;
  onChangeWorld: (world: WorldId) => void;
  progress: PlayerProgress;
  highScores: Record<SubjectMode, number>;
  mistakeCount: number;
  muted: boolean;
  onToggleMute: () => void;
  device: DeviceState;
  rivalChallenge: RivalChallenge | null;
  onAcceptRival: () => void;
  onDismissRival: () => void;
  onTriggerMenuCheer: () => void;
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
  worldId,
  onChangeWorld,
  progress,
  highScores,
  mistakeCount,
  muted,
  onToggleMute,
  device,
  rivalChallenge,
  onAcceptRival,
  onDismissRival,
  onTriggerMenuCheer,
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
  const theme = getArenaTheme(worldId);
  const showDesktopKeys = isDesktopKeyboardHintVisible(device);
  const activeChar = resolveCharacter(avatar);
  const bestScore = highScores[subjectMode];
  const todaySeed = getLocalDateSeed();
  const dailyIssue = getDailyIssueNumber(todaySeed);

  const [dockTab, setDockTab] = useState<'heroes' | 'worlds'>('heroes');
  const [lockedNotice, setLockedNotice] = useState<{
    title: string;
    requirement: string;
    progress: number;
    target: number;
  } | null>(null);

  const unlockedHeroCount = CHARACTER_ROSTER.filter(
    (c) => getCharacterUnlockStatus(c.id, progress).unlocked,
  ).length;
  const unlockedWorldCount = WORLD_ORDER.filter(
    (w) => getWorldUnlockStatus(w, progress).unlocked,
  ).length;

  const handleHeroClick = (charId: CharacterId) => {
    const def = getCharacterById(charId);
    const status = getCharacterUnlockStatus(charId, progress);
    if (status.unlocked) {
      setLockedNotice(null);
      onChangeAvatar(def.avatar);
      onTriggerMenuCheer();
    } else {
      setLockedNotice({
        title: def.label[lang],
        requirement: status.requirement[lang],
        progress: status.progress,
        target: status.target,
      });
    }
  };

  const handleWorldClick = (wid: WorldId) => {
    const wTheme = ARENA_THEMES[wid];
    const status = getWorldUnlockStatus(wid, progress);
    if (status.unlocked) {
      setLockedNotice(null);
      onChangeWorld(wid);
      onTriggerMenuCheer();
    } else {
      setLockedNotice({
        title: wTheme.label[lang],
        requirement: status.requirement[lang],
        progress: status.progress,
        target: status.target,
      });
    }
  };

  const utilityBtnStyle: React.CSSProperties = {
    backgroundColor: theme.uiPanelBg,
    border: `1px solid ${theme.uiPanelBorder}`,
    color: theme.uiText,
  };

  return (
    <div
      className="relative z-20 flex h-dvh w-full flex-col justify-between overflow-y-auto no-scrollbar"
      style={{ color: theme.uiText }}
    >
      {/* Top Utility Bar — top-left left cleanly open so Hub .br-back never collides */}
      <header className="relative z-30 flex items-center justify-end gap-2 px-4 pt-3 sm:px-6 sm:pt-4">
        {progress.dailyStreak > 0 && (
          <div
            className="inline-flex h-8 items-center gap-1 rounded-lg px-2.5 font-mono text-xs font-bold backdrop-blur-md"
            style={{
              backgroundColor: `${theme.gold}22`,
              border: `1px solid ${theme.gold}66`,
              color: theme.gold,
            }}
          >
            <Icon name="flame" size={13} />
            <span>{t.dailyStreak(progress.dailyStreak)}</span>
          </div>
        )}

        <button
          type="button"
          onClick={onOpenMistakes}
          aria-label={t.mistakeBook}
          title={t.mistakeBook}
          style={utilityBtnStyle}
          className="inline-flex h-8 sm:h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-bold backdrop-blur-md transition hover:brightness-110 active:translate-y-0.5 cursor-pointer"
        >
          <Icon name="book" size={15} />
          <span className="hidden sm:inline">{t.mistakesCount}</span>
          {mistakeCount > 0 && (
            <span
              className="inline-flex min-w-4 items-center justify-center rounded px-1 py-0.5 font-mono text-[10px] font-bold text-white tabular-nums"
              style={{ backgroundColor: theme.coral }}
            >
              {mistakeCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onToggleMute}
          aria-label={muted ? t.soundOff : t.soundOn}
          title={muted ? t.soundOff : t.soundOn}
          style={utilityBtnStyle}
          className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg backdrop-blur-md transition hover:brightness-110 active:translate-y-0.5 cursor-pointer"
        >
          <Icon name={muted ? 'soundOff' : 'soundOn'} size={15} />
        </button>

        <button
          type="button"
          onClick={onOpenInfo}
          aria-label={t.help}
          title={t.help}
          style={utilityBtnStyle}
          className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-lg backdrop-blur-md transition hover:brightness-110 active:translate-y-0.5 cursor-pointer"
        >
          <Icon name="help" size={15} />
        </button>

        <button
          type="button"
          onClick={onToggleLang}
          aria-label={lang === 'en' ? '切换到中文' : 'Switch to English'}
          className="inline-flex h-8 sm:h-9 items-center justify-center rounded-lg px-2.5 text-xs font-bold tracking-tight transition hover:brightness-110 active:translate-y-0.5 cursor-pointer"
          style={{
            backgroundColor: theme.accent,
            color: theme.accentText,
          }}
        >
          {lang === 'en' ? '中文' : 'EN'}
        </button>
      </header>

      {/* UPPER-CENTER ARCADE HERO PANEL (floats transparently over the living world Canvas!) */}
      <main className="relative z-20 mx-auto flex w-full max-w-[620px] flex-1 flex-col items-center justify-between px-4 pt-1 pb-2.5 sm:pt-1.5 sm:pb-3">
        <div className="w-full max-w-[490px]">
          {/* Brand Wordmark */}
          <div className="flex flex-col items-center text-center">
            <div className="flex items-center gap-2.5">
              <BrainRushLogoIcon className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl shadow-md" />
              <h1
                className="font-display text-2xl sm:text-4xl font-bold tracking-tight"
                style={{
                  color: theme.uiText,
                  textShadow: theme.isLight ? 'none' : `0 3px 18px ${theme.floorGlow}`,
                }}
              >
                {t.brand}
              </h1>
              {bestScore > 0 && (
                <span
                  className="inline-flex items-center gap-1 rounded-lg px-2 py-0.5 font-mono text-xs font-bold tabular-nums"
                  style={{
                    backgroundColor: `${theme.gold}20`,
                    border: `1px solid ${theme.gold}55`,
                    color: theme.gold,
                  }}
                >
                  <Icon name="trophy" size={12} />
                  {bestScore}
                </span>
              )}
            </div>
            <p className="mt-1 text-xs sm:text-sm font-medium" style={{ color: theme.uiMuted }}>
              {t.tagline}
            </p>
          </div>

          {/* Incoming Rival Challenge Banner (from ?ch=... viral link!) */}
          {rivalChallenge && (
            <div
              className="mt-3 rounded-xl p-3 backdrop-blur-md animate-pop-in"
              style={{
                backgroundColor: theme.uiPanelBg,
                border: `1.5px solid ${theme.gold}`,
                boxShadow: `0 6px 24px ${theme.gold}22`,
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <Icon name="swords" size={16} className="shrink-0" />
                  <div className="min-w-0">
                    <div className="text-xs font-bold" style={{ color: theme.gold }}>
                      {t.rivalBannerTitle} · {getCharacterById(rivalChallenge.rivalCharId).label[lang]}
                    </div>
                    <div className="text-[11px]" style={{ color: theme.uiText }}>
                      {t.rivalBannerDesc(rivalChallenge.targetScore, rivalChallenge.targetAccuracy)}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onDismissRival}
                  aria-label={t.dismissDuel}
                  className="p-1 opacity-70 hover:opacity-100 cursor-pointer"
                >
                  <Icon name="close" size={14} />
                </button>
              </div>
              <button
                type="button"
                onClick={onAcceptRival}
                className="arcade-btn mt-2.5 flex w-full items-center justify-center gap-2 rounded-lg py-2 text-xs font-bold cursor-pointer"
                style={{
                  backgroundColor: theme.gold,
                  color: '#1A1205',
                  boxShadow: `0 3px 0 ${theme.goldDeep}`,
                }}
              >
                <Icon name="swords" size={14} />
                <span>{t.acceptDuel}</span>
              </button>
            </div>
          )}

          {/* Compact Translucent Arcade Command Panel */}
          <div
            className="mt-3 rounded-2xl p-3 sm:p-4 backdrop-blur-md"
            style={{
              backgroundColor: theme.uiPanelBg,
              border: `1px solid ${theme.uiPanelBorder}`,
              boxShadow: theme.isLight
                ? '0 10px 30px rgba(15, 23, 42, 0.08)'
                : '0 14px 38px rgba(0, 0, 0, 0.36)',
            }}
          >
            {/* First-Class Math ↔ Word Switcher */}
            <div
              role="radiogroup"
              aria-label="Subject"
              className="grid grid-cols-2 gap-2"
            >
              {(
                [
                  { id: SubjectMode.MATH, title: t.mathMode, sample: t.mathSample, keyNum: '1' },
                  { id: SubjectMode.WORD, title: t.wordMode, sample: t.wordSample, keyNum: '2' },
                ] as const
              ).map((item) => {
                const active = subjectMode === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => onChangeSubject(item.id)}
                    className="relative flex flex-col items-start rounded-xl px-3 py-2 text-left transition cursor-pointer"
                    style={{
                      backgroundColor: active ? `${theme.accent}22` : theme.uiSurfaceBg,
                      border: `1.5px solid ${active ? theme.accent : theme.uiSurfaceBorder}`,
                    }}
                  >
                    <div className="flex w-full items-center justify-between gap-1">
                      <span
                        className="text-xs sm:text-sm font-bold"
                        style={{ color: active ? theme.accent : theme.uiText }}
                      >
                        {item.title}
                      </span>
                      {showDesktopKeys && (
                        <kbd
                          className="arcade-kbd text-[10px]"
                          style={{
                            borderColor: active ? theme.accent : theme.uiSurfaceBorder,
                            color: active ? theme.accent : theme.uiMuted,
                          }}
                        >
                          {item.keyNum}
                        </kbd>
                      )}
                    </div>
                    <span
                      className={`mt-0.5 text-[11px] font-semibold ${
                        item.id === SubjectMode.MATH ? 'font-mono' : ''
                      }`}
                      style={{ color: theme.uiMuted }}
                    >
                      {item.sample}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Primary 60s Sprint CTA */}
            <button
              type="button"
              onClick={onStartQuick60}
              className="arcade-btn mt-2.5 flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-bold cursor-pointer"
              style={{
                backgroundColor: theme.accent,
                color: theme.accentText,
                boxShadow: `0 4px 0 ${theme.accentDeep}`,
              }}
            >
              <span className="inline-flex items-center gap-2">
                <Icon name="timer" size={19} />
                <span>{t.sprint60}</span>
              </span>
              {showDesktopKeys ? (
                <kbd
                  className="arcade-kbd"
                  style={{
                    borderColor: `${theme.accentText}66`,
                    color: theme.accentText,
                    backgroundColor: 'rgba(255,255,255,0.14)',
                  }}
                >
                  Space
                </kbd>
              ) : (
                <Icon name="play" size={16} />
              )}
            </button>

            {/* Secondary Action Row: Daily #N + Classic */}
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onStartDaily60}
                className="arcade-btn flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold cursor-pointer"
                style={{
                  backgroundColor: theme.gold,
                  color: '#1C1304',
                  boxShadow: `0 3px 0 ${theme.goldDeep}`,
                }}
              >
                <Icon name="calendar" size={15} />
                <span>{t.dailyIssue(dailyIssue)}</span>
              </button>

              <button
                type="button"
                onClick={onStartClassic}
                className="arcade-btn flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-bold cursor-pointer"
                style={{
                  backgroundColor: theme.uiSurfaceBg,
                  color: theme.uiText,
                  border: `1px solid ${theme.uiSurfaceBorder}`,
                  boxShadow: theme.isLight
                    ? '0 3px 0 rgba(15, 23, 42, 0.12)'
                    : '0 3px 0 rgba(0, 0, 0, 0.35)',
                }}
              >
                <Icon name="play" size={14} />
                <span>{t.classicMode}</span>
              </button>
            </div>

            {/* Compact Difficulty & Practice/Pace Tuning Bar */}
            <div className="mt-2.5 flex items-center justify-between gap-2 pt-2" style={{ borderTop: `1px solid ${theme.uiPanelBorder}` }}>
              <div className="grid flex-1 grid-cols-4 gap-1 rounded-lg p-0.5" style={{ backgroundColor: theme.uiSurfaceBg }}>
                {([Difficulty.EASY, Difficulty.NORMAL, Difficulty.HARD, Difficulty.DEVIL] as const).map((diff) => {
                  const active = difficulty === diff;
                  return (
                    <button
                      key={diff}
                      type="button"
                      onClick={() => onChangeDifficulty(diff)}
                      className="rounded-md py-1 text-[11px] font-bold transition cursor-pointer"
                      style={{
                        backgroundColor: active ? theme.accent : 'transparent',
                        color: active ? theme.accentText : theme.uiMuted,
                      }}
                    >
                      {DIFFICULTY_CONFIG[diff].label[lang]}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onOpenTuning}
                className="inline-flex h-8 shrink-0 items-center gap-1 rounded-lg px-2.5 text-[11px] font-bold transition hover:brightness-110 cursor-pointer"
                style={{
                  backgroundColor: theme.uiSurfaceBg,
                  border: `1px solid ${theme.uiSurfaceBorder}`,
                  color: theme.uiText,
                }}
              >
                <Icon name="sliders" size={13} />
                <span>{t.tuning}</span>
              </button>
            </div>
          </div>
        </div>

        {/* OPEN LIVING STAGE WINDOW — click/tap to cheer your live patrolling pixel hero! */}
        <button
          type="button"
          onClick={onTriggerMenuCheer}
          aria-label={`${activeChar.label[lang]} · ${theme.label[lang]}`}
          className={`flex w-full flex-1 bg-transparent border-0 cursor-pointer focus:outline-none ${
            rivalChallenge ? 'min-h-[62px] sm:min-h-[76px]' : 'min-h-[86px] sm:min-h-[104px]'
          }`}
        />

        {/* BOTTOM HEROES & WORLDS COLLECTION DOCK */}
        <div className="w-full">
          {/* Locked item goal hint (only visible when player clicks a locked Hero/World) */}
          {lockedNotice && (
            <div
              className="mb-1.5 flex items-center justify-between gap-2 rounded-xl px-3 py-1.5 text-xs backdrop-blur-md animate-pop-in"
              style={{
                backgroundColor: theme.uiPanelBg,
                border: `1px solid ${theme.gold}88`,
              }}
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <Icon name="lock" size={13} className="shrink-0" />
                <span className="truncate font-bold" style={{ color: theme.gold }}>
                  {lockedNotice.title}:
                </span>
                <span className="truncate" style={{ color: theme.uiText }}>
                  {lockedNotice.requirement}
                </span>
              </div>
              <span className="shrink-0 font-mono text-[11px] font-bold tabular-nums" style={{ color: theme.accent }}>
                {lockedNotice.progress}/{lockedNotice.target}
              </span>
            </div>
          )}

          <div
            className="rounded-2xl p-2 sm:p-2.5 backdrop-blur-md"
            style={{
              backgroundColor: theme.uiPanelBg,
              border: `1px solid ${theme.uiPanelBorder}`,
            }}
          >
            {/* Dock Tabs: Heroes vs Worlds + Active Hero/World Tag */}
            <div className="mb-2 flex items-center justify-between gap-2">
              <div className="inline-flex gap-1 rounded-lg p-0.5" style={{ backgroundColor: theme.uiSurfaceBg }}>
                <button
                  type="button"
                  onClick={() => {
                    setDockTab('heroes');
                    setLockedNotice(null);
                  }}
                  className="inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-bold transition cursor-pointer"
                  style={{
                    backgroundColor: dockTab === 'heroes' ? theme.accent : 'transparent',
                    color: dockTab === 'heroes' ? theme.accentText : theme.uiMuted,
                  }}
                >
                  <Icon name="sparkle" size={11} />
                  <span>
                    {t.heroesTab} {unlockedHeroCount}/{CHARACTER_ROSTER.length}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDockTab('worlds');
                    setLockedNotice(null);
                  }}
                  className="inline-flex items-center gap-1 whitespace-nowrap rounded-md px-2.5 py-1 text-[11px] font-bold transition cursor-pointer"
                  style={{
                    backgroundColor: dockTab === 'worlds' ? theme.accent : 'transparent',
                    color: dockTab === 'worlds' ? theme.accentText : theme.uiMuted,
                  }}
                >
                  <Icon name="palette" size={11} />
                  <span>
                    {t.worldsTab} {unlockedWorldCount}/{WORLD_ORDER.length}
                  </span>
                </button>
              </div>

              <span
                className="truncate font-mono text-[10px] font-bold tracking-tight"
                style={{ color: theme.uiMuted }}
              >
                {activeChar.label[lang]} · {theme.label[lang]}
              </span>
            </div>

            {/* Tab Content: 8 Multi-Frame Pixel Heroes OR 4 Unlockable World Skins */}
            {dockTab === 'heroes' ? (
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5 justify-items-stretch">
                {CHARACTER_ROSTER.map((char) => {
                  const status = getCharacterUnlockStatus(char.id, progress);
                  return (
                    <CharacterPortrait
                      key={char.id}
                      character={char}
                      theme={theme}
                      selected={activeChar.id === char.id}
                      unlocked={status.unlocked}
                      onClick={() => handleHeroClick(char.id)}
                      sizePx={40}
                      lang={lang}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {WORLD_ORDER.map((wid) => {
                  const wTheme = ARENA_THEMES[wid];
                  const status = getWorldUnlockStatus(wid, progress);
                  const active = worldId === wid;
                  return (
                    <button
                      key={wid}
                      type="button"
                      onClick={() => handleWorldClick(wid)}
                      aria-pressed={active}
                      className="relative flex flex-col items-start rounded-xl p-2 text-left transition active:scale-95 cursor-pointer"
                      style={{
                        backgroundColor: active ? `${wTheme.accent}24` : theme.uiSurfaceBg,
                        border: `1.5px solid ${active ? theme.accent : theme.uiSurfaceBorder}`,
                        opacity: status.unlocked ? 1 : 0.72,
                      }}
                    >
                      <div className="flex w-full items-center justify-between gap-1">
                        {/* 3-chip World Palette Swatch */}
                        <div className="flex items-center gap-1">
                          {wTheme.swatch.map((hex, i) => (
                            <span
                              key={i}
                              className="h-3.5 w-3.5 rounded-full border border-white/25"
                              style={{ backgroundColor: hex }}
                            />
                          ))}
                        </div>
                        {!status.unlocked ? (
                          <Icon name="lock" size={12} className="text-amber-400" />
                        ) : active ? (
                          <Icon name="check" size={12} />
                        ) : null}
                      </div>
                      <div className="mt-1.5 text-xs font-bold leading-tight" style={{ color: theme.uiText }}>
                        {wTheme.label[lang]}
                      </div>
                      <div className="mt-0.5 text-[10px] leading-tight truncate w-full" style={{ color: theme.uiMuted }}>
                        {status.unlocked ? wTheme.tagline[lang] : status.requirement[lang]}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Quiet single-line micro-footer cleanly below the dock */}
          <footer
            className="mt-1.5 flex items-center justify-between gap-2 px-1 text-[10px] font-medium"
            style={{ color: theme.uiMuted }}
          >
            <a
              href={PEP_WORDS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:underline"
            >
              <PepWordsLogoIcon className="h-3.5 w-3.5 rounded-sm" />
              <span>{t.pepWordsTooltip}</span>
            </a>
            <div className="flex items-center gap-2.5">
              <button type="button" onClick={onExportData} className="hover:underline cursor-pointer">
                {t.exportData}
              </button>
              <span className="opacity-40">·</span>
              <button
                type="button"
                onClick={onClearData}
                className="hover:underline cursor-pointer"
                style={{ color: theme.coral }}
              >
                {t.clearData}
              </button>
            </div>
          </footer>
        </div>
      </main>
    </div>
  );
};
