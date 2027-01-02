import '../../src/fonts.css';
import { createLazyWebAudio } from '../../services/audioService';
import type { Canvas2DLike } from '../../src/canvas-kit/primitives';
import {
  AVATAR_STORAGE_KEY,
  FEEL_TUNING_STORAGE_KEY,
  HIGH_SCORE_STORAGE_KEYS,
  LANG_STORAGE_KEY,
  LEGACY_HIGH_SCORE_KEY,
  MISTAKE_STORAGE_KEYS,
  MUTED_STORAGE_KEY,
  TIMED_RUN_STORAGE_KEYS,
  TUNING_STORAGE_KEY,
  WORD_TUNING_STORAGE_KEY,
} from '../../src/game/storage';
import { getArenaTheme } from '../../src/game/themes';
import { initWebSpriteAtlas } from '../../src/game/webSpriteInit';
import { RushShellController } from '../../src/rush-shell/state';
import type { WordQuestionProvider } from '../../src/game/simulation';
import type {
  ShellLang,
  ShellPlatformAdapter,
  ShellViewport,
} from '../../src/rush-shell/types';
import { GameState, PlayMode, SubjectMode, type WorldId } from '../../types';
import { createFeedBridge, type FeedSafeArea } from '../taptap-kit/runtime';

interface XdI18nLike {
  ready?: Promise<void>;
  onLocaleChange?: (cb: (lang: string) => void) => void;
  getLocale?: () => string;
}

const xdI18n = (window as unknown as { xdI18n?: XdI18nLike }).xdI18n;
const feed = createFeedBridge({ heartbeatMs: 800 });
const root = document.getElementById('root')!;
const anchorEl = document.getElementById('feed-anchor')!;

initWebSpriteAtlas();

const canvas = document.createElement('canvas');
canvas.setAttribute('aria-label', 'Brain Rush');
root.appendChild(canvas);
const ctx = canvas.getContext('2d')!;

const isTouch =
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(pointer: coarse)').matches || (navigator.maxTouchPoints || 0) > 0);

let safeArea: FeedSafeArea = { top: 0, right: 0, bottom: 0 };
let isDemo = feed.inFeed;
let paused = false;
let muted = false;
let roundNumber = 1;
let readyFired = false;
let demoNextActMs = 0;
let demoStartedAtMs = 0;
let demoMistakeEvery = 5;
let demoTaps = 0;
let lastScore = 0;
let lastGameOverSent = false;
let rafId: number | null = null;
let wordProvider: WordQuestionProvider | null = null;
let wordProviderPromise: Promise<WordQuestionProvider> | null = null;

const stopLoop = () => {
  if (rafId !== null) {
    window.cancelAnimationFrame(rafId);
    rafId = null;
  }
};

const startLoop = () => {
  if (rafId !== null || paused) return;
  rafId = window.requestAnimationFrame(frame);
};

const resolveLang = (raw?: string): ShellLang =>
  (raw || xdI18n?.getLocale?.() || 'zh-CN').toLowerCase().startsWith('en') ? 'en' : 'zh';

const readViewport = (): ShellViewport => {
  const width = Math.max(240, Math.floor(window.innerWidth || 240));
  const height = Math.max(240, Math.floor(window.innerHeight || 240));
  const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
  const safeTop = Math.max(8, Math.round(safeArea.top));
  const safeBottom = Math.max(8, Math.round(safeArea.bottom));
  const safeRight = Math.max(0, Math.round(safeArea.right));
  return {
    width,
    height,
    dpr,
    safeTop,
    safeBottom,
    capsuleBottom: safeTop,
    capsuleLeft: Math.max(120, width - Math.max(12, safeRight)),
    safeLeft: 0,
    safeRight,
    isDesktop: width >= 600 && width > height,
    isTouch,
  };
};

let vp = readViewport();
const syncCanvas = () => {
  vp = readViewport();
  canvas.width = Math.round(vp.width * vp.dpr);
  canvas.height = Math.round(vp.height * vp.dpr);
  anchorEl.style.top = `${Math.max(0, safeArea.top)}px`;
  anchorEl.style.right = `${Math.max(0, safeArea.right)}px`;
  anchorEl.style.bottom = `${Math.max(0, safeArea.bottom)}px`;
  anchorEl.style.left = '0px';
};
syncCanvas();

const applyTheme = (worldId: WorldId) => {
  const t = getArenaTheme(worldId);
  document.body.style.backgroundColor = t.skyTop;
  document.body.style.color = t.uiText;
};

const ensureWordProvider = (): Promise<WordQuestionProvider> => {
  if (wordProvider) return Promise.resolve(wordProvider);
  if (!wordProviderPromise) {
    wordProviderPromise = import('../../services/wordService').then((mod) => {
      wordProvider = {
        generateWordQuestionWithTuning: mod.generateWordQuestionWithTuning,
        generateWordDistractorsForMistake: mod.generateWordDistractorsForMistake,
      };
      return wordProvider;
    });
  }
  return wordProviderPromise;
};

const { audio, preload: preloadAudio } = createLazyWebAudio();
let shell!: RushShellController;

const startTimedMath = (mode: 'player' | 'demo') => {
  isDemo = mode === 'demo';
  lastGameOverSent = false;
  demoStartedAtMs = performance.now();
  demoNextActMs = demoStartedAtMs + 650;
  demoTaps = 0;
  const st = shell as unknown as {
    selectSubject?: (s: SubjectMode) => void;
    startRun?: (m?: PlayMode) => void;
    state?: { subjectMode: SubjectMode; playMode: PlayMode; gameState: GameState; bestScores: Record<SubjectMode, number> };
  };
  st.selectSubject?.(SubjectMode.MATH);
  if (st.state) {
    st.state.playMode = PlayMode.QUICK_60;
  }
  if (typeof st.startRun === 'function') {
    st.startRun(PlayMode.QUICK_60);
  } else {
    shell.restartCurrentRun(false);
  }
};

const platform: ShellPlatformAdapter = {
  platform: 'web',
  appTitle: (lang) => (lang === 'zh' ? '速算狂飙' : 'Brain Rush'),
  allowLangToggle: false,
  initialLang: resolveLang(),
  storage: {
    getItem: (key) => feed.storage.getItem(key),
    setItem: (key, value) => feed.storage.setItem(key, value),
  },
  storageKeys: {
    bestMath: HIGH_SCORE_STORAGE_KEYS[SubjectMode.MATH],
    bestWord: HIGH_SCORE_STORAGE_KEYS[SubjectMode.WORD],
    legacyBest: LEGACY_HIGH_SCORE_KEY,
    avatar: AVATAR_STORAGE_KEY,
    tuning: TUNING_STORAGE_KEY,
    wordTuning: WORD_TUNING_STORAGE_KEY,
    feelTuning: FEEL_TUNING_STORAGE_KEY,
    mistakesMath: MISTAKE_STORAGE_KEYS[SubjectMode.MATH],
    mistakesWord: MISTAKE_STORAGE_KEYS[SubjectMode.WORD],
    timedRunsMath: TIMED_RUN_STORAGE_KEYS[SubjectMode.MATH],
    timedRunsWord: TIMED_RUN_STORAGE_KEYS[SubjectMode.WORD],
    muted: MUTED_STORAGE_KEY,
    lang: LANG_STORAGE_KEY,
  },
  audio,
  nowMs: () => Date.now(),
  telemetry: () => {},
  ensureWordProvider,
  getWordProviderSync: () => wordProvider,
  loadPlayScreens: () =>
    Promise.all([
      import('../../src/rush-shell/renderGameplay'),
      import('../../src/rush-shell/renderGameOver'),
      import('../../src/game/simulation'),
      import('../../src/rush-shell/runLifecycle'),
    ]).then(([gameplay, gameOver, simMod, lifecycle]) => ({
      renderGameplayView: gameplay.renderGameplayView,
      renderGameOverModal: gameOver.renderGameOverModal,
      RushSimulation: simMod.RushSimulation,
      buildShellSharePayload: lifecycle.buildShellSharePayload,
      executeShareDuel: lifecycle.executeShareDuel,
      finalizeRunOutcome: lifecycle.finalizeRunOutcome,
    })),
  shareRivalDuel: async () => 'cancelled',
  onLangChange: (lang) => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
  },
  onWorldChange: applyTheme,
};

shell = new RushShellController(platform, vp);

const onResize = () => {
  syncCanvas();
  shell.setViewport(vp);
};
window.addEventListener('resize', onResize);

canvas.addEventListener('pointerdown', (e) => {
  void preloadAudio();
  if (isDemo) return;
  const rect = canvas.getBoundingClientRect();
  const ptType = e.pointerType === 'touch' ? 'touch' : 'mouse';
  shell.handlePointerDown(e.clientX - rect.left, e.clientY - rect.top, ptType);
  feed.acted(ptType === 'touch' ? 'action' : 'select');
});
canvas.addEventListener('pointermove', (e) => {
  if (isDemo) return;
  const rect = canvas.getBoundingClientRect();
  const ptType = e.pointerType === 'touch' ? 'touch' : 'mouse';
  shell.handlePointerMove(e.clientX - rect.left, e.clientY - rect.top, ptType);
});
window.addEventListener('pointerup', () => {
  if (!isDemo) shell.handlePointerUp();
});
window.addEventListener('keydown', (e) => {
  void preloadAudio();
  if (isDemo) return;
  if (['Space', 'ArrowLeft', 'ArrowRight', 'ArrowDown'].includes(e.code)) e.preventDefault();
  shell.handleKeyDown(e.code, e.repeat);
  feed.acted('move');
});
window.addEventListener('keyup', (e) => {
  if (!isDemo) shell.handleKeyUp(e.code);
});

const driveDemo = (now: number) => {
  if (!isDemo || paused || !shell.sim) return;
  const sim = shell.sim as unknown as {
    blocks?: Array<{ x: number; y: number; waveId: number; isCorrect: boolean }>;
    waveId?: number;
    targetPointerX?: number | null;
    slamActive?: boolean;
    ended?: boolean;
    handleArenaTap?: (x: number, y: number, w: number, h: number) => void;
  };
  if (sim.ended || now - demoStartedAtMs > 21_000) {
    roundNumber += 1;
    startTimedMath('demo');
    return;
  }
  const list = Array.isArray(sim.blocks) ? sim.blocks : [];
  if (list.length === 0) return;
  const pickWrong = demoTaps > 0 && demoTaps % demoMistakeEvery === 0;
  const target =
    list.find((b) => (pickWrong ? !b.isCorrect : b.isCorrect)) || list[0];
  if (!target) return;

  // Track horizontally onto the target answer lane immediately.
  sim.targetPointerX = target.x;

  if (now < demoNextActMs || target.y < 24) return;
  demoNextActMs = now + 1150;
  demoTaps += 1;
  const rect = canvas.getBoundingClientRect();
  const cx = Math.max(24, Math.min(rect.width - 24, (target.x / 100) * rect.width));
  const cy = Math.max(58, Math.min(rect.height - 48, (target.y / 100) * rect.height));
  feed.showDemoDot(rect.left + cx, rect.top + cy);
  if (typeof sim.handleArenaTap === 'function') {
    sim.handleArenaTap(cx, cy, vp.width, vp.height);
  } else {
    sim.slamActive = true;
  }
};

const syncLocale = (raw?: string) => {
  const next = resolveLang(raw);
  document.documentElement.lang = next === 'zh' ? 'zh-CN' : 'en';
  const s = shell as unknown as { setLanguage?: (l: ShellLang) => void; state?: { lang: ShellLang } };
  if (typeof s.setLanguage === 'function') s.setLanguage(next);
  else if (s.state) s.state.lang = next;
};

const getShellState = () => {
  const s = shell as unknown as {
    state?: { gameState: GameState; bestScores: Record<SubjectMode, number>; subjectMode: SubjectMode };
  };
  const sim = shell.sim as unknown as { score?: number } | null;
  const score = Number(sim?.score ?? lastScore) || 0;
  lastScore = score;
  const bestMath = s.state?.bestScores?.[SubjectMode.MATH] ?? 0;
  const phase = s.state?.gameState ?? GameState.MENU;
  return { score, best: Math.max(bestMath, score), phase };
};

const frame = (ts: number) => {
  rafId = null;
  if (paused) return;
  driveDemo(ts);
  shell.stepAndRender(ctx as unknown as Canvas2DLike, ts);
  const snap = getShellState();
  if (!isDemo && snap.phase === GameState.GAME_OVER && !lastGameOverSent) {
    lastGameOverSent = true;
    feed.ended(snap.score, 'completed');
  }
  rafId = window.requestAnimationFrame(frame);
};

const boot = async () => {
  syncLocale();
  xdI18n?.onLocaleChange?.(syncLocale);
  await shell.preloadPlayScreens();
  void preloadAudio();
  feed.connect({
    start(who) {
      isDemo = who === 'demo';
      paused = false;
      if (isDemo) {
        startTimedMath('demo');
      } else {
        roundNumber += 1;
        startTimedMath('player');
      }
      startLoop();
    },
    pause() {
      paused = true;
      stopLoop();
      shell.pause();
    },
    resume() {
      paused = false;
      shell.resume();
      startLoop();
    },
    mute(on) {
      muted = on;
      audio.setMuted?.(on);
    },
    unlock() {
      void preloadAudio();
      if (!muted) audio.unlock?.();
    },
    layout(safe) {
      safeArea = safe;
      syncCanvas();
      shell.setViewport(vp);
    },
    locale(lang) {
      syncLocale(lang);
    },
    state() {
      const snap = getShellState();
      return {
        score: snap.score,
        best: snap.best,
        round: roundNumber,
        label: isDemo ? 'DEMO' : `${snap.score}`,
        over: snap.phase === GameState.GAME_OVER,
        audio: muted ? 'none' : 'running',
        inPlay: !paused && snap.phase === GameState.PLAYING,
        personalScore: isDemo ? 0 : snap.score,
      };
    },
  });
  shell.stepAndRender(ctx as unknown as Canvas2DLike, performance.now());
  if (!readyFired) {
    readyFired = true;
    feed.ready();
  }
  startLoop();
};

if (xdI18n?.ready) {
  void xdI18n.ready.then(boot, boot);
} else {
  void boot();
}
