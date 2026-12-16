import { ProceduralAudioCore, SynthAudioContextLike } from '../src/canvas-kit/audioCore';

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
 * Thin Web AudioContext adapter delegating 100% of Hybrid BGM/SFX state and DSP
 * to src/canvas-kit/audioCore.ts. Supports explicit post-paint byte warm-up via
 * core.prefetchBgmBytes() while keeping AudioContext construction strictly post-gesture.
 */
export function createWebAudio(): ProceduralAudioCore {
  const core = new ProceduralAudioCore({
    getContext: () => {
      if (typeof window === 'undefined') return null;
      const Ctor = window.AudioContext || window.webkitAudioContext;
      return Ctor ? (new Ctor() as unknown as SynthAudioContextLike) : null;
    },
    enableBgm: true,
    loadBgmBytes: () => fetchAudioBytes(BGM_BED_URL),
    loadFeverBytes: BGM_FEVER_URL ? () => fetchAudioBytes(BGM_FEVER_URL) : undefined,
  });
  if (typeof window !== 'undefined') {
    window.addEventListener('beforeunload', () => core.dispose());
  }
  return core;
}
