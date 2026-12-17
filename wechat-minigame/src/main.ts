/**
 * Thin Zero-DOM WeChat Mini-Game Adapter (<200 LOC).
 * Mounts the single unified Canvas shell (src/rush-shell/) with WeChat channel APIs,
 * OpenDataContext leaderboard/surpass bar, Rewarded Ad rescue,
 * PC keyboard + touch input, single-SOT PEP word pack, and strict CN release compliance.
 */

import { WORD_PROVIDER } from '../../services/wordService';
import { registerPlatformUiFont, type Canvas2DLike } from '../../src/canvas-kit/primitives';
import {
  ensureCharactersAtlasLoaded,
  setSpriteAtlasImage,
  setSpriteImageLoader,
  SpriteImageLike,
} from '../../src/game/characterSprites';
import { RushSimulation } from '../../src/game/simulation';
import { buildShellSharePayload, executeShareDuel, finalizeRunOutcome } from '../../src/rush-shell/runLifecycle';
import { RushShellController } from '../../src/rush-shell/state';
import * as gameplayScreen from '../../src/rush-shell/renderGameplay';
import * as gameOverScreen from '../../src/rush-shell/renderGameOver';
import { renderTuningModal } from '../../src/rush-shell/renderTuning';
import type { ShellPlatformAdapter, ShellViewport } from '../../src/rush-shell/types';
import {
  createWxStorage,
  getWx,
  getWxViewport,
  nowMs,
  vibrateLight,
  vibrateMedium,
} from './wx-api';
import { createWxAudio } from './wx-audio';
import { WxChannelManager } from './wx-channel';
import type { WxLaunchOptions } from './wx-env';
import { RuntimeErrorReporter, type WxApi as KitWxApi } from './wechat-kit/runtime/index.js';

const APP_TITLE = typeof __WX_APP_TITLE__ === 'string' && __WX_APP_TITLE__ ? __WX_APP_TITLE__ : '速算狂飙';
const REWARDED_AD_ID = typeof __WX_REWARDED_AD_ID__ === 'string' ? __WX_REWARDED_AD_ID__ : '';
const APP_VERSION = typeof __WX_APP_VERSION__ === 'string' && __WX_APP_VERSION__ ? __WX_APP_VERSION__ : '1.0.1';
const TELEMETRY_SAMPLE_RATE =
  typeof __WX_TELEMETRY_SAMPLE_RATE__ === 'number' ? __WX_TELEMETRY_SAMPLE_RATE__ : 0.15;

function toShellViewport(wxApi: ReturnType<typeof getWx>): ShellViewport {
  const vp = getWxViewport(wxApi);
  return { ...vp, isTouch: !vp.isDesktop };
}

export function bootWechatMiniGame(): { destroy: () => void } {
  const wxApi = getWx();
  const storage = createWxStorage(wxApi);
  const audio = createWxAudio(wxApi);
  const errorReporter = new RuntimeErrorReporter(wxApi as unknown as KitWxApi, { version: APP_VERSION });
  const channel = new WxChannelManager(wxApi, storage, APP_TITLE, REWARDED_AD_ID, TELEMETRY_SAMPLE_RATE);

  const canvas = wxApi.createCanvas();
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Failed to create 2D canvas context');

  // Register bundled Alimama ShuHeiTi subset (.ttf) via wx.loadFont once at boot
  if (typeof wxApi.loadFont === 'function') {
    try {
      registerPlatformUiFont(wxApi.loadFont('assets/alimama-shuheiti-ui.ttf'));
    } catch {
      // Fall back to system CJK sans if platform declines font registration
    }
  }

  // Register wx.createImage() loader for CC0 pixel atlas once (never storm per frame)
  setSpriteImageLoader((onReady, onError) => {
    const img = wxApi.createImage();
    img.onload = () => {
      const sprite = img as unknown as SpriteImageLike;
      setSpriteAtlasImage(sprite);
      onReady(sprite);
    };
    img.onerror = () => {
      onError?.();
    };
    img.src = 'assets/pixel-roster.png';
    return img as unknown as SpriteImageLike;
  });
  ensureCharactersAtlasLoaded();

  let vp = toShellViewport(wxApi);
  const syncCanvasSize = () => {
    vp = toShellViewport(wxApi);
    canvas.width = Math.round(vp.width * vp.dpr);
    canvas.height = Math.round(vp.height * vp.dpr);
  };
  syncCanvasSize();

  const platform: ShellPlatformAdapter = {
    platform: 'wechat',
    appTitle: () => APP_TITLE,
    allowLangToggle: false,
    initialLang: 'zh',
    storage,
    storageKeys: {
      bestMath: 'br_wx_best_math',
      bestWord: 'br_wx_best_word',
      avatar: 'br_wx_avatar',
      tuning: 'br_wx_tuning',
      wordTuning: 'br_wx_word_tuning',
      feelTuning: 'br_wx_feel_tuning',
      mistakesMath: 'br_wx_mistakes_math',
      mistakesWord: 'br_wx_mistakes_word',
      timedRunsMath: 'br_wx_timed_math',
      timedRunsWord: 'br_wx_timed_word',
      muted: 'br_wx_muted',
      lang: 'br_wx_lang',
    },
    audio,
    nowMs,
    telemetry: (event, params) => channel.trackEvent(event, params),
    ensureWordProvider: () => WORD_PROVIDER,
    getWordProviderSync: () => WORD_PROVIDER,
    // One game.js carries every screen & RushSimulation, so hand them over eagerly to keep run start synchronous.
    eagerRunScreens: {
      play: {
        renderGameplayView: gameplayScreen.renderGameplayView,
        renderGameOverModal: gameOverScreen.renderGameOverModal,
        RushSimulation,
        buildShellSharePayload,
        executeShareDuel,
        finalizeRunOutcome,
      },
    },
    vibrate: (level) => (level === 'light' ? vibrateLight(wxApi) : vibrateMedium(wxApi)),
    updateDefaultShare: (p) => channel.updateDefaultShare(p),
    shareRivalDuel: async (p) => {
      channel.shareRivalDuel(p);
      return 'shared';
    },
    renderTuningOverlay: renderTuningModal,
    canShowLeaderboard: true,
    openLeaderboard: (w, h, dpr, selfScore, shareTicket) => {
      channel.trackLeaderboardOpen();
      const shared = channel.getSharedCanvas();
      if (shared) {
        shared.width = Math.round(w * dpr);
        shared.height = Math.round(h * dpr);
      }
      channel.postOpenData({
        type: shareTicket ? 'group' : 'leaderboard',
        shareTicket,
        width: w,
        height: h,
        dpr,
        selfScore,
      });
    },
    closeLeaderboard: () => channel.postOpenData({ type: 'clear' }),
    requestSurpassBanner: (w, h, dpr, selfScore) => {
      const shared = channel.getSharedCanvas();
      if (!shared) return false;
      shared.width = Math.round(w * dpr);
      shared.height = Math.round(h * dpr);
      channel.postOpenData({ type: 'surpass', width: w, height: h, dpr, selfScore });
      return true;
    },
    getSharedOverlayCanvas: () => channel.getSharedCanvas(),
    publishCloudScore: (best, daily, issue, streak) =>
      channel.publishCloudScore(best, daily, issue, streak),
    canOfferRescueAd: () => channel.canOfferRescueAd(),
    showRescueRewardedAd: () => channel.showRescueRewardedAd(),
    shouldShowFavoritesHint: (runs) => channel.shouldShowAddToFavoritesHint(runs),
    markFavoritesHintShown: () => channel.markFavoritesHintShown(),
  };

  const shell = new RushShellController(platform, vp);

  const applyLaunch = (opts: WxLaunchOptions | undefined, openType: 'cold' | 'warm') => {
    channel.trackWxOpen(opts, openType);
    if (!opts) return;
    channel.trackChallengeLaunch(opts.query?.ch);
    shell.applyIncomingChallenge(opts.query?.ch, opts.shareTicket);
  };
  applyLaunch(wxApi.getLaunchOptionsSync?.(), 'cold');
  wxApi.onShow?.((res) => applyLaunch(res, 'warm'));
  wxApi.onHide?.(() => shell.pause());
  wxApi.onWindowResize?.(() => {
    syncCanvasSize();
    shell.setViewport(vp);
  });

  wxApi.onTouchStart((e) => {
    const pt = e.changedTouches[0] || e.touches[0];
    if (pt) shell.handlePointerDown(pt.clientX, pt.clientY, 'touch');
  });
  wxApi.onTouchMove((e) => {
    const pt = e.touches[0] || e.changedTouches[0];
    if (pt) shell.handlePointerMove(pt.clientX, pt.clientY, 'touch');
  });
  wxApi.onTouchEnd(() => shell.handlePointerUp());
  wxApi.onTouchCancel?.(() => shell.handlePointerUp());

  wxApi.onKeyDown?.((e) => shell.handleKeyDown(e.code || e.key || '', false));
  wxApi.onKeyUp?.((e) => shell.handleKeyUp(e.code || e.key || ''));

  let rafId = 0;
  let destroyed = false;
  const reportedLoopErrors = new Set<string>();
  const loop = (ts: number) => {
    if (destroyed) return;
    rafId = requestAnimationFrame(loop);
    try {
      shell.stepAndRender(ctx as unknown as Canvas2DLike, ts);
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (!reportedLoopErrors.has(msg)) {
        if (reportedLoopErrors.size >= 8) reportedLoopErrors.clear();
        reportedLoopErrors.add(msg);
        errorReporter.capture('error', err);
      }
    }
  };
  rafId = requestAnimationFrame(loop);

  return {
    destroy: () => {
      destroyed = true;
      cancelAnimationFrame(rafId);
      errorReporter.destroy();
      audio.dispose();
      channel.destroy();
    },
  };
}

bootWechatMiniGame();
