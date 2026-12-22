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
const feedReady = typeof dy !== 'undefined' && typeof dy.deferFeedReady === 'function'
  ? dy.deferFeedReady()
  : null;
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
function resize() {
  dpr = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth || canvas.clientWidth || 390;
  H = window.innerHeight || canvas.clientHeight || 844;
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  mountScenes();
}

// --- Safe area -> sim chrome insets -------------------------------------
let safeSnapshot = null;
if (typeof dy !== 'undefined' && typeof dy.watchSafeArea === 'function') {
  try {
    dy.watchSafeArea((snap) => {
      safeSnapshot = snap;
    });
  } catch {}
}

function currentInsets() {
  const fallback = { safeTop: 12, safeBottom: 12, capsuleBottom: 56 };
  const area = safeSnapshot && safeSnapshot.safeArea;
  if (!area || !W || !H) return fallback;
  // Hosts report in logical px of the current viewport; if a host reports a
  // wider coordinate space, scale the rect into our logical size.
  const scale = area.right > W + 2 && area.right > 0 ? W / area.right : 1;
  let top = area.top * scale;
  let bottom = area.bottom * scale;
  let left = area.left * scale;
  let right = area.right * scale;
  const avoids = Array.isArray(safeSnapshot.avoidAreas) ? safeSnapshot.avoidAreas : [];
  for (const a of avoids) {
    const aTop = a.top * scale;
    const aBottom = a.bottom * scale;
    const aLeft = a.left * scale;
    const aRight = a.right * scale;
    if (aBottom <= top || aTop >= bottom || aRight <= left || aLeft >= right) continue;
    if (aTop <= top + 4) top = Math.max(top, aBottom);
    if (aBottom >= bottom - 4) bottom = Math.min(bottom, aTop);
    if (aLeft <= left + 4) left = Math.max(left, aRight);
    if (aRight >= right - 4) right = Math.min(right, aLeft);
  }
  if (bottom - top < H * 0.4 || right - left < W * 0.4) return fallback;
  return {
    safeTop: Math.max(0, Math.round(top)),
    safeBottom: Math.max(0, Math.round(H - bottom)),
    capsuleBottom: Math.max(0, Math.round(top + 48)),
  };
}

// --- Shared progress (best score cloud archive, Feed + detail) ----------
const bestStore = createBestScore(() => {});
const env = {
  get W() { return W; },
  get H() { return H; },
  insets: () => currentInsets(),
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
let currentName = 'feed';
let currentScene = null;

function mountScenes() {
  loadFeed();
  if (detailScene) loadDetailScene(detailModulePromise);
  currentScene = currentName === 'detail' && detailScene ? detailScene : feedScene;
}

function loadFeed() {
  feedScene = createFeedScene(env);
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

resize();
requestAnimationFrame(frame);
