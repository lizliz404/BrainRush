import React, { useState } from 'react';
import { Difficulty, GameState, MistakeRecord, PlayMode, SubjectMode } from '../types';
import { DeviceState, isDesktopKeyboardHintVisible } from '../src/game/device';
import { COPY } from '../src/game/i18n';
import { Icon } from '../src/game/icons';
import { Language } from '../src/game/storage';

const WECHAT_QR_SRC = `${import.meta.env.BASE_URL}wechat-qr.png`;

interface PauseModalProps {
  lang: Language;
  device: DeviceState;
  onResume: () => void;
  onRestart: () => void;
  onMainMenu: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  lang,
  device,
  onResume,
  onRestart,
  onMainMenu,
}) => {
  const t = COPY[lang];
  const showDesktopKeys = isDesktopKeyboardHintVisible(device);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-studio-ink/45 p-4 backdrop-blur-[3px] animate-fade-in">
      <div className="rush-card w-full max-w-xs rounded-2xl p-5 text-center animate-pop-in">
        <h2 className="text-2xl font-bold text-studio-ink">{t.paused}</h2>
        <p className="mt-1 text-xs font-medium text-studio-muted">{t.pausedHint}</p>

        <div className="mt-5 space-y-2.5">
          <button
            type="button"
            onClick={onResume}
            className="rush-key-primary flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-bold cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <Icon name="play" size={16} />
              <span>{t.resume}</span>
            </span>
            {showDesktopKeys ? (
              <kbd className="rush-kbd border-white/50 bg-white/15 text-white">Space</kbd>
            ) : (
              <span />
            )}
          </button>

          <button
            type="button"
            onClick={onRestart}
            className="rush-key-surface flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold cursor-pointer"
          >
            <Icon name="retry" size={15} />
            <span>{t.restart}</span>
          </button>

          <button
            type="button"
            onClick={onMainMenu}
            className="w-full rounded-xl py-2.5 text-xs font-bold text-studio-muted hover:text-studio-ink cursor-pointer"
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
  initialSubject: SubjectMode;
  mistakeBook: Record<SubjectMode, MistakeRecord[]>;
  onStartDrill: (subject: SubjectMode, mistakes: MistakeRecord[]) => void;
  onExportCsv: () => void;
  onClearSubjectMistakes: (subject: SubjectMode) => void;
  onClose: () => void;
}

export const MistakeBookModal: React.FC<MistakeBookModalProps> = ({
  lang,
  initialSubject,
  mistakeBook,
  onStartDrill,
  onExportCsv,
  onClearSubjectMistakes,
  onClose,
}) => {
  const t = COPY[lang];
  const [tab, setTab] = useState<SubjectMode>(initialSubject);
  const items = mistakeBook[tab] ?? [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-studio-ink/45 p-4 backdrop-blur-[3px] animate-fade-in"
      onClick={onClose}
    >
      <div
        className="rush-card flex w-full max-w-lg flex-col rounded-2xl p-5 sm:p-6 max-h-[86dvh] animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-studio-border">
          <h2 className="text-lg font-bold text-studio-ink">{t.mistakeBook}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-studio-border bg-studio-paper text-studio-ink hover:border-studio-ink cursor-pointer"
          >
            <Icon name="close" size={16} />
          </button>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="grid grid-cols-2 gap-1 rounded-xl bg-studio-track p-1">
            {[SubjectMode.MATH, SubjectMode.WORD].map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setTab(sub)}
                className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
                  tab === sub ? 'bg-white text-studio-ink shadow-sm' : 'text-studio-muted hover:text-studio-ink'
                }`}
              >
                {sub === SubjectMode.MATH ? t.mathMode : t.wordMode} ({mistakeBook[sub].length})
              </button>
            ))}
          </div>

          {items.length > 0 && (
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onExportCsv}
                className="inline-flex items-center gap-1 rounded-lg border border-studio-border bg-white px-2.5 py-1.5 text-xs font-bold text-studio-ink hover:border-studio-ink cursor-pointer"
              >
                <Icon name="download" size={13} />
                <span>CSV</span>
              </button>
              <button
                type="button"
                onClick={() => onClearSubjectMistakes(tab)}
                className="rounded-lg border border-studio-border bg-white px-2.5 py-1.5 text-xs font-bold text-studio-muted hover:text-studio-coral cursor-pointer"
              >
                {t.clearMistakes}
              </button>
            </div>
          )}
        </div>

        <div className="mt-3 flex-1 overflow-y-auto no-scrollbar space-y-2 min-h-[160px]">
          {items.length === 0 ? (
            <div className="flex h-40 items-center justify-center rounded-xl border border-dashed border-studio-border bg-studio-paper/70 px-6 text-center text-xs font-medium text-studio-muted">
              {t.noMistakes}
            </div>
          ) : (
            items.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-studio-border bg-studio-paper/70 px-3.5 py-2.5 text-xs"
              >
                <span className="font-bold text-studio-ink">{m.questionText}</span>
                <div className="flex items-center gap-2 shrink-0 font-mono">
                  <span className="text-studio-coral line-through">
                    {m.selectedAnswer ?? t.missedLabel}
                  </span>
                  <span className="rounded-md bg-studio-emerald/15 px-2 py-0.5 font-bold text-studio-emerald">
                    {m.correctAnswer}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={() => onStartDrill(tab, items.slice(0, 12))}
            className="rush-key-amber mt-4 flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-bold cursor-pointer"
          >
            <Icon name="bolt" size={16} />
            <span>
              {t.mistakeDrill} ({Math.min(12, items.length)})
            </span>
          </button>
        )}
      </div>
    </div>
  );
};

interface InfoFeedbackModalProps {
  lang: Language;
  gameState: GameState;
  subjectMode: SubjectMode;
  playMode: PlayMode;
  difficulty: Difficulty;
  onClose: () => void;
}

export const InfoFeedbackModal: React.FC<InfoFeedbackModalProps> = ({
  lang,
  gameState,
  subjectMode,
  playMode,
  difficulty,
  onClose,
}) => {
  const t = COPY[lang];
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
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          app: 'brain-rush',
          message: trimmed,
          locale: lang,
          gameState,
          subjectMode,
          playMode,
          difficulty,
          url: window.location.href,
          userAgent: navigator.userAgent,
        }),
      });
      if (!response.ok) throw new Error('Feedback failed');
      setStatus('submitted');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-studio-ink/45 p-4 backdrop-blur-[3px] animate-fade-in"
      onClick={onClose}
    >
      <div
        className="rush-card w-full max-w-md rounded-2xl p-5 sm:p-6 max-h-[88dvh] overflow-y-auto no-scrollbar animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-studio-border">
          <div className="grid grid-cols-3 gap-1 rounded-xl bg-studio-track p-1">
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
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold cursor-pointer ${
                  tab === item.id ? 'bg-white text-studio-ink shadow-sm' : 'text-studio-muted hover:text-studio-ink'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-studio-border bg-studio-paper text-studio-ink hover:border-studio-ink cursor-pointer"
          >
            <Icon name="close" size={16} />
          </button>
        </div>

        {tab === 'story' && (
          <div className="mt-4 space-y-3">
            <h2 className="text-xl font-bold text-studio-ink">{t.storyTitle}</h2>
            <p className="text-xs font-bold text-studio-primary">{t.storyKicker}</p>
            {t.storyParagraphs.map((para, i) => (
              <p key={i} className="text-sm leading-relaxed text-studio-ink/85">
                {para}
              </p>
            ))}
          </div>
        )}

        {tab === 'feedback' && (
          <form onSubmit={submitFeedback} className="mt-4 space-y-3">
            <div>
              <h2 className="text-lg font-bold text-studio-ink">{t.feedbackTitle}</h2>
              <p className="mt-0.5 text-xs text-studio-muted">{t.feedbackHint}</p>
            </div>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
              placeholder={t.feedbackPlaceholder}
              className="w-full rounded-xl border-2 border-studio-border bg-studio-paper/70 p-3 text-sm text-studio-ink placeholder:text-studio-muted/70 focus:border-studio-ink focus:bg-white focus:outline-none select-text"
            />
            {status === 'submitted' && (
              <p className="text-xs font-bold text-studio-emerald">{t.feedbackSubmitted}</p>
            )}
            {status === 'error' && (
              <p className="text-xs font-bold text-studio-coral">{t.feedbackError}</p>
            )}
            <button
              type="submit"
              disabled={status === 'submitting' || !message.trim()}
              className="rush-key-primary w-full rounded-xl py-2.5 text-sm font-bold disabled:opacity-50 cursor-pointer"
            >
              {status === 'submitting' ? t.feedbackSubmitting : t.feedbackSubmit}
            </button>
          </form>
        )}

        {tab === 'wechat' && (
          <div className="mt-4 flex flex-col items-center text-center space-y-3">
            <p className="text-xs font-medium text-studio-muted">{t.feedbackWechatHint}</p>
            {!qrFailed ? (
              <img
                src={WECHAT_QR_SRC}
                alt={t.feedbackWechatQrAlt}
                onError={() => setQrFailed(true)}
                className="h-48 w-48 rounded-xl border-2 border-studio-border bg-white p-2 object-contain"
              />
            ) : (
              <div className="flex h-44 w-44 items-center justify-center rounded-xl border-2 border-dashed border-studio-border bg-studio-paper p-4 text-xs text-studio-muted">
                WeChat QR
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
