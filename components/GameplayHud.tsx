import React from 'react';
import { PlayMode, SubjectMode } from '../types';
import { DeviceState, isDesktopKeyboardHintVisible } from '../src/game/device';
import { COPY } from '../src/game/i18n';
import { Icon } from '../src/game/icons';
import { SimHudSnapshot } from '../src/game/simulation';
import { Language } from '../src/game/storage';

interface GameplayHudProps {
  lang: Language;
  playMode: PlayMode;
  subjectMode: SubjectMode;
  hud: SimHudSnapshot;
  muted: boolean;
  device: DeviceState;
  onExit: () => void;
  onPause: () => void;
  onToggleMute: () => void;
}

export const GameplayHud: React.FC<GameplayHudProps> = ({
  lang,
  playMode,
  subjectMode,
  hud,
  muted,
  device,
  onExit,
  onPause,
  onToggleMute,
}) => {
  const t = COPY[lang];
  const [hasHubBack, setHasHubBack] = React.useState(false);

  React.useEffect(() => {
    try {
      if (window.self !== window.top && window.parent?.document) {
        const backEl = window.parent.document.querySelector('.br-back');
        setHasHubBack(Boolean(backEl && !backEl.hasAttribute('hidden')));
      }
    } catch {
      setHasHubBack(false);
    }
  }, []);

  const isTimed = playMode === PlayMode.QUICK_60 || playMode === PlayMode.DAILY_60;
  const isDrill = playMode === PlayMode.MISTAKE_DRILL;
  const isLowTime = isTimed && hud.timeLeftSec <= 10;
  const showDesktopKeys = isDesktopKeyboardHintVisible(device);
  const showBottomHint = hud.attempts < 2;

  const progressPct = isTimed
    ? Math.max(0, Math.min(100, (hud.timeLeftMs / 60000) * 100))
    : isDrill && hud.drillTotal > 0
      ? Math.max(0, Math.min(100, ((hud.drillTotal - hud.drillRemaining) / hud.drillTotal) * 100))
      : 0;

  const promptFontClass = () => {
    const len = hud.questionText.length;
    if (subjectMode === SubjectMode.MATH) {
      return len > 14 ? 'font-mono text-xl sm:text-3xl' : 'font-mono text-2xl sm:text-[2.2rem]';
    }
    if (len > 18) return 'text-base sm:text-2xl';
    return 'text-xl sm:text-3xl';
  };

  const renderLeftControls = () => (
    <div className={`pointer-events-auto flex items-center gap-2 ${hasHubBack ? 'pl-10' : ''}`}>
      <button
        type="button"
        onClick={onExit}
        aria-label={t.exitGame}
        title={t.exitGame}
        className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border-2 border-studio-ink bg-white text-studio-ink shadow-[0_3px_0_#151821] active:translate-y-0.5 active:shadow-none cursor-pointer"
      >
        <Icon name={hasHubBack ? 'home' : 'exit'} size={17} />
      </button>

      <div className="inline-flex h-9 sm:h-10 items-center gap-1.5 sm:gap-2 rounded-xl border-2 border-studio-ink bg-white px-2.5 sm:px-3 shadow-[0_3px_0_#151821]">
        <span className="font-mono text-base sm:text-lg font-bold text-studio-ink tabular-nums">
          {hud.score}
        </span>
        {hud.streak >= 3 && (
          <span
            className={`inline-flex items-center gap-0.5 rounded-lg px-1.5 py-0.5 font-mono text-[11px] sm:text-xs font-bold tabular-nums ${
              hud.feverLevel >= 2
                ? 'bg-studio-amber text-studio-ink'
                : hud.feverLevel >= 1
                  ? 'bg-[#FEF4DC] text-[#B45309]'
                  : 'bg-[#E6EEFF] text-studio-primary'
            }`}
          >
            <Icon name="flame" size={12} />
            <span>×{hud.streak}</span>
            {hud.feverLevel >= 2 && <span className="ml-0.5 hidden sm:inline tracking-wider">{t.fever}</span>}
          </span>
        )}
      </div>
    </div>
  );

  const renderRightControls = () => (
    <div className="pointer-events-auto flex items-center justify-end gap-1.5 sm:gap-2">
      {isTimed ? (
        <div
          className={`inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-xl border-2 border-studio-ink px-2.5 sm:px-3 font-mono text-sm sm:text-base font-bold tabular-nums shadow-[0_3px_0_#151821] ${
            isLowTime ? 'bg-studio-coral text-white' : 'bg-white text-studio-ink'
          }`}
        >
          <Icon name="timer" size={15} />
          <span>{hud.timeLeftSec}s</span>
        </div>
      ) : isDrill ? (
        <div className="inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-xl border-2 border-studio-ink bg-white px-2.5 sm:px-3 font-mono text-xs sm:text-sm font-bold text-studio-ink tabular-nums shadow-[0_3px_0_#151821]">
          <Icon name="book" size={14} className="text-studio-primary" />
          <span>
            {hud.drillTotal - hud.drillRemaining}/{hud.drillTotal}
          </span>
        </div>
      ) : (
        <div
          className="inline-flex h-9 sm:h-10 items-center gap-1 rounded-xl border-2 border-studio-ink bg-white px-2 sm:px-2.5 shadow-[0_3px_0_#151821]"
          aria-label={`${t.lives}: ${hud.lives}`}
        >
          {Array.from({ length: Math.min(5, hud.maxLives) }).map((_, i) => (
            <Icon
              key={i}
              name={i < hud.lives ? 'heart' : 'heartEmpty'}
              size={15}
              className={i < hud.lives ? 'text-studio-coral' : 'text-studio-border'}
            />
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={onPause}
        aria-label={t.pauseGame}
        title={t.pauseGame}
        className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border-2 border-studio-ink bg-white text-studio-ink shadow-[0_3px_0_#151821] active:translate-y-0.5 active:shadow-none cursor-pointer"
      >
        <Icon name="pause" size={15} />
      </button>

      <button
        type="button"
        onClick={onToggleMute}
        aria-label={muted ? t.soundOff : t.soundOn}
        title={muted ? t.soundOff : t.soundOn}
        className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl border-2 border-studio-ink bg-white text-studio-ink shadow-[0_3px_0_#151821] active:translate-y-0.5 active:shadow-none cursor-pointer"
      >
        <Icon name={muted ? 'soundOff' : 'soundOn'} size={15} />
      </button>
    </div>
  );

  const renderPromptBoard = () => (
    <div className="flex flex-col items-center">
      <div className="rush-prompt-board relative min-w-[220px] sm:min-w-[280px] max-w-[92vw] sm:max-w-[54vw] overflow-hidden rounded-2xl px-5 py-2 sm:px-7 sm:py-3 text-center">
        <div
          className={`font-bold tracking-tight text-white tabular-nums leading-tight ${
            subjectMode === SubjectMode.MATH ? 'whitespace-nowrap' : ''
          } ${promptFontClass()}`}
        >
          {hud.questionText || '…'}
        </div>

        {(isTimed || isDrill) && (
          <div className="absolute inset-x-0 bottom-0 h-1.5 bg-white/15">
            <div
              className={`h-full transition-all duration-150 ${
                isLowTime ? 'bg-studio-coral' : isDrill ? 'bg-studio-emerald' : 'bg-studio-amber'
              }`}
              style={{ width: `${progressPct}%` }}
            />
          </div>
        )}
      </div>

      {hud.answerReveal && (
        <div className="mt-2 inline-flex items-center gap-1.5 rounded-xl border-2 border-studio-coral bg-white px-3 py-1 text-xs font-bold text-studio-ink shadow-sm animate-pop-in">
          <span className="text-studio-muted">{hud.answerReveal.question}</span>
          <span className="text-studio-coral">=</span>
          <span className="font-mono font-bold text-studio-emerald">{hud.answerReveal.answer}</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex flex-col justify-between p-3 sm:p-4">
      {/* TOP BAR: 2-row clean stack on narrow mobile (<sm), 3-column single row on desktop (sm+) */}
      <div>
        <div className="flex sm:hidden items-center justify-between gap-2">
          {renderLeftControls()}
          {renderRightControls()}
        </div>
        <div className="mt-2 flex sm:hidden justify-center">{renderPromptBoard()}</div>

        <div className="hidden sm:grid grid-cols-[1fr_auto_1fr] items-start gap-2">
          {renderLeftControls()}
          {renderPromptBoard()}
          {renderRightControls()}
        </div>
      </div>

      {/* Adaptive Bottom Control Whisper (fades out cleanly after first 2 answers) */}
      <div
        className={`flex justify-center pb-1 transition-opacity duration-500 ${
          showBottomHint ? 'opacity-90' : 'opacity-0'
        }`}
      >
        {showDesktopKeys ? (
          <div className="inline-flex items-center gap-3 rounded-full border border-studio-border bg-white/85 px-3.5 py-1 text-[11px] font-semibold text-studio-muted backdrop-blur-sm">
            <span>
              {device.family === 'wasd' ? t.desktopMoveHintWasd : t.desktopMoveHintArrows}
            </span>
            <span className="opacity-35">·</span>
            <span>{t.desktopSlamHint}</span>
            <span className="opacity-35">·</span>
            <span>{t.desktopLaneHint}</span>
          </div>
        ) : (
          <div className="inline-flex items-center rounded-full border border-studio-border bg-white/85 px-3.5 py-1 text-[11px] font-semibold text-studio-muted backdrop-blur-sm">
            {t.touchArenaHint}
          </div>
        )}
      </div>
    </div>
  );
};
