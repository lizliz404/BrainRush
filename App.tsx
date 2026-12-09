import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AvatarConfig,
  Difficulty,
  GameFeelTuning,
  GameState,
  GameTuning,
  MistakeRecord,
  PlayMode,
  RivalChallenge,
  SubjectMode,
  TimedRunRecord,
  WordTuning,
  WorldId,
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
  CharacterId,
  DEFAULT_AVATAR,
  DEFAULT_FEEL_TUNING,
  DEFAULT_TUNING,
  DEFAULT_WORD_TUNING,
  DIFFICULTY_CONFIG,
  getCharacterById,
  QUICK_60_MATH_TUNING,
} from './src/game/constants';
import { createInitialDeviceState, DeviceState, keyFamilyForCode } from './src/game/device';
import { COPY } from './src/game/i18n';
import {
  applyRunToProgress,
  DEFAULT_PROGRESS,
  parseChallengeParam,
  PlayerProgress,
} from './src/game/progression';
import { SimHudSnapshot, WordQuestionProvider } from './src/game/simulation';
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
  saveBrowserProgress,
  saveLocalDataField,
  TIMED_RUN_STORAGE_KEYS,
  TUNING_STORAGE_KEY,
  WORD_TUNING_STORAGE_KEY,
} from './src/game/storage';
import { getArenaTheme } from './src/game/themes';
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
  accuracy: 100,
  timeLeftMs: 60000,
  timeLeftSec: 60,
  questionText: '',
  drillRemaining: 0,
  drillTotal: 0,
  answerReveal: null,
  runSeed: '',
};

const readInitialRivalChallenge = (): RivalChallenge | null => {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    return parseChallengeParam(params.get('ch'));
  } catch {
    return null;
  }
};

export default function App() {
  const initialData = useRef<LocalDataSnapshot | null>(null);
  if (!initialData.current) {
    initialData.current = loadLocalData();
  }

  const initialChallenge = useRef<RivalChallenge | null>(readInitialRivalChallenge());

  const [lang, setLang] = useState<Language>(loadInitialLanguage);
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [subjectMode, setSubjectMode] = useState<SubjectMode>(
    initialChallenge.current?.subjectMode ?? SubjectMode.MATH,
  );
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
  const [progress, setProgress] = useState<PlayerProgress>(initialData.current.progress);
  const [muted, setMuted] = useState(initialData.current.muted);

  const [rivalChallenge, setRivalChallenge] = useState<RivalChallenge | null>(
    initialChallenge.current,
  );
  const [wordProvider, setWordProvider] = useState<WordQuestionProvider | null>(null);
  const wordProviderPromiseRef = useRef<Promise<WordQuestionProvider> | null>(null);
  const [activeSeedOverride, setActiveSeedOverride] = useState<string | undefined>(undefined);
  const [activeRivalRun, setActiveRivalRun] = useState<RivalChallenge | null>(null);

  const [hud, setHud] = useState<SimHudSnapshot>(EMPTY_HUD);
  const [sessionMistakes, setSessionMistakes] = useState<MistakeRecord[]>([]);
  const [drillQueue, setDrillQueue] = useState<MistakeRecord[]>([]);
  const [endReason, setEndReason] = useState<'time' | 'lives' | 'drill'>('time');
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [newlyUnlockedWorlds, setNewlyUnlockedWorlds] = useState<WorldId[]>([]);
  const [newlyUnlockedChars, setNewlyUnlockedChars] = useState<CharacterId[]>([]);

  // Menu cheer animation timer
  const [menuCheerActive, setMenuCheerActive] = useState(false);
  const cheerTimerRef = useRef<number | null>(null);

  // Overlays & toasts
  const [tuningOpen, setTuningOpen] = useState(false);
  const [mistakesOpen, setMistakesOpen] = useState(false);
  const [infoOpen, setInfoOpen] = useState(false);
  const [toast, setToast] = useState<{ text: string; canUndo?: boolean } | null>(null);
  const undoSnapshotRef = useRef<LocalDataSnapshot | null>(null);

  // Adaptive Device / Input Tracking
  const [device, setDevice] = useState<DeviceState>(createInitialDeviceState);

  const t = COPY[lang];
  const worldId: WorldId = progress.selectedWorld;
  const theme = getArenaTheme(worldId);

  const triggerMenuCheer = useCallback(() => {
    setMenuCheerActive(true);
    if (cheerTimerRef.current !== null) window.clearTimeout(cheerTimerRef.current);
    cheerTimerRef.current = window.setTimeout(() => {
      setMenuCheerActive(false);
      cheerTimerRef.current = null;
    }, 620);
  }, []);

  // Sync theme background color to document body for seamless mobile overscroll
  useEffect(() => {
    document.body.style.backgroundColor = theme.skyTop;
    document.body.style.color = theme.uiText;
  }, [theme.skyTop, theme.uiText]);

  // Listen to pointer/keyboard signals to adapt controls seamlessly
  useEffect(() => {
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        setDevice((prev) =>
          prev.mode === 'Touch' && prev.isTouchDevice
            ? prev
            : { ...prev, mode: 'Touch', isTouchDevice: true },
        );
      } else if (e.pointerType === 'mouse' && !device.isTouchDevice) {
        setDevice((prev) => (prev.mode === 'Touch' ? { ...prev, mode: 'PointerFine' } : prev));
      }
    };

    const onKeyDownDevice = (e: KeyboardEvent) => {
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

    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    window.addEventListener('keydown', onKeyDownDevice, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDownDevice);
    };
  }, [device.isTouchDevice]);

  // Sync mute state
  useEffect(() => {
    setAudioMuted(muted);
    saveLocalDataField(MUTED_STORAGE_KEY, muted ? '1' : '0');
    if (!muted) {
      if (gameState === GameState.PLAYING) startGameBgm();
      else if (gameState === GameState.MENU) startMenuBgm();
    }
  }, [muted, gameState]);

  // Sync language & document attributes
  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    saveLocalDataField(LANG_STORAGE_KEY, lang);
  }, [lang]);

  // Persist user settings & progress
  useEffect(() => {
    saveLocalDataField(AVATAR_STORAGE_KEY, JSON.stringify(avatar));
  }, [avatar]);

  useEffect(() => {
    saveLocalDataField(TUNING_STORAGE_KEY, JSON.stringify(tuning));
  }, [tuning]);

  useEffect(() => {
    saveLocalDataField(WORD_TUNING_STORAGE_KEY, JSON.stringify(wordTuning));
  }, [wordTuning]);

  useEffect(() => {
    saveLocalDataField(FEEL_TUNING_STORAGE_KEY, JSON.stringify(feelTuning));
  }, [feelTuning]);

  useEffect(() => {
    saveLocalDataField(HIGH_SCORE_STORAGE_KEYS[SubjectMode.MATH], String(highScores[SubjectMode.MATH]));
    saveLocalDataField(HIGH_SCORE_STORAGE_KEYS[SubjectMode.WORD], String(highScores[SubjectMode.WORD]));
  }, [highScores]);

  useEffect(() => {
    saveLocalDataField(MISTAKE_STORAGE_KEYS[SubjectMode.MATH], JSON.stringify(mistakeBook[SubjectMode.MATH]));
    saveLocalDataField(MISTAKE_STORAGE_KEYS[SubjectMode.WORD], JSON.stringify(mistakeBook[SubjectMode.WORD]));
  }, [mistakeBook]);

  useEffect(() => {
    saveLocalDataField(TIMED_RUN_STORAGE_KEYS[SubjectMode.MATH], JSON.stringify(timedRunHistory[SubjectMode.MATH]));
    saveLocalDataField(TIMED_RUN_STORAGE_KEYS[SubjectMode.WORD], JSON.stringify(timedRunHistory[SubjectMode.WORD]));
  }, [timedRunHistory]);

  const ensureWordProviderLoaded = useCallback(async (): Promise<WordQuestionProvider> => {
    if (wordProvider) return wordProvider;
    if (!wordProviderPromiseRef.current) {
      wordProviderPromiseRef.current = import('./services/wordService').then((mod) => {
        const provider: WordQuestionProvider = {
          generateWordQuestionWithTuning: mod.generateWordQuestionWithTuning,
          generateWordDistractorsForMistake: mod.generateWordDistractorsForMistake,
        };
        setWordProvider(provider);
        return provider;
      });
    }
    return wordProviderPromiseRef.current;
  }, [wordProvider]);

  // Preload lazy Word chunk quietly whenever Word subject is active
  useEffect(() => {
    if (subjectMode === SubjectMode.WORD) {
      void ensureWordProviderLoaded();
    }
  }, [subjectMode, ensureWordProviderLoaded]);

  useEffect(() => {
    saveBrowserProgress(progress);
  }, [progress]);

  // Auto-dismiss transient toasts
  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(() => setToast(null), toast.canUndo ? 5500 : 2800);
    return () => window.clearTimeout(id);
  }, [toast]);

  const beginRun = useCallback(
    async (
      nextMode: PlayMode,
      nextSubject: SubjectMode,
      opts?: { drill?: MistakeRecord[]; seedOverride?: string; rival?: RivalChallenge | null },
    ) => {
      initAudio();
      const needsWord =
        nextSubject === SubjectMode.WORD ||
        (opts?.drill?.some((m) => m.subjectMode === SubjectMode.WORD) ?? false);
      if (needsWord && !wordProvider) {
        await ensureWordProviderLoaded();
      }
      setTuningOpen(false);
      setMistakesOpen(false);
      setInfoOpen(false);
      setSubjectMode(nextSubject);
      setPlayMode(nextMode);
      setDrillQueue(opts?.drill ?? []);
      setActiveSeedOverride(opts?.seedOverride);
      setActiveRivalRun(opts?.rival ?? null);
      setSessionMistakes([]);
      setIsNewRecord(false);
      setNewlyUnlockedWorlds([]);
      setNewlyUnlockedChars([]);
      setRunNonce((n) => n + 1);
      setGameState(GameState.PLAYING);
      if (!muted) startGameBgm();
    },
    [muted, wordProvider, ensureWordProviderLoaded],
  );

  const startQuick60 = useCallback(
    () => beginRun(PlayMode.QUICK_60, subjectMode),
    [beginRun, subjectMode],
  );

  const startClassic = useCallback(
    () => beginRun(PlayMode.CLASSIC, subjectMode),
    [beginRun, subjectMode],
  );

  const startDaily60 = useCallback(
    () => beginRun(PlayMode.DAILY_60, subjectMode),
    [beginRun, subjectMode],
  );

  const acceptRivalChallenge = useCallback(() => {
    if (!rivalChallenge) return;
    beginRun(PlayMode.QUICK_60, rivalChallenge.subjectMode, {
      seedOverride: rivalChallenge.seed,
      rival: rivalChallenge,
    });
  }, [beginRun, rivalChallenge]);

  const startMistakeDrill = useCallback(
    (subject: SubjectMode, mistakes: MistakeRecord[]) => {
      if (mistakes.length === 0) return;
      beginRun(PlayMode.MISTAKE_DRILL, subject, { drill: mistakes });
    },
    [beginRun],
  );

  const restartCurrentRun = useCallback(() => {
    beginRun(playMode, subjectMode, {
      drill: drillQueue,
      seedOverride: activeSeedOverride,
      rival: activeRivalRun,
    });
  }, [beginRun, playMode, subjectMode, drillQueue, activeSeedOverride, activeRivalRun]);

  const handleQuestionMistake = useCallback((mistake: MistakeRecord) => {
    setSessionMistakes((prev) => mergeMistakeRecords([mistake], prev, 40));
    setMistakeBook((prev) => ({
      ...prev,
      [mistake.subjectMode]: mergeMistakeRecords([mistake], prev[mistake.subjectMode], 60),
    }));
  }, []);

  const handleGameOver = useCallback(
    (finalScore: number, snap: SimHudSnapshot, reason: 'time' | 'lives' | 'drill') => {
      stopBgm();
      setHud(snap);
      setEndReason(reason);
      setGameState(GameState.GAME_OVER);

      const isTimed = playMode === PlayMode.QUICK_60 || playMode === PlayMode.DAILY_60;
      const beatRival = activeRivalRun ? finalScore > activeRivalRun.targetScore : false;

      if (finalScore > highScores[subjectMode]) {
        setIsNewRecord(true);
        setHighScores((prev) => ({ ...prev, [subjectMode]: finalScore }));
        playRecordSound();
      } else if (beatRival) {
        playRecordSound();
      }

      // Update player progression & compute newly unlocked Worlds / Pixel Heroes!
      setProgress((prev) => {
        const { next, unlockedWorlds, unlockedChars } = applyRunToProgress(prev, {
          subjectMode,
          solved: finalScore,
          bestStreak: snap.bestStreak,
          isTimed,
          dailyDate: playMode === PlayMode.DAILY_60 ? getLocalDateSeed() : undefined,
          beatRival,
        });
        if (unlockedWorlds.length > 0 || unlockedChars.length > 0) {
          setNewlyUnlockedWorlds(unlockedWorlds);
          setNewlyUnlockedChars(unlockedChars);
          playRecordSound();
        }
        return next;
      });

      if (isTimed && finalScore > 0) {
        const record: TimedRunRecord = {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          subjectMode,
          score: finalScore,
          correct: snap.correct,
          attempts: snap.attempts,
          accuracy: snap.accuracy,
          bestStreak: snap.bestStreak,
          isDaily: playMode === PlayMode.DAILY_60,
          dailyDate: playMode === PlayMode.DAILY_60 ? getLocalDateSeed() : undefined,
          timestamp: new Date().toISOString(),
        };
        setTimedRunHistory((prev) => ({
          ...prev,
          [subjectMode]: [record, ...prev[subjectMode]]
            .sort((a, b) => b.score - a.score || b.accuracy - a.accuracy)
            .slice(0, 12),
        }));
      }
    },
    [highScores, playMode, subjectMode, activeRivalRun],
  );

  // Global keyboard shortcuts with strict modifier-chord + e.repeat guards
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (isEditableTarget(e.target)) return;
      if (e.repeat) return;

      if (e.code === 'Escape') {
        if (tuningOpen) {
          setTuningOpen(false);
          return;
        }
        if (mistakesOpen) {
          setMistakesOpen(false);
          return;
        }
        if (infoOpen) {
          setInfoOpen(false);
          return;
        }
        if (gameState === GameState.PLAYING) {
          setGameState(GameState.PAUSED);
          return;
        }
        if (gameState === GameState.PAUSED) {
          setGameState(GameState.PLAYING);
          return;
        }
        if (gameState === GameState.GAME_OVER) {
          stopBgm();
          setGameState(GameState.MENU);
          return;
        }
      }

      if (tuningOpen || mistakesOpen || infoOpen) return;

      if (e.code === 'KeyM') {
        setMuted((m) => !m);
        return;
      }

      if (e.code === 'KeyP') {
        if (gameState === GameState.PLAYING) setGameState(GameState.PAUSED);
        else if (gameState === GameState.PAUSED) setGameState(GameState.PLAYING);
        return;
      }

      if (gameState === GameState.MENU) {
        if (e.code === 'Digit1') {
          setSubjectMode(SubjectMode.MATH);
          return;
        }
        if (e.code === 'Digit2') {
          setSubjectMode(SubjectMode.WORD);
          return;
        }
        if (e.code === 'Space' || e.code === 'Enter') {
          e.preventDefault();
          if (rivalChallenge) acceptRivalChallenge();
          else startQuick60();
        }
      } else if (gameState === GameState.PAUSED) {
        if (e.code === 'Space' || e.code === 'Enter') {
          e.preventDefault();
          setGameState(GameState.PLAYING);
        }
      } else if (gameState === GameState.GAME_OVER) {
        if (e.code === 'Space' || e.code === 'Enter') {
          e.preventDefault();
          restartCurrentRun();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    gameState,
    tuningOpen,
    mistakesOpen,
    infoOpen,
    rivalChallenge,
    acceptRivalChallenge,
    startQuick60,
    restartCurrentRun,
  ]);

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
      progress,
    };
    downloadTextFile(
      `brain-rush-backup-${getLocalDateSeed()}.json`,
      JSON.stringify(payload, null, 2),
      'application/json',
    );
    setToast({ text: t.dataExported });
  };

  const exportMistakesCsv = () => {
    const rows = [
      ['Subject', 'Question', 'Correct Answer', 'Your Answer', 'Timestamp'],
      ...[...mistakeBook[SubjectMode.MATH], ...mistakeBook[SubjectMode.WORD]].map((m) => [
        m.subjectMode,
        m.questionText,
        m.correctAnswer,
        m.selectedAnswer ?? 'MISSED',
        m.timestamp,
      ]),
    ];
    const csv = rows.map((r) => r.map(escapeCsvCell).join(',')).join('\n');
    downloadTextFile(`brain-rush-mistakes-${getLocalDateSeed()}.csv`, csv, 'text/csv;charset=utf-8');
    setToast({ text: t.dataExported });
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
      progress,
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
    setProgress(DEFAULT_PROGRESS);
    setToast({ text: t.dataCleared, canUndo: true });
  };

  const undoClear = () => {
    const snap = undoSnapshotRef.current;
    if (!snap) return;
    setHighScores(snap.highScores);
    setAvatar(snap.avatar);
    setTuning(snap.tuning);
    setWordTuning(snap.wordTuning);
    setFeelTuning(snap.feelTuning);
    setMistakeBook(snap.mistakeBook);
    setTimedRunHistory(snap.timedRunHistory);
    setProgress(snap.progress);
    undoSnapshotRef.current = null;
    setToast(null);
  };

  const totalMistakes = mistakeBook[SubjectMode.MATH].length + mistakeBook[SubjectMode.WORD].length;
  const activeTuning =
    playMode === PlayMode.QUICK_60 || playMode === PlayMode.DAILY_60 ? QUICK_60_MATH_TUNING : tuning;
  const showLaneKeys = !device.isTouchDevice && device.mode !== 'Touch';

  return (
    <div className="relative h-dvh w-screen overflow-hidden select-none">
      {/* Persistent 60fps Living World Canvas (renders BOTH live Menu stage & Active Gameplay!) */}
      <GameEngine
        gameState={gameState}
        runNonce={runNonce}
        difficulty={difficulty}
        playMode={playMode}
        subjectMode={subjectMode}
        avatar={avatar}
        worldId={worldId}
        menuMood={menuCheerActive ? 'happy' : 'waiting'}
        tuning={activeTuning}
        wordTuning={wordTuning}
        feelTuning={feelTuning}
        initialLives={DIFFICULTY_CONFIG[difficulty].lives}
        dailyDate={playMode === PlayMode.DAILY_60 ? getLocalDateSeed() : undefined}
        seedOverride={activeSeedOverride}
        mistakeQueue={drillQueue}
        wordProvider={wordProvider}
        showLaneKeys={showLaneKeys}
        onHudUpdate={setHud}
        onGameOver={handleGameOver}
        onQuestionMistake={handleQuestionMistake}
      />

      {/* Start Screen Overlay (transparent over living arcade Canvas) */}
      {gameState === GameState.MENU && (
        <StartScreen
          lang={lang}
          onToggleLang={() => setLang((l) => (l === 'en' ? 'zh' : 'en'))}
          subjectMode={subjectMode}
          onChangeSubject={setSubjectMode}
          difficulty={difficulty}
          onChangeDifficulty={setDifficulty}
          avatar={avatar}
          onChangeAvatar={setAvatar}
          worldId={worldId}
          onChangeWorld={(w) => setProgress((prev) => ({ ...prev, selectedWorld: w }))}
          progress={progress}
          highScores={highScores}
          mistakeCount={totalMistakes}
          muted={muted}
          onToggleMute={() => setMuted((m) => !m)}
          device={device}
          rivalChallenge={rivalChallenge}
          onAcceptRival={acceptRivalChallenge}
          onDismissRival={() => setRivalChallenge(null)}
          onTriggerMenuCheer={triggerMenuCheer}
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
          worldId={worldId}
          hud={hud}
          rivalChallenge={activeRivalRun}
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
          worldId={worldId}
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
          worldId={worldId}
          hud={hud}
          bestScore={highScores[subjectMode]}
          isNewRecord={isNewRecord}
          endReason={endReason}
          sessionMistakes={sessionMistakes}
          timedHistory={timedRunHistory[subjectMode]}
          rivalChallenge={activeRivalRun}
          newlyUnlockedWorlds={newlyUnlockedWorlds}
          newlyUnlockedChars={newlyUnlockedChars}
          device={device}
          onEquipWorld={(w) => setProgress((prev) => ({ ...prev, selectedWorld: w }))}
          onEquipChar={(cid) => setAvatar(getCharacterById(cid).avatar)}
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
          worldId={worldId}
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
          worldId={worldId}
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
          worldId={worldId}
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
          className="fixed bottom-4 left-1/2 z-[90] flex w-[min(24rem,calc(100%-2rem))] -translate-x-1/2 items-center justify-between gap-3 rounded-xl px-4 py-2.5 text-xs font-bold shadow-xl backdrop-blur-md animate-pop-in"
          style={{
            backgroundColor: theme.promptBg,
            border: `1.5px solid ${theme.promptBorder}`,
            color: theme.promptText,
          }}
        >
          <span>{toast.text}</span>
          {toast.canUndo && (
            <button
              type="button"
              onClick={undoClear}
              className="rounded-lg px-3 py-1 text-xs font-bold cursor-pointer"
              style={{ backgroundColor: theme.gold, color: '#1A1204' }}
            >
              {t.undo}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
