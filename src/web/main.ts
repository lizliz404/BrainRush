/**
 * Thin Zero-React, Zero-Tailwind Web Runtime Adapter for `/play/rush/`.
 * Mounts the exact same unified `src/rush-shell/` Canvas shell as WeChat Mini-Game,
 * plus a minimal screen-reader status region and native `<dialog>` for Mistake Book /
 * JSON Data / Feedback forms. Lazy-loads `services/wordService` only when Word mode is chosen.
 */

import jetbrainsMonoUrl from '@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2?url';
import { SubjectMode, WorldId } from '../../types';
import { createLazyWebAudio } from '../../services/audioService';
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
  root.setProperty('--br-info-bg', t.isLight ? '#faf7f0' : '#0f172a');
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
  root.setProperty('--br-sans', '"PingFang SC", "Hiragino Sans GB", "Noto Sans CJK SC", "Microsoft YaHei", system-ui, sans-serif');
  root.setProperty('--br-mono', '"JetBrains Mono Variable", ui-monospace, monospace');
  document.body.style.backgroundColor = t.skyTop;
  document.body.style.color = t.uiText;
}

export function bootWebRush(): { destroy: () => void } {
  initWebSpriteAtlas();

  const root = document.getElementById('root');
  if (!root) throw new Error('Missing #root element');
  root.replaceChildren();

  // Read real CSS env(safe-area-inset-*) through a hidden probe (notch / home bar).
  const safeProbe = document.createElement('div');
  safeProbe.setAttribute('aria-hidden', 'true');
  safeProbe.style.cssText =
    'position:fixed;inset:0;pointer-events:none;visibility:hidden;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);';
  document.body.appendChild(safeProbe);
  const readSafeArea = (): { top: number; right: number; bottom: number; left: number } => {
    try {
      const cs = getComputedStyle(safeProbe);
      return {
        top: parseFloat(cs.paddingTop) || 0,
        right: parseFloat(cs.paddingRight) || 0,
        bottom: parseFloat(cs.paddingBottom) || 0,
        left: parseFloat(cs.paddingLeft) || 0,
      };
    } catch {
      return { top: 0, right: 0, bottom: 0, left: 0 };
    }
  };
  let monoFontPromise: Promise<void> | null = null;
  const ensureMonoFont = (): Promise<void> => {
    if (monoFontPromise) return monoFontPromise;
    if (typeof FontFace === 'undefined' || !document.fonts) {
      monoFontPromise = Promise.resolve();
      return monoFontPromise;
    }
    monoFontPromise = new FontFace(
      'JetBrains Mono Variable',
      `url(${jetbrainsMonoUrl}) format("woff2-variations")`,
      { weight: '400 800', style: 'normal' },
    )
      .load()
      .then((face) => {
        document.fonts.add(face);
      })
      .catch(() => {
        // Fallback mono stack stays usable; retry is not needed.
      });
    return monoFontPromise;
  };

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
    // Never clamp the height to a phone minimum: short landscape viewports must
    // keep 1:1 canvas/CSS geometry or pointer taps and the picture drift apart.
    const width = Math.max(240, Math.floor(window.innerWidth || 240));
    const height = Math.max(240, Math.floor(window.innerHeight || 240));
    const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
    const safe = readSafeArea();
    const safeTop = Math.max(8, Math.round(safe.top));
    const safeBottom = Math.max(8, Math.round(safe.bottom));
    const safeLeft = Math.max(0, Math.round(safe.left));
    const safeRight = Math.max(0, Math.round(safe.right));
    return {
      width,
      height,
      dpr,
      safeTop,
      safeBottom,
      capsuleBottom: safeTop,
      capsuleLeft: width - safeRight - 12,
      safeLeft,
      safeRight,
      isDesktop: width >= 600 && width > height,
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

  // Lazy-load Word vocabulary pack ONLY when Word mode is selected.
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
  let pendingModalKind: 'mistakes' | 'data' | 'feedback' | null = null;
  const ensureModals = (): Promise<WebNativeModals> => {
    if (modals) return Promise.resolve(modals);
    if (!modalsPromise) {
      modalsPromise = import('./nativeModals').then((m) => {
        modals = new m.WebNativeModals(root, shell);
        return modals;
      });
    }
    return modalsPromise;
  };
  const openModalLazy = (kind: 'mistakes' | 'data' | 'feedback') => {
    if (modals) {
      modals.open(kind);
      return;
    }
    pendingModalKind = kind;
    void ensureModals().then((m) => {
      if (pendingModalKind === kind) {
        pendingModalKind = null;
        m.open(kind);
      }
    });
  };

  const platform: ShellPlatformAdapter = {
    platform: 'web',
    appTitle: (lang) => (lang === 'zh' ? '速算狂飙' : 'Brain Rush'),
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
    vibrate: (level) => {
      try {
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches) return;
        if (typeof navigator.vibrate === 'function') navigator.vibrate(level === 'medium' ? 28 : 12);
      } catch {
        // ignore unsupported vibration
      }
    },
    nowMs: () => Date.now(),
    telemetry: emitWebTelemetry,
    ensureWordProvider,
    getWordProviderSync: () => wordProvider,
    loadPlayScreens: () =>
      Promise.all([
        import('../rush-shell/renderGameplay'),
        import('../rush-shell/renderGameOver'),
        import('../game/simulation'),
        import('../rush-shell/runLifecycle'),
      ]).then(([gameplay, gameOver, simMod, lifecycle]) => ({
        renderGameplayView: gameplay.renderGameplayView,
        renderGameOverModal: gameOver.renderGameOverModal,
        RushSimulation: simMod.RushSimulation,
        buildShellSharePayload: lifecycle.buildShellSharePayload,
        executeShareDuel: lifecycle.executeShareDuel,
        finalizeRunOutcome: lifecycle.finalizeRunOutcome,
      })),
    shareRivalDuel: (payload) =>
      import('./share').then((m) => m.shareOrCopyWebDuel(payload)),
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
  const armAudio = () => {
    void preloadAudio();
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
  window.visualViewport?.addEventListener('resize', onResize);
  const resizeObserver =
    typeof ResizeObserver !== 'undefined' ? new ResizeObserver(() => onResize()) : null;
  resizeObserver?.observe(document.documentElement);
  window.addEventListener('pointerdown', armAudio, { capture: true, passive: true });
  window.addEventListener('keydown', armAudio, { capture: true });
  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', onPointerUp);
  window.addEventListener('pointercancel', onPointerUp);
  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  // Paint Frame 0 synchronously so removing .br-boot never exposes a blank frame.
  const firstNow = typeof performance !== 'undefined' ? performance.now() : Date.now();
  shell.stepAndRender(ctx as unknown as Canvas2DLike, firstNow);

  // Warm gameplay + RushSimulation immediately after the synchronous Frame 0
  // draw (never wait for a 600 ms idle timeout): Start must be instant. Audio
  // core/BGM, native modals and JetBrains Mono warm only once the play chunk is
  // in hand so they never compete with the first-playable payload on slow mobile.
  const warmPlay = shell.preloadPlayScreens();
  void warmPlay.then(() => {
    void audio.prefetchBgmBytes();
    void ensureModals();
    void ensureMonoFont();
  });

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
      window.visualViewport?.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
      window.removeEventListener('pointerdown', armAudio, true);
      window.removeEventListener('keydown', armAudio, true);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      safeProbe.remove();
      audio.dispose();
    },
  };
}
