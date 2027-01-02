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
import type { ShellPlatformAdapter, ShellViewport } from '../../src/rush-shell/types';
import { SubjectMode, type WorldId } from '../../types';
import { createToyBridge, type ToySafeArea } from '../toy-kit/runtime';

const RANK_ID_MATH = 1;
const toyBridge = createToyBridge();
const root = document.getElementById('root')!;
initWebSpriteAtlas();

const canvas = document.createElement('canvas');
canvas.setAttribute('aria-label', '速算狂飙');
root.appendChild(canvas);
const ctx = canvas.getContext('2d')!;

let safeArea: ToySafeArea = { top: 0, right: 0, bottom: 0, left: 0 };
const isTouch =
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(pointer: coarse)').matches || (navigator.maxTouchPoints || 0) > 0);

const readViewport = (): ShellViewport => {
  const width = Math.max(240, Math.floor(window.innerWidth || 240));
  const height = Math.max(240, Math.floor(window.innerHeight || 240));
  const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
  const safeTop = Math.max(8, Math.round(safeArea.top));
  const safeBottom = Math.max(8, Math.round(safeArea.bottom));
  return {
    width,
    height,
    dpr,
    safeTop,
    safeBottom,
    capsuleBottom: safeTop,
    capsuleLeft: Math.max(120, width - Math.max(12, Math.round(safeArea.right))),
    safeLeft: Math.max(0, Math.round(safeArea.left || 0)),
    safeRight: Math.max(0, Math.round(safeArea.right)),
    isDesktop: width >= 600 && width > height,
    isTouch,
  };
};

let vp = readViewport();
const syncCanvas = () => {
  vp = readViewport();
  canvas.width = Math.round(vp.width * vp.dpr);
  canvas.height = Math.round(vp.height * vp.dpr);
};
syncCanvas();

let wordProvider: WordQuestionProvider | null = null;
let wordProviderPromise: Promise<WordQuestionProvider> | null = null;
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
const cloudKeys = [HIGH_SCORE_STORAGE_KEYS[SubjectMode.MATH], HIGH_SCORE_STORAGE_KEYS[SubjectMode.WORD]];

const platform: ShellPlatformAdapter = {
  platform: 'web',
  appTitle: () => '速算狂飙',
  allowLangToggle: false,
  initialLang: 'zh',
  storage: {
    getItem: (key) => toyBridge.getLocal(key),
    setItem: (key, value) => {
      toyBridge.setLocal(key, value);
      if (cloudKeys.includes(key)) {
        void toyBridge.saveCloudBatch({ [key]: value });
      }
    },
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
  publishCloudScore: (bestScore) => {
    void toyBridge.saveCloudBatch(
      { [HIGH_SCORE_STORAGE_KEYS[SubjectMode.MATH]]: String(bestScore) },
      { immediate: true },
    );
    void toyBridge.submitScore(RANK_ID_MATH, bestScore);
  },
  onWorldChange: (worldId: WorldId) => {
    const t = getArenaTheme(worldId);
    document.body.style.backgroundColor = t.skyTop;
    document.body.style.color = t.uiText;
  },
};

const shell = new RushShellController(platform, vp);

void toyBridge.loadCloud(cloudKeys);
void toyBridge.setContainerMode({ orientation: 'portrait', immersive: true });
toyBridge.onSafeAreaChange((next) => {
  safeArea = next;
  syncCanvas();
  shell.setViewport(vp);
});

window.addEventListener('resize', () => {
  syncCanvas();
  shell.setViewport(vp);
});
canvas.addEventListener('pointerdown', (e) => {
  void preloadAudio();
  const rect = canvas.getBoundingClientRect();
  shell.handlePointerDown(e.clientX - rect.left, e.clientY - rect.top, e.pointerType === 'touch' ? 'touch' : 'mouse');
});
canvas.addEventListener('pointermove', (e) => {
  const rect = canvas.getBoundingClientRect();
  shell.handlePointerMove(e.clientX - rect.left, e.clientY - rect.top, e.pointerType === 'touch' ? 'touch' : 'mouse');
});
window.addEventListener('pointerup', () => shell.handlePointerUp());
window.addEventListener('keydown', (e) => {
  void preloadAudio();
  if (['Space', 'ArrowLeft', 'ArrowRight', 'ArrowDown'].includes(e.code)) e.preventDefault();
  shell.handleKeyDown(e.code, e.repeat);
});
window.addEventListener('keyup', (e) => shell.handleKeyUp(e.code));

let warmed = false;
const frame = (ts: number) => {
  shell.stepAndRender(ctx as unknown as Canvas2DLike, ts);
  if (!warmed) {
    warmed = true;
    window.requestAnimationFrame(() => {
      void shell.preloadPlayScreens().then(() => preloadAudio());
    });
  }
  window.requestAnimationFrame(frame);
};
shell.stepAndRender(ctx as unknown as Canvas2DLike, performance.now());
window.requestAnimationFrame(frame);
