import { ProceduralAudioCore, SynthAudioContextLike } from '../src/canvas-kit/audioCore';

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}

/**
 * Thin Web AudioContext adapter delegating 100% of synth recipes
 * to the single shared src/canvas-kit/audioCore.ts engine.
 */
export function createWebAudio(): ProceduralAudioCore {
  const core = new ProceduralAudioCore({
    getContext: () => {
      if (typeof window === 'undefined') return null;
      const Ctor = window.AudioContext || window.webkitAudioContext;
      return Ctor ? (new Ctor() as unknown as SynthAudioContextLike) : null;
    },
    schedule: (fn, ms) => window.setTimeout(fn, ms),
    cancelSchedule: (id) => window.clearTimeout(id),
    enableBgm: true,
  });
  if (typeof window !== 'undefined') {
    window.addEventListener('beforeunload', () => core.dispose());
  }
  return core;
}
