import type { AudioCoreApi, BgmMode, SynthAudioContextLike } from '../src/canvas-kit/audioTypes';

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}

// Vite transforms import.meta.glob into static URL strings (0 KB MP3 in initial bundle).
const BGM_URLS: Record<string, string> = (() => {
  try {
    return import.meta.glob('../src/assets/bgm-*.mp3', {
      query: '?url',
      import: 'default',
      eager: true,
    }) as Record<string, string>;
  } catch {
    return {};
  }
})();

const BGM_BED_URL = BGM_URLS['../src/assets/bgm-bed.mp3'] ?? null;
const BGM_FEVER_URL = BGM_URLS['../src/assets/bgm-fever.mp3'] ?? null;

async function fetchAudioBytes(url: string | null): Promise<ArrayBuffer | null> {
  if (!url || typeof fetch !== 'function') return null;
  try {
    const res = await fetch(url);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

/**
 * Lazy Web AudioContext facade. The ~23 KB ProceduralAudioCore + DSP module is
 * fetched in its own chunk after Frame 0 / on the first gesture, so it never
 * blocks the first-screen menu paint. Every call made before the chunk lands is
 * queued in order and replayed once the real core exists (muted state, BGM
 * mode, streak, SFX and the in-gesture unlock all survive the handoff).
 */
export function createLazyWebAudio(): { audio: AudioCoreApi; preload: () => Promise<void> } {
  let core: AudioCoreApi | null = null;
  let muted = false;
  let disposed = false;
  let preloadPromise: Promise<void> | null = null;
  const queue: Array<(real: AudioCoreApi) => void> = [];

  const flush = (real: AudioCoreApi): void => {
    if (muted) real.setMuted(true);
    const pending = queue.splice(0);
    for (const run of pending) {
      try {
        run(real);
      } catch {
        // Audio must never break gameplay.
      }
    }
  };

  const preload = (): Promise<void> => {
    if (preloadPromise) return preloadPromise;
    preloadPromise = import('../src/canvas-kit/audioCore')
      .then(({ ProceduralAudioCore }) => {
        if (disposed) return;
        const real = new ProceduralAudioCore({
          getContext: () => {
            if (typeof window === 'undefined') return null;
            const Ctor = window.AudioContext || window.webkitAudioContext;
            return Ctor ? (new Ctor() as unknown as SynthAudioContextLike) : null;
          },
          enableBgm: true,
          loadBgmBytes: () => fetchAudioBytes(BGM_BED_URL),
          loadFeverBytes: BGM_FEVER_URL ? () => fetchAudioBytes(BGM_FEVER_URL) : undefined,
        });
        core = real;
        flush(real);
      })
      .catch(() => {
        // Retry on a later gesture if the chunk failed to load.
        preloadPromise = null;
      });
    return preloadPromise;
  };

  const enqueue = (run: (real: AudioCoreApi) => void): void => {
    if (core) {
      try {
        run(core);
      } catch {
        // ignore audio errors
      }
      return;
    }
    queue.push(run);
    void preload();
  };

  const audio: AudioCoreApi = {
    prefetchBgmBytes: () => {
      enqueue((real) => {
        void real.prefetchBgmBytes();
      });
      return preload();
    },
    unlock: () => enqueue((real) => real.unlock()),
    setMuted: (nextMuted: boolean) => {
      muted = nextMuted;
      if (core) {
        try {
          core.setMuted(nextMuted);
        } catch {
          // ignore audio errors
        }
      }
    },
    isMuted: () => muted,
    setBgmPaused: (nextPaused: boolean) => enqueue((real) => real.setBgmPaused(nextPaused)),
    setStreak: (nextStreak: number) => enqueue((real) => real.setStreak(nextStreak)),
    setLast5s: (nextLast5s: boolean) => enqueue((real) => real.setLast5s(nextLast5s)),
    resetContextForRebuild: () => enqueue((real) => real.resetContextForRebuild()),
    playCatch: (streak = 1) => enqueue((real) => real.playCatch(streak)),
    playMiss: () => enqueue((real) => real.playMiss()),
    playSlam: () => enqueue((real) => real.playSlam()),
    playLaneTick: () => enqueue((real) => real.playLaneTick()),
    playRecord: () => enqueue((real) => real.playRecord()),
    startBgm: (mode: BgmMode) => enqueue((real) => real.startBgm(mode)),
    stopBgm: (immediate = false) => enqueue((real) => real.stopBgm(immediate)),
    dispose: () => {
      disposed = true;
      queue.length = 0;
      if (core) {
        try {
          core.dispose();
        } catch {
          // ignore audio errors
        }
      }
    },
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('beforeunload', () => audio.dispose());
  }
  return { audio, preload };
}
