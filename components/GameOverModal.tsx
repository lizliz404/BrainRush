import React, { useState } from 'react';
import {
  AvatarConfig,
  MistakeRecord,
  PlayMode,
  RivalChallenge,
  SubjectMode,
  TimedRunRecord,
  WorldId,
} from '../types';
import { CharacterId, getCharacterById, resolveCharacter } from '../src/game/constants';
import { DeviceState, isDesktopKeyboardHintVisible } from '../src/game/device';
import { COPY } from '../src/game/i18n';
import { Icon } from '../src/game/icons';
import {
  computeRunRank,
  encodeChallengeParam,
  getDailyIssueNumber,
} from '../src/game/progression';
import { downloadScoreCardPng } from '../src/game/scoreCard';
import { SimHudSnapshot } from '../src/game/simulation';
import { Language } from '../src/game/storage';
import { ARENA_THEMES, getArenaTheme } from '../src/game/themes';
import { getLocalDateSeed } from '../utils/random';
import PixelPlayerPreview from './PixelPlayerPreview';

interface GameOverModalProps {
  lang: Language;
  playMode: PlayMode;
  subjectMode: SubjectMode;
  avatar: AvatarConfig;
  worldId: WorldId;
  hud: SimHudSnapshot;
  bestScore: number;
  isNewRecord: boolean;
  endReason: 'time' | 'lives' | 'drill';
  sessionMistakes: MistakeRecord[];
  timedHistory: TimedRunRecord[];
  rivalChallenge: RivalChallenge | null;
  newlyUnlockedWorlds: WorldId[];
  newlyUnlockedChars: CharacterId[];
  device: DeviceState;
  onEquipWorld: (world: WorldId) => void;
  onEquipChar: (charId: CharacterId) => void;
  onPlayAgain: () => void;
  onPracticeMistakes: () => void;
  onMainMenu: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  lang,
  playMode,
  subjectMode,
  avatar,
  worldId,
  hud,
  bestScore,
  isNewRecord,
  endReason,
  sessionMistakes,
  timedHistory,
  rivalChallenge,
  newlyUnlockedWorlds,
  newlyUnlockedChars,
  device,
  onEquipWorld,
  onEquipChar,
  onPlayAgain,
  onPracticeMistakes,
  onMainMenu,
}) => {
  const t = COPY[lang];
  const theme = getArenaTheme(worldId);
  const [copiedChallenge, setCopiedChallenge] = useState(false);
  const [equippedKeys, setEquippedKeys] = useState<Record<string, boolean>>({});
  const showDesktopKeys = isDesktopKeyboardHintVisible(device);
  const isTimed = playMode === PlayMode.QUICK_60 || playMode === PlayMode.DAILY_60;
  const rank = computeRunRank(hud.score, hud.accuracy);
  const beatRival = rivalChallenge ? hud.score > rivalChallenge.targetScore : false;
  const activeChar = resolveCharacter(avatar);

  const heading =
    endReason === 'drill'
      ? t.drillComplete
      : isTimed
        ? t.runComplete
        : t.outOfLives;

  const subheading =
    playMode === PlayMode.DAILY_60
      ? `${t.dailyIssue(getDailyIssueNumber(getLocalDateSeed()))} · ${getLocalDateSeed()}`
      : isTimed
        ? t.timeUp
        : subjectMode === SubjectMode.MATH
          ? t.mathMode
          : t.wordMode;

  const gapToPb = !isNewRecord && bestScore > hud.score ? bestScore - hud.score : 0;
  const nudgeText =
    gapToPb > 0 && gapToPb <= 4
      ? t.gapToBest(gapToPb)
      : rank.nextGrade && rank.gapToNext <= 6
        ? t.gapToNextRank(rank.gapToNext, rank.nextGrade)
        : null;

  const handleCopyChallenge = async () => {
    const chParam = encodeChallengeParam({
      subjectMode,
      seed: hud.runSeed || getLocalDateSeed().replace(/-/g, ''),
      targetScore: Math.max(1, hud.score),
      targetAccuracy: hud.accuracy,
      rivalCharId: activeChar.id,
    });
    const shareUrl = `https://brainrush.run/rush/?ch=${chParam}`;
    const modeTag =
      playMode === PlayMode.DAILY_60
        ? `Daily #${getDailyIssueNumber(getLocalDateSeed())}`
        : '60s Sprint';
    const subTag = subjectMode === SubjectMode.MATH ? 'Math' : 'Word';
    const text =
      lang === 'zh'
        ? `Brain Rush ${modeTag} (${subTag}) · ${rank.grade} 级！答对 ${hud.score} 题 · 正确率 ${hud.accuracy}% · 最高连击 ×${hud.bestStreak}\n敢来同题 60 秒反超我吗？ ${shareUrl}`
        : `Brain Rush ${modeTag} (${subTag}) · ${rank.grade}-Rank! ${hud.score} solved · ${hud.accuracy}% accuracy · ×${hud.bestStreak} streak\nBeat my score on the exact same questions: ${shareUrl}`;

    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopiedChallenge(true);
    window.setTimeout(() => setCopiedChallenge(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-md rounded-2xl p-5 sm:p-6 max-h-[90dvh] overflow-y-auto no-scrollbar animate-pop-in"
        style={{
          backgroundColor: theme.uiPanelBg,
          border: `1.5px solid ${theme.uiPanelBorder}`,
          color: theme.uiText,
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.45)',
        }}
      >
        {/* Top Row: Animated Pixel Character + Title + Giant Pixel Rank Stamp */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl"
              style={{
                backgroundColor: theme.uiSurfaceBg,
                border: `1.5px solid ${theme.uiSurfaceBorder}`,
              }}
            >
              <PixelPlayerPreview
                avatar={avatar}
                size={60}
                animated={true}
                mood={
                  hud.score > 0 && (isNewRecord || beatRival || endReason === 'drill' || hud.accuracy >= 85)
                    ? 'happy'
                    : 'waiting'
                }
              />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <h2 className="text-xl font-bold tracking-tight leading-tight">{heading}</h2>
                {isNewRecord && hud.score > 0 && (
                  <span
                    className="inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 font-mono text-[10px] font-bold"
                    style={{ backgroundColor: theme.gold, color: '#1A1204' }}
                  >
                    <Icon name="trophy" size={10} />
                    {t.newRecord}
                  </span>
                )}
              </div>
              <p className="mt-0.5 text-xs font-medium" style={{ color: theme.uiMuted }}>
                {subheading}
              </p>
            </div>
          </div>

          {/* Competitive Pixel Rank Stamp (S+ / S / A / B / C) */}
          <div
            className="flex shrink-0 flex-col items-center justify-center rounded-xl px-3 py-1.5"
            style={{
              backgroundColor: `${rank.color}1E`,
              border: `1.5px solid ${rank.color}88`,
            }}
          >
            <span className="font-display text-2xl font-bold leading-none" style={{ color: rank.color }}>
              {rank.grade}
            </span>
            <span className="mt-0.5 text-[9px] font-bold tracking-wide" style={{ color: rank.color }}>
              {rank.label[lang]}
            </span>
          </div>
        </div>

        {/* Rival Duel Verdict Banner */}
        {rivalChallenge && (
          <div
            className="mt-3 flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold"
            style={{
              backgroundColor: beatRival ? `${theme.emerald}22` : `${theme.coral}22`,
              border: `1px solid ${beatRival ? theme.emerald : theme.coral}`,
              color: beatRival ? theme.emerald : theme.coral,
            }}
          >
            <Icon name="swords" size={14} />
            <span>
              {beatRival
                ? t.rivalWon(hud.score, rivalChallenge.targetScore)
                : t.rivalLost(hud.score, rivalChallenge.targetScore)}
            </span>
          </div>
        )}

        {/* Crisp Stat Strip */}
        <div
          className="mt-3.5 grid grid-cols-3 gap-2 rounded-xl p-3 text-center"
          style={{
            backgroundColor: theme.uiSurfaceBg,
            border: `1px solid ${theme.uiSurfaceBorder}`,
          }}
        >
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: theme.uiMuted }}>
              {t.solved}
            </div>
            <div className="mt-0.5 font-mono text-2xl font-bold tabular-nums">{hud.score}</div>
          </div>
          <div style={{ borderInline: `1px solid ${theme.uiSurfaceBorder}` }}>
            <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: theme.uiMuted }}>
              {t.accuracy}
            </div>
            <div className="mt-0.5 font-mono text-2xl font-bold tabular-nums" style={{ color: theme.emerald }}>
              {hud.accuracy}%
            </div>
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: theme.uiMuted }}>
              {isTimed ? t.bestStreak : t.best}
            </div>
            <div className="mt-0.5 font-mono text-2xl font-bold tabular-nums" style={{ color: theme.accent }}>
              {isTimed ? `×${hud.bestStreak}` : bestScore}
            </div>
          </div>
        </div>

        {/* Near-Miss "One More Run" Psychology Nudge */}
        {nudgeText && (
          <div
            className="mt-2.5 flex items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold"
            style={{
              backgroundColor: `${theme.accent}18`,
              color: theme.accent,
            }}
          >
            <Icon name="bolt" size={13} />
            <span>{nudgeText}</span>
          </div>
        )}

        {/* NEW UNLOCK CELEBRATION STRIP (Worlds & Pixel Characters!) */}
        {(newlyUnlockedWorlds.length > 0 || newlyUnlockedChars.length > 0) && (
          <div
            className="mt-3 rounded-xl p-3 space-y-2 animate-pop-in"
            style={{
              backgroundColor: `${theme.gold}1A`,
              border: `1.5px solid ${theme.gold}88`,
            }}
          >
            <div className="flex items-center gap-1.5 text-xs font-bold" style={{ color: theme.gold }}>
              <Icon name="sparkle" size={14} />
              <span>{t.newUnlockTitle}</span>
            </div>
            <div className="space-y-1.5">
              {newlyUnlockedWorlds.map((wid) => {
                const w = ARENA_THEMES[wid];
                const key = `w:${wid}`;
                return (
                  <div key={key} className="flex items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span
                        className="h-3.5 w-3.5 rounded-full border border-white/30"
                        style={{ backgroundColor: w.swatch[0] }}
                      />
                      <span className="font-bold">{w.label[lang]}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onEquipWorld(wid);
                        setEquippedKeys((prev) => ({ ...prev, [key]: true }));
                      }}
                      className="rounded-md px-2.5 py-1 text-[11px] font-bold cursor-pointer"
                      style={{
                        backgroundColor: equippedKeys[key] ? theme.emerald : theme.gold,
                        color: '#1A1204',
                      }}
                    >
                      {equippedKeys[key] ? t.equippedLabel : t.equipNow}
                    </button>
                  </div>
                );
              })}
              {newlyUnlockedChars.map((cid) => {
                const c = getCharacterById(cid);
                const key = `c:${cid}`;
                return (
                  <div key={key} className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold">{c.label[lang]}</span>
                    <button
                      type="button"
                      onClick={() => {
                        onEquipChar(cid);
                        setEquippedKeys((prev) => ({ ...prev, [key]: true }));
                      }}
                      className="rounded-md px-2.5 py-1 text-[11px] font-bold cursor-pointer"
                      style={{
                        backgroundColor: equippedKeys[key] ? theme.emerald : theme.gold,
                        color: '#1A1204',
                      }}
                    >
                      {equippedKeys[key] ? t.equippedLabel : t.equipNow}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Session Mistakes Quick Review + 1-Click Mistake Revenge CTA */}
        {sessionMistakes.length > 0 && (
          <div
            className="mt-3 rounded-xl p-3"
            style={{
              backgroundColor: theme.uiSurfaceBg,
              border: `1px solid ${theme.uiSurfaceBorder}`,
            }}
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold">
                {t.mistakesCount} ({sessionMistakes.length})
              </span>
              <button
                type="button"
                onClick={onPracticeMistakes}
                className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer"
                style={{ backgroundColor: `${theme.gold}28`, color: theme.gold }}
              >
                <Icon name="bolt" size={12} />
                <span>{t.practiceMistakes}</span>
              </button>
            </div>
            <div className="max-h-24 space-y-1 overflow-y-auto no-scrollbar">
              {sessionMistakes.slice(0, 5).map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between gap-2 rounded-lg px-2.5 py-1 text-xs"
                  style={{ backgroundColor: theme.uiPanelBg }}
                >
                  <span className="truncate font-semibold">{m.questionText}</span>
                  <span className="shrink-0 font-mono font-bold" style={{ color: theme.emerald }}>
                    {m.correctAnswer}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Compact Local 60s Leaderboard */}
        {isTimed && timedHistory.length > 0 && (
          <div
            className="mt-3 rounded-xl px-3 py-2"
            style={{
              backgroundColor: theme.uiSurfaceBg,
              border: `1px solid ${theme.uiSurfaceBorder}`,
            }}
          >
            <div
              className="mb-1 flex items-center justify-between text-[10px] font-bold uppercase tracking-wider"
              style={{ color: theme.uiMuted }}
            >
              <span>{t.timedBoard}</span>
              <span>
                {t.best}: {bestScore}
              </span>
            </div>
            <div className="space-y-0.5">
              {timedHistory.slice(0, 3).map((run, idx) => (
                <div key={run.id} className="flex items-center justify-between text-xs font-mono">
                  <span style={{ color: theme.uiMuted }}>
                    #{idx + 1} {run.isDaily ? `Daily ${run.dailyDate?.slice(5) ?? ''}` : '60s'}
                  </span>
                  <span className="font-bold tabular-nums">
                    {run.score} · {run.accuracy}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-4 space-y-2">
          <button
            type="button"
            onClick={onPlayAgain}
            className="arcade-btn flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-bold cursor-pointer"
            style={{
              backgroundColor: theme.accent,
              color: theme.accentText,
              boxShadow: `0 4px 0 ${theme.accentDeep}`,
            }}
          >
            <span className="inline-flex items-center gap-2">
              <Icon name="retry" size={18} />
              <span>{t.tryAgain}</span>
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

          {/* Viral Share Row: Friend Challenge Link + Score Poster PNG + Menu */}
          <div className="grid grid-cols-[1.25fr_1fr_0.75fr] gap-2">
            <button
              type="button"
              onClick={handleCopyChallenge}
              className="arcade-btn flex items-center justify-center gap-1 rounded-xl px-2 py-2.5 text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: theme.gold,
                color: '#1A1204',
                boxShadow: `0 3px 0 ${theme.goldDeep}`,
              }}
            >
              <Icon name={copiedChallenge ? 'check' : 'swords'} size={13} />
              <span className="truncate">{copiedChallenge ? t.challengeCopied : t.challengeFriend}</span>
            </button>

            <button
              type="button"
              onClick={() =>
                downloadScoreCardPng({
                  score: hud.score,
                  accuracy: hud.accuracy,
                  bestStreak: hud.bestStreak,
                  playMode,
                  subjectMode,
                  avatar,
                  worldId,
                  beatRival,
                  rivalScore: rivalChallenge?.targetScore,
                })
              }
              className="arcade-btn flex items-center justify-center gap-1 rounded-xl px-2 py-2.5 text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: theme.uiSurfaceBg,
                border: `1px solid ${theme.uiSurfaceBorder}`,
                color: theme.uiText,
              }}
            >
              <Icon name="download" size={13} />
              <span className="truncate">{t.savePoster}</span>
            </button>

            <button
              type="button"
              onClick={onMainMenu}
              className="arcade-btn flex items-center justify-center rounded-xl px-2 py-2.5 text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: theme.uiSurfaceBg,
                border: `1px solid ${theme.uiSurfaceBorder}`,
                color: theme.uiText,
              }}
            >
              <span>{t.mainMenu}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
