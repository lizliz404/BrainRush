// Entry: owns the single screen canvas, DPR sizing, safe-area insets,
// lifecycle/scene switching, pointer routing and the shared best-score cloud
// archive. Feed (scenes/feed.js) loads synchronously for first paint; the
// detail scene (scenes/detail.js, declared in openplay.json) is imported on
// first entry so a detail cold start loads it independently.

import { DyAudio, getTheme, initPlatformAssets } from './shared.js';
import { createFeedScene } from './scenes/feed.js';
import { createBestScore } from './cloud-progress.js';
import { pointerToCanvasUV } from './pointer-coordinates.js';

// Capture the first-frame-ready callback synchronously, before any async work
// (skill rule: 首屏画好且点按可用后调用 exactly once).
// Keep the literal `dy.deferFeedReady()` call for CLI 1.3.1 readiness scan.
const feedReady = dy.deferFeedReady();
let readySent = false;
function sendReady() {
  if (readySent || typeof feedReady !== 'function') return;
  readySent = true;
  try {
    feedReady();
  } catch {}
}

const canvas = document.querySelector('#game');
const ctx = canvas.getContext('2d');

let W = 0;
let H = 0;
let dpr = 1;
let currentName = 'feed';
function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth || canvas.clientWidth || 390;
  H = window.innerHeight || canvas.clientHeight || 844;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
}

// --- Safe area -> sim chrome insets + symmetric bands -------------------
let safeSnapshot = null;
if (typeof dy !== 'undefined' && typeof dy.watchSafeArea === 'function') {
  try {
    dy.watchSafeArea((snap) => {
      safeSnapshot = snap;
    });
  } catch {}
}

// Host rects are logical px of the current viewport; scale if the host reports
// a wider coordinate space.
function safeScale(area) {
  return area && area.right > W + 2 && area.right > 0 ? W / area.right : 1;
}

/**
 * Host safe frame (logical px). Feeds/Details use the container contract's
 * symmetric fallback when no snapshot has arrived yet, so the very first frame
 * never draws under the top nav or bottom author bar.
 */
function safeFrame() {
  const area = safeSnapshot && safeSnapshot.safeArea;
  if (area && W && H) {
    const scale = safeScale(area);
    const left = Math.max(0, area.left * scale);
    const top = Math.max(0, area.top * scale);
    const right = Math.min(W, area.right * scale);
    const bottom = Math.min(H, area.bottom * scale);
    if (right - left >= W * 0.4 && bottom - top >= H * 0.3) {
      return { left, top, right, bottom };
    }
  }
  const isDetail = currentName === 'detail';
  return {
    left: W * (isDetail ? 0.12 : 0.2),
    top: H * 0.15,
    right: W * (isDetail ? 0.88 : 0.8),
    bottom: H * (isDetail ? 0.9 : 0.75),
  };
}

/**
 * Chrome insets for the shared arena band contract. `contentBottom` optionally
 * shortens the playable column (Feed reserves its bottom band for the custom
 * detail-entry button). Right-side interaction columns are handled per element
 * via symmetricBand(), never by collapsing the whole safe rect.
 */
function currentInsets(contentBottom) {
  if (!W || !H) {
    return { safeTop: 12, safeBottom: 12, capsuleBottom: 56, safeLeft: 0, safeRight: 0 };
  }
  const frame = safeFrame();
  const bottomBound = Math.min(frame.bottom, contentBottom == null ? frame.bottom : contentBottom);
  return {
    safeTop: Math.max(0, Math.round(frame.top)),
    safeBottom: Math.max(0, Math.round(H - bottomBound)),
    capsuleBottom: Math.max(0, Math.round(frame.top)),
    safeLeft: Math.max(0, Math.round(frame.left)),
    safeRight: Math.max(0, Math.round(W - frame.right)),
  };
}

/** Centered symmetric band inside the safe frame, excluding avoidAreas overlapping [yTop, yBottom]. */
function symmetricBand(yTop, yBottom, gap = 8) {
  const frame = safeFrame();
  const cx = frame.left + (frame.right - frame.left) / 2;
  let sL = frame.left;
  let sR = frame.right;
  const area = safeSnapshot && safeSnapshot.safeArea;
  const scale = safeScale(area);
  const avoids = Array.isArray(safeSnapshot && safeSnapshot.avoidAreas) ? safeSnapshot.avoidAreas : [];
  for (const a of avoids) {
    const aTop = a.top * scale;
    const aBottom = a.bottom * scale;
    const aLeft = a.left * scale;
    const aRight = a.right * scale;
    if (aBottom + gap <= yTop || aTop - gap >= yBottom) continue;
    if (aRight + gap <= cx) sL = Math.max(sL, aRight + gap);
    else if (aLeft - gap >= cx) sR = Math.min(sR, aLeft - gap);
  }
  const half = Math.max(0, Math.min(cx - sL, sR - cx));
  return { left: cx - half, right: cx + half, width: half * 2, cx };
}

// --- Detail entry (custom portrait button -> dy.enterDetail) -------------
let detailPending = false;
function enterDetail() {
  if (detailPending || typeof dy === 'undefined' || typeof dy.enterDetail !== 'function') return;
  detailPending = true;
  const release = (ms) => setTimeout(() => { detailPending = false; }, ms);
  try {
    const result = dy.enterDetail();
    if (result && typeof result.then === 'function') {
      result.then(() => release(600), () => release(0));
    } else {
      release(800);
    }
  } catch {
    detailPending = false;
  }
}

// --- Shared progress (best score cloud archive, Feed + detail) ----------
resize();
const bestStore = createBestScore(() => {});
const env = {
  get W() { return W; },
  get H() { return H; },
  insets: (contentBottom) => currentInsets(contentBottom),
  safeFrame: () => safeFrame(),
  symmetricBand: (yTop, yBottom, gap) => symmetricBand(yTop, yBottom, gap),
  enterDetail: () => enterDetail(),
  progress: {
    get best() { return bestStore.best; },
    record: (score) => bestStore.record(score),
  },
  audio: new DyAudio(),
};
bestStore.start();

// --- Scenes ---------------------------------------------------------------
initPlatformAssets();

let feedScene = null;
let detailScene = null;
let detailModulePromise = null;
let currentScene = null;

function loadFeed() {
  if (!feedScene) feedScene = createFeedScene(env);
  if (currentName === 'feed' || !detailScene) currentScene = feedScene;
}

async function loadDetailScene(promise) {
  const mod = await promise;
  detailScene = mod.createDetailScene(env);
  if (currentName === 'detail') currentScene = detailScene;
  return detailScene;
}

function ensureDetail() {
  if (!detailModulePromise) {
    detailModulePromise = import('./scenes/detail.js');
    detailModulePromise.then((mod) => {
      detailScene = mod.createDetailScene(env);
      if (currentName === 'detail') currentScene = detailScene;
    }).catch((err) => {
      console.error('[detail] 分包加载失败', err);
      detailModulePromise = null;
    });
  }
  return detailModulePromise;
}

function showScene(name) {
  const next = name === 'detail' ? 'detail' : 'feed';
  currentName = next;
  if (next === 'detail') {
    ensureDetail();
    currentScene = detailScene || feedScene;
  } else {
    loadFeed();
    currentScene = feedScene;
  }
}

// --- Lifecycle (single dy entry point) ------------------------------------
let paused = false;
function onLifecycle(state) {
  if (!state) return;
  if (state.type === 'hide') {
    paused = true;
    env.audio.pauseAll();
    return;
  }
  if (state.type === 'show') {
    paused = false;
    lastTs = 0;
    bestStore.start();
    env.audio.resumeBgm();
    return;
  }
  // init / scene
  showScene(state.scene ?? 'feed');
}
if (typeof dy !== 'undefined' && typeof dy.onLifecycleChange === 'function') {
  dy.onLifecycleChange(onLifecycle);
}
if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      paused = true;
      env.audio.pauseAll();
    } else {
      paused = false;
      lastTs = 0;
      env.audio.resumeBgm();
    }
  });
}

// --- Pointer (tap only; scenes own the gestures they accept) --------------
canvas.addEventListener('pointerdown', (event) => {
  const uv = pointerToCanvasUV(event, canvas);
  if (!uv) return;
  env.audio.unlock();
  try {
    currentScene?.handleTap?.(uv);
  } catch (err) {
    console.error('[tap] 处理失败', err);
  }
});

// --- Resize ---------------------------------------------------------------
// Scenes read env.W/env.H live, so a resize/orientation change updates the
// canvas backing store and layout without recreating the scene or resetting a run.
window.addEventListener('resize', resize);
if (typeof dy !== 'undefined' && typeof dy.onWindowResize === 'function') {
  dy.onWindowResize(resize);
}

// --- Main loop --------------------------------------------------------------
let lastTs = 0;
function frame(ts) {
  requestAnimationFrame(frame);
  if (!currentScene) return;
  const dtMs = lastTs ? Math.min(ts - lastTs, 50) : 16;
  lastTs = ts;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = getTheme().skyTop;
  ctx.fillRect(0, 0, W, H);
  try {
    if (!paused) currentScene.update?.(dtMs);
    currentScene.draw(ctx, ts);
  } catch (err) {
    console.error('[frame] 渲染失败', err);
  }
  if (!readySent) sendReady();
}

loadFeed();
requestAnimationFrame(frame);
