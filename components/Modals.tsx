import React, { useState } from 'react';
import { Difficulty, GameState, MistakeRecord, PlayMode, SubjectMode, WorldId } from '../types';
import { DeviceState, isDesktopKeyboardHintVisible } from '../src/game/device';
import { COPY } from '../src/game/i18n';
import { Icon } from '../src/game/icons';
import { Language } from '../src/game/storage';
import { getArenaTheme } from '../src/game/themes';

const WECHAT_QR_SRC = `${import.meta.env.BASE_URL}wechat-qr.png`;

interface PauseModalProps {
  lang: Language;
  worldId: WorldId;
  device: DeviceState;
  onResume: () => void;
  onRestart: () => void;
  onMainMenu: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  lang,
  worldId,
  device,
  onResume,
  onRestart,
  onMainMenu,
}) => {
  const t = COPY[lang];
  const theme = getArenaTheme(worldId);
  const showDesktopKeys = isDesktopKeyboardHintVisible(device);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-xs rounded-2xl p-5 text-center animate-pop-in"
        style={{
          backgroundColor: theme.uiPanelBg,
          border: `1.5px solid ${theme.uiPanelBorder}`,
          color: theme.uiText,
        }}
      >
        <h2 className="text-2xl font-bold">{t.paused}</h2>
        <p className="mt-1 text-xs font-medium" style={{ color: theme.uiMuted }}>
          {t.pausedHint}
        </p>

        <div className="mt-5 space-y-2.5">
          <button
            type="button"
            onClick={onResume}
            className="arcade-btn flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-bold cursor-pointer"
            style={{
              backgroundColor: theme.accent,
              color: theme.accentText,
              boxShadow: `0 3px 0 ${theme.accentDeep}`,
            }}
          >
            <span className="inline-flex items-center gap-2">
              <Icon name="play" size={16} />
              <span>{t.resume}</span>
            </span>
            {showDesktopKeys ? (
              <kbd
                className="arcade-kbd"
                style={{ borderColor: `${theme.accentText}66`, color: theme.accentText }}
              >
                Space
              </kbd>
            ) : (
              <span />
            )}
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="arcade-btn flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold cursor-pointer"
            style={{
              backgroundColor: theme.uiSurfaceBg,
              border: `1px solid ${theme.uiSurfaceBorder}`,
              color: theme.uiText,
            }}
          >
            <Icon name="retry" size={15} />
            <span>{t.restart}</span>
          </button>

          <button
            type="button"
            onClick={onMainMenu}
            className="w-full rounded-xl py-2 text-xs font-bold opacity-75 hover:opacity-100 cursor-pointer"
            style={{ color: theme.uiMuted }}
          >
            {t.mainMenu}
          </button>
        </div>
      </div>
    </div>
  );
};

interface MistakeBookModalProps {
  lang: Language;
  worldId: WorldId;
  initialSubject: SubjectMode;
  mistakeBook: Record<SubjectMode, MistakeRecord[]>;
  onStartDrill: (subject: SubjectMode, mistakes: MistakeRecord[]) => void;
  onExportCsv: () => void;
  onClearSubjectMistakes: (subject: SubjectMode) => void;
  onClose: () => void;
}

export const MistakeBookModal: React.FC<MistakeBookModalProps> = ({
  lang,
  worldId,
  initialSubject,
  mistakeBook,
  onStartDrill,
  onExportCsv,
  onClearSubjectMistakes,
  onClose,
}) => {
  const t = COPY[lang];
  const theme = getArenaTheme(worldId);
  const [tab, setTab] = useState<SubjectMode>(initialSubject);
  const items = mistakeBook[tab] ?? [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="flex w-full max-w-lg flex-col rounded-2xl p-5 sm:p-6 max-h-[86dvh] animate-pop-in"
        style={{
          backgroundColor: theme.uiPanelBg,
          border: `1.5px solid ${theme.uiPanelBorder}`,
          color: theme.uiText,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between gap-2 pb-3"
          style={{ borderBottom: `1px solid ${theme.uiPanelBorder}` }}
        >
          <h2 className="text-lg font-bold">{t.mistakeBook}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg cursor-pointer"
            style={{ backgroundColor: theme.uiSurfaceBg, color: theme.uiText }}
          >
            <Icon name="close" size={16} />
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-1.5 rounded-xl p-1" style={{ backgroundColor: theme.uiSurfaceBg }}>
          {[SubjectMode.MATH, SubjectMode.WORD].map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setTab(mode)}
              className="rounded-lg py-1.5 text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: tab === mode ? theme.accent : 'transparent',
                color: tab === mode ? theme.accentText : theme.uiMuted,
              }}
            >
              {mode === SubjectMode.MATH ? t.mathMode : t.wordMode} ({mistakeBook[mode].length})
            </button>
          ))}
        </div>

        <div className="mt-3 flex-1 overflow-y-auto space-y-2 pr-0.5 no-scrollbar min-h-[160px]">
          {items.length === 0 ? (
            <div
              className="flex h-40 items-center justify-center rounded-xl border border-dashed p-6 text-center text-xs font-medium"
              style={{ borderColor: theme.uiPanelBorder, color: theme.uiMuted }}
            >
              {t.noMistakes}
            </div>
          ) : (
            items.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-xs"
                style={{
                  backgroundColor: theme.uiSurfaceBg,
                  border: `1px solid ${theme.uiSurfaceBorder}`,
                }}
              >
                <div className="min-w-0 flex-1">
                  <div className="font-bold truncate">{m.questionText}</div>
                  <div className="mt-0.5 text-[11px]" style={{ color: theme.uiMuted }}>
                    {t.yourAnswer}:{' '}
                    <span className="font-mono font-bold" style={{ color: theme.coral }}>
                      {m.selectedAnswer ?? t.missedLabel}
                    </span>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <div className="text-[10px] font-bold uppercase" style={{ color: theme.uiMuted }}>
                    {t.correctAnswer}
                  </div>
                  <div className="font-mono text-sm font-bold" style={{ color: theme.emerald }}>
                    {m.correctAnswer}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div
          className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3"
          style={{ borderTop: `1px solid ${theme.uiPanelBorder}` }}
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onExportCsv}
              className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: theme.uiSurfaceBg,
                border: `1px solid ${theme.uiSurfaceBorder}`,
                color: theme.uiText,
              }}
            >
              <Icon name="download" size={14} />
              <span>{t.exportCsv}</span>
            </button>
            {items.length > 0 && (
              <button
                type="button"
                onClick={() => onClearSubjectMistakes(tab)}
                className="rounded-lg px-2.5 py-1.5 text-xs font-bold cursor-pointer"
                style={{ color: theme.coral }}
              >
                {t.clearMistakes}
              </button>
            )}
          </div>

          {items.length > 0 && (
            <button
              type="button"
              onClick={() => onStartDrill(tab, items)}
              className="arcade-btn inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold cursor-pointer"
              style={{
                backgroundColor: theme.gold,
                color: '#1A1204',
                boxShadow: `0 3px 0 ${theme.goldDeep}`,
              }}
            >
              <Icon name="bolt" size={14} />
              <span>{t.mistakeDrill}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface InfoFeedbackModalProps {
  lang: Language;
  worldId: WorldId;
  gameState: GameState;
  subjectMode: SubjectMode;
  playMode: PlayMode;
  difficulty: Difficulty;
  onClose: () => void;
}

export const InfoFeedbackModal: React.FC<InfoFeedbackModalProps> = ({
  lang,
  worldId,
  gameState,
  subjectMode,
  playMode,
  difficulty,
  onClose,
}) => {
  const t = COPY[lang];
  const theme = getArenaTheme(worldId);
  const [tab, setTab] = useState<'story' | 'feedback' | 'wechat'>('story');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');
  const [qrFailed, setQrFailed] = useState(false);

  const submitFeedback = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) return;
    setStatus('submitting');
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          lang,
          gameState,
          subjectMode,
          playMode,
          difficulty,
          url: window.location.href,
        }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('submitted');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl p-5 sm:p-6 max-h-[86dvh] overflow-y-auto no-scrollbar animate-pop-in"
        style={{
          backgroundColor: theme.uiPanelBg,
          border: `1.5px solid ${theme.uiPanelBorder}`,
          color: theme.uiText,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between gap-2 pb-3"
          style={{ borderBottom: `1px solid ${theme.uiPanelBorder}` }}
        >
          <div className="grid grid-cols-3 gap-1 rounded-xl p-1" style={{ backgroundColor: theme.uiSurfaceBg }}>
            {(
              [
                { id: 'story', label: t.brand },
                { id: 'feedback', label: t.feedbackTabForm },
                { id: 'wechat', label: t.feedbackWechat },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className="rounded-lg px-2.5 py-1.5 text-xs font-bold cursor-pointer"
                style={{
                  backgroundColor: tab === item.id ? theme.accent : 'transparent',
                  color: tab === item.id ? theme.accentText : theme.uiMuted,
                }}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg cursor-pointer"
            style={{ backgroundColor: theme.uiSurfaceBg, color: theme.uiText }}
          >
            <Icon name="close" size={16} />
          </button>
        </div>

        {tab === 'story' && (
          <div className="mt-4 space-y-3">
            <h2 className="text-xl font-bold">{t.storyTitle}</h2>
            <p className="text-xs font-bold" style={{ color: theme.accent }}>
              {t.storyKicker}
            </p>
            {t.storyParagraphs.map((para, i) => (
              <p key={i} className="text-sm leading-relaxed opacity-90">
                {para}
              </p>
            ))}
          </div>
        )}

        {tab === 'feedback' && (
          <form onSubmit={submitFeedback} className="mt-4 space-y-3">
            <div>
              <h2 className="text-lg font-bold">{t.feedbackTitle}</h2>
              <p className="mt-0.5 text-xs" style={{ color: theme.uiMuted }}>
                {t.feedbackHint}
              </p>
            </div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              placeholder={t.feedbackPlaceholder}
              className="w-full rounded-xl p-3 text-sm focus:outline-none select-text"
              style={{
                backgroundColor: theme.uiSurfaceBg,
                border: `1.5px solid ${theme.uiSurfaceBorder}`,
                color: theme.uiText,
              }}
            />
            {status === 'submitted' && (
              <p className="text-xs font-bold" style={{ color: theme.emerald }}>
                {t.feedbackSubmitted}
              </p>
            )}
            {status === 'error' && (
              <p className="text-xs font-bold" style={{ color: theme.coral }}>
                {t.feedbackError}
              </p>
            )}
            <button
              type="submit"
              disabled={status === 'submitting' || !message.trim()}
              className="arcade-btn w-full rounded-xl py-2.5 text-sm font-bold disabled:opacity-50 cursor-pointer"
              style={{
                backgroundColor: theme.accent,
                color: theme.accentText,
                boxShadow: `0 3px 0 ${theme.accentDeep}`,
              }}
            >
              {status === 'submitting' ? t.feedbackSubmitting : t.feedbackSubmit}
            </button>
          </form>
        )}

        {tab === 'wechat' && (
          <div className="mt-4 flex flex-col items-center text-center space-y-3">
            <p className="text-xs font-medium" style={{ color: theme.uiMuted }}>
              {t.feedbackWechatHint}
            </p>
            {!qrFailed ? (
              <img
                src={WECHAT_QR_SRC}
                alt={t.feedbackWechatQrAlt}
                onError={() => setQrFailed(true)}
                className="h-48 w-48 rounded-xl bg-white p-2 object-contain"
              />
            ) : (
              <div
                className="flex h-44 w-44 items-center justify-center rounded-xl border-2 border-dashed p-4 text-xs"
                style={{ borderColor: theme.uiPanelBorder, color: theme.uiMuted }}
              >
                WeChat QR
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
