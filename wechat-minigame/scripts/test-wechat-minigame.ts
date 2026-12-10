import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import vm from 'node:vm';
import { createWxStorage } from '../src/wx-api';
import { createWxAudio } from '../src/wx-audio';
import { WxChannelManager } from '../src/wx-channel';
import type { WxApi, WxRewardedVideoAd } from '../src/wx-env';
import { deterministicSample } from '../src/wechat-kit/runtime/index.js';
import { verifyAudioStructure } from '../../scripts/verify-audio-structure';

function makeMockCtx() {
  const texts: string[] = [];
  const textRuns: Array<{ text: string; x: number; y: number; fillStyle: unknown }> = [];
  const ctx: Record<string, unknown> = {
    fillStyle: '',
    strokeStyle: '',
    lineWidth: 1,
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

function makeAudioContextMock() {
  const stats = { resumes: 0, suspends: 0, oscillators: 0, frequencies: [] as number[] };
  const makeParam = (onSet?: (value: number) => void) => ({
    value: 0,
    setValueAtTime(value: number) { this.value = value; onSet?.(value); },
    linearRampToValueAtTime(value: number) { this.value = value; },
    exponentialRampToValueAtTime(value: number) { this.value = value; },
    cancelScheduledValues() {},
  });
  const makeNode = () => ({
    connect(destination: unknown) { return destination; },
    disconnect() {},
  });
  const ctx = {
    currentTime: 0,
    state: 'running',
    destination: makeNode(),
    createGain() {
      return { ...makeNode(), gain: makeParam() };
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
      ctx.state = 'closed';
      return Promise.resolve();
    },
  };
  return { ctx, stats };
}

function makeLifecycleWx(audioContext: unknown) {
  const handlers = new Map<string, Array<() => void>>();
  const on = (name: string) => (cb: () => void) => {
    const list = handlers.get(name) || [];
    list.push(cb);
    handlers.set(name, list);
  };
  const off = (name: string) => (cb: () => void) => {
    handlers.set(name, (handlers.get(name) || []).filter((fn) => fn !== cb));
  };
  const wxApi = {
    createWebAudioContext: () => audioContext,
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
  const { wxApi, fire } = makeLifecycleWx(audioMock.ctx);
  const audio = createWxAudio(wxApi);
  audio.startBgm('game');
  const oscillatorsBeforeInterrupt = audioMock.stats.oscillators;
  assert.ok(oscillatorsBeforeInterrupt > 0);
  fire('AudioInterruptionBegin');
  assert.equal(audioMock.stats.suspends, 1);
  const originalResume = audioMock.ctx.resume.bind(audioMock.ctx);
  let rejectNextResume = true;
  audioMock.ctx.resume = () => {
    if (rejectNextResume) {
      rejectNextResume = false;
      return Promise.reject(new Error('simulated interruption race'));
    }
    return originalResume();
  };
  fire('AudioInterruptionEnd');
  await new Promise((resolvePromise) => setTimeout(resolvePromise, 0));
  assert.ok(audioMock.stats.resumes > 0);
  assert.ok(audioMock.stats.oscillators > oscillatorsBeforeInterrupt);
  const oscillatorsAfterFirstRecovery = audioMock.stats.oscillators;
  fire('AudioInterruptionBegin');
  fire('AudioInterruptionEnd');
  assert.ok(audioMock.stats.oscillators > oscillatorsAfterFirstRecovery);
  audio.dispose();
  fire('Show');

  const structure = verifyAudioStructure();
  assert.ok(structure.game.layerCounts.pad > 0);
  assert.ok(structure.game.layerCounts.bass > 0);
  assert.ok(structure.game.layerCounts.lead > 0);
  assert.equal(structure.game.maxPendingTimers, 1);
  assert.ok(structure.lifecycle.muteStopsSequencer);
  console.log('✓ audio interruption lifecycle suspends, unlocks, resumes, and restores layered bounded BGM');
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
function runCompiledGame(launchQuery: Record<string, string>, options: { withAudio?: boolean } = {}) {
  const gameCode = readFileSync(resolve('wechat-minigame/dist/game.js'), 'utf8');
  const { ctx, texts, textRuns } = makeMockCtx();
  const audioMock = makeAudioContextMock();
  const mainCanvas = { width: 0, height: 0, getContext: () => ctx };
  const sharedCanvas = { width: 320, height: 44, getContext: () => ctx };

  const kv = new Map<string, string>([['br_wx_pid', 'playerxxx']]);
  const reportedEvents: string[] = [];
  const cloudWrites: unknown[] = [];
  const openDataMsgs: unknown[] = [];
  const gameClubButtons: Array<{ options: Record<string, unknown>; shown: boolean; destroyed: boolean }> = [];
  let shareMenuCalled = false;
  let sharedPayload: Record<string, unknown> | null = null;
  let rafCb: ((ts: number) => void) | null = null;
  let onTouchStartCb: ((e: unknown) => void) | null = null;
  let onTouchMoveCb: ((e: unknown) => void) | null = null;
  let onTouchEndCb: (() => void) | null = null;
  let onKeyDownCb: ((e: { code?: string }) => void) | null = null;

  const sandbox = {
    wx: {
      createCanvas: () => mainCanvas,
      createImage: () => {
        const img = { src: '', width: 1728, height: 432, onload: null as (() => void) | null, onerror: null };
        setImmediate(() => img.onload?.());
        return img;
      },
      ...(options.withAudio ? { createWebAudioContext: () => audioMock.ctx } : {}),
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
      onShow: () => {},
      offShow: () => {},
      onHide: () => {},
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
  const normal = latest('普通');
  assert.ok(normal, 'difficulty roller must render the active label');
  assert.ok(latest('困难'), 'neighbour difficulties stay visible');
  assert.equal(latest('地狱'), undefined, 'a difficulty the clip would cut is not drawn at all');
  assert.ok(game.texts.includes('›'), 'roller must signal that one more difficulty sits to the right');
  game.drag(normal.x, normal.y, normal.x - 150, normal.y);
  game.step(116);
  const devilAfter = latest('地狱');
  assert.equal(devilAfter?.fillStyle, '#38BDF8', 'touch dragging must move difficulty to 地狱');
  assert.equal(
    game.texts.some((t) => t.includes('条命')),
    false,
    'no lives line to follow the selection',
  );
  console.log('✓ invalid challenge fallback, self-explanatory menu copy, and touch-drag roller difficulty verified');
}

{
  const game = runCompiledGame({}, { withAudio: true });
  const frequencies = game.audioMock.stats.frequencies;
  const closeTo = (actual: number | undefined, expected: number) =>
    actual !== undefined && Math.abs(actual - expected) < 0.01;
  const menuPadHz = 261.6255653005986;
  const gamePadHz = 220;
  const latest = (text: string) => game.textRuns.filter((run) => run.text === text).slice(-1)[0];

  game.step(100);
  assert.equal(frequencies.length, 0, 'menu BGM must never autoplay before a user gesture');

  game.tap(20, 600);
  assert.ok(frequencies.length > 0, 'first menu gesture must unlock and start menu BGM');
  assert.ok(closeTo(frequencies[0], menuPadHz), 'first gesture must start the menu BGM recipe');

  const menuNoteCount = frequencies.length;
  game.pressSpace();
  assert.ok(frequencies.length > menuNoteCount, 'starting a run must switch BGM');
  assert.ok(closeTo(frequencies[menuNoteCount], gamePadHz), 'starting a run must switch to the game BGM recipe');

  game.pressKey('Escape');
  game.step(150);
  const menuButton = latest('返回主页');
  assert.ok(menuButton, 'pause overlay must render a menu exit control');
  const gameNoteCount = frequencies.length;
  game.tap(menuButton.x, menuButton.y);
  assert.ok(frequencies.length > gameNoteCount, 'returning to menu must restart music');
  assert.ok(closeTo(frequencies[gameNoteCount], menuPadHz), 'returning to menu must switch back to the menu BGM recipe');

  game.pressKey('KeyM');
  const mutedNoteCount = frequencies.length;
  game.pressKey('KeyM');
  assert.ok(frequencies.length > mutedNoteCount, 'unmuting on menu must resume music');
  assert.ok(closeTo(frequencies[mutedNoteCount], menuPadHz), 'unmuting on menu must resume the menu BGM recipe');
  game.pressKey('KeyM');
  console.log('✓ menu BGM starts only after gesture, switches menu/game, and resumes correctly after unmute');
}

console.log('WeChat Mini-Game smoke tests passed.');
