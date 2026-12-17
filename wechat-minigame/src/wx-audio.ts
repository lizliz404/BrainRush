import {
  ProceduralAudioCore,
  type BgmMode,
  type FallbackBgmPlayerLike,
  type SynthAudioContextLike,
} from '../../src/canvas-kit/audioCore';
import { attachAudioLifecycle } from './wechat-kit/runtime/index.js';
import type { WxApi, WxInnerAudioContext } from './wx-env';
import type { WxApi as KitWxApi } from './wechat-kit/runtime/index.js';

const BGM_BED_WX_PATH = 'assets/bgm-bed.mp3';

const swallowAudioPromise = (result: Promise<void> | void): void => {
  if (result && typeof (result as Promise<void>).catch === 'function') {
    void (result as Promise<void>).catch(() => {});
  }
};

function parseIosVersion(system: string | undefined): [number, number] | null {
  if (!system) return null;
  const match = system.match(/(\d+)(?:\.(\d+))?/);
  if (!match) return null;
  return [Number(match[1]), Number(match[2] ?? '0')];
}

function isIos175PlusHighPerf(wxApi: WxApi): boolean {
  const dev = wxApi.getDeviceInfo?.();
  const platform = (dev?.platform || '').toLowerCase();
  const system = dev?.system || '';
  if (platform !== 'ios' && !/\bios\b/i.test(system)) return false;
  const ver = parseIosVersion(system);
  if (!ver) return false;
  const [major, minor] = ver;
  if (major < 17 || (major === 17 && minor < 5)) return false;
  const appInfo = wxApi.getAppBaseInfo?.();
  return appInfo?.isHighPerformanceMode !== false;
}

function readLocalAudioBytes(wxApi: WxApi, filePath: string): Promise<ArrayBuffer | null> {
  try {
    const fs = wxApi.getFileSystemManager?.();
    if (!fs || typeof fs.readFile !== 'function') return Promise.resolve(null);
    return new Promise((resolve) => {
      try {
        fs.readFile({
          filePath,
          success: (res) => {
            const data = res?.data as unknown;
            if (data && typeof (data as ArrayBuffer).byteLength === 'number' && typeof (data as ArrayBuffer).slice === 'function') {
              resolve(data as ArrayBuffer);
              return;
            }
            if (ArrayBuffer.isView(data)) {
              resolve(data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer);
              return;
            }
            resolve(null);
          },
          fail: () => resolve(null),
        });
      } catch {
        resolve(null);
      }
    });
  } catch {
    return Promise.resolve(null);
  }
}

/**
 * Thin WeChat Mini-Game WebAudio + InnerAudio fallback adapter delegating 100% of
 * Hybrid BGM/SFX logic to src/canvas-kit/audioCore.ts. Zero DOM/BOM globals.
 */
export function createWxAudio(wxApi: WxApi): ProceduralAudioCore {
  let audioContext: SynthAudioContextLike | null = null;
  let innerAudio: WxInnerAudioContext | null = null;
  let desiredBgm: BgmMode | null = null;
  let desiredPaused = false;
  let lifecyclePaused = false;
  let rebuiltJustNow = false;

  const getContext = (): SynthAudioContextLike | null => {
    if (!audioContext && typeof wxApi.createWebAudioContext === 'function') {
      audioContext = wxApi.createWebAudioContext() as unknown as SynthAudioContextLike;
    }
    return audioContext;
  };

  const getFallbackBgmPlayer = (): FallbackBgmPlayerLike | null => {
    if (!innerAudio) {
      if (typeof wxApi.createInnerAudioContext !== 'function') return null;
      try {
        innerAudio = wxApi.createInnerAudioContext({ useWebAudioImplement: false });
      } catch {
        try {
          innerAudio = wxApi.createInnerAudioContext();
        } catch {
          return null;
        }
      }
      if (!innerAudio) return null;
      innerAudio.loop = true;
      innerAudio.src = BGM_BED_WX_PATH;
    }
    return {
      play: () => {
        try {
          innerAudio?.play();
        } catch {
          // ignore
        }
      },
      stop: () => {
        try {
          innerAudio?.stop();
        } catch {
          // ignore
        }
      },
      setVolume: (volume: number) => {
        if (innerAudio) innerAudio.volume = Math.max(0, Math.min(1, volume));
      },
      dispose: () => {
        try {
          innerAudio?.stop();
          innerAudio?.destroy?.();
        } catch {
          // ignore
        }
        innerAudio = null;
      },
    };
  };

  const core = new ProceduralAudioCore({
    getContext,
    schedule: (fn, ms) => setTimeout(fn, ms) as unknown as number,
    cancelSchedule: (id) => clearTimeout(id),
    enableBgm: true,
    loadBgmBytes: () => readLocalAudioBytes(wxApi, BGM_BED_WX_PATH),
    getFallbackBgmPlayer,
  });

  const startBgm = core.startBgm.bind(core);
  const stopBgm = core.stopBgm.bind(core);
  const setBgmPaused = core.setBgmPaused.bind(core);
  const startTrackedBgm = (mode: BgmMode) => {
    startBgm(mode);
    desiredBgm = mode;
  };
  core.startBgm = (mode) => {
    if (mode === 'menu') desiredPaused = false;
    startTrackedBgm(mode);
  };
  core.stopBgm = (immediate = false) => {
    desiredBgm = null;
    desiredPaused = false;
    stopBgm(immediate);
  };
  core.setBgmPaused = (nextPaused: boolean) => {
    desiredPaused = nextPaused;
    setBgmPaused(nextPaused);
  };

  const rebuildIosContextIfNeeded = () => {
    if (audioContext && !rebuiltJustNow && isIos175PlusHighPerf(wxApi)) {
      core.resetContextForRebuild();
      audioContext = null;
      rebuiltJustNow = true;
    }
  };

  const lifecycle = attachAudioLifecycle(
    {
      unlock: () => {
        if (core.isMuted()) {
          rebuiltJustNow = false;
          return;
        }
        rebuildIosContextIfNeeded();
        core.unlock();
      },
      pause: () => {
        lifecyclePaused = true;
        rebuiltJustNow = false;
        stopBgm(true);
        try {
          swallowAudioPromise(audioContext?.suspend?.());
        } catch {
          // ignore
        }
      },
      resume: () => {
        if (core.isMuted()) {
          lifecyclePaused = false;
          rebuiltJustNow = false;
          return;
        }
        rebuildIosContextIfNeeded();
        if (!rebuiltJustNow) {
          try {
            swallowAudioPromise(audioContext?.resume?.());
          } catch {
            // ignore
          }
        }
        core.unlock();
        const bgmToResume = desiredBgm;
        if ((lifecyclePaused || rebuiltJustNow) && bgmToResume) {
          if (desiredPaused) setBgmPaused(true);
          startTrackedBgm(bgmToResume);
          if (desiredPaused) setBgmPaused(true);
        }
        lifecyclePaused = false;
        rebuiltJustNow = false;
      },
      shouldResume: () => !core.isMuted(),
    },
    wxApi as unknown as KitWxApi,
  );

  const dispose = core.dispose.bind(core);
  core.dispose = () => {
    lifecycle.destroy();
    desiredBgm = null;
    desiredPaused = false;
    audioContext = null;
    dispose();
  };
  return core;
}
