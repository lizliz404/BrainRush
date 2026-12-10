import {
  ProceduralAudioCore,
  SynthAudioContextLike,
  type BgmMode,
} from '../../src/canvas-kit/audioCore';
import { attachAudioLifecycle } from './wechat-kit/runtime/index.js';
import type { WxApi } from './wx-env';
import type { WxApi as KitWxApi } from './wechat-kit/runtime/index.js';

/**
 * Thin WeChat Mini-Game WebAudio adapter delegating 100% of synth recipes
 * to the single shared src/canvas-kit/audioCore.ts engine.
 */
const swallowAudioPromise = (result: Promise<void> | void): void => {
  if (result && typeof (result as Promise<void>).catch === 'function') {
    void (result as Promise<void>).catch(() => {});
  }
};

export function createWxAudio(wxApi: WxApi): ProceduralAudioCore {
  let audioContext: SynthAudioContextLike | null = null;
  const getContext = (): SynthAudioContextLike | null => {
    if (!audioContext && typeof wxApi.createWebAudioContext === 'function') {
      audioContext = wxApi.createWebAudioContext() as unknown as SynthAudioContextLike;
    }
    return audioContext;
  };

  const core = new ProceduralAudioCore({
    getContext,
    schedule: (fn, ms) => setTimeout(fn, ms) as unknown as number,
    cancelSchedule: (id) => clearTimeout(id),
    enableBgm: true,
  });

  let desiredBgm: BgmMode | null = null;
  let lifecyclePaused = false;
  const startBgm = core.startBgm.bind(core);
  const stopBgm = core.stopBgm.bind(core);
  const startTrackedBgm = (mode: BgmMode) => {
    startBgm(mode);
    desiredBgm = mode;
  };
  core.startBgm = (mode) => {
    startTrackedBgm(mode);
  };
  core.stopBgm = (immediate = false) => {
    desiredBgm = null;
    stopBgm(immediate);
  };

  const lifecycle = attachAudioLifecycle(
    {
      unlock: () => core.unlock(),
      pause: () => {
        lifecyclePaused = true;
        stopBgm(true);
        try {
          swallowAudioPromise(audioContext?.suspend?.());
        } catch {
          // ignore
        }
      },
      resume: () => {
        try {
          swallowAudioPromise(audioContext?.resume?.());
        } catch {
          // ignore
        }
        core.unlock();
        const bgmToResume = desiredBgm;
        if (lifecyclePaused && bgmToResume && !core.isMuted()) startTrackedBgm(bgmToResume);
        lifecyclePaused = false;
      },
      shouldResume: () => !core.isMuted(),
    },
    wxApi as unknown as KitWxApi,
  );

  const dispose = core.dispose.bind(core);
  core.dispose = () => {
    lifecycle.destroy();
    desiredBgm = null;
    dispose();
  };
  return core;
}
