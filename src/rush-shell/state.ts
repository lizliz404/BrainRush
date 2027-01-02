import { Difficulty, GameState, MistakeRecord, PlayMode, RivalChallenge, SubjectMode, WorldId } from '../../types';
import { applyDprTransform, Canvas2DLike, drawToastBanner, HitRegistry } from '../canvas-kit/primitives';
import { CharacterId, DIFFICULTY_CONFIG, getCharacterById, QUICK_60_MATH_TUNING } from '../game/constants';
import { computeRunRank, getCharacterUnlockStatus, getWorldUnlockStatus, parseChallengeParam, savePlayerProgress } from '../game/progression';
import type { RushSimulation, SimEvent } from '../game/simulation';
import { getArenaTheme } from '../game/themes';
import { getLocalDateSeed } from '../../utils/random';
import { getShellCopy } from './copy';
import { DeferredScreens } from './deferredScreens';
import { dispatchShellKeyDown, dispatchShellKeyUp, touchPlayMove, touchPlayTap } from './input';
import {
  buildDataExport,
  loadShellData,
  mergeMistakes,
  persistAllShellData,
  resetStateToDefaults,
  restoreStateFromExport,
} from './persistence';
import { renderMenuView } from './renderMenu';
import type {
  ShellDataExport,
  ShellLang,
  ShellPlatformAdapter,
  ShellViewport,
  ShellViewState,
} from './types';

export class RushShellController {
  public readonly state: ShellViewState;
  public sim: RushSimulation | null = null;
  private readonly registry = new HitRegistry();
  private lastTs = 0;
  private pointerDownInPlay = false;
  private drillQueue: MistakeRecord[] = [];
  private activeShareTicket: string | undefined;
  private undoSnapshot: ShellDataExport | null = null;
  private wordLoadSeq = 0;
  private startRunSeq = 0;
  private pendingRunStart = false;
  private readonly screens: DeferredScreens;
  private activeDragHitId: string | null = null;
  private lastPointerX = 0;
  private lastPointerY = 0;

  constructor(
    private readonly platform: ShellPlatformAdapter,
    initialViewport: ShellViewport,
  ) {
    this.screens = new DeferredScreens(platform.eagerRunScreens, platform.loadPlayScreens);
    const loaded = loadShellData(platform);
    platform.audio.setMuted(loaded.muted);
    this.state = {
      viewport: initialViewport, lang: platform.initialLang, gameState: GameState.MENU,
      subjectMode: SubjectMode.MATH, playMode: PlayMode.QUICK_60, difficulty: Difficulty.NORMAL,
      avatar: loaded.avatar, progress: loaded.progress, bestScores: loaded.bestScores,
      tuning: loaded.tuning, wordTuning: loaded.wordTuning, feelTuning: loaded.feelTuning,
      mistakeBook: loaded.mistakeBook, timedRunHistory: loaded.timedRunHistory,
      sessionMistakes: [], rivalChallenge: null, activeRivalRun: null,
      newlyUnlockedWorlds: [], newlyUnlockedChars: [], equippedUnlockKeys: {},
      dockTab: 'heroes', dockOpen: false, tuningOpen: false, tuningAdvancedOpen: false, rankModalOpen: false, surpassBannerActive: false,
      rescueUsedThisRun: false, isNewRecord: false, endReason: 'time', gameOverAtMs: 0, menuCheerUntil: 0,
      inputDevice: initialViewport.isTouch ? 'touch' : 'pointer',
      hoverHitId: null, pressedHitId: null, toast: null, loadingWordPack: false,
      stage3d: { yaw: 0.52, pitch: 0.34, vyaw: 0, vpitch: 0, bounce: 0, vbounce: 0, lastMs: 0, drag: null },
    };
    platform.onWorldChange?.(this.state.progress.selectedWorld);
    platform.onLangChange?.(this.state.lang);
  }

  public setViewport(vp: ShellViewport): void {
    this.state.viewport = vp;
  }

  /** Menu chrome (hero/world dock + rank overlay) is fetched at boot, off the critical path. */
  public preloadDock(): void {
    this.screens.preloadDock();
  }

  /** Gameplay and game-over screens are fetched only after the menu has painted. */
  public preloadPlayScreens(): Promise<void> {
    return this.screens.preloadPlay();
  }

  public showToast(text: string, ms = 2200, canUndo = false): void {
    this.state.toast = { text, untilMs: this.platform.nowMs() + ms, canUndo };
    this.platform.setScreenReaderStatus?.(text);
  }

  public applyIncomingChallenge(rawParam: string | null | undefined, shareTicket?: string): void {
    if (shareTicket) this.activeShareTicket = shareTicket;
    const ch = parseChallengeParam(rawParam);
    if (!ch) return;
    this.state.rivalChallenge = ch;
    if (this.state.gameState === GameState.MENU) this.selectSubject(ch.subjectMode);
    this.platform.telemetry('br_invite_open', {
      subject: ch.subjectMode,
      target_score: ch.targetScore,
      seed: ch.seed,
    });
  }

  private kick3d(vyaw = 2.6, vbounce = 4.2): void {
    this.state.stage3d.vyaw += vyaw;
    this.state.stage3d.vbounce = Math.max(this.state.stage3d.vbounce, vbounce);
  }

  public selectSubject(subject: SubjectMode): void {
    this.state.subjectMode = subject;
    this.kick3d(2.6, 3.8);
    if (subject === SubjectMode.WORD && !this.platform.getWordProviderSync()) {
      this.state.loadingWordPack = true;
      const seq = ++this.wordLoadSeq;
      void Promise.resolve(this.platform.ensureWordProvider()).finally(() => {
        if (seq === this.wordLoadSeq) this.state.loadingWordPack = false;
      });
    }
  }

  public async startRun(
    mode: PlayMode,
    opts?: { rival?: RivalChallenge | null; drill?: MistakeRecord[]; subject?: SubjectMode; isRematch?: boolean },
  ): Promise<void> {
    const runSeq = ++this.startRunSeq;
    // Unlock AudioContext & launch gameplay BGM synchronously inside the user gesture BEFORE any
    // lazy chunk await so handlePointerDown->syncBgmToScreen never resets BGM back to 'menu'.
    this.pendingRunStart = true;
    this.platform.audio.unlock();
    this.platform.audio.setBgmPaused(false);
    this.platform.audio.setStreak(0);
    this.platform.audio.setLast5s(false);
    this.platform.audio.startBgm('game');
    let started = false;
    try {
      // Play screens + RushSimulation are a separate chunk on Web; when already in hand (WeChat or
      // preloaded Web chunk) no await runs, so run start stays synchronous.
      const play = this.screens.play ?? (await this.screens.ensurePlay());
      if (runSeq !== this.startRunSeq) return;
      const targetSubject = opts?.rival?.subjectMode ?? opts?.subject ?? this.state.subjectMode;
      this.state.subjectMode = targetSubject;
      const needsWord =
        targetSubject === SubjectMode.WORD ||
        (opts?.drill?.some((m) => m.subjectMode === SubjectMode.WORD) ?? false);

      let wordProvider = this.platform.getWordProviderSync() ?? undefined;
      if (needsWord && !wordProvider) {
        this.state.loadingWordPack = true;
        wordProvider = await this.platform.ensureWordProvider();
        this.state.loadingWordPack = false;
        if (runSeq !== this.startRunSeq) return;
      }

    this.state.playMode = mode;
    this.state.activeRivalRun = opts?.rival ?? null;
    this.drillQueue = opts?.drill ?? [];
    this.state.sessionMistakes = [];
    this.state.newlyUnlockedWorlds = [];
    this.state.newlyUnlockedChars = [];
    this.state.equippedUnlockKeys = {};
    this.state.isNewRecord = false;
    this.state.rescueUsedThisRun = false;
    this.state.gameOverAtMs = 0;
    this.state.dockOpen = false;
    this.state.tuningOpen = false;
    this.state.rankModalOpen = false;
    this.state.surpassBannerActive = false;

    const activeTuning =
      mode === PlayMode.QUICK_60 || mode === PlayMode.DAILY_60 ? QUICK_60_MATH_TUNING : this.state.tuning;
    const simConfig = {
      difficulty: this.state.difficulty, playMode: mode, subjectMode: targetSubject,
      tuning: activeTuning, wordTuning: this.state.wordTuning, feelTuning: this.state.feelTuning,
      initialLives: DIFFICULTY_CONFIG[this.state.difficulty].lives,
      dailyDate: mode === PlayMode.DAILY_60 ? getLocalDateSeed() : undefined,
      seedOverride: this.state.activeRivalRun?.seed, mistakeQueue: this.drillQueue,
      wordProvider, masteryStorage: this.platform.storage, masteryNowMs: this.platform.nowMs,
      chromeInsets: { safeTop: this.state.viewport.safeTop, safeBottom: this.state.viewport.safeBottom, capsuleBottom: this.state.viewport.capsuleBottom, safeLeft: this.state.viewport.safeLeft, safeRight: this.state.viewport.safeRight },
    };
    if (!this.sim) {
      this.sim = new play.RushSimulation(simConfig, this.state.viewport.width, this.state.viewport.height);
    } else {
      this.sim.reset(simConfig, this.state.viewport.width, this.state.viewport.height);
    }

    started = true;
    this.pendingRunStart = false;
    this.state.gameState = GameState.PLAYING;
    this.platform.audio.setBgmPaused(false);
    this.platform.audio.setStreak(0);
    this.platform.audio.setLast5s(false);
    this.platform.audio.startBgm('game');
    this.platform.setScreenReaderStatus?.(`${mode} ${targetSubject} started`);
    if (opts?.isRematch) {
      this.platform.telemetry('br_rematch', { mode, subject: targetSubject, is_rival: Boolean(this.state.activeRivalRun) });
    }
    this.platform.telemetry('br_run_start', { mode, subject: targetSubject, is_rival: Boolean(this.state.activeRivalRun) });
    } finally {
      if (runSeq === this.startRunSeq) {
        this.pendingRunStart = false;
        this.state.loadingWordPack = false;
        if (!started) {
          this.syncBgmToScreen();
        }
      }
    }
  }

  public startMistakeDrill(subject: SubjectMode, mistakes: MistakeRecord[]): void {
    if (mistakes.length > 0) void this.startRun(PlayMode.MISTAKE_DRILL, { subject, drill: mistakes });
  }

  public restartCurrentRun(isRematch = true): void {
    void this.startRun(this.state.playMode, {
      rival: this.state.activeRivalRun,
      drill: this.drillQueue,
      subject: this.state.subjectMode,
      isRematch,
    });
  }

  public pause(): void {
    if (this.state.gameState === GameState.PLAYING) {
      this.state.gameState = GameState.PAUSED;
      this.sim?.flushMastery();
      this.platform.audio.setBgmPaused(true);
      this.platform.setScreenReaderStatus?.(getShellCopy(this.state.lang).pausedTitle);
    }
  }

  public resume(): void {
    if (this.state.gameState === GameState.PAUSED) {
      this.state.gameState = GameState.PLAYING;
      this.platform.audio.setBgmPaused(false);
    }
  }

  public goMenu(): void {
    this.startRunSeq += 1;
    this.pendingRunStart = false;
    this.sim?.flushMastery();
    this.platform.audio.startBgm('menu');
    this.state.gameState = GameState.MENU;
    this.state.surpassBannerActive = false;
    this.platform.closeLeaderboard?.();
  }

  private handleSimEvents(events: SimEvent[]): void {
    for (const ev of events) {
      if (ev.type === 'catch') {
        this.platform.audio.playCatch(ev.streak);
        this.platform.vibrate?.('light');
      } else if (ev.type === 'wrong' || ev.type === 'miss') {
        this.platform.audio.playMiss();
        this.platform.vibrate?.('medium');
        this.state.sessionMistakes = mergeMistakes([ev.mistake], this.state.sessionMistakes, 40);
        const nextList = mergeMistakes([ev.mistake], this.state.mistakeBook[ev.mistake.subjectMode], 60);
        this.state.mistakeBook[ev.mistake.subjectMode] = nextList;
        this.platform.storage.setItem(
          ev.mistake.subjectMode === SubjectMode.MATH
            ? this.platform.storageKeys.mistakesMath
            : this.platform.storageKeys.mistakesWord,
          JSON.stringify(nextList),
        );
      } else if (ev.type === 'slam') {
        this.platform.audio.playSlam();
      } else if (ev.type === 'laneSnap') {
        this.platform.audio.playLaneTick();
      } else if (ev.type === 'gameover') {
        this.platform.audio.startBgm('gameover');
        this.state.gameState = GameState.GAME_OVER;
        this.state.endReason = ev.reason;
        this.state.gameOverAtMs = this.platform.nowMs();
        if (this.sim) this.screens.play?.finalizeRunOutcome(this.state, this.sim.getHudSnapshot(), this.platform, (t, ms) => this.showToast(t, ms));
      }
    }
  }

  public handlePointerDown(x: number, y: number, pointerType: 'touch' | 'mouse' = 'mouse'): void {
    this.lastPointerX = x;
    this.lastPointerY = y;
    this.platform.audio.unlock();
    if (pointerType === 'touch') {
      this.state.inputDevice = 'touch';
      this.state.viewport = { ...this.state.viewport, isTouch: true };
    } else if (this.state.inputDevice === 'touch') {
      // A mouse event is proof of a mouse, even on a touch-capable laptop.
      this.state.inputDevice = 'pointer';
    }

    const hit = this.registry.findAt(x, y);
    if (hit) {
      this.state.pressedHitId = hit.id;
      if (hit.onPress) {
        hit.onPress(x, y);
        if (hit.onDrag) this.activeDragHitId = hit.id;
      } else {
        hit.onTap();
      }
    } else if (this.state.gameState === GameState.MENU && !this.state.dockOpen && !this.state.tuningOpen && !this.state.rankModalOpen) {
      this.state.menuCheerUntil = this.platform.nowMs() + 620;
      this.kick3d(2.2, 3.6);
      this.platform.vibrate?.('light');
    } else if (this.state.gameState === GameState.PLAYING && this.sim) {
      this.pointerDownInPlay = true;
      touchPlayTap(x, y, this.state, this.sim, (evs) => this.handleSimEvents(evs));
    }
    this.syncBgmToScreen();
  }

  public handlePointerMove(x: number, y: number, pointerType: 'touch' | 'mouse' = 'mouse'): void {
    this.lastPointerX = x;
    this.lastPointerY = y;
    if (this.activeDragHitId) {
      const dragHit = this.registry.findById(this.activeDragHitId);
      if (dragHit?.onDrag) {
        dragHit.onDrag(x, y);
        return;
      }
    }
    if (pointerType === 'mouse') {
      const hit = this.registry.findAt(x, y);
      const nextId = hit && hit.id !== 'tuning-card' ? hit.id : null;
      if (this.state.hoverHitId !== nextId) {
        this.state.hoverHitId = nextId;
        this.platform.onCursorChange?.(Boolean(nextId));
      }
    }
    if (this.state.gameState === GameState.PLAYING && this.pointerDownInPlay && this.sim) {
      touchPlayMove(x, this.state, this.sim);
    }
  }

  public handlePointerUp(): void {
    if (this.activeDragHitId) {
      this.registry.findById(this.activeDragHitId)?.onRelease?.(this.lastPointerX, this.lastPointerY);
    }
    this.activeDragHitId = null;
    this.pointerDownInPlay = false;
    this.state.pressedHitId = null;
  }

  public handleKeyDown(code: string, isRepeat = false): void {
    this.platform.audio.unlock();
    // dispatchShellKeyDown only accesses sim in GameState.PLAYING, where sim is guaranteed initialized.
    dispatchShellKeyDown(code, isRepeat, this.state, this.sim as RushSimulation, {
      onSelectSubject: (s) => this.selectSubject(s),
      onStartSelected: () => void this.startRun(this.state.playMode),
      onAcceptRival: () =>
        this.state.rivalChallenge && void this.startRun(PlayMode.QUICK_60, { rival: this.state.rivalChallenge }),
      onRestartRematch: () => this.restartCurrentRun(true),
      onPause: () => this.pause(),
      onResume: () => this.resume(),
      onGoMenu: () => this.goMenu(),
      onToggleMute: () => this.toggleMute(),
      onCloseModals: () => {
        this.state.dockOpen = false;
        this.state.tuningOpen = false;
        this.state.rankModalOpen = false;
        this.platform.closeLeaderboard?.();
      },
      onSimEvents: (evs) => this.handleSimEvents(evs),
    });
    this.syncBgmToScreen();
  }

  public handleKeyUp(code: string): void {
    if (this.sim) dispatchShellKeyUp(code, this.sim);
  }

  private syncBgmToScreen(): void {
    if (this.platform.audio.isMuted()) return;
    if (this.pendingRunStart) {
      this.platform.audio.setBgmPaused(false);
      this.platform.audio.startBgm('game');
      return;
    }
    if (this.state.gameState === GameState.MENU) {
      this.platform.audio.startBgm('menu');
    } else if (this.state.gameState === GameState.PLAYING) {
      this.platform.audio.setBgmPaused(false);
      this.platform.audio.startBgm('game');
      if (this.sim) this.platform.audio.setStreak(this.sim.getHudSnapshot().streak);
    } else if (this.state.gameState === GameState.PAUSED) {
      this.platform.audio.startBgm('game');
      this.platform.audio.setBgmPaused(true);
    } else if (this.state.gameState === GameState.GAME_OVER) {
      this.platform.audio.startBgm('gameover');
    }
  }

  private toggleMute(): void {
    const next = !this.platform.audio.isMuted();
    this.platform.audio.setMuted(next);
    this.platform.storage.setItem(this.platform.storageKeys.muted, next ? '1' : '0');
    if (!next) this.syncBgmToScreen();
  }

  private toggleLang(): void {
    if (!this.platform.allowLangToggle) return;
    const next: ShellLang = this.state.lang === 'en' ? 'zh' : 'en';
    this.state.lang = next;
    this.platform.storage.setItem(this.platform.storageKeys.lang, next);
    this.platform.onLangChange?.(next);
  }

  private selectHero(charId: CharacterId): void {
    const st = getCharacterUnlockStatus(charId, this.state.progress);
    if (st.unlocked) {
      this.state.avatar = getCharacterById(charId).avatar;
      this.platform.storage.setItem(this.platform.storageKeys.avatar, JSON.stringify(this.state.avatar));
      this.state.menuCheerUntil = this.platform.nowMs() + 620;
      this.kick3d(2.2, 3.6);
      this.platform.vibrate?.('light');
    } else {
      this.showToast(getShellCopy(this.state.lang).unlockToast(st.requirement[this.state.lang], st.progress, st.target));
    }
  }

  private selectWorld(worldId: WorldId): void {
    const st = getWorldUnlockStatus(worldId, this.state.progress);
    if (st.unlocked) {
      this.state.progress = { ...this.state.progress, selectedWorld: worldId };
      savePlayerProgress(this.state.progress, this.platform.storage);
      this.platform.onWorldChange?.(worldId);
      this.state.menuCheerUntil = this.platform.nowMs() + 620;
      this.kick3d(2.2, 3.6);
      this.platform.vibrate?.('light');
    } else {
      this.showToast(getShellCopy(this.state.lang).unlockToast(st.requirement[this.state.lang], st.progress, st.target));
    }
  }

  public getDataExport(): ShellDataExport {
    return buildDataExport(this.state);
  }

  public clearSubjectMistakes(subject: SubjectMode): void {
    this.state.mistakeBook[subject] = [];
    this.platform.storage.setItem(
      subject === SubjectMode.MATH ? this.platform.storageKeys.mistakesMath : this.platform.storageKeys.mistakesWord,
      '[]',
    );
  }

  public clearAllData(): void {
    this.undoSnapshot = buildDataExport(this.state);
    resetStateToDefaults(this.state);
    persistAllShellData(this.platform, this.state);
    this.platform.onWorldChange?.(this.state.progress.selectedWorld);
    this.showToast(getShellCopy(this.state.lang).dataCleared, 5000, true);
  }

  public undoClearData(): void {
    if (!this.undoSnapshot) return;
    restoreStateFromExport(this.state, this.undoSnapshot);
    this.undoSnapshot = null;
    this.state.toast = null;
    persistAllShellData(this.platform, this.state);
    this.platform.onWorldChange?.(this.state.progress.selectedWorld);
  }

  public stepAndRender(ctx: Canvas2DLike, tsRaw: number): void {
    const now = this.platform.nowMs();
    const ts = tsRaw || now;
    const dtMs = this.lastTs ? Math.min(50, Math.max(0, ts - this.lastTs)) : 16;
    this.lastTs = ts;

    this.registry.clear();
    applyDprTransform(ctx, this.state.viewport.dpr);

    if (this.state.gameState === GameState.MENU) {
      renderMenuView(ctx, this.registry, this.state, this.platform, {
        onSelectSubject: (s) => this.selectSubject(s),
        onSelectMode: (m) => { this.state.playMode = m; this.kick3d(2.5, 4.0); },
        onStartSelected: () => void this.startRun(this.state.playMode),
        onTapCube: () => { this.state.menuCheerUntil = this.platform.nowMs() + 700; this.platform.vibrate?.('light'); },
        onAcceptRival: () =>
          this.state.rivalChallenge && void this.startRun(PlayMode.QUICK_60, { rival: this.state.rivalChallenge }),
        onDismissRival: () => { this.state.rivalChallenge = null; },
        onSelectDifficulty: (d) => { this.state.difficulty = d; this.kick3d(2.0, 3.2); },
        onSetDockTab: (tab) => { this.state.dockTab = tab; this.state.dockOpen = true; this.screens.preloadDock(); },
        onToggleDock: () => { this.state.dockOpen = !this.state.dockOpen; this.screens.preloadDock(); },
        onCloseDock: () => { this.state.dockOpen = false; },
        onSelectHero: (cid) => this.selectHero(cid),
        onSelectWorld: (wid) => this.selectWorld(wid),
        onToggleMute: () => this.toggleMute(),
        onToggleLang: () => this.toggleLang(),
        onOpenTuning: () => {
          this.platform.prepareTuningOverlay?.();
          this.state.tuningOpen = true;
          this.state.tuningAdvancedOpen = false;
        },
        onOpenNativeModal: (kind) => this.platform.openNativeModal?.(kind),
        onOpenRankModal: () => {
          this.state.rankModalOpen = true;
          this.state.surpassBannerActive = false;
          this.screens.preloadDock();
          const overall = Math.max(this.state.bestScores[SubjectMode.MATH], this.state.bestScores[SubjectMode.WORD]);
          this.platform.openLeaderboard?.(Math.round(Math.min(330, this.state.viewport.width - 40)), 330, this.state.viewport.dpr, overall, this.activeShareTicket);
        },
        onCloseRankModal: () => {
          this.state.rankModalOpen = false;
          this.platform.closeLeaderboard?.();
        },
        onShareGroupRank: () => {
          const overall = Math.max(this.state.bestScores[SubjectMode.MATH], this.state.bestScores[SubjectMode.WORD]);
          void this.screens.ensurePlay().then((play) => {
            const payload = play.buildShellSharePayload(this.state, this.platform, getLocalDateSeed().replace(/-/g, ''), overall, 100, this.state.progress.bestStreak, computeRunRank(overall, 100).grade);
            void play.executeShareDuel(this.state, this.platform, payload, (t, ms) => this.showToast(t, ms));
          });
        },
      }, ts, this.screens.dock);

      if (this.state.tuningOpen && this.platform.renderTuningOverlay) {
        this.platform.renderTuningOverlay(ctx, this.registry, this.state, {
          muted: this.platform.audio.isMuted(), allowLangToggle: this.platform.allowLangToggle,
          onToggleMute: () => this.toggleMute(), onToggleLang: () => this.toggleLang(),
          onOpenNativeModal: this.platform.openNativeModal ? (k) => this.platform.openNativeModal?.(k) : undefined,
          onChangeTuning: (next) => { this.state.tuning = next; this.platform.storage.setItem(this.platform.storageKeys.tuning, JSON.stringify(next)); },
          onChangeWordTuning: (next) => { this.state.wordTuning = next; this.platform.storage.setItem(this.platform.storageKeys.wordTuning, JSON.stringify(next)); },
          onChangeFeelTuning: (next) => { this.state.feelTuning = next; this.platform.storage.setItem(this.platform.storageKeys.feelTuning, JSON.stringify(next)); },
          onToggleAdvanced: () => { this.state.tuningAdvancedOpen = !this.state.tuningAdvancedOpen; },
          onClose: () => { this.state.tuningOpen = false; },
        });
      }
    } else {
      // gameState only leaves MENU through startRun(), which resolves deferred play screens & sim.
      const views = this.screens.play;
      const sim = this.sim;
      if (!views || !sim) return;
      if (this.state.gameState === GameState.PLAYING) {
        const evs = sim.step(dtMs, this.state.viewport.width, this.state.viewport.height);
        if (evs.length > 0) this.handleSimEvents(evs);
        if (this.state.gameState === GameState.PLAYING) {
          const isTimed =
            this.state.playMode === PlayMode.QUICK_60 || this.state.playMode === PlayMode.DAILY_60;
          const snap = sim.getHudSnapshot();
          this.platform.audio.setLast5s(isTimed && snap.timeLeftMs > 0 && snap.timeLeftMs <= 5000);
        }
      }
      views.renderGameplayView(ctx, this.registry, this.state, sim, this.platform, {
        onExit: () => this.goMenu(),
        onTogglePause: () => (this.state.gameState === GameState.PAUSED ? this.resume() : this.pause()),
        onResume: () => this.resume(),
        onRestart: () => this.restartCurrentRun(false),
      }, ts);

      if (this.state.gameState === GameState.GAME_OVER) {
        const snap = sim.getHudSnapshot();
        const rank = computeRunRank(snap.score, snap.accuracy);
        views.renderGameOverModal(ctx, this.registry, this.state, snap, this.platform, {
          onPlayAgain: () => this.restartCurrentRun(true),
          onShareDuel: () => {
            const payload = views.buildShellSharePayload(this.state, this.platform, snap.runSeed, snap.score, snap.accuracy, snap.bestStreak, rank.grade);
            void views.executeShareDuel(this.state, this.platform, payload, (t, ms) => this.showToast(t, ms));
          },
          onPracticeMistakes: () => this.startMistakeDrill(this.state.subjectMode, this.state.sessionMistakes),
          onEquipWorld: (wid) => { this.selectWorld(wid); this.state.equippedUnlockKeys[`world:${wid}`] = true; },
          onEquipChar: (cid) => { this.selectHero(cid); this.state.equippedUnlockKeys[`char:${cid}`] = true; },
          onRescueAd: () => {
            if (!this.platform.showRescueRewardedAd || this.state.rescueUsedThisRun) return;
            const rescueSeq = this.startRunSeq;
            void this.platform.showRescueRewardedAd().then((rewarded) => {
              if (
                rescueSeq !== this.startRunSeq ||
                this.state.gameState !== GameState.GAME_OVER ||
                this.state.rescueUsedThisRun ||
                this.sim !== sim
              ) return;
              this.platform.telemetry('br_rescue_ad', { rewarded: rewarded ? 1 : 0 });
              if (rewarded) {
                this.state.rescueUsedThisRun = true;
                this.state.gameOverAtMs = 0;
                sim.rescueGrant(1, 15000, this.state.viewport.width, this.state.viewport.height);
                this.state.gameState = GameState.PLAYING;
                this.syncBgmToScreen();
              }
            }).catch(() => {});
          },
          onMainMenu: () => this.goMenu(),
        }, ts);
      }
    }

    if (this.state.toast && now < this.state.toast.untilMs) {
      const theme = getArenaTheme(this.state.progress.selectedWorld);
      // The menu keeps a dock at the bottom edge; a toast drawn at the default
      // height would sit on top of it. Lift the toast above whatever the dock
      // currently occupies so the hint never covers a persistent control.
      const dockLift =
        this.state.gameState === GameState.MENU ? (this.state.dockOpen ? 200 : 54) : 0;
      drawToastBanner(
        ctx, this.state.viewport.width, this.state.viewport.height - dockLift, this.state.viewport.safeBottom,
        this.state.toast.text, theme.gold,
        this.state.toast.canUndo ? { label: getShellCopy(this.state.lang).undo, onTap: () => this.undoClearData(), registry: this.registry } : undefined,
      );
    }
  }
}
