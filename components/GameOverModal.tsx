import React, { useState } from 'react';
import { AvatarConfig, MistakeRecord, PlayMode, SubjectMode, TimedRunRecord } from '../types';
import { DeviceState, isDesktopKeyboardHintVisible } from '../src/game/device';
import { COPY } from '../src/game/i18n';
import { Icon } from '../src/game/icons';
import { SimHudSnapshot } from '../src/game/simulation';
import { Language } from '../src/game/storage';
import { getLocalDateSeed } from '../utils/random';
import PixelPlayerPreview from './PixelPlayerPreview';

interface GameOverModalProps {
  lang: Language;
  playMode: PlayMode;
  subjectMode: SubjectMode;
  avatar: AvatarConfig;
  hud: SimHudSnapshot;
  bestScore: number;
  isNewRecord: boolean;
  endReason: 'time' | 'lives' | 'drill';
  sessionMistakes: MistakeRecord[];
  timedHistory: TimedRunRecord[];
  device: DeviceState;
  onPlayAgain: () => void;
  onPracticeMistakes: () => void;
  onMainMenu: () => void;
}

export const GameOverModal: React.FC<GameOverModalProps> = ({
  lang,
  playMode,
  subjectMode,
  avatar,
  hud,
  bestScore,
  isNewRecord,
  endReason,
  sessionMistakes,
  timedHistory,
  device,
  onPlayAgain,
  onPracticeMistakes,
  onMainMenu,
}) => {
  const t = COPY[lang];
  const [copied, setCopied] = useState(false);
  const showDesktopKeys = isDesktopKeyboardHintVisible(device);
  const isTimed = playMode === PlayMode.QUICK_60 || playMode === PlayMode.DAILY_60;

  const heading =
    endReason === 'drill'
      ? t.drillComplete
      : isTimed
        ? t.runComplete
        : t.outOfLives;

  const subheading =
    playMode === PlayMode.DAILY_60
      ? `${t.dailySprint} · ${getLocalDateSeed()}`
      : isTimed
        ? t.timeUp
        : subjectMode === SubjectMode.MATH
          ? t.mathMode
          : t.wordMode;

  const handleCopyResult = async () => {
    const modeTag =
      playMode === PlayMode.DAILY_60
        ? `Daily 60s (${getLocalDateSeed()})`
        : playMode === PlayMode.QUICK_60
          ? '60s Sprint'
          : playMode === PlayMode.MISTAKE_DRILL
            ? 'Mistake Drill'
            : 'Classic';
    const subjectTag = subjectMode === SubjectMode.MATH ? 'Math' : 'Word';
    const text = [
      `Brain Rush · ${modeTag} · ${subjectTag}`,
      `${hud.score} solved · ${hud.accuracy}% accuracy · ${hud.bestStreak} max streak`,
      `https://brainrush.run/rush/`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback copy if clipboard API unavailable
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-studio-ink/45 p-4 backdrop-blur-[3px] animate-fade-in">
      <div className="rush-card w-full max-w-md rounded-2xl p-5 sm:p-6 max-h-[90dvh] overflow-y-auto no-scrollbar animate-pop-in">
        {/* Top Row: Character + Title + Record Badge */}
        <div className="flex items-center gap-3.5">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border-2 border-studio-ink bg-studio-paper">
            <PixelPlayerPreview
              avatar={avatar}
              size={60}
              animated={true}
              mood={hud.score > 0 && (isNewRecord || endReason === 'drill' || hud.accuracy >= 85) ? 'happy' : 'waiting'}
            />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-2xl font-bold tracking-tight text-studio-ink leading-tight">
                {heading}
              </h2>
              {isNewRecord && hud.score > 0 && (
                <span className="inline-flex items-center gap-1 rounded-md border border-studio-ink bg-studio-amber px-2 py-0.5 font-mono text-[10px] font-bold text-studio-ink">
                  <Icon name="trophy" size={11} />
                  {t.newRecord}
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs font-semibold text-studio-muted">{subheading}</p>
          </div>
        </div>

        {/* Crisp Tabular Stat Strip */}
        <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl border-2 border-studio-border bg-studio-paper p-3 text-center">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-studio-muted">
              {t.solved}
            </div>
            <div className="mt-0.5 font-mono text-2xl font-bold text-studio-ink tabular-nums">
              {hud.score}
            </div>
          </div>
          <div className="border-x border-studio-border">
            <div className="text-[10px] font-bold uppercase tracking-wider text-studio-muted">
              {t.accuracy}
            </div>
            <div className="mt-0.5 font-mono text-2xl font-bold text-studio-emerald tabular-nums">
              {hud.accuracy}%
            </div>
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-studio-muted">
              {isTimed ? t.bestStreak : t.best}
            </div>
            <div className="mt-0.5 font-mono text-2xl font-bold text-studio-primary tabular-nums">
              {isTimed ? hud.bestStreak : bestScore}
            </div>
          </div>
        </div>

        {/* Session Mistakes Quick Review + Revenge CTA */}
        {sessionMistakes.length > 0 && (
          <div className="mt-3.5 rounded-xl border-2 border-studio-border bg-white p-3">
            <div className="mb-2 flex items-center justify-between">
              <span className="text-xs font-bold text-studio-ink">
                {t.mistakesCount} ({sessionMistakes.length})
              </span>
              <button
                type="button"
                onClick={onPracticeMistakes}
                className="inline-flex items-center gap-1 rounded-lg bg-[#FEF4DC] px-2.5 py-1 text-xs font-bold text-[#9A5804] hover:bg-studio-amber/30 transition-colors cursor-pointer"
              >
                <Icon name="bolt" size={13} />
                <span>{t.practiceMistakes}</span>
              </button>
            </div>
            <div className="max-h-28 space-y-1.5 overflow-y-auto no-scrollbar">
              {sessionMistakes.slice(0, 6).map((m) => (
                <div
                  key={m.id}
                  className="flex items-center justify-between gap-2 rounded-lg bg-studio-paper px-2.5 py-1.5 text-xs"
                >
                  <span className="truncate font-semibold text-studio-ink">{m.questionText}</span>
                  <span className="shrink-0 font-mono font-bold text-studio-emerald">
                    {m.correctAnswer}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Compact Local 60s Top Runs */}
        {isTimed && timedHistory.length > 0 && (
          <div className="mt-3.5 rounded-xl border border-studio-border bg-studio-paper/70 px-3 py-2.5">
            <div className="mb-1.5 flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-studio-muted">
              <span>{t.timedBoard}</span>
              <span>{t.best}: {bestScore}</span>
            </div>
            <div className="space-y-1">
              {timedHistory.slice(0, 3).map((run, idx) => (
                <div key={run.id} className="flex items-center justify-between text-xs font-mono">
                  <span className="text-studio-muted">
                    #{idx + 1} {run.isDaily ? `Daily ${run.dailyDate?.slice(5) ?? ''}` : '60s'}
                  </span>
                  <span className="font-bold text-studio-ink tabular-nums">
                    {run.score} · {run.accuracy}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Primary & Secondary Action Buttons */}
        <div className="mt-4 space-y-2.5">
          <button
            type="button"
            onClick={onPlayAgain}
            className="rush-key-primary flex w-full items-center justify-between rounded-xl px-4 py-3.5 text-base font-bold cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <Icon name="retry" size={18} />
              <span>{t.tryAgain}</span>
            </span>
            {showDesktopKeys ? (
              <kbd className="rush-kbd border-white/50 bg-white/15 text-white">Space</kbd>
            ) : (
              <Icon name="play" size={16} />
            )}
          </button>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={handleCopyResult}
              className="rush-key-surface flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-bold cursor-pointer"
            >
              <Icon name={copied ? 'check' : 'copy'} size={15} className={copied ? 'text-studio-emerald' : ''} />
              <span>{copied ? t.copiedResult : t.copyResult}</span>
            </button>

            <button
              type="button"
              onClick={onMainMenu}
              className="rush-key-surface flex items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-bold cursor-pointer"
            >
              <span>{t.mainMenu}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
