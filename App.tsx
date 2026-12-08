import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AvatarConfig,
  Difficulty,
  GameFeelTuning,
  GameState,
  GameTuning,
  MistakeRecord,
  PlayMode,
  SubjectMode,
  TimedRunRecord,
  WordTuning,
} from './types';
import GameEngine from './components/GameEngine';
import { GameplayHud } from './components/GameplayHud';
import { GameOverModal } from './components/GameOverModal';
import { InfoFeedbackModal, MistakeBookModal, PauseModal } from './components/Modals';
import { StartScreen } from './components/StartScreen';
import { TuningSheet } from './components/TuningSheet';
import {
  initAudio,
  playRecordSound,
  setAudioMuted,
  startGameBgm,
  startMenuBgm,
  stopBgm,
} from './services/audioService';
import {
  DEFAULT_AVATAR,
  DEFAULT_FEEL_TUNING,
  DEFAULT_TUNING,
  DEFAULT_WORD_TUNING,
  DIFFICULTY_CONFIG,
  QUICK_60_MATH_TUNING,
} from './src/game/constants';
import { createInitialDeviceState, DeviceState, keyFamilyForCode } from './src/game/device';
import { COPY } from './src/game/i18n';
import { SimHudSnapshot } from './src/game/simulation';
import {
  AVATAR_STORAGE_KEY,
  clearStoredLocalData,
  downloadTextFile,
  escapeCsvCell,
  FEEL_TUNING_STORAGE_KEY,
  HIGH_SCORE_STORAGE_KEYS,
  LANG_STORAGE_KEY,
  Language,
  loadInitialLanguage,
  loadLocalData,
  LocalDataSnapshot,
  mergeMistakeRecords,
  MISTAKE_STORAGE_KEYS,
  MUTED_STORAGE_KEY,
  saveLocalDataField,
  TIMED_RUN_STORAGE_KEYS,
  TUNING_STORAGE_KEY,
  WORD_TUNING_STORAGE_KEY,
} from './src/game/storage';
import { getLocalDateSeed } from './utils/random';

const isEditableTarget = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    target.isContentEditable);

const EMPTY_HUD: SimHudSnapshot = {
  score: 0,
  lives: 3,
  maxLives: 3,
  streak: 0,
  bestStreak: 0,
  feverLevel: 0,
  correct: 0,
  attempts: 0,
  accuracy: 0,
  timeLeftMs: 60000,
  timeLeftSec: 60,
  questionText: '',
  drillRemaining: 0,
  drillTotal: 0,
  answerReveal: null,
};

export default function App() {
  const initialData = useRef<LocalDataSnapshot | null>(null);
  if (!initialData.current) {
    initialData.current = loadLocalData();
  }

  const [lang, setLang] = useState<Language>(loadInitialLanguage);
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [subjectMode, setSubjectMode] = useState<SubjectMode>(SubjectMode.MATH);
  const [playMode, setPlayMode] = useState<PlayMode>(PlayMode.QUICK_60);
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.NORMAL);
  const [runNonce, setRunNonce] = useState(0);

  const [highScores, setHighScores] = useState(initialData.current.highScores);
  const [avatar, setAvatar] = useState<AvatarConfig>(initialData.current.avatar);
  const [tuning, setTuning] = useState<GameTuning>(initialData.current.tuning);
  const [wordTuning, setWordTuning] = useState<WordTuning>(initialData.current.wordTuning);
  const [feelTuning, setFeelTuning] = useState<GameFeelTuning>(initialData.current.feelTuning);
  const [mistakeBook, setMistakeBook] = useState(initialData.current.mistakeBook);
  const [timedRunHistory, setTimedRunHistory] = useState(initialData.current.timedRunHistory);
  const [muted, setMuted] = useState(initialData.current.muted);

  const [hud, setHud] = useState<SimHudSnapshot>(EMPTY_HUD);
  const [sessionMistakes, setSessionMistakes] = useState<MistakeRecord[]>([]);
  const [drillQueue, setDrillQueue] = useState<MistakeRecord[]>([]);
  const [endReason, setEndReason] = useState<'time' | 'lives' | 'drill'>('time');
  const [isNewRecord, setIsNewRecord] = useState(false);

  // Overlays & toasts
  const [tuningOpen, setTuningOpen] = useState(false);
  const [mistakesOpen, setMistakesOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [toast, setToast] = useState<{ text: string; canUndo?: boolean } | null>(null);
  const [device, setDevice] = useState<DeviceState>(createInitialDeviceState);

  const sessionMistakesRef = useRef<MistakeRecord[]>([]);
  const undoSnapshotRef = useRef<LocalDataSnapshot | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const t = COPY[lang];

  // Sync audio mute & storage
  useEffect(() => {
    setAudioMuted(muted);
    saveLocalDataField(MUTED_STORAGE_KEY, muted ? '1' : '0');
  }, [muted]);

  useEffect(() => {
    saveLocalDataField(LANG_STORAGE_KEY, lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  }, [lang]);

  useEffect(() => {
    saveLocalDataField(HIGH_SCORE_STORAGE_KEYS[SubjectMode.MATH], String(highScores[SubjectMode.MATH]));
    saveLocalDataField(HIGH_SCORE_STORAGE_KEYS[SubjectMode.WORD], String(highScores[SubjectMode.WORD]));
  }, [highScores]);

  useEffect(() => saveLocalDataField(AVATAR_STORAGE_KEY, JSON.stringify(avatar)), [avatar]);
  useEffect(() => saveLocalDataField(TUNING_STORAGE_KEY, JSON.stringify(tuning)), [tuning]);
  useEffect(() => saveLocalDataField(WORD_TUNING_STORAGE_KEY, JSON.stringify(wordTuning)), [wordTuning]);
  useEffect(() => saveLocalDataField(FEEL_TUNING_STORAGE_KEY, JSON.stringify(feelTuning)), [feelTuning]);
  useEffect(() => {
    saveLocalDataField(MISTAKE_STORAGE_KEYS[SubjectMode.MATH], JSON.stringify(mistakeBook[SubjectMode.MATH]));
    saveLocalDataField(MISTAKE_STORAGE_KEYS[SubjectMode.WORD], JSON.stringify(mistakeBook[SubjectMode.WORD]));
  }, [mistakeBook]);
  useEffect(() => {
    saveLocalDataField(TIMED_RUN_STORAGE_KEYS[SubjectMode.MATH], JSON.stringify(timedRunHistory[SubjectMode.MATH]));
    saveLocalDataField(TIMED_RUN_STORAGE_KEYS[SubjectMode.WORD], JSON.stringify(timedRunHistory[SubjectMode.WORD]));
  }, [timedRunHistory]);

  // Live device detection (touch vs keyboard family)
  useEffect(() => {
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        setDevice((prev) => (prev.mode === 'Touch' && prev.isTouchDevice ? prev : { ...prev, mode: 'Touch', isTouchDevice: true }));
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const fam = keyFamilyForCode(e.code);
      if (fam) {
        setDevice({
          mode: fam === 'wasd' ? 'KeyboardWASD' : 'KeyboardArrows',
          family: fam,
          isTouchDevice: false,
        });
      }
    };
    window.addEventListener('pointerdown', onPointer, { passive: true });
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('pointerdown', onPointer);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  // Honor URL query parameters (?subject=word&mode=60) for direct links
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sub = params.get('subject');
    if (sub === 'word') setSubjectMode(SubjectMode.WORD);
    else if (sub === 'math') setSubjectMode(SubjectMode.MATH);
  }, []);

  // BGM lifecycle
  useEffect(() => {
    let timer: number | null = null;
    if (gameState === GameState.PLAYING) {
      startGameBgm();
    } else if (gameState === GameState.MENU || gameState === GameState.GAME_OVER) {
      timer = window.setTimeout(() => startMenuBgm(), 900);
    } else {
      stopBgm();
    }
    return () => {
      if (timer !== null) window.clearTimeout(timer);
    };
  }, [gameState]);

  // Auto-pause on tab hide or window blur during active play
  useEffect(() => {
    const pauseIfPlaying = () => {
      if (gameState === GameState.PLAYING) setGameState(GameState.PAUSED);
    };
    const onVis = () => {
      if (document.hidden) pauseIfPlaying();
    };
    document.addEventListener('visibilitychange', onVis);
    window.addEventListener('blur', pauseIfPlaying);
    return () => {
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('blur', pauseIfPlaying);
    };
  }, [gameState]);

  const showToast = useCallback((text: string, canUndo = false) => {
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    setToast({ text, canUndo });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      if (canUndo) undoSnapshotRef.current = null;
      toastTimerRef.current = null;
    }, canUndo ? 5000 : 2400);
  }, []);

  const launchRun = useCallback(
    (nextMode: PlayMode, nextSubject: SubjectMode, nextDrillQueue: MistakeRecord[] = []) => {
      initAudio();
      startGameBgm();
      sessionMistakesRef.current = [];
      setSessionMistakes([]);
      setIsNewRecord(false);
      setTuningOpen(false);
      setMistakesOpen(false);
      setInfoOpen(false);
      setSubjectMode(nextSubject);
      setPlayMode(nextMode);
      setDrillQueue(nextDrillQueue);
      setRunNonce((n) => n + 1);
      setGameState(GameState.PLAYING);
    },
    [],
  );

  const startQuick60 = useCallback(() => {
    launchRun(PlayMode.QUICK_60, subjectMode);
  }, [launchRun, subjectMode]);

  const startClassic = useCallback(() => {
    launchRun(PlayMode.CLASSIC, subjectMode);
  }, [launchRun, subjectMode]);

  const startDaily60 = useCallback(() => {
    launchRun(PlayMode.DAILY_60, subjectMode);
  }, [launchRun, subjectMode]);

  const startMistakeDrill = useCallback(
    (subject: SubjectMode, mistakes: MistakeRecord[]) => {
      if (mistakes.length === 0) return;
      launchRun(PlayMode.MISTAKE_DRILL, subject, mistakes);
    },
    [launchRun],
  );

  const restartCurrentRun = useCallback(() => {
    launchRun(playMode, subjectMode, playMode === PlayMode.MISTAKE_DRILL ? drillQueue : []);
  }, [launchRun, playMode, subjectMode, drillQueue]);

  const handleQuestionMistake = useCallback((mistake: MistakeRecord) => {
    const next = [...sessionMistakesRef.current, mistake];
    sessionMistakesRef.current = next;
    setSessionMistakes(next);
  }, []);

  const handleGameOver = useCallback(
    (finalScore: number, snapshot: SimHudSnapshot, reason: 'time' | 'lives' | 'drill') => {
      setHud(snapshot);
      setEndReason(reason);
      setGameState(GameState.GAME_OVER);

      const prevBest = highScores[subjectMode];
      const beatRecord = finalScore > prevBest && finalScore > 0;
      setIsNewRecord(beatRecord);
      if (beatRecord) {
        playRecordSound();
        setHighScores((prev) => ({ ...prev, [subjectMode]: finalScore }));
      }

      if (sessionMistakesRef.current.length > 0) {
        setMistakeBook((prev) => ({
          ...prev,
          [subjectMode]: mergeMistakeRecords(sessionMistakesRef.current, prev[subjectMode]),
        }));
      }

      if (playMode === PlayMode.QUICK_60 || playMode === PlayMode.DAILY_60) {
        const record: TimedRunRecord = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          subjectMode,
          score: finalScore,
          accuracy: snapshot.accuracy,
          correct: snapshot.correct,
          attempts: snapshot.attempts,
          bestStreak: snapshot.bestStreak,
          isDaily: playMode === PlayMode.DAILY_60,
          dailyDate: playMode === PlayMode.DAILY_60 ? getLocalDateSeed() : undefined,
          timestamp: new Date().toISOString(),
        };
        setTimedRunHistory((prev) => ({
          ...prev,
          [subjectMode]: [...prev[subjectMode], record]
            .sort((a, b) => b.score - a.score || b.accuracy - a.accuracy)
            .slice(0, 8),
        }));
      }
    },
    [highScores, playMode, subjectMode],
  );

  // Global keyboard shortcuts (preserving strict modifier-chord & repeat guards)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;
      if (event.repeat) return;

      if (event.code === 'KeyM') {
        event.preventDefault();
        setMuted((m) => !m);
        return;
      }

      if (event.key === 'Escape') {
        if (tuningOpen) { setTuningOpen(false); return; }
        if (mistakesOpen) { setMistakesOpen(false); return; }
        if (infoOpen) { setInfoOpen(false); return; }
        if (gameState === GameState.PLAYING) { setGameState(GameState.PAUSED); return; }
        if (gameState === GameState.PAUSED) { setGameState(GameState.PLAYING); return; }
        return;
      }

      if (event.code === 'KeyP') {
        event.preventDefault();
        if (gameState === GameState.PLAYING) setGameState(GameState.PAUSED);
        else if (gameState === GameState.PAUSED) setGameState(GameState.PLAYING);
        return;
      }

      const anyModalOpen = tuningOpen || mistakesOpen || infoOpen;

      if (gameState === GameState.MENU && !anyModalOpen) {
        if (event.code === 'Digit1') {
          event.preventDefault();
          setSubjectMode(SubjectMode.MATH);
          return;
        }
        if (event.code === 'Digit2') {
          event.preventDefault();
          setSubjectMode(SubjectMode.WORD);
          return;
        }
        if (event.code === 'Space' || event.code === 'Enter') {
          event.preventDefault();
          startQuick60();
          return;
        }
      }

      if (gameState === GameState.PAUSED && (event.code === 'Space' || event.code === 'Enter')) {
        event.preventDefault();
        setGameState(GameState.PLAYING);
        return;
      }

      if (gameState === GameState.GAME_OVER && (event.code === 'Space' || event.code === 'Enter')) {
        event.preventDefault();
        restartCurrentRun();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, tuningOpen, mistakesOpen, infoOpen, startQuick60, restartCurrentRun]);

  const exportLocalJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      highScores,
      avatar,
      tuning,
      wordTuning,
      feelTuning,
      mistakeBook,
      timedRunHistory,
    };
    downloadTextFile(
      `brain-rush-data-${getLocalDateSeed()}.json`,
      JSON.stringify(payload, null, 2),
      'application/json;charset=utf-8',
    );
    showToast(t.dataExported);
  };

  const exportMistakesCsv = () => {
    const rows = (Object.values(mistakeBook).flat() as MistakeRecord[])
      .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
      .map((m) => [m.timestamp, m.subjectMode, m.questionText, m.selectedAnswer ?? t.missedLabel, m.correctAnswer]);
    const csv = [['time', 'subject', 'question', 'your_answer', 'correct_answer'], ...rows]
      .map((r) => r.map(escapeCsvCell).join(','))
      .join('\n');
    downloadTextFile(`brain-rush-mistakes-${getLocalDateSeed()}.csv`, `\ufeff${csv}`, 'text/csv;charset=utf-8');
    showToast(t.dataExported);
  };

  const clearLocalData = () => {
    undoSnapshotRef.current = {
      highScores,
      avatar,
      tuning,
      wordTuning,
      feelTuning,
      mistakeBook,
      timedRunHistory,
      muted,
    };
    clearStoredLocalData();
    setHighScores({ [SubjectMode.MATH]: 0, [SubjectMode.WORD]: 0 });
    setAvatar(DEFAULT_AVATAR);
    setTuning(DEFAULT_TUNING);
    setWordTuning(DEFAULT_WORD_TUNING);
    setFeelTuning(DEFAULT_FEEL_TUNING);
    setMistakeBook({ [SubjectMode.MATH]: [], [SubjectMode.WORD]: [] });
    setTimedRunHistory({ [SubjectMode.MATH]: [], [SubjectMode.WORD]: [] });
    setMuted(false);
    showToast(t.dataCleared, true);
  };

  const undoClear = () => {
    const snap = undoSnapshotRef.current;
    if (!snap) return;
    undoSnapshotRef.current = null;
    setToast(null);
    setHighScores(snap.highScores);
    setAvatar(snap.avatar);
    setTuning(snap.tuning);
    setWordTuning(snap.wordTuning);
    setFeelTuning(snap.feelTuning);
    setMistakeBook(snap.mistakeBook);
    setTimedRunHistory(snap.timedRunHistory);
    setMuted(snap.muted);
  };

  const activeTuning = playMode === PlayMode.QUICK_60 || playMode === PlayMode.DAILY_60 ? QUICK_60_MATH_TUNING : tuning;
  const activeDifficulty = playMode === PlayMode.QUICK_60 || playMode === PlayMode.DAILY_60 ? Difficulty.NORMAL : difficulty;
  const totalMistakes = mistakeBook[SubjectMode.MATH].length + mistakeBook[SubjectMode.WORD].length;

  return (
    <div className="relative h-dvh w-full overflow-hidden bg-studio-paper text-studio-ink">
      {/* Live Canvas Engine (mounted during PLAY, PAUSED, GAME_OVER so tiles freeze visibly behind modals) */}
      {gameState !== GameState.MENU && (
        <GameEngine
          gameState={gameState}
          runNonce={runNonce}
          difficulty={activeDifficulty}
          playMode={playMode}
          subjectMode={subjectMode}
          avatar={avatar}
          tuning={activeTuning}
          wordTuning={wordTuning}
          feelTuning={feelTuning}
          initialLives={DIFFICULTY_CONFIG[difficulty].lives}
          dailyDate={getLocalDateSeed()}
          mistakeQueue={drillQueue}
          showLaneKeys={!device.isTouchDevice && device.mode !== 'Touch'}
          onHudUpdate={setHud}
          onGameOver={handleGameOver}
          onQuestionMistake={handleQuestionMistake}
        />
      )}

      {/* Start Menu */}
      {gameState === GameState.MENU && (
        <StartScreen
          lang={lang}
          onToggleLang={() => setLang((cur) => (cur === 'en' ? 'zh' : 'en'))}
          subjectMode={subjectMode}
          onChangeSubject={setSubjectMode}
          difficulty={difficulty}
          onChangeDifficulty={setDifficulty}
          avatar={avatar}
          onChangeAvatar={setAvatar}
          highScores={highScores}
          mistakeCount={totalMistakes}
          tuning={tuning}
          wordTuning={wordTuning}
          muted={muted}
          onToggleMute={() => setMuted((m) => !m)}
          device={device}
          onStartQuick60={startQuick60}
          onStartClassic={startClassic}
          onStartDaily60={startDaily60}
          onOpenTuning={() => setTuningOpen(true)}
          onOpenMistakes={() => setMistakesOpen(true)}
          onOpenInfo={() => setInfoOpen(true)}
          onExportData={exportLocalJson}
          onClearData={clearLocalData}
        />
      )}

      {/* Active Play HUD */}
      {(gameState === GameState.PLAYING || gameState === GameState.PAUSED) && (
        <GameplayHud
          lang={lang}
          playMode={playMode}
          subjectMode={subjectMode}
          hud={hud}
          muted={muted}
          device={device}
          onExit={() => {
            stopBgm();
            setGameState(GameState.MENU);
          }}
          onPause={() => setGameState(GameState.PAUSED)}
          onToggleMute={() => setMuted((m) => !m)}
        />
      )}

      {/* Pause Overlay */}
      {gameState === GameState.PAUSED && (
        <PauseModal
          lang={lang}
          device={device}
          onResume={() => setGameState(GameState.PLAYING)}
          onRestart={restartCurrentRun}
          onMainMenu={() => {
            stopBgm();
            setGameState(GameState.MENU);
          }}
        />
      )}

      {/* Game Over Result Modal */}
      {gameState === GameState.GAME_OVER && (
        <GameOverModal
          lang={lang}
          playMode={playMode}
          subjectMode={subjectMode}
          avatar={avatar}
          hud={hud}
          bestScore={highScores[subjectMode]}
          isNewRecord={isNewRecord}
          endReason={endReason}
          sessionMistakes={sessionMistakes}
          timedHistory={timedRunHistory[subjectMode]}
          device={device}
          onPlayAgain={restartCurrentRun}
          onPracticeMistakes={() => startMistakeDrill(subjectMode, sessionMistakes)}
          onMainMenu={() => {
            stopBgm();
            setGameState(GameState.MENU);
          }}
        />
      )}

      {/* Tuning Sheet */}
      {tuningOpen && (
        <TuningSheet
          lang={lang}
          subjectMode={subjectMode}
          tuning={tuning}
          wordTuning={wordTuning}
          feelTuning={feelTuning}
          onChangeTuning={setTuning}
          onChangeWordTuning={setWordTuning}
          onChangeFeelTuning={setFeelTuning}
          onClose={() => setTuningOpen(false)}
        />
      )}

      {/* Mistake Book Modal */}
      {mistakesOpen && (
        <MistakeBookModal
          lang={lang}
          initialSubject={subjectMode}
          mistakeBook={mistakeBook}
          onStartDrill={startMistakeDrill}
          onExportCsv={exportMistakesCsv}
          onClearSubjectMistakes={(sub) => setMistakeBook((prev) => ({ ...prev, [sub]: [] }))}
          onClose={() => setMistakesOpen(false)}
        />
      )}

      {/* Story & Feedback Modal */}
      {infoOpen && (
        <InfoFeedbackModal
          lang={lang}
          gameState={gameState}
          subjectMode={subjectMode}
          playMode={playMode}
          difficulty={difficulty}
          onClose={() => setInfoOpen(false)}
        />
      )}

      {/* Undo / Status Toast */}
      {toast && (
        <div
          role="status"
          className="fixed bottom-4 left-1/2 z-[90] flex w-[min(24rem,calc(100%-2rem))] -translate-x-1/2 items-center justify-between gap-3 rounded-xl border-2 border-studio-ink bg-studio-ink px-4 py-2.5 text-xs font-bold text-white shadow-lg animate-pop-in"
        >
          <span>{toast.text}</span>
          {toast.canUndo && (
            <button
              type="button"
              onClick={undoClear}
              className="rounded-lg bg-studio-amber px-3 py-1 text-xs font-bold text-studio-ink cursor-pointer"
            >
              {t.undo}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
