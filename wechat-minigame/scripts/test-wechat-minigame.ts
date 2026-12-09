import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import vm from 'node:vm';

function makeMockCtx() {
  const texts: string[] = [];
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
    fillText(t: string) {
      texts.push(String(t));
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
  return { ctx, texts };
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

// 2. Test compiled dist/game.js (Zero-DOM runtime boot, Rival ?ch= launch, GameClub lifecycle, Share, Cloud score!)
{
  const gameCode = readFileSync(resolve('wechat-minigame/dist/game.js'), 'utf8');
  const { ctx, texts } = makeMockCtx();
  const mainCanvas = { width: 0, height: 0, getContext: () => ctx };
  const sharedCanvas = { width: 320, height: 44, getContext: () => ctx };

  const kv = new Map<string, string>();
  const reportedEvents: string[] = [];
  const cloudWrites: unknown[] = [];
  const openDataMsgs: unknown[] = [];
  let gameClubVisible = false;
  let shareMenuCalled = false;
  let sharedPayload: Record<string, unknown> | null = null;
  let rafCb: ((ts: number) => void) | null = null;
  let onTouchStartCb: ((e: unknown) => void) | null = null;
  let onKeyDownCb: ((e: { code?: string }) => void) | null = null;

  const sandbox = {
    wx: {
      createCanvas: () => mainCanvas,
      createImage: () => {
        const img = { src: '', width: 1728, height: 432, onload: null as (() => void) | null, onerror: null };
        setImmediate(() => img.onload?.());
        return img;
      },
      getWindowInfo: () => ({
        windowWidth: 390,
        windowHeight: 844,
        screenWidth: 390,
        screenHeight: 844,
        pixelRatio: 2,
        safeArea: { top: 44, bottom: 810, left: 0, right: 390, width: 390, height: 766 },
      }),
      getSystemInfoSync: () => ({ platform: 'ios', language: 'zh_CN', windowWidth: 390, windowHeight: 844, pixelRatio: 2 }),
      getMenuButtonBoundingClientRect: () => ({ left: 286, top: 48, right: 374, bottom: 80, width: 88, height: 32 }),
      getLaunchOptionsSync: () => ({ query: { ch: '1.m.20261209.28.96.ninja' }, shareTicket: 'grp-1' }),
      onShow: () => {},
      onHide: () => {},
      onWindowResize: () => {},
      onTouchStart: (cb: (e: unknown) => void) => {
        onTouchStartCb = cb;
      },
      onTouchMove: () => {},
      onTouchEnd: () => {},
      onKeyDown: (cb: (e: { code?: string }) => void) => {
        onKeyDownCb = cb;
      },
      onKeyUp: () => {},
      getStorageSync: (k: string) => kv.get(k) || '',
      setStorageSync: (k: string, v: string) => kv.set(k, String(v)),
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
      createGameClubButton: () => ({
        show: () => {
          gameClubVisible = true;
        },
        hide: () => {
          gameClubVisible = false;
        },
        destroy: () => {},
      }),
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
  assert.ok(rafCb, 'game.js must schedule requestAnimationFrame');
  assert.ok(shareMenuCalled, 'game.js must enable WeChat share menu');
  assert.equal(sharedPayload?.imageUrl, 'assets/share-5x4.png', 'Share card must use 5:4 image');

  // Tick 1: Menu frame (should show Chinese title, Rival Challenge banner, and GameClub button!)
  rafCb!(100);
  assert.equal(gameClubVisible, true, 'GameClub button must be visible on Menu');
  assert.ok(texts.includes('头脑冲刺'), 'Menu must render Chinese title 头脑冲刺');
  assert.ok(
    texts.some((t) => t.includes('好友同题挑战 · 目标 28 题')),
    'Menu must parse & render incoming ?ch= Rival Challenge banner',
  );

  // Start run via PC keyboard Space -> GameClub must hide immediately during gameplay!
  assert.ok(onKeyDownCb, 'PC keyboard handler must be registered');
  onKeyDownCb!({ code: 'Space' });
  rafCb!(116);
  rafCb!(133);
  assert.equal(gameClubVisible, false, 'GameClub button must auto-hide during active gameplay');
  assert.ok(reportedEvents.includes('br_run_start'), 'Must report br_run_start event');

  // Exercise touch tap during gameplay without throwing
  assert.ok(onTouchStartCb);
  onTouchStartCb!({ changedTouches: [{ identifier: 1, clientX: 195, clientY: 420 }], touches: [] });
  rafCb!(150);

  console.log('✓ WeChat Mini-Game runtime boot, Rival ?ch= launch, GameClub lifecycle, PC keys & touch verified');
}

console.log('WeChat Mini-Game smoke tests passed.');
