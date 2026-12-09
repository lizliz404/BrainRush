/**
 * Thin Zero-React, Zero-Tailwind Web Runtime Adapter for `/play/rush/`.
 * Mounts the exact same unified `src/rush-shell/` Canvas shell as WeChat Mini-Game,
 * plus a minimal screen-reader status region and native `<dialog>` for Mistake Book /
 * JSON Data / Feedback forms. Lazy-loads `services/wordService` only when Word mode is chosen.
 */

import { SubjectMode, WorldId } from '../../types';
import { createWebAudio } from '../../services/audioService';
import type { Canvas2DLike } from '../canvas-kit/primitives';
import { detectInitialTouchEnvironment } from '../game/device';
import type { KeyValueStorage } from '../game/progression';
import type { WordQuestionProvider } from '../game/simulation';
import {
  AVATAR_STORAGE_KEY,
  FEEL_TUNING_STORAGE_KEY,
  HIGH_SCORE_STORAGE_KEYS,
  LANG_STORAGE_KEY,
  LEGACY_HIGH_SCORE_KEY,
  loadInitialLanguage,
  MISTAKE_STORAGE_KEYS,
  MUTED_STORAGE_KEY,
  TIMED_RUN_STORAGE_KEYS,
  TUNING_STORAGE_KEY,
  WORD_TUNING_STORAGE_KEY,
} from '../game/storage';
import { getArenaTheme } from '../game/themes';
import { initWebSpriteAtlas } from '../game/webSpriteInit';
import { RushShellController } from '../rush-shell/state';
import type {
  ShellPlatformAdapter,
  ShellTelemetryEvent,
  ShellViewport,
} from '../rush-shell/types';
import type { WebNativeModals } from './nativeModals';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

function createWebStorage(): KeyValueStorage {
  return {
    getItem: (key) => {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    setItem: (key, value) => {
      try {
        localStorage.setItem(key, value);
      } catch {
        // ignore quota errors
      }
    },
  };
}

function emitWebTelemetry(
  event: ShellTelemetryEvent,
  params?: Record<string, string | number | boolean>,
): void {
  try {
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      window.gtag('event', event, params ?? {});
    }
  } catch {
    // ignore analytics failures
  }
}

function applyThemeCssVars(worldId: WorldId): void {
  const t = getArenaTheme(worldId);
  const root = document.documentElement.style;
  root.setProperty('--br-bg', t.skyTop);
  root.setProperty('--br-panel', t.uiPanelBg);
  root.setProperty('--br-surface', t.uiSurfaceBg);
  root.setProperty('--br-border', t.uiPanelBorder);
  root.setProperty('--br-text', t.uiText);
  root.setProperty('--br-muted', t.uiMuted);
  root.setProperty('--br-accent', t.accent);
  root.setProperty('--br-accent-text', t.accentText);
  root.setProperty('--br-gold', t.gold);
  root.setProperty('--br-emerald', t.emerald);
  root.setProperty('--br-coral', t.coral);
  document.body.style.backgroundColor = t.skyTop;
  document.body.style.color = t.uiText;
}

export function bootWebRush(): { destroy: () => void } {
  initWebSpriteAtlas();

  const root = document.getElementById('root');
  if (!root) throw new Error('Missing #root element');
  root.replaceChildren();

  const canvas = document.createElement('canvas');
  canvas.id = 'rush-canvas';
  canvas.setAttribute('aria-label', 'Brain Rush interactive arcade canvas');
  const srStatus = document.createElement('div');
  srStatus.className = 'sr-only';
  srStatus.setAttribute('role', 'status');
  srStatus.setAttribute('aria-live', 'polite');
  root.append(canvas, srStatus);

  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Failed to create 2D canvas context');

  const isInitialTouch = detectInitialTouchEnvironment();
  const readViewport = (): ShellViewport => {
    const width = Math.max(320, window.innerWidth);
    const height = Math.max(480, window.innerHeight);
    const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
    return {
      width,
      height,
      dpr,
      safeTop: 8,
      safeBottom: 8,
      capsuleBottom: 42,
      capsuleLeft: width - 12,
      isDesktop: width >= 760 && width > height,
      isTouch: isInitialTouch,
    };
  };

  let vp = readViewport();
  const syncCanvas = () => {
    vp = readViewport();
    canvas.width = Math.round(vp.width * vp.dpr);
    canvas.height = Math.round(vp.height * vp.dpr);
  };
  syncCanvas();

  // Lazy-load heavy Word vocabulary pack + extra CJK word glyphs ONLY on Word mode selection!
  let wordProvider: WordQuestionProvider | null = null;
  let wordProviderPromise: Promise<WordQuestionProvider> | null = null;
  let wordFontStarted = false;
  const ensureWordFont = (): void => {
    if (wordFontStarted || typeof FontFace === 'undefined' || !document.fonts) return;
    wordFontStarted = true;
    void import('../assets/fonts/zcool-huangyou-words.woff2?url').then(({ default: fontUrl }) => {
      const face = new FontFace('ZCOOL QingKe HuangYou Words', `url("${fontUrl}") format("woff2")`, {
        weight: '400 800',
        style: 'normal',
        display: 'swap',
      });
      return face.load().then((loaded) => {
        document.fonts.add(loaded);
      });
    }).catch(() => {
      // graceful fallback to OS CJK font if blocked
    });
  };
  const ensureWordProvider = (): Promise<WordQuestionProvider> => {
    ensureWordFont();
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

  const audio = createWebAudio();
  let tuningRenderer: typeof import('../rush-shell/renderTuning').renderTuningModal | null = null;
  let tuningLoading = false;
  const prepareTuningOverlay = () => {
    if (tuningRenderer || tuningLoading) return;
    tuningLoading = true;
    void import('../rush-shell/renderTuning').then((m) => {
      tuningRenderer = m.renderTuningModal;
    });
  };
  let modals: WebNativeModals | null = null;
  let modalsPromise: Promise<WebNativeModals> | null = null;
  const openModalLazy = (kind: 'mistakes' | 'data' | 'feedback') => {
    if (modals) {
      modals.open(kind);
      return;
    }
    if (!modalsPromise) {
      modalsPromise = import('./nativeModals').then((m) => {
        modals = new m.WebNativeModals(root, shell);
        return modals;
      });
    }
    void modalsPromise.then((m) => m.open(kind));
  };

  const platform: ShellPlatformAdapter = {
    platform: 'web',
    appTitle: (lang) => (lang === 'zh' ? '头脑冲刺' : 'Brain Rush'),
    allowLangToggle: true,
    initialLang: loadInitialLanguage(),
    storage: createWebStorage(),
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
    telemetry: emitWebTelemetry,
    ensureWordProvider,
    getWordProviderSync: () => wordProvider,
    shareRivalDuel: (payload) =>
      import('./share').then((m) => m.shareOrCopyWebDuel(payload)),
    saveScoreCard: (payload) => {
      void import('../game/scoreCard').then((m) => m.downloadScoreCardPng(payload));
    },
    openNativeModal: openModalLazy,
    prepareTuningOverlay,
    renderTuningOverlay: (c, reg, st, acts) => {
      tuningRenderer?.(c, reg, st, acts);
    },
    setScreenReaderStatus: (text) => {
      srStatus.textContent = text;
    },
    onLangChange: (lang) => {
      document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    },
    onWorldChange: (worldId) => applyThemeCssVars(worldId),
    onCursorChange: (pointer) => {
      canvas.style.cursor = pointer ? 'pointer' : 'default';
    },
  };

  const shell = new RushShellController(platform, vp);

  try {
    const ch = new URLSearchParams(window.location.search).get('ch');
    if (ch) shell.applyIncomingChallenge(ch);
  } catch {
    // ignore malformed URL
  }

  const onResize = () => {
    syncCanvas();
    shell.setViewport(vp);
  };
  const onPointerDown = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    const ptType = e.pointerType === 'touch' ? 'touch' : 'mouse';
    shell.handlePointerDown(e.clientX - rect.left, e.clientY - rect.top, ptType);
  };
  const onPointerMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    const ptType = e.pointerType === 'touch' ? 'touch' : 'mouse';
    shell.handlePointerMove(e.clientX - rect.left, e.clientY - rect.top, ptType);
  };
  const onPointerUp = () => shell.handlePointerUp();

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (modals?.isOpen()) return;
    const t = e.target;
    if (
      t instanceof HTMLElement &&
      (t instanceof HTMLInputElement ||
        t instanceof HTMLTextAreaElement ||
        t instanceof HTMLSelectElement ||
        t.isContentEditable)
    ) {
      return;
    }
    if (e.code === 'Space' || e.code === 'ArrowLeft' || e.code === 'ArrowRight' || e.code === 'ArrowDown') {
      e.preventDefault();
    }
    shell.handleKeyDown(e.code, e.repeat);
  };
  const onKeyUp = (e: KeyboardEvent) => shell.handleKeyUp(e.code);

  window.addEventListener('resize', onResize);
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  let rafId = 0;
  const frame = (ts: number) => {
    shell.stepAndRender(ctx as unknown as Canvas2DLike, ts);
    rafId = requestAnimationFrame(frame);
  };
  rafId = requestAnimationFrame(frame);

  return {
    destroy: () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      audio.dispose();
    },
  };
}
