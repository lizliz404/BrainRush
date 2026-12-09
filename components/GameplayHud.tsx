import React from 'react';
import { PlayMode, RivalChallenge, SubjectMode, WorldId } from '../types';
import { DeviceState, isDesktopKeyboardHintVisible } from '../src/game/device';
import { COPY } from '../src/game/i18n';
import { Icon } from '../src/game/icons';
import { SimHudSnapshot } from '../src/game/simulation';
import { Language } from '../src/game/storage';
import { getArenaTheme } from '../src/game/themes';

interface GameplayHudProps {
  lang: Language;
  playMode: PlayMode;
  subjectMode: SubjectMode;
  worldId: WorldId;
  hud: SimHudSnapshot;
  rivalChallenge: RivalChallenge | null;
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
  worldId,
  hud,
  rivalChallenge,
  muted,
  device,
  onExit,
  onPause,
  onToggleMute,
}) => {
  const t = COPY[lang];
  const theme = getArenaTheme(worldId);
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

  // Live Rival Ghost Pace calculation (linear pace over 60 seconds!)
  const elapsedRatio = isTimed ? Math.max(0, Math.min(1, (60000 - hud.timeLeftMs) / 60000)) : 0;
  const rivalGhostScore = rivalChallenge ? Math.floor(rivalChallenge.targetScore * elapsedRatio) : 0;
  const rivalDelta = rivalChallenge ? hud.score - rivalGhostScore : 0;

  const promptFontClass = () => {
    const len = hud.questionText.length;
    if (subjectMode === SubjectMode.MATH) {
      return len > 14 ? 'font-mono text-xl sm:text-3xl' : 'font-mono text-2xl sm:text-[2.2rem]';
    }
    if (len > 18) return 'text-base sm:text-2xl';
    return 'text-xl sm:text-3xl';
  };

  const pillStyle: React.CSSProperties = {
    backgroundColor: theme.uiPanelBg,
    border: `1.5px solid ${theme.uiPanelBorder}`,
    color: theme.uiText,
  };

  const renderLeftControls = () => (
    <div className={`pointer-events-auto flex items-center gap-1.5 sm:gap-2 ${hasHubBack ? 'pl-10' : ''}`}>
      <button
        type="button"
        onClick={onExit}
        aria-label={t.exitGame}
        title={t.exitGame}
        style={pillStyle}
        className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl backdrop-blur-md transition hover:brightness-110 active:translate-y-0.5 cursor-pointer"
      >
        <Icon name={hasHubBack ? 'home' : 'exit'} size={17} />
      </button>

      <div
        style={pillStyle}
        className="inline-flex h-9 sm:h-10 items-center gap-1.5 sm:gap-2 rounded-xl px-2.5 sm:px-3 backdrop-blur-md"
      >
        <span className="font-mono text-base sm:text-lg font-bold tabular-nums">{hud.score}</span>
        {hud.streak >= 3 && (
          <span
            className="inline-flex items-center gap-0.5 rounded-lg px-1.5 py-0.5 font-mono text-[11px] sm:text-xs font-bold tabular-nums"
            style={{
              backgroundColor: hud.feverLevel >= 2 ? theme.gold : `${theme.accent}28`,
              color: hud.feverLevel >= 2 ? '#1A1204' : theme.accent,
            }}
          >
            <Icon name="flame" size={12} />
            <span>×{hud.streak}</span>
            {hud.feverLevel >= 2 && (
              <span className="ml-0.5 hidden sm:inline font-display text-[10px]">{t.fever}</span>
            )}
          </span>
        )}
      </div>

      {/* Live Rival Ghost Pace Pill during Friend Duels! */}
      {rivalChallenge && isTimed && (
        <div
          className="hidden sm:inline-flex h-10 items-center gap-1.5 rounded-xl px-2.5 font-mono text-xs font-bold tabular-nums backdrop-blur-md"
          style={{
            backgroundColor: theme.uiPanelBg,
            border: `1.5px solid ${rivalDelta >= 0 ? theme.emerald : theme.coral}`,
            color: rivalDelta >= 0 ? theme.emerald : theme.coral,
          }}
        >
          <Icon name="swords" size={13} />
          <span>
            {rivalDelta > 0
              ? t.rivalAhead(rivalDelta)
              : rivalDelta < 0
                ? t.rivalBehind(rivalDelta)
                : t.rivalTied}
          </span>
        </div>
      )}
    </div>
  );

  const renderRightControls = () => (
    <div className="pointer-events-auto flex items-center justify-end gap-1.5 sm:gap-2">
      {isTimed ? (
        <div
          className="inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-xl px-2.5 sm:px-3 font-mono text-sm sm:text-base font-bold tabular-nums backdrop-blur-md"
          style={{
            backgroundColor: isLowTime ? theme.coral : theme.uiPanelBg,
            border: `1.5px solid ${isLowTime ? theme.coral : theme.uiPanelBorder}`,
            color: isLowTime ? '#FFFFFF' : theme.uiText,
          }}
        >
          <Icon name="timer" size={15} />
          <span>{hud.timeLeftSec}s</span>
        </div>
      ) : isDrill ? (
        <div
          style={pillStyle}
          className="inline-flex h-9 sm:h-10 items-center gap-1.5 rounded-xl px-2.5 sm:px-3 font-mono text-xs sm:text-sm font-bold tabular-nums backdrop-blur-md"
        >
          <Icon name="book" size={14} />
          <span>
            {hud.drillTotal - hud.drillRemaining}/{hud.drillTotal}
          </span>
        </div>
      ) : (
        <div
          style={pillStyle}
          className="inline-flex h-9 sm:h-10 items-center gap-1 rounded-xl px-2 sm:px-2.5 backdrop-blur-md"
          aria-label={`${t.lives}: ${hud.lives}`}
        >
          {Array.from({ length: Math.min(5, hud.maxLives) }).map((_, i) => (
            <Icon
              key={i}
              name={i < hud.lives ? 'heart' : 'heartEmpty'}
              size={15}
              className={i < hud.lives ? 'text-rose-400' : 'opacity-30'}
            />
          ))}
        </div>
      )}

      <button
        type="button"
        onClick={onPause}
        aria-label={t.pauseGame}
        title={t.pauseGame}
        style={pillStyle}
        className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl backdrop-blur-md transition hover:brightness-110 active:translate-y-0.5 cursor-pointer"
      >
        <Icon name="pause" size={15} />
      </button>

      <button
        type="button"
        onClick={onToggleMute}
        aria-label={muted ? t.soundOff : t.soundOn}
        title={muted ? t.soundOff : t.soundOn}
        style={pillStyle}
        className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl backdrop-blur-md transition hover:brightness-110 active:translate-y-0.5 cursor-pointer"
      >
        <Icon name={muted ? 'soundOff' : 'soundOn'} size={15} />
      </button>
    </div>
  );

  const renderPromptBoard = () => (
    <div className="flex flex-col items-center">
      <div
        className="rush-prompt-board relative min-w-[220px] sm:min-w-[288px] max-w-[92vw] sm:max-w-[54vw] overflow-hidden rounded-2xl px-5 py-2 sm:px-7 sm:py-3 text-center backdrop-blur-md"
        style={{
          backgroundColor: theme.promptBg,
          border: `1.5px solid ${hud.feverLevel >= 2 ? theme.gold : theme.promptBorder}`,
          boxShadow: theme.isLight
            ? '0 8px 24px rgba(15, 23, 42, 0.16)'
            : `0 10px 28px rgba(0, 0, 0, 0.45), 0 0 18px ${hud.feverLevel >= 2 ? `${theme.gold}33` : theme.floorGlow}`,
        }}
      >
        <div
          className={`font-bold tracking-tight tabular-nums leading-tight ${
            subjectMode === SubjectMode.MATH ? 'whitespace-nowrap' : ''
          } ${promptFontClass()}`}
          style={{ color: theme.promptText }}
        >
          {hud.questionText || '…'}
        </div>

        {(isTimed || isDrill) && (
          <div className="absolute inset-x-0 bottom-0 h-1.5 bg-white/15">
            <div
              className="h-full transition-all duration-150"
              style={{
                width: `${progressPct}%`,
                backgroundColor: isLowTime ? theme.coral : isDrill ? theme.emerald : theme.gold,
              }}
            />
          </div>
        )}
      </div>

      {hud.answerReveal && (
        <div
          className="mt-2 inline-flex items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-bold shadow-md backdrop-blur-md animate-pop-in"
          style={{
            backgroundColor: theme.uiPanelBg,
            border: `1.5px solid ${theme.coral}`,
            color: theme.uiText,
          }}
        >
          <span style={{ color: theme.uiMuted }}>{hud.answerReveal.question}</span>
          <span style={{ color: theme.coral }}>=</span>
          <span className="font-mono font-bold" style={{ color: theme.emerald }}>
            {hud.answerReveal.answer}
          </span>
        </div>
      )}
    </div>
  );

  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex flex-col justify-between p-3 sm:p-4">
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

      <div
        className={`flex justify-center pb-1 transition-opacity duration-500 ${
          showBottomHint ? 'opacity-90' : 'opacity-0'
        }`}
      >
        <div
          className="inline-flex items-center gap-3 rounded-full px-3.5 py-1 text-[11px] font-semibold backdrop-blur-md"
          style={{
            backgroundColor: theme.uiPanelBg,
            border: `1px solid ${theme.uiPanelBorder}`,
            color: theme.uiMuted,
          }}
        >
          {showDesktopKeys ? (
            <>
              <span>{device.family === 'wasd' ? t.desktopMoveHintWasd : t.desktopMoveHintArrows}</span>
              <span className="opacity-35">·</span>
              <span>{t.desktopSlamHint}</span>
              <span className="opacity-35">·</span>
              <span>{t.desktopLaneHint}</span>
            </>
          ) : (
            <span>{t.touchArenaHint}</span>
          )}
        </div>
      </div>
    </div>
  );
};
