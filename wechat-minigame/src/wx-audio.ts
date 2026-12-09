import { ProceduralAudioCore, SynthAudioContextLike } from '../../src/canvas-kit/audioCore';
import type { WxApi } from './wx-env';

/**
 * Thin WeChat Mini-Game WebAudio adapter delegating 100% of synth recipes
 * to the single shared src/canvas-kit/audioCore.ts engine.
 */
export function createWxAudio(wxApi: WxApi): ProceduralAudioCore {
  return new ProceduralAudioCore({
    getContext: () =>
      typeof wxApi.createWebAudioContext === 'function'
        ? (wxApi.createWebAudioContext() as unknown as SynthAudioContextLike)
        : null,
    enableBgm: false,
  });
}
