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
import { computeArenaMetrics, resolveArenaBands, RushSimulation, type SimHudSnapshot } from '../src/game/simulation';
import { renderHeroWorldDock, renderRankModal } from '../src/rush-shell/renderDock';
import { renderGameOverModal } from '../src/rush-shell/renderGameOver';
import { renderGameplayView, resolveGameplayHudLayout } from '../src/rush-shell/renderGameplay';
import { renderMenuView } from '../src/rush-shell/renderMenu';
import { createStage3dMotion, renderMenu3DStage } from '../src/rush-shell/stage3d';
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
  stage3d: createStage3dMotion(),
  toast: null,
  loadingWordPack: false,
  ...patch,
});

const platform = {
  platform: 'web',
  appTitle: (lang: 'zh' | 'en') => (lang === 'zh' ? '速算狂飙' : 'Brain Rush'),
  allowLangToggle: true,
  audio: { isMuted: () => false },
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

{
  // Guiding-Companion menu + 3D stage layout across 390x844, 390x700 (+rival), WeChat 390x844 (+capsule +rival), and 1280x800
  const dockView = { renderHeroWorldDock, renderRankModal, renderMenu3DStage };
  const assertMenuLayout = (
    label: string,
    width: number,
    height: number,
    opts: { lang?: 'zh' | 'en'; wechat?: boolean; rival?: boolean } = {},
  ) => {
    texts.length = 0;
    const registry = new HitRegistry();
    const state = view(width, height, {
      lang: opts.lang ?? 'zh',
      gameState: GameState.MENU,
      rivalChallenge: opts.rival
        ? { subjectMode: SubjectMode.MATH, seed: '20261215', targetScore: 28, targetAccuracy: 96, rivalCharId: 'ninja' }
        : null,
    });
    if (opts.wechat) {
      state.viewport = { ...state.viewport, safeTop: 44, safeBottom: 34, capsuleBottom: 80, capsuleLeft: 286 };
    }
    let startedCount = 0;
    let selectedMode: PlayMode = state.playMode;
    let selectedDiff: Difficulty = state.difficulty;
    const plat = opts.wechat
      ? ({ ...platform, platform: 'wechat', allowLangToggle: false, canShowLeaderboard: true } as unknown as ShellPlatformAdapter)
      : platform;
    renderMenuView(
      createStub(),
      registry,
      state,
      plat,
      {
        onSelectSubject: () => {},
        onSelectMode: (m) => { selectedMode = m; },
        onStartSelected: () => { startedCount += 1; },
        onTapCube: () => {},
        onAcceptRival: () => {},
        onDismissRival: () => {},
        onSelectDifficulty: (d) => { selectedDiff = d; },
        onSetDockTab: () => {},
        onToggleDock: () => {},
        onCloseDock: () => {},
        onSelectHero: () => {},
        onSelectWorld: () => {},
        onToggleMute: () => {},
        onToggleLang: () => {},
        onOpenTuning: () => {},
        onOpenNativeModal: () => {},
        onOpenRankModal: () => {},
        onCloseRankModal: () => {},
        onShareGroupRank: () => {},
      },
      1_200,
      dockView,
    );

    const requiredIds = [
      'menu-3d-cube',
      'sub-math',
      'sub-word',
      'mode-60',
      'mode-daily',
      'mode-classic',
      'diff-easy',
      'diff-normal',
      'diff-hard',
      'diff-devil',
      'start-primary',
      'dock-toggle',
      ...(opts.wechat ? ['top-rank', 'top-mute', 'top-tune'] : ['top-settings']),
    ];
    const hits = requiredIds.map((id) => {
      const hit = registry.findById(id);
      assert.ok(hit, `${label} missing ${id}`);
      assert.ok(hit.x >= 0 && hit.y >= 0, `${label} ${id} starts offscreen`);
      assert.ok(hit.x + hit.w <= width + 0.5, `${label} ${id} overflows right edge`);
      assert.ok(hit.y + hit.h <= height + 0.5, `${label} ${id} overflows bottom edge`);
      return hit;
    });
    if (opts.wechat) {
      for (const topId of ['top-rank', 'top-mute', 'top-tune']) {
        const hit = registry.findById(topId)!;
        assert.ok(hit.h >= 44, `${label} ${topId} touch target must be >= 44px (got ${hit.h})`);
      }
    } else {
      const gear = registry.findById('top-settings')!;
      assert.ok(gear.w >= 44 && gear.h >= 44, `${label} top-settings must be >= 44x44`);
      for (const oldId of ['top-tune', 'top-mistakes', 'top-mute', 'top-lang', 'top-feedback']) {
        assert.equal(registry.findById(oldId), null, `${label} must not render stray ${oldId} outside settings`);
      }
    }
    assert.equal(registry.findById('diff-roller'), null, `${label} must not render old diff-roller`);
    const cta = registry.findById('start-primary')!;
    const dock = registry.findById('dock-toggle')!;
    assert.ok(cta.h >= 48, `${label} start-primary height ${cta.h} < 48`);
    assert.ok(cta.y + cta.h < dock.y, `${label} start-primary (${cta.y + cta.h}) must clear bottom dock (${dock.y})`);
    for (const touchId of ['sub-math', 'sub-word', 'mode-60', 'mode-daily', 'mode-classic', 'diff-easy', 'diff-normal', 'diff-hard', 'diff-devil', 'start-primary', 'dock-toggle', ...(opts.wechat ? ['top-rank', 'top-mute', 'top-tune'] : ['top-settings'])]) {
      const h = registry.findById(touchId)!;
      assert.ok(h.h >= 44, `${label} ${touchId} hit height ${h.h} < 44`);
    }

    for (const wid of ['cosmic', 'espresso', 'paper', 'neon']) {
      assert.equal(registry.findById(`world-swatch-${wid}`), null, `${label} must keep theme swatches inside Style dock`);
    }
    for (let i = 0; i < hits.length; i += 1) {
      for (let j = i + 1; j < hits.length; j += 1) {
        assert.ok(!overlaps(hits[i], hits[j]), `${label} ${hits[i].id} overlaps ${hits[j].id}`);
      }
    }
    for (const fake of ['84', '72', '56', '96', 'swift', 'spark']) {
      assert.ok(!texts.includes(fake), `${label} must not draw fake answer ${fake}`);
    }

    // Pure mode selection & 4-pill difficulty stay on menu; only start-primary starts gameplay
    registry.findById('mode-daily')!.onTap();
    assert.equal(selectedMode, PlayMode.DAILY_60);
    assert.equal(startedCount, 0, `${label} mode tap must not launch gameplay`);
    registry.findById('diff-devil')!.onTap();
    assert.equal(selectedDiff, Difficulty.DEVIL);
    assert.equal(startedCount, 0, `${label} difficulty tap must not launch gameplay`);
    cta.onTap();
    assert.equal(startedCount, 1, `${label} start-primary must launch gameplay`);
  };

  assertMenuLayout('web 390x844 zh', 390, 844, { lang: 'zh' });
  assertMenuLayout('web 390x844 en', 390, 844, { lang: 'en' });
  assertMenuLayout('web 375x667 en', 375, 667, { lang: 'en' });
  assertMenuLayout('web 390x700 +rival', 390, 700, { rival: true });
  assertMenuLayout('web 844x390 landscape en', 844, 390, { lang: 'en' });
  assertMenuLayout('web 844x390 landscape zh +rival', 844, 390, { lang: 'zh', rival: true });
  assertMenuLayout('web 667x375 landscape zh', 667, 375, { lang: 'zh' });
  assertMenuLayout('small-window 768x560 en', 768, 560, { lang: 'en' });
  assertMenuLayout('wechat 390x844 +capsule +rival', 390, 844, { wechat: true, rival: true });
  assertMenuLayout('desktop 1280x800 zh', 1280, 800, { lang: 'zh' });
  assertMenuLayout('desktop 1440x900 en', 1440, 900, { lang: 'en' });
  assertMenuLayout('desktop 1280x800 en +rival', 1280, 800, { lang: 'en', rival: true });
  console.log('✓ Guiding-Companion menu + 3D stage verified across 375x667, 390x844, 390x700, 844x390/667x375 landscape, 768x560, WeChat capsule, and desktop');
}

{
  // Douyin/host chrome floors: a large safeBottom must clamp the floor above cue.
  const insets = { safeTop: 116, safeBottom: 227, capsuleBottom: 116, safeLeft: 12, safeRight: 12 };
  const bands = resolveArenaBands(390, 761, insets);
  assert.ok(bands.floorY <= bands.cueTop - 12 + 0.01, `floorY ${bands.floorY} must clear cueTop ${bands.cueTop}`);
  assert.ok(bands.arenaBottom <= bands.cueTop - 8 + 0.01, `arenaBottom ${bands.arenaBottom} must clear cue`);
  assert.ok(bands.floorY >= bands.trackTop + 40, `floorY ${bands.floorY} collapsed into the track`);
  const metrics = computeArenaMetrics(390, 761, 3, insets);
  assert.ok(metrics.playerFeetYPct * 7.61 <= bands.cueTop, `player feet ${metrics.playerFeetYPct}% must stay above cue`);
  console.log('✓ Host safe-bottom floor clamp keeps tiles/player above the cue band');
}

{
  // Rank modal buttons must meet >= 44px touch target requirement
  const reg = new HitRegistry();
  renderRankModal(createStub(), reg, view(390, 844, { rankModalOpen: true }), platform, {
    onCloseRankModal: () => {},
    onShareGroupRank: () => {},
  });
  for (const id of ['share-group-rank', 'close-rank']) {
    const hit = reg.findById(id);
    assert.ok(hit && hit.h >= 44, `${id} touch target must be >= 44px`);
  }

  // MISTAKE_DRILL Game Over with remaining sessionMistakes must not claim 错题清零
  texts.length = 0;
  const drillReg = new HitRegistry();
  renderGameOverModal(
    createStub(),
    drillReg,
    view(390, 844, { playMode: PlayMode.MISTAKE_DRILL, endReason: 'drill', sessionMistakes: [mistake(1)] }),
    snap,
    platform,
    actions,
    0,
  );
  assert.equal(texts.includes('错题清零'), false, 'MISTAKE_DRILL with sessionMistakes must not display 错题清零');
  console.log('✓ Rank modal 44px touch targets & MISTAKE_DRILL heading verified');
}
