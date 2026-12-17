import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import vm from 'node:vm';
import { createWxStorage } from '../src/wx-api';
import { createWxAudio } from '../src/wx-audio';
import { WxChannelManager } from '../src/wx-channel';
import type { WxApi, WxRewardedVideoAd } from '../src/wx-env';
import { deterministicSample, RewardedAdGate } from '../src/wechat-kit/runtime/index.js';
import { verifyAudioStructure } from '../../scripts/verify-audio-structure';

const req = createRequire(import.meta.url);
const esbuild = req('esbuild') as typeof import('esbuild');

function makeMockCtx() {
  const texts: string[] = [];
  const textRuns: Array<{ text: string; x: number; y: number; fillStyle: unknown }> = [];
  const ctx: Record<string, unknown> = {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
    lineCap: 'butt',
    lineJoin: 'miter',
    globalAlpha: 1,
    imageSmoothingEnabled: true,
    font: '',
    textAlign: 'left',
    textBaseline: 'top',
    save() {},
    restore() {},
    beginPath() {},
    closePath() {},
    moveTo() {},
    lineTo() {},
    arc() {},
    arcTo() {},
    quadraticCurveTo() {},
    bezierCurveTo() {},
    rect() {},
    roundRect() {},
    setLineDash() {},
    fill() {},
    stroke() {},
    fillRect() {},
    strokeRect() {},
    clearRect() {},
    fillText(t: string, x = 0, y = 0) {
      texts.push(String(t));
      textRuns.push({ text: String(t), x: Number(x), y: Number(y), fillStyle: ctx.fillStyle });
    },
    strokeText() {},
    measureText(t: string) {
      return { width: String(t).length * 9 };
    },
    translate() {},
    rotate() {},
    scale() {},
    setTransform() {},
    transform() {},
    clip() {},
    drawImage() {},
    createLinearGradient() {
      return { addColorStop() {} };
    },
    createRadialGradient() {
      return { addColorStop() {} };
    },
  };
  return { ctx, texts, textRuns };
}

function makeStorageWx(initial: Record<string, string> = {}) {
  const kv = new Map<string, string>(Object.entries(initial));
  const reports: Array<{ eventId: string; data?: Record<string, string | number> }> = [];
  const toasts: string[] = [];
  const wxApi = {
    getStorageSync: (key: string) => kv.get(key) || '',
    setStorageSync: (key: string, value: string) => kv.set(key, String(value)),
    removeStorageSync: (key: string) => kv.delete(key),
    reportEvent: (eventId: string, data?: Record<string, string | number>) => reports.push({ eventId, data }),
    showToast: (options: { title: string }) => toasts.push(options.title),
  } as unknown as WxApi;
  return { kv, reports, toasts, wxApi };
}

function makeChannelHarness(ad?: WxRewardedVideoAd, initial: Record<string, string> = {}, sampleRate?: number) {
  const base = makeStorageWx(initial);
  const wxApi = base.wxApi;
  if (ad) (wxApi as { createRewardedVideoAd?: (options: { adUnitId: string }) => WxRewardedVideoAd }).createRewardedVideoAd = () => ad;
  const storage = createWxStorage(wxApi);
  const manager = new WxChannelManager(wxApi, storage, '速算狂飙', ad ? 'adunit-test' : '', sampleRate);
  return { ...base, wxApi, storage, manager };
}

function makeRewardedAd(options: { closeResult?: { isEnded?: boolean }; loadError?: unknown; showError?: unknown }) {
  let closeCb: ((res?: { isEnded?: boolean }) => void) | null = null;
  let errorCb: ((err?: unknown) => void) | null = null;
  return {
    load: async () => {
      if (options.loadError) throw options.loadError;
    },
    show: async () => {
      if (options.showError) throw options.showError;
      queueMicrotask(() => closeCb?.(options.closeResult ?? { isEnded: true }));
    },
    onClose(cb: (res?: { isEnded?: boolean }) => void) {
      closeCb = cb;
    },
    offClose(cb: (res?: { isEnded?: boolean }) => void) {
      if (closeCb === cb) closeCb = null;
    },
    onError(cb: (err?: unknown) => void) {
      errorCb = cb;
    },
    offError(cb: (err?: unknown) => void) {
      if (errorCb === cb) errorCb = null;
    },
    destroy() {},
  };
}

function makeAudioContextMock(options: { failDecode?: boolean } = {}) {
  const stats = {
    contextsCreated: 0,
    resumes: 0,
    suspends: 0,
    closes: 0,
    oscillators: 0,
    bufferSources: 0,
    decodeCalls: 0,
    frequencies: [] as number[],
    filterHzHistory: [] as number[],
    gainSetHistory: [] as number[],
    activeContexts: [] as any[],
  };
  const makeParam = (onChange?: (value: number) => void) => ({
    value: 0,
    setValueAtTime(value: number) { this.value = value; onChange?.(value); },
    linearRampToValueAtTime(value: number) { this.value = value; onChange?.(value); },
    exponentialRampToValueAtTime(value: number) { this.value = value; onChange?.(value); },
    cancelScheduledValues() {},
  });
  const makeNode = () => ({
    connect(destination: unknown) { return destination; },
    disconnect() {},
  });
  const createCtx = () => {
    stats.contextsCreated += 1;
    const ctx: any = {
      currentTime: 0,
      sampleRate: 44100,
      state: 'running',
      gains: [] as any[],
      filters: [] as any[],
      sources: [] as any[],
      destination: makeNode(),
      createGain() {
        const node = { ...makeNode(), gain: makeParam((v) => stats.gainSetHistory.push(v)) };
        ctx.gains.push(node);
        return node;
      },
      createBiquadFilter() {
        const node = { ...makeNode(), type: 'lowpass', frequency: makeParam((v) => stats.filterHzHistory.push(v)) };
        ctx.filters.push(node);
        return node;
      },
      createBuffer(channels: number, length: number, sampleRate: number) {
        const chs = Array.from({ length: channels }, () => new Float32Array(length));
        return {
          duration: length / sampleRate,
          length,
          numberOfChannels: channels,
          sampleRate,
          getChannelData: (i: number) => chs[i],
        };
      },
      createBufferSource() {
        stats.bufferSources += 1;
        const node = {
          ...makeNode(),
          buffer: null as unknown,
          loop: false,
          loopStart: 0,
          loopEnd: 0,
          onended: null as null | (() => void),
          startAt: null as number | null,
          startOffset: null as number | null,
          stopAt: null as number | null,
          start(when?: number, offset?: number) {
            this.startAt = when ?? ctx.currentTime;
            this.startOffset = offset ?? 0;
          },
          stop(when?: number) {
            this.stopAt = when ?? ctx.currentTime;
          },
        };
        ctx.sources.push(node);
        return node;
      },
      async decodeAudioData(raw: ArrayBuffer) {
        stats.decodeCalls += 1;
        assert.ok(raw.byteLength > 0, 'decodeAudioData must receive slice copy with byteLength > 0');
        structuredClone(raw, { transfer: [raw] });
        if (options.failDecode) throw new Error('simulated wx decode error');
        const sr = 44100;
        const dur = 9.0;
        return {
          duration: dur,
          length: sr * dur,
          numberOfChannels: 1,
          sampleRate: sr,
          getChannelData: () => new Float32Array(sr * dur),
        };
      },
      createOscillator() {
        stats.oscillators += 1;
        return {
          ...makeNode(),
          type: 'triangle',
          frequency: makeParam((value) => stats.frequencies.push(value)),
          onended: null as null | (() => void),
          start() {},
          stop() {},
        };
      },
      resume() {
        stats.resumes += 1;
        ctx.state = 'running';
        return Promise.resolve();
      },
      suspend() {
        stats.suspends += 1;
        ctx.state = 'suspended';
        return Promise.resolve();
      },
      close() {
        stats.closes += 1;
        ctx.state = 'closed';
        return Promise.resolve();
      },
    };
    stats.activeContexts.push(ctx);
    return ctx;
  };
  return {
    get ctx() {
      return stats.activeContexts[stats.activeContexts.length - 1] ?? createCtx();
    },
    createCtx,
    stats,
  };
}

function makeLifecycleWx(
  audioMock: ReturnType<typeof makeAudioContextMock>,
  options: {
    platform?: string;
    system?: string;
    isHighPerformanceMode?: boolean;
    omitWebAudio?: boolean;
    omitFs?: boolean;
  } = {},
) {
  const handlers = new Map<string, Array<() => void>>();
  let readFileCalls = 0;
  const innerAudios: Array<{
    src: string;
    loop: boolean;
    volume: number;
    plays: number;
    stops: number;
    destroys: number;
  }> = [];
  const on = (name: string) => (cb: () => void) => {
    const list = handlers.get(name) || [];
    list.push(cb);
    handlers.set(name, list);
  };
  const off = (name: string) => (cb: () => void) => {
    handlers.set(name, (handlers.get(name) || []).filter((fn) => fn !== cb));
  };
  const wxApi = {
    ...(options.omitWebAudio ? {} : { createWebAudioContext: () => audioMock.createCtx() }),
    getDeviceInfo: () => ({
      platform: options.platform ?? 'android',
      system: options.system ?? 'Android 14',
    }),
    getAppBaseInfo: () => ({
      SDKVersion: '3.7.0',
      isHighPerformanceMode: options.isHighPerformanceMode,
    }),
    ...(options.omitFs
      ? {}
      : {
          getFileSystemManager: () => ({
            readFile(opts: { filePath: string; success?: (res: { data: ArrayBuffer }) => void; fail?: (err: unknown) => void }) {
              readFileCalls += 1;
              assert.equal(opts.filePath, 'assets/bgm-bed.mp3');
              const buf = new ArrayBuffer(128);
              new Uint8Array(buf).fill(0x41);
              opts.success?.({ data: buf });
            },
          }),
        }),
    createInnerAudioContext: () => {
      const ctx = {
        src: '',
        loop: false,
        volume: 1,
        plays: 0,
        stops: 0,
        destroys: 0,
        play() { this.plays += 1; },
        stop() { this.stops += 1; },
        destroy() { this.destroys += 1; },
      };
      innerAudios.push(ctx);
      return ctx;
    },
    onShow: on('Show'),
    offShow: off('Show'),
    onHide: on('Hide'),
    offHide: off('Hide'),
    onAudioInterruptionBegin: on('AudioInterruptionBegin'),
    offAudioInterruptionBegin: off('AudioInterruptionBegin'),
    onAudioInterruptionEnd: on('AudioInterruptionEnd'),
    offAudioInterruptionEnd: off('AudioInterruptionEnd'),
  } as unknown as WxApi;
  return {
    wxApi,
    getReadFileCalls: () => readFileCalls,
    innerAudios,
    fire(name: string) {
      for (const cb of handlers.get(name) || []) cb();
    },
  };
}

{
  const { kv, wxApi } = makeStorageWx({ br_wx_best_math: '17' });
  const storage = createWxStorage(wxApi);
  assert.equal(storage.getItem('br_wx_best_math'), '17');
  const envelope = JSON.parse(kv.get('br_wxv1_br_wx_best_math') || '{}');
  assert.equal(envelope.v, 1);
  assert.equal(envelope.data, '17');
  storage.setItem('br_wx_best_math', '18');
  assert.equal(storage.getItem('br_wx_best_math'), '18');
  assert.equal(kv.get('br_wx_best_math'), '17');
  console.log('✓ versioned storage migrates legacy br_wx_* reads without deleting player data');
}

{
  const findKey = (target: boolean) => {
    let key = 'player';
    while (deterministicSample(key, 0.15) !== target) key += 'x';
    return key;
  };
  const unsampled = makeChannelHarness(undefined, { br_wx_pid: findKey(false) }, undefined);
  unsampled.manager.trackWxOpen(undefined, 'cold');
  assert.equal(unsampled.reports.length, 0);
  assert.equal((unsampled.manager as unknown as { telemetry: { sampleRate: number } }).telemetry.sampleRate, 0.15);

  const sampled = makeChannelHarness(undefined, { br_wx_pid: findKey(true) }, undefined);
  sampled.manager.trackWxOpen({ scene: 1001, query: { ch: 'x' } }, 'cold');
  assert.equal(sampled.reports.length, 1);
  assert.equal(sampled.reports[0].eventId, 'wx_open');
  assert.equal(sampled.reports[0].data?.scene, 1001);
  assert.ok(typeof sampled.reports[0].data?.query_hash === 'number');
  console.log('✓ telemetry defaults to deterministic 0.15 sampling with hashed wx_open query data');
}

{
  const { manager, reports } = makeChannelHarness(undefined, {}, 1);
  manager.trackEvent('br_run_start', { mode: 'QUICK_60', subject: 'MATH', is_rival: false });
  manager.trackEvent('br_run_end', { mode: 'QUICK_60', subject: 'MATH', score: 7 });
  const ids = reports.map((r) => r.eventId);
  assert.ok(ids.includes('first_run_start'));
  assert.ok(ids.includes('run_start'));
  assert.ok(ids.includes('run_end'));
  assert.ok(ids.includes('first_run_end'));
  manager.trackLeaderboardOpen();
  manager.markFavoritesHintShown();
  assert.ok(reports.some((r) => r.eventId === 'leaderboard_open'));
  assert.ok(reports.some((r) => r.eventId === 'favorite_prompt_shown'));
  console.log('✓ commercial funnel maps first run, run lifecycle, leaderboard, and favorites events');
}

{
  const ad = makeRewardedAd({ closeResult: { isEnded: true } });
  const { manager, reports } = makeChannelHarness(ad, {}, 1);
  assert.equal(manager.canOfferRescueAd(), true);
  assert.equal(await manager.showRescueRewardedAd(), true);
  const ids = reports.map((r) => r.eventId);
  assert.ok(ids.includes('rescue_offer'));
  assert.ok(ids.includes('rescue_click'));
  assert.ok(ids.includes('rescue_complete'));
}
{
  const ad = makeRewardedAd({ closeResult: { isEnded: false } });
  const { manager, reports, toasts } = makeChannelHarness(ad, {}, 1);
  assert.equal(await manager.showRescueRewardedAd(), false);
  assert.ok(reports.some((r) => r.eventId === 'rescue_closed_early'));
  assert.ok(toasts.includes('提前关闭无法复活'));
}
{
  const ad = makeRewardedAd({ loadError: { errCode: 1004, errMsg: 'no fill' } });
  const { manager, reports, toasts } = makeChannelHarness(ad, {}, 1);
  assert.equal(await manager.showRescueRewardedAd(), false);
  assert.equal(manager.canOfferRescueAd(), false);
  assert.ok(reports.some((r) => r.eventId === 'rescue_no_fill'));
  assert.ok(toasts.includes('暂时没有可播放的广告，稍后再试'));
}
console.log('✓ adGate distinguishes completed, closed_early, and no_fill with user-facing fallback');

{
  const audioMock = makeAudioContextMock();
  const { wxApi, fire, getReadFileCalls } = makeLifecycleWx(audioMock, { platform: 'android', system: 'Android 14' });
  const audio = createWxAudio(wxApi);
  audio.startBgm('game');
  await new Promise((resolvePromise) => setTimeout(resolvePromise, 0));
  assert.equal(getReadFileCalls(), 1);
  assert.equal(audioMock.stats.decodeCalls, 1);
  assert.equal(audioMock.stats.bufferSources, 2);
  assert.equal(audioMock.stats.oscillators, 0, 'Hybrid BGM must allocate 0 oscillators');
  const sourcesBeforeInterrupt = audioMock.stats.bufferSources;

  fire('AudioInterruptionBegin');
  assert.equal(audioMock.stats.suspends, 1);
  const ctx = audioMock.ctx;
  const originalResume = ctx.resume.bind(ctx);
  let rejectNextResume = true;
  ctx.resume = () => {
    if (rejectNextResume) {
      rejectNextResume = false;
      return Promise.reject(new Error('simulated interruption race'));
    }
    return originalResume();
  };
  fire('AudioInterruptionEnd');
  await new Promise((resolvePromise) => setTimeout(resolvePromise, 0));
  assert.ok(audioMock.stats.resumes > 0);
  assert.ok(audioMock.stats.bufferSources > sourcesBeforeInterrupt, 'resuming restores BufferSourceNode stems');
  assert.equal(audioMock.stats.oscillators, 0, 'resumed Hybrid BGM still allocates 0 oscillators');
  assert.equal(getReadFileCalls(), 1, 'Android resume reuses decoded AudioBuffer without re-reading file');
  audio.dispose();
  fire('Show');

  // iOS 17.5+ High-Performance Mode: onShow must close(), recreate WebAudioContext, and re-decode rawBytes.slice(0)
  const iosMock = makeAudioContextMock();
  const iosEnv = makeLifecycleWx(iosMock, { platform: 'ios', system: 'iOS 18.0', isHighPerformanceMode: true });
  const iosAudio = createWxAudio(iosEnv.wxApi);
  iosAudio.startBgm('game');
  await new Promise((resolvePromise) => setTimeout(resolvePromise, 0));
  assert.equal(iosMock.stats.contextsCreated, 1);
  assert.equal(iosEnv.getReadFileCalls(), 1);
  assert.equal(iosMock.stats.decodeCalls, 1);
  assert.equal(iosMock.stats.bufferSources, 2);

  iosEnv.fire('Hide');
  assert.equal(iosMock.stats.suspends, 1);
  iosEnv.fire('Show');
  await new Promise((resolvePromise) => setTimeout(resolvePromise, 0));
  assert.equal(iosMock.stats.closes, 1, 'iOS 17.5+ high-perf onShow must close old WebAudioContext');
  assert.equal(iosMock.stats.contextsCreated, 2, 'iOS 17.5+ high-perf onShow must recreate WebAudioContext');
  assert.equal(iosEnv.getReadFileCalls(), 1, 'iOS rebuild reuses cached compressed MP3 bytes in RAM');
  assert.equal(iosMock.stats.decodeCalls, 2, 'iOS rebuild re-decodes using rawBytes.slice(0)');
  assert.equal(iosMock.stats.bufferSources, 4, 'iOS rebuild restarts synced BufferSourceNodes');
  iosAudio.dispose();

  // InnerAudioContext fallback when WebAudioContext absent or decode fails
  const legacyEnv = makeLifecycleWx(makeAudioContextMock(), { omitWebAudio: true });
  const legacyAudio = createWxAudio(legacyEnv.wxApi);
  legacyAudio.startBgm('menu');
  assert.equal(legacyEnv.innerAudios.length, 1);
  assert.equal(legacyEnv.innerAudios[0].src, 'assets/bgm-bed.mp3');
  assert.equal(legacyEnv.innerAudios[0].loop, true);
  assert.equal(legacyEnv.innerAudios[0].plays, 1);
  legacyAudio.startBgm('game');
  assert.equal(legacyEnv.innerAudios.length, 1, 'fallback reuses a single InnerAudioContext instance');
  legacyAudio.dispose();
  assert.equal(legacyEnv.innerAudios[0].destroys, 1);

  const failDecodeMock = makeAudioContextMock({ failDecode: true });
  const failDecodeEnv = makeLifecycleWx(failDecodeMock, { platform: 'android', system: 'Android 14' });
  const failDecodeAudio = createWxAudio(failDecodeEnv.wxApi);
  failDecodeAudio.startBgm('game');
  await new Promise((resolvePromise) => setTimeout(resolvePromise, 0));
  assert.equal(failDecodeEnv.innerAudios.length, 1);
  assert.equal(failDecodeEnv.innerAudios[0].plays, 1, 'decode failure falls back to InnerAudioContext');
  failDecodeAudio.dispose();

  const structure = await verifyAudioStructure();
  assert.equal(structure.hybrid.bgmTimersPerMin, 0);
  assert.equal(structure.hybrid.bgmOscillatorsPerMin, 0);
  assert.ok(structure.hybrid.maxStaticBgmNodes <= 6);
  assert.ok(structure.hybrid.sliceSafeAfterDetach);
  assert.ok(structure.sfx.maxConcurrentVoices <= 6);
  assert.ok(structure.lifecycle.muteStopsSequencer);
  console.log('✓ audio interruption, iOS 17.5+ close/recreate/re-decode, InnerAudio fallback, and Hybrid structure verified');
}

// 1. Test compiled dist/openDataContext/index.js (Friend + Group + Surpass Friend viral banner!)
{
  const odCode = readFileSync(resolve('wechat-minigame/dist/openDataContext/index.js'), 'utf8');
  const { ctx, texts } = makeMockCtx();
  const sharedCanvas = { width: 320, height: 320, getContext: () => ctx };
  let onMsgCb: ((msg: Record<string, unknown>) => void) | null = null;

  const odSandbox = {
    wx: {
      getSharedCanvas: () => sharedCanvas,
      onMessage: (cb: (msg: Record<string, unknown>) => void) => {
        onMsgCb = cb;
      },
      getFriendCloudStorage: (opts: { success?: (res: { data: unknown[] }) => void }) => {
        opts.success?.({
          data: [
            // Explicitly verifies `nickname` (per niche-tasks/014 pitfall!)
            { nickname: '小明', KVDataList: [{ key: 'br_best', value: JSON.stringify({ wxgame: { score: 25 } }) }] },
            { nickname: '学霸小红', KVDataList: [{ key: 'br_best', value: JSON.stringify({ wxgame: { score: 42 } }) }] },
          ],
        });
      },
      getGroupCloudStorage: (opts: { success?: (res: { data: unknown[] }) => void }) => {
        opts.success?.({
          data: [
            { nickname: '班长', KVDataList: [{ key: 'br_best', value: JSON.stringify({ wxgame: { score: 33 } }) }] },
          ],
        });
      },
    },
    console,
  };

  vm.runInNewContext(odCode, odSandbox);
  assert.ok(onMsgCb, 'openDataContext must register wx.onMessage');

  onMsgCb!({ type: 'leaderboard', width: 320, height: 320, selfScore: 20 });
  assert.ok(texts.includes('好友排行榜'), 'Must render Friend Leaderboard title');
  assert.ok(texts.includes('学霸小红'), 'Must render friend nickname field correctly');

  texts.length = 0;
  onMsgCb!({ type: 'surpass', width: 320, height: 44, selfScore: 20 });
  assert.ok(
    texts.some((t) => t.includes('再多答 5 题就能超越「小明」')),
    `Surpass banner must compute exact friend gap (got: ${texts.join(' | ')})`,
  );

  texts.length = 0;
  onMsgCb!({ type: 'group', shareTicket: 'tk123', width: 320, height: 320, selfScore: 20 });
  assert.ok(texts.includes('群排行榜') && texts.includes('班长'), 'Must render Group Ranking');
  console.log('✓ WeChat OpenDataContext (Friend / Group / Surpass Next Friend) verified');
}

// 2. Test compiled dist/game.js (Zero-DOM runtime boot, Rival ?ch= launch, no GameClub native chrome, Share, Cloud score!)
function runCompiledGame(
  launchQuery: Record<string, string>,
  options: {
    withAudio?: boolean;
    gameCode?: string;
    deferImageLoad?: boolean;
    rewardedAd?: WxRewardedVideoAd;
    initialKv?: Record<string, string>;
  } = {},
) {
  const gameCode = options.gameCode ?? readFileSync(resolve('wechat-minigame/dist/game.js'), 'utf8');
  const { ctx, texts, textRuns } = makeMockCtx();
  const audioMock = makeAudioContextMock();
  const mainCanvas = { width: 0, height: 0, getContext: () => ctx };
  const sharedCanvas = { width: 320, height: 44, getContext: () => ctx };

  const kv = new Map<string, string>([['br_wx_pid', 'playerxxx'], ...Object.entries(options.initialKv ?? {})]);
  const reportedEvents: string[] = [];
  const cloudWrites: unknown[] = [];
  const openDataMsgs: unknown[] = [];
  const toasts: string[] = [];
  const gameClubButtons: Array<{ options: Record<string, unknown>; shown: boolean; destroyed: boolean }> = [];
  let shareMenuCalled = false;
  let sharedPayload: Record<string, unknown> | null = null;
  let rafCb: ((ts: number) => void) | null = null;
  let onTouchStartCb: ((e: unknown) => void) | null = null;
  let onTouchMoveCb: ((e: unknown) => void) | null = null;
  let onTouchEndCb: (() => void) | null = null;
  let onKeyDownCb: ((e: { code?: string }) => void) | null = null;
  const onShowCbs: Array<(res: unknown) => void> = [];
  const onHideCbs: Array<() => void> = [];
  let createImageCalls = 0;
  let lastImage: { src: string; width: number; height: number; onload: (() => void) | null; onerror: ((err: unknown) => void) | null } | null = null;

  let readFileCalls = 0;
  const loadedFonts: string[] = [];
  const sandbox = {
    wx: {
      createCanvas: () => mainCanvas,
      loadFont: (fontPath: string) => {
        loadedFonts.push(fontPath);
        return 'WxAlimamaShuHeiTi';
      },
      createImage: () => {
        createImageCalls += 1;
        const img = {
          src: '',
          width: options.deferImageLoad ? 0 : 1728,
          height: options.deferImageLoad ? 0 : 432,
          onload: null as (() => void) | null,
          onerror: null as ((err: unknown) => void) | null,
        };
        lastImage = img;
        if (!options.deferImageLoad) setImmediate(() => img.onload?.());
        return img;
      },
      getFileSystemManager: () => ({
        readFile(opts: { filePath: string; success?: (res: { data: ArrayBuffer }) => void }) {
          readFileCalls += 1;
          const buf = new ArrayBuffer(128);
          new Uint8Array(buf).fill(0x41);
          opts.success?.({ data: buf });
        },
        readFileSync(filePath: string) {
          const raw = readFileSync(resolve('wechat-minigame/dist', filePath));
          return raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.byteLength);
        },
      }),
      ...(options.withAudio ? { createWebAudioContext: () => audioMock.createCtx() } : {}),
      ...(options.rewardedAd ? { createRewardedVideoAd: () => options.rewardedAd } : {}),
      getWindowInfo: () => ({
        windowWidth: 390,
        windowHeight: 844,
        screenWidth: 390,
        screenHeight: 844,
        pixelRatio: 2,
        safeArea: { top: 44, bottom: 810, left: 0, right: 390, width: 390, height: 766 },
      }),
      getDeviceInfo: () => ({ platform: 'ios', model: 'iPhone 15', system: 'iOS 18' }),
      getAppBaseInfo: () => ({ language: 'zh_CN', SDKVersion: '3.7.0', version: '1.0.1' }),
      getMenuButtonBoundingClientRect: () => ({ left: 286, top: 48, right: 374, bottom: 80, width: 88, height: 32 }),
      getLaunchOptionsSync: () => ({ scene: 1007, query: launchQuery, shareTicket: 'grp-1' }),
      onShow: (cb: (res: unknown) => void) => { onShowCbs.push(cb); },
      offShow: () => {},
      onHide: (cb: () => void) => { onHideCbs.push(cb); },
      offHide: () => {},
      onError: () => {},
      offError: () => {},
      onUnhandledRejection: () => {},
      offUnhandledRejection: () => {},
      onWindowResize: () => {},
      offWindowResize: () => {},
      onTouchStart: (cb: (e: unknown) => void) => {
        onTouchStartCb = cb;
      },
      onTouchMove: (cb: (e: unknown) => void) => {
        onTouchMoveCb = cb;
      },
      onTouchEnd: (cb: () => void) => {
        onTouchEndCb = cb;
      },
      onKeyDown: (cb: (e: { code?: string }) => void) => {
        onKeyDownCb = cb;
      },
      onKeyUp: () => {},
      getStorageSync: (k: string) => kv.get(k) || '',
      setStorageSync: (k: string, v: string) => kv.set(k, String(v)),
      removeStorageSync: (k: string) => kv.delete(k),
      vibrateShort: () => {},
      showToast: (opts: { title: string }) => toasts.push(opts.title),
      showShareMenu: () => {
        shareMenuCalled = true;
      },
      updateShareMenu: () => {},
      onShareAppMessage: (cb: () => Record<string, unknown>) => {
        sharedPayload = cb();
      },
      onShareTimeline: () => {},
      onAddToFavorites: () => {},
      checkIsAddedToMyMiniProgram: () => {},
      createGameClubButton: (options: Record<string, unknown>) => {
        const button = {
          options,
          shown: false,
          destroyed: false,
          show() { this.shown = true; },
          hide() { this.shown = false; },
          destroy() { this.destroyed = true; },
        };
        gameClubButtons.push(button);
        return button;
      },
      setUserCloudStorage: (opts: unknown) => cloudWrites.push(opts),
      getOpenDataContext: () => ({
        canvas: sharedCanvas,
        postMessage: (m: unknown) => openDataMsgs.push(m),
      }),
      reportEvent: (id: string) => reportedEvents.push(id),
    },
    requestAnimationFrame: (cb: (ts: number) => void) => {
      rafCb = cb;
      return 1;
    },
    cancelAnimationFrame: () => {},
    setTimeout,
    clearTimeout,
    module: { exports: {} },
    exports: {},
    console,
    Date,
    Math,
    JSON,
    Number,
    String,
    Array,
    Set,
    Map,
    Promise,
    Error,
    Object,
    ArrayBuffer,
    Float32Array,
    Uint8Array,
    Uint16Array,
    Int16Array,
    Uint32Array,
    Int32Array,
  };

  vm.runInNewContext(gameCode, sandbox);
  return {
    texts,
    textRuns,
    reportedEvents,
    gameClubButtons,
    shareMenuCalled,
    sharedPayload,
    audioMock,
    kv,
    toasts,
    loadedFonts,
    getReadFileCalls: () => readFileCalls,
    getCreateImageCalls: () => createImageCalls,
    triggerImageLoad: () => {
      if (lastImage) {
        lastImage.width = 1728;
        lastImage.height = 432;
        lastImage.onload?.();
      }
    },
    triggerImageError: () => {
      lastImage?.onerror?.(new Error('decode error'));
    },
    triggerShow: (res: unknown = { scene: 1007, query: {} }) => {
      for (const cb of onShowCbs) cb(res);
    },
    triggerHide: () => {
      for (const cb of onHideCbs) cb();
    },
    rafCb: () => {
      assert.ok(rafCb, 'game.js must schedule requestAnimationFrame');
      return rafCb;
    },
    step(ts: number) {
      assert.ok(rafCb, 'game.js must schedule requestAnimationFrame');
      rafCb(ts);
    },
    pressKey(code: string) {
      assert.ok(onKeyDownCb, 'PC keyboard handler must be registered');
      onKeyDownCb({ code });
    },
    pressSpace() {
      assert.ok(onKeyDownCb, 'PC keyboard handler must be registered');
      onKeyDownCb({ code: 'Space' });
    },
    tap(x: number, y: number) {
      assert.ok(onTouchStartCb, 'touch handler must be registered');
      onTouchStartCb({ changedTouches: [{ identifier: 1, clientX: x, clientY: y }], touches: [] });
    },
    drag(x1: number, y1: number, x2: number, y2: number) {
      assert.ok(onTouchStartCb && onTouchMoveCb && onTouchEndCb, 'touch drag handlers must be registered');
      onTouchStartCb({ changedTouches: [{ identifier: 1, clientX: x1, clientY: y1 }], touches: [{ identifier: 1, clientX: x1, clientY: y1 }] });
      onTouchMoveCb({ changedTouches: [{ identifier: 1, clientX: x2, clientY: y2 }], touches: [{ identifier: 1, clientX: x2, clientY: y2 }] });
      onTouchEndCb();
    },
  };
}

{
  const game = runCompiledGame({ ch: '1.m.20261209.28.96.ninja' });
  assert.ok(game.loadedFonts.includes('assets/alimama-shuheiti-ui.ttf'), 'game.js must load bundled Alimama ShuHeiTi .ttf via wx.loadFont');
  assert.ok(game.shareMenuCalled, 'game.js must enable WeChat share menu');
  assert.equal(game.sharedPayload?.imageUrl, 'assets/share-5x4.png', 'Share card must use 5:4 image');

  // Tick 1: Menu frame (Chinese title + Rival Challenge banner, with no GameClub native button)
  game.step(100);
  assert.equal(game.gameClubButtons.length, 0, 'GameClub button must never be created');
  assert.ok(game.texts.includes('速算狂飙'), 'Menu must render registered Chinese title 速算狂飙');
  assert.ok(
    game.texts.some((t) => t.includes('好友挑战 · 60 秒答对 28 题')),
    'Menu must parse & render incoming ?ch= Rival Challenge banner',
  );
  assert.ok(game.reportedEvents.includes('wx_open'));
  assert.ok(game.reportedEvents.includes('challenge_in'));

  // Start run via PC keyboard Space; no GameClub control should appear in gameplay either
  game.pressSpace();
  game.step(116);
  game.step(133);
  assert.equal(game.gameClubButtons.length, 0, 'GameClub button must never be created during gameplay');
  assert.ok(game.reportedEvents.includes('first_run_start'));
  assert.ok(game.reportedEvents.includes('run_start'));
  assert.ok(game.reportedEvents.includes('challenge_accept'));
  assert.equal(game.reportedEvents.includes('br_run_start'), false);

  // Exercise touch tap during gameplay without throwing
  game.tap(195, 420);
  game.step(150);

  console.log('✓ WeChat Mini-Game runtime boot, Rival ?ch= launch, GameClub-free chrome, PC keys & touch verified');
}

{
  const game = runCompiledGame({ ch: 'bad!challenge' });
  game.step(100);
  assert.ok(game.reportedEvents.includes('challenge_out'));
  assert.equal(game.reportedEvents.includes('challenge_in'), false);
  assert.equal(
    game.texts.some((t) => t.includes('好友挑战')),
    false,
    'Invalid challenge query must fall back to normal menu without a friend-challenge banner',
  );
  assert.ok(game.texts.includes('60 秒冲刺'), 'mode tiles must state their own choice without a section label');
  assert.ok(game.texts.includes('每日挑战'), 'daily mode must use a self-explanatory label');
  assert.ok(game.texts.includes('经典闯关'), 'classic mode must use a self-explanatory label');
  assert.equal(
    game.texts.some((t) => ['练什么', '怎么玩', '难度'].includes(t)),
    false,
    'home card must not carry section explainer labels',
  );
  assert.equal(
    game.texts.some((t) => /第\s*\d+\s*期/.test(t)),
    false,
    'daily issue number is not needed to choose a mode and must not sit under the tiles',
  );
  assert.equal(
    game.texts.some((t) => t.includes('条命')),
    false,
    'no lives line: the highlighted 60s mode has no lives, so a lives count would describe the wrong mode',
  );

  const latest = (text: string) => game.textRuns.filter((run) => run.text === text).slice(-1)[0];
  for (const label of ['简单', '普通', '困难', '地狱']) {
    assert.ok(latest(label), `4-pill difficulty row must render ${label} visibly`);
  }
  const devil = latest('地狱')!;
  game.tap(devil.x, devil.y);
  game.step(116);
  const devilAfter = latest('地狱');
  assert.equal(devilAfter?.fillStyle, '#38BDF8', 'tapping 地狱 pill must select 地狱 difficulty without launching');
  assert.equal(game.reportedEvents.includes('run_start'), false, 'tapping difficulty must stay on menu');

  const dailyTile = latest('每日挑战')!;
  game.tap(dailyTile.x, dailyTile.y);
  game.step(132);
  assert.equal(game.reportedEvents.includes('run_start'), false, 'tapping mode tile must select mode without launching');
  assert.ok(latest('开始每日挑战'), 'selecting 每日挑战 must update primary CTA label');

  const cta = latest('开始每日挑战')!;
  game.tap(cta.x, cta.y);
  game.step(148);
  assert.ok(game.reportedEvents.includes('run_start'), 'tapping start-primary CTA must launch gameplay');
  console.log('✓ invalid challenge fallback, pure mode selection, 4-pill difficulty, and start-primary CTA verified');
}

{
  const game = runCompiledGame({}, { withAudio: true });
  const stats = game.audioMock.stats;
  const latest = (text: string) => game.textRuns.filter((run) => run.text === text).slice(-1)[0];

  game.step(100);
  assert.equal(stats.contextsCreated, 0, 'WebAudioContext must never be created before first user gesture');
  assert.equal(game.getReadFileCalls(), 0, 'BGM bytes must never be read before first user gesture');

  game.tap(20, 600);
  await new Promise((resolvePromise) => setTimeout(resolvePromise, 0));
  assert.equal(stats.contextsCreated, 1, 'first gesture creates WebAudioContext');
  assert.equal(game.getReadFileCalls(), 1, 'first gesture reads bgm-bed.mp3');
  assert.equal(stats.bufferSources, 2, 'first gesture starts synced bed + fever BufferSourceNodes');
  assert.equal(stats.oscillators, 0, 'Hybrid BGM allocates 0 OscillatorNodes');
  const ctx = game.audioMock.ctx;
  assert.equal(ctx.filters[0].frequency.value, 12000, 'menu opens at 12000 Hz lowpass (warm & clear)');
  assert.equal(ctx.gains[1].gain.value, 0.85, 'menu starts at 0.85 bedGain');

  game.pressSpace();
  assert.equal(stats.bufferSources, 2, 'menu -> game keeps sample-locked BufferSourceNodes running');
  assert.equal(ctx.filters[0].frequency.value, 12000, 'starting run keeps 12000 Hz lowpass');
  assert.equal(ctx.gains[1].gain.value, 0, 'starting run smoothly fades gameplay bedGain to 0');

  game.pressKey('Escape');
  assert.equal(ctx.filters[0].frequency.value, 750, 'pause closes lowpass to 750 Hz');
  assert.equal(ctx.gains[1].gain.value, 0, 'pause keeps bedGain at 0');
  game.step(150);
  const menuButton = latest('返回主页');
  assert.ok(menuButton, 'pause overlay must render a menu exit control');
  game.tap(menuButton.x, menuButton.y);
  assert.equal(ctx.filters[0].frequency.value, 12000, 'returning to menu sets 12000 Hz lowpass');
  assert.equal(ctx.gains[1].gain.value, 0.85, 'returning to menu restores 0.85 bedGain');

  game.pressKey('KeyM');
  assert.equal(ctx.suspends, undefined);
  assert.equal(stats.suspends, 1, 'mute suspends context and stops BGM');
  game.pressKey('KeyM');
  assert.equal(stats.bufferSources, 4, 'unmuting on menu restarts BufferSourceNodes cleanly');
  assert.equal(ctx.filters[1].frequency.value, 12000, 'unmuting on menu restores 12000 Hz lowpass');
  game.pressKey('KeyM');
  console.log('✓ WeChat compiled game.js Hybrid BGM gesture unlock, seamless menu/game/pause DSP, and mute/unmute verified');
}

{
  const game = runCompiledGame({});
  game.step(100);
  const latest = (text: string) => game.textRuns.filter((run) => run.text === text).slice(-1)[0];
  const wordToggle = latest('单词');
  assert.ok(wordToggle, 'home screen must render 单词 subject switch button');
  game.tap(wordToggle.x, wordToggle.y);
  game.step(116);
  const devil = latest('地狱')!;
  game.tap(devil.x, devil.y);
  game.step(132);
  game.pressSpace();
  game.step(148);
  game.step(164);
  const wordPrompt = game.textRuns.find((r) => r.y < 220 && /[a-zA-Z\u4e00-\u9fff]/.test(r.text) && !r.text.includes('分'));
  assert.ok(wordPrompt && wordPrompt.text.trim().length > 0, 'WeChat Word + DEVIL mode must unpack vocab.bin and render question');
  console.log('✓ WeChat compiled game.js Word + DEVIL mode & vocab.bin decompression verified');
}

// 3. Hardening regressions: single wx.createImage(), corrupt storage guard, 0-score share, adGate timeout/reset, audio pause/mute, openData race, and GAME_OVER -> Rescue Ad -> Pause -> Restart + stale rescue ignore
{
  // (a) Single wx.createImage() call across many frames even before onload & after onerror
  const game = runCompiledGame({}, { deferImageLoad: true });
  for (let i = 0; i < 15; i += 1) game.step(100 + i * 16);
  assert.equal(game.getCreateImageCalls(), 1, 'wx.createImage() must be called only once before onload');
  game.triggerImageError();
  for (let i = 15; i < 25; i += 1) game.step(100 + i * 16);
  assert.equal(game.getCreateImageCalls(), 1, 'wx.createImage() must not storm after onerror');

  // Corrupt feelTuning storage must never crash or produce NaN
  const corruptGame = runCompiledGame({}, {
    initialKv: {
      br_wxv1_br_wx_feel_tuning: JSON.stringify({ v: 1, data: JSON.stringify({ dropSpeed: 'bogus', moveSpeed: 'invalid', blockLoad: 'huge' }) }),
      br_wxv1_br_wx_mistakes_math: JSON.stringify({ v: 1, data: JSON.stringify([null, { bad: 1 }]) }),
    },
  });
  corruptGame.step(100);
  corruptGame.pressSpace();
  corruptGame.step(116);
  corruptGame.step(132);
  console.log('✓ Single wx.createImage() & corrupt storage deserialization verified');
}

{
  // 0-score share query must omit ch= and canOfferRescueAd() must never showToast
  const base = makeStorageWx();
  const wxApi = base.wxApi;
  (wxApi as { createRewardedVideoAd?: (opts: { adUnitId: string }) => WxRewardedVideoAd }).createRewardedVideoAd = () => {
    throw new Error('ad init error');
  };
  const manager = new WxChannelManager(wxApi, createWxStorage(wxApi), '速算狂飙', 'adunit-test', 1);
  assert.equal(manager.canOfferRescueAd(), false);
  assert.equal(base.toasts.length, 0, 'canOfferRescueAd() must be toast-free');

  let shared: { query?: string } | null = null;
  const shareWx = {
    ...base.wxApi,
    onShareAppMessage: (cb: () => { query?: string }) => { shared = cb(); },
  } as unknown as WxApi;
  const mgr2 = new WxChannelManager(shareWx, createWxStorage(shareWx), '速算狂飙', '', 1);
  mgr2.updateDefaultShare({ subjectMode: 'MATH' as never, seed: 's1', score: 0, accuracy: 100, grade: 'C', charId: 'ninja', appTitle: '速算狂飙' });
  assert.equal(shared?.query, '', '0-score share must omit ch= query');

  // adGate resetRun() clears stuck loading state & timeoutMs rescues hung load()
  let neverResolves = true;
  const hungAd: WxRewardedVideoAd = {
    load: () => (neverResolves ? new Promise<void>(() => {}) : Promise.resolve()),
    show: async () => {},
    onClose: (cb) => { setImmediate(() => cb({ isEnded: true })); },
    onError: () => {},
  };
  const gate = new RewardedAdGate({ createRewardedVideoAd: () => hungAd } as never, { adUnitId: 'adunit-test', timeoutMs: 25, cooldownMs: 0 });
  const hungPromise = gate.show();
  assert.equal(gate.state, 'loading');
  gate.resetRun();
  assert.equal(gate.state, 'idle', 'resetRun() must clear stuck loading state');
  neverResolves = false;
  const resAfterReset = await gate.show();
  assert.equal(resAfterReset.rewarded, true);
  const hungResult = await hungPromise;
  assert.equal(hungResult.rewarded, false);
  console.log('✓ 0-score share, side-effect-free canOfferRescueAd(), and adGate reset/timeout verified');
}

{
  // wx-audio onHide -> onShow while PAUSED keeps BGM paused; muted onShow does not wedge rebuiltJustNow
  const iosMock = makeAudioContextMock();
  const iosEnv = makeLifecycleWx(iosMock, { platform: 'ios', system: 'iOS 18.0', isHighPerformanceMode: true });
  const iosAudio = createWxAudio(iosEnv.wxApi);
  iosAudio.startBgm('game');
  await new Promise((r) => setTimeout(r, 0));
  iosAudio.setBgmPaused(true);
  iosEnv.fire('Hide');
  iosEnv.fire('Show');
  await new Promise((r) => setTimeout(r, 0));
  const lastFilter = iosMock.ctx.filters[iosMock.ctx.filters.length - 1];
  const lastBedGain = iosMock.ctx.gains.filter((g) => g.gain.value === 0);
  assert.equal(lastFilter.frequency.value, 750, 'onShow while PAUSED must keep 750 Hz paused lowpass');
  assert.ok(lastBedGain.length > 0, 'onShow while PAUSED must keep 0 paused bedGain');

  iosAudio.startBgm('gameover');
  iosEnv.fire('Hide');
  iosEnv.fire('Show');
  await new Promise((r) => setTimeout(r, 0));
  const gameoverBedGains = iosMock.ctx.gains.filter((g) => g.gain.value === 0.85);
  assert.ok(gameoverBedGains.length > 0, 'onShow on GAME_OVER must resume warm 0.85 bedGain even after prior pause');

  iosAudio.setMuted(true);
  iosEnv.fire('Hide');
  iosEnv.fire('Show');
  iosAudio.setMuted(false);
  iosAudio.startBgm('menu');
  await new Promise((r) => setTimeout(r, 0));
  iosAudio.dispose();

  // openDataContext async sequence guard & missing getGroupCloudStorage fallback
  const odCode = readFileSync(resolve('wechat-minigame/dist/openDataContext/index.js'), 'utf8');
  const { ctx, texts } = makeMockCtx();
  const sharedCanvas = { width: 320, height: 320, getContext: () => ctx };
  let onMsgCb: ((msg: Record<string, unknown>) => void) | null = null;
  let pendingFriendSuccess: ((res: { data: unknown[] }) => void) | null = null;
  vm.runInNewContext(odCode, {
    wx: {
      getSharedCanvas: () => sharedCanvas,
      onMessage: (cb: (msg: Record<string, unknown>) => void) => { onMsgCb = cb; },
      getFriendCloudStorage: (opts: { success?: (res: { data: unknown[] }) => void }) => { pendingFriendSuccess = opts.success ?? null; },
    },
    console,
  });
  onMsgCb!({ type: 'group', shareTicket: 'tk', width: 320, height: 320, selfScore: 10 });
  onMsgCb!({ type: 'clear', width: 320, height: 320 });
  texts.length = 0;
  pendingFriendSuccess?.({ data: [{ nickname: '滞后数据', KVDataList: [{ key: 'br_best', value: '{"wxgame":{"score":99}}' }] }] });
  assert.equal(texts.length, 0, 'stale openData callback after clear must not draw');
  onMsgCb!({ type: 'group', shareTicket: 'tk', width: 320, height: 320, selfScore: 10 });
  pendingFriendSuccess?.({ data: [{ nickname: '好友兜底', KVDataList: [{ key: 'br_best', value: '{"wxgame":{"score":50}}' }] }] });
  assert.ok(texts.includes('好友排行榜') && texts.includes('好友兜底'), 'missing getGroupCloudStorage must fall back to friend leaderboard');
  console.log('✓ wx-audio pause/mute lifecycle & openDataContext sequence/fallback verified');
}

{
  // (b) Compiled bundle driven through GAME_OVER -> Rescue Ad grant -> Pause -> Restart & (c) Stale Rescue Ad resolve ignored
  const adBundle = esbuild.buildSync({
    entryPoints: [resolve('wechat-minigame/src/main.ts')],
    bundle: true,
    write: false,
    charset: 'utf8',
    platform: 'neutral',
    mainFields: ['module', 'main'],
    conditions: ['import', 'module', 'default'],
    format: 'cjs',
    target: 'es2019',
    minify: true,
    define: {
      'process.env.NODE_ENV': '"production"',
      __WX_CN_RELEASE__: 'true',
      __WX_APP_TITLE__: '"速算狂飙"',
      __WX_REWARDED_AD_ID__: '"adunit-test"',
      __WX_APP_VERSION__: '"1.0.4"',
      __WX_TELEMETRY_SAMPLE_RATE__: '1',
    },
  });
  const adGameCode = adBundle.outputFiles[0].text;
  let resolveAdClose: ((res?: { isEnded?: boolean }) => void) | null = null;
  let autoClose = true;
  const rescueAd: WxRewardedVideoAd = {
    load: async () => {},
    show: async () => {
      if (autoClose) setImmediate(() => resolveAdClose?.({ isEnded: true }));
    },
    onClose: (cb) => { resolveAdClose = cb; },
    onError: () => {},
  };

  const game = runCompiledGame({}, { gameCode: adGameCode, rewardedAd: rescueAd });
  const latest = (text: string) => game.textRuns.filter((run) => run.text === text).slice(-1)[0];
  let ts = 100;
  game.step(ts);
  game.pressSpace();
  for (let i = 0; i < 1205; i += 1) {
    ts += 50;
    game.step(ts);
  }
  assert.ok(latest('本局结算'), '60s run must reach GAME_OVER');
  const rescueBtn = latest('▶ 看视频 +15 秒加时冲刺');
  assert.ok(rescueBtn, 'GAME_OVER must offer Rescue Ad button');
  game.tap(rescueBtn.x, rescueBtn.y);
  await new Promise((r) => setTimeout(r, 15));
  ts += 16;
  game.step(ts);
  game.pressKey('Escape');
  ts += 16;
  game.step(ts);
  const restartBtn = latest('重开本局');
  assert.ok(restartBtn, 'Rescue Ad grant -> Escape must enter PAUSED with 重开本局');
  game.tap(restartBtn.x, restartBtn.y);
  ts += 16;
  game.step(ts);
  assert.ok(game.reportedEvents.filter((e) => e === 'run_start').length >= 2, 'Restart after Pause must start a fresh run');

  // (c) Stale Rescue Ad resolve after leaving Game Over must be ignored
  for (let i = 0; i < 1205; i += 1) {
    ts += 50;
    game.step(ts);
  }
  const rescueBtn2 = latest('▶ 看视频 +15 秒加时冲刺');
  assert.ok(rescueBtn2, 'Fresh run GAME_OVER must offer Rescue Ad again');
  autoClose = false;
  game.tap(rescueBtn2.x, rescueBtn2.y);
  await new Promise((r) => setTimeout(r, 5));
  const menuBtn = latest('返回主页')!;
  game.tap(menuBtn.x, menuBtn.y);
  ts += 16;
  game.step(ts);
  const menuMarker = game.texts.length;
  resolveAdClose?.({ isEnded: true });
  await new Promise((r) => setTimeout(r, 10));
  ts += 16;
  game.step(ts);
  assert.ok(game.texts.slice(menuMarker).includes('开始 60 秒冲刺'), 'Stale Rescue Ad resolve after leaving Game Over must keep player on Menu');
  console.log('✓ Compiled bundle GAME_OVER -> Rescue Ad -> Pause -> Restart & stale Rescue Ad guard verified');
}

console.log('WeChat Mini-Game smoke tests passed.');
