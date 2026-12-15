/**
 * Mechanical layout check for the pre-release feel cut.
 * Renders the real shell drawers onto a stub canvas and asserts hit boxes:
 * the end card fits, its actions are tappable, the round's chrome leaves with
 * the round, and the collapsed dock is one row.
 */
import assert from 'node:assert/strict';
import { HitRegistry, type Canvas2DLike } from '../src/canvas-kit/primitives';
import { DEFAULT_AVATAR, DEFAULT_FEEL_TUNING, DEFAULT_TUNING, DEFAULT_WORD_TUNING } from '../src/game/constants';
import { renderMenuBackdrop } from '../src/game/renderer';
import { DEFAULT_PROGRESS } from '../src/game/progression';
import { resolveArenaBands, RushSimulation, type SimHudSnapshot } from '../src/game/simulation';
import { renderHeroWorldDock } from '../src/rush-shell/renderDock';
import { renderGameOverModal } from '../src/rush-shell/renderGameOver';
import { renderGameplayView, resolveGameplayHudLayout } from '../src/rush-shell/renderGameplay';
import type { GameOverModalActions, ShellPlatformAdapter, ShellViewState } from '../src/rush-shell/types';
import { Difficulty, GameState, PlayMode, SubjectMode, type MistakeRecord } from '../types';

const texts: string[] = [];

const createStub = (): Canvas2DLike => {
  const handler: ProxyHandler<object> = {
    get(_target, prop) {
      if (prop === 'measureText') {
        return (text: string) => ({ width: Array.from(text).length * 8 });
      }
      if (prop === 'fillText' || prop === 'strokeText') {
        return (text: string) => {
          texts.push(String(text));
        };
      }
      if (typeof prop === 'symbol') return undefined;
      return () => stub;
    },
    set() {
      return true;
    },
  };
  const stub = new Proxy({}, handler);
  return stub as unknown as Canvas2DLike;
};

const mistake = (n: number): MistakeRecord => ({
  id: `m${n}`,
  subjectMode: SubjectMode.MATH,
  questionText: '1 + 1 = ?',
  correctAnswer: '2',
  selectedAnswer: '3',
  timestamp: '2026-12-12T00:00:00.000Z',
});

const view = (width: number, height: number, patch: Partial<ShellViewState> = {}): ShellViewState => ({
  viewport: {
    width,
    height,
    dpr: 1,
    safeTop: 0,
    safeBottom: 0,
    capsuleBottom: 0,
    capsuleLeft: width,
    isDesktop: width >= 760 && width > height,
    isTouch: width < 760,
  },
  lang: 'zh',
  gameState: GameState.GAME_OVER,
  subjectMode: SubjectMode.MATH,
  playMode: PlayMode.QUICK_60,
  difficulty: Difficulty.NORMAL,
  avatar: DEFAULT_AVATAR,
  progress: { ...DEFAULT_PROGRESS },
  bestScores: { [SubjectMode.MATH]: 40, [SubjectMode.WORD]: 0 },
  tuning: DEFAULT_TUNING,
  wordTuning: DEFAULT_WORD_TUNING,
  feelTuning: DEFAULT_FEEL_TUNING,
  mistakeBook: { [SubjectMode.MATH]: [], [SubjectMode.WORD]: [] },
  timedRunHistory: { [SubjectMode.MATH]: [], [SubjectMode.WORD]: [] },
  sessionMistakes: [mistake(1), mistake(2), mistake(3)],
  rivalChallenge: null,
  activeRivalRun: null,
  newlyUnlockedWorlds: [],
  newlyUnlockedChars: [],
  equippedUnlockKeys: {},
  dockTab: 'heroes',
  dockOpen: false,
  tuningOpen: false,
  tuningAdvancedOpen: false,
  rankModalOpen: false,
  surpassBannerActive: false,
  rescueUsedThisRun: true,
  isNewRecord: false,
  endReason: 'time',
  gameOverAtMs: 1,
  menuCheerUntil: 0,
  inputDevice: 'touch',
  hoverHitId: null,
  pressedHitId: null,
  difficultyDrag: null,
  toast: null,
  loadingWordPack: false,
  ...patch,
});

const platform = {
  platform: 'web',
  nowMs: () => 5_000,
  canOfferRescueAd: () => false,
  getSharedOverlayCanvas: () => null,
} as unknown as ShellPlatformAdapter;

const actions: GameOverModalActions = {
  onPlayAgain: () => {},
  onShareDuel: () => {},
  onPracticeMistakes: () => {},
  onEquipWorld: () => {},
  onEquipChar: () => {},
  onRescueAd: () => {},
  onMainMenu: () => {},
};

const snap: SimHudSnapshot = {
  score: 12,
  lives: 0,
  maxLives: 3,
  streak: 0,
  bestStreak: 4,
  feverLevel: 0,
  correct: 12,
  attempts: 14,
  accuracy: 86,
  timeLeftMs: 0,
  timeLeftSec: 0,
  questionText: '19 + 9 = ?',
  drillRemaining: 0,
  drillTotal: 0,
  runSeed: 'layout',
};

const overlaps = (a: { x: number; y: number; w: number; h: number }, b: { x: number; y: number; w: number; h: number }) =>
  a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;

const assertEndCard = (width: number, height: number, lang: 'zh' | 'en') => {
  const registry = new HitRegistry();
  const state = view(width, height, { lang });
  renderGameOverModal(createStub(), registry, state, snap, platform, actions, 0);
  const ids = ['go-revenge', 'go-play-again', 'go-share', 'go-menu'];
  const hits = ids.map((id) => {
    const hit = registry.findById(id);
    assert.ok(hit, `${lang} ${width}x${height} missing ${id}`);
    return hit;
  });
  assert.equal(registry.findById('go-save-card'), null, 'the score poster button must stay gone');
  for (const hit of hits) {
    assert.ok(hit.h >= 44, `${hit.id} is ${hit.h}px tall`);
    assert.ok(hit.y >= 0 && hit.x >= 0, `${hit.id} starts offscreen`);
    assert.ok(hit.y + hit.h + 16 <= height, `${hit.id} card runs off a ${height}px screen (${hit.y + hit.h})`);
    assert.ok(hit.x + hit.w <= width, `${hit.id} runs past the right edge`);
  }
  for (let i = 0; i < hits.length; i += 1) {
    for (let j = i + 1; j < hits.length; j += 1) {
      assert.ok(!overlaps(hits[i], hits[j]), `${hits[i].id} overlaps ${hits[j].id}`);
    }
  }
  const share = hits[2];
  const menu = hits[3];
  assert.ok(Math.abs(share.w - menu.w) < 1, 'the two quiet actions must share the row equally');
  assert.ok(share.w >= 120, `share action is only ${share.w}px wide`);
};

for (const lang of ['zh', 'en'] as const) {
  assertEndCard(390, 844, lang);
  assertEndCard(390, 700, lang);
  assertEndCard(1280, 800, lang);
}
console.log('✓ end card fits, one primary row of tappable actions, no poster button');

{
  const registry = new HitRegistry();
  const state = view(390, 844, { dockOpen: false, gameState: GameState.MENU });
  renderHeroWorldDock(createStub(), registry, state, 356, false, {
    onSetDockTab: () => {},
    onToggleDock: () => {},
    onCloseDock: () => {},
    onSelectHero: () => {},
    onSelectWorld: () => {},
    onCloseRankModal: () => {},
    onShareGroupRank: () => {},
  }, 0);
  const bar = registry.findById('dock-toggle');
  assert.ok(bar, 'collapsed dock missing');
  assert.equal(bar.h, 48);
  assert.equal(registry.findById('hero-ninja'), null, 'collapsed dock must not open the roster');
  assert.ok(bar.y + bar.h <= 844);
  console.log('✓ collapsed dock is one 48px row');
}

{
  texts.length = 0;
  renderMenuBackdrop({
    ctx: createStub() as unknown as CanvasRenderingContext2D,
    width: 1280,
    height: 800,
    avatar: DEFAULT_AVATAR,
    subjectMode: SubjectMode.MATH,
    worldId: 'cosmic',
    mood: 'waiting',
    timeMs: 1_000,
  });
  for (const fake of ['84', '72', '56', '96', 'swift', 'spark']) {
    assert.ok(!texts.includes(fake), `menu still draws the fake answer ${fake}`);
  }
  console.log('✓ menu backdrop has no fake answer tiles');
}

{
  const sim = new RushSimulation({
    difficulty: Difficulty.NORMAL,
    playMode: PlayMode.QUICK_60,
    subjectMode: SubjectMode.MATH,
    tuning: DEFAULT_TUNING,
    wordTuning: DEFAULT_WORD_TUNING,
    feelTuning: DEFAULT_FEEL_TUNING,
    initialLives: 3,
    seedOverride: 'shell-layout',
  }, 390, 844);
  const question = sim.getHudSnapshot().questionText;
  const playActions = { onExit: () => {}, onTogglePause: () => {}, onResume: () => {}, onRestart: () => {} };

  const playing = new HitRegistry();
  renderGameplayView(
    createStub(),
    playing,
    view(390, 844, { gameState: GameState.PLAYING }),
    sim,
    platform,
    playActions,
    0,
  );
  assert.equal(playing.findById('hud-exit'), null, 'playing HUD must not draw a back button');
  const playingPause = playing.findById('hud-pause');
  assert.ok(playingPause, 'playing HUD missing pause button');
  assert.ok(playingPause.x <= 24, `pause button must sit top-left (x=${playingPause.x})`);
  assert.equal(playingPause.w, 32);
  assert.equal(playingPause.h, 32);

  texts.length = 0;
  const over = new HitRegistry();
  renderGameplayView(
    createStub(),
    over,
    view(390, 844, { gameState: GameState.GAME_OVER }),
    sim,
    platform,
    playActions,
    0,
  );
  assert.equal(over.findById('hud-exit'), null, 'back button still live after the round');
  assert.equal(over.findById('hud-pause'), null, 'pause button still live after the round');
  assert.ok(question.length > 0);
  assert.ok(!texts.includes(question), `question ${question} still drawn after the round`);

  const paused = new HitRegistry();
  renderGameplayView(
    createStub(),
    paused,
    view(390, 844, { gameState: GameState.PAUSED }),
    sim,
    platform,
    playActions,
    0,
  );
  for (const id of ['pause-resume', 'pause-restart', 'pause-menu']) {
    const hit = paused.findById(id);
    assert.ok(hit, `missing ${id}`);
    assert.ok(hit.h >= 44, `${id} is ${hit.h}px tall`);
    assert.ok(hit.y + hit.h <= 844, `${id} runs off the screen`);
  }
  console.log('✓ round chrome leaves with the round; pause actions are tappable');
}

{
  // Narrow WeChat viewport with a high fever streak and an urgent timer: the merged
  // top-center pill must stay clear of the top-left pause button and the capsule.
  const sim = new RushSimulation({
    difficulty: Difficulty.NORMAL,
    playMode: PlayMode.QUICK_60,
    subjectMode: SubjectMode.MATH,
    tuning: DEFAULT_TUNING,
    wordTuning: DEFAULT_WORD_TUNING,
    feelTuning: DEFAULT_FEEL_TUNING,
    initialLives: 3,
    seedOverride: 'shell-layout',
  }, 390, 844);
  sim.score = 128;
  sim.streak = 12;
  sim.timeLeftMs = 4_000;
  const wechatPlatform = { ...platform, platform: 'wechat' } as unknown as ShellPlatformAdapter;
  const state = view(390, 844, { gameState: GameState.PLAYING });
  state.viewport = { ...state.viewport, capsuleLeft: 286 };
  const vp = state.viewport;
  const bands = resolveArenaBands(vp.width, vp.height, {
    safeTop: vp.safeTop,
    safeBottom: vp.safeBottom,
    capsuleBottom: vp.capsuleBottom,
  });
  const hud = resolveGameplayHudLayout(
    createStub(),
    vp.width,
    vp.capsuleLeft,
    wechatPlatform.platform,
    sim.getHudSnapshot(),
    true,
    false,
    bands.contentInset,
    bands.hudTop,
  );
  const pauseRight = hud.pause.x + hud.pause.w;
  assert.ok(hud.pause.x <= 24, `WeChat pause must sit top-left (x=${hud.pause.x})`);
  assert.ok(hud.pill.x >= pauseRight + 8, `WeChat pill overlaps pause (${hud.pill.x} < ${pauseRight + 8})`);
  assert.ok(hud.pill.x + hud.pill.w <= 286 - 8, `WeChat pill crosses capsule limit (${hud.pill.x + hud.pill.w})`);
  assert.ok(hud.showStreak, 'streak >= 3 must render the fire counter');
  assert.ok(hud.pill.fever, 'streak 12 must set the fever border highlight');
  assert.ok(hud.pill.urgent, '4s left must trigger the urgent timer fill');

  const registry = new HitRegistry();
  renderGameplayView(createStub(), registry, state, sim, wechatPlatform, {
    onExit: () => {},
    onTogglePause: () => {},
    onResume: () => {},
    onRestart: () => {},
  }, 0);
  const pause = registry.findById('hud-pause');
  assert.ok(pause && pause.x <= 24, 'WeChat playing HUD must keep pause at top-left');
  assert.equal(registry.findById('hud-exit'), null, 'WeChat playing HUD must not draw a back button');
  console.log('✓ WeChat 390x844 high-fever HUD: merged pill clears pause and capsule');
}
