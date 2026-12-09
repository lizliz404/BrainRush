/**
 * Zero-DOM Pure Canvas 2D WeChat Mini-Game Dialect for 头脑冲刺 (Brain Rush).
 * Shares 100% of core simulation, 4 unlockable Arena Worlds, 8 CC0 multi-frame pixel heroes,
 * Daily #N determinism, Rival Duel codec, and Rank grading directly from src/game/*.
 */

import {
  AvatarConfig,
  Difficulty,
  GameState,
  PlayMode,
  RivalChallenge,
  SubjectMode,
  WorldId,
} from '../../types';
import {
  CHARACTER_ROSTER,
  CharacterId,
  DEFAULT_AVATAR,
  DEFAULT_FEEL_TUNING,
  DEFAULT_TUNING,
  DEFAULT_WORD_TUNING,
  DIFFICULTY_CONFIG,
  getCharacterById,
  resolveCharacter,
} from '../../src/game/constants';
import {
  drawStudioCharacter,
  setSpriteAtlasImage,
  setSpriteImageLoader,
  SpriteImageLike,
} from '../../src/game/characterSprites';
import {
  applyRunToProgress,
  computeRunRank,
  getCharacterUnlockStatus,
  getDailyIssueNumber,
  getWorldUnlockStatus,
  loadPlayerProgress,
  parseChallengeParam,
  PlayerProgress,
  savePlayerProgress,
} from '../../src/game/progression';
import { renderArena, renderMenuBackdrop } from '../../src/game/renderer';
import { RushSimulation, SimEvent } from '../../src/game/simulation';
import { ARENA_THEMES, getArenaTheme, WORLD_ORDER } from '../../src/game/themes';
import { getLocalDateSeed } from '../../utils/random';
import {
  createWxStorage,
  getWx,
  getWxViewport,
  nowMs,
  vibrateLight,
  vibrateMedium,
  WxViewport,
} from './wx-api';
import { WxProceduralAudio } from './wx-audio';
import { WxChannelManager } from './wx-channel';
import { WORD_PROVIDER as WX_WORD_PROVIDER } from '../../services/wordService';
import type { WxCanvasContext2D, WxLaunchOptions } from './wx-env';

interface HitRect {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  onTap: () => void;
}

const APP_TITLE = typeof __WX_APP_TITLE__ === 'string' && __WX_APP_TITLE__ ? __WX_APP_TITLE__ : '头脑冲刺';
const REWARDED_AD_ID = typeof __WX_REWARDED_AD_ID__ === 'string' ? __WX_REWARDED_AD_ID__ : '';

const AVATAR_KEY = 'br_wx_avatar';
const BEST_MATH_KEY = 'br_wx_best_math';
const BEST_WORD_KEY = 'br_wx_best_word';

function drawRoundRect(
  ctx: WxCanvasContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const rad = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, rad);
  } else {
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }
}

export function bootWechatMiniGame(): { destroy: () => void } {
  const wxApi = getWx();
  const storage = createWxStorage(wxApi);
  const audio = new WxProceduralAudio(wxApi);
  const channel = new WxChannelManager(wxApi, storage, APP_TITLE, REWARDED_AD_ID, 1.0);

  const canvas = wxApi.createCanvas();
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Failed to create 2D canvas context');
  }

  // Register WeChat wx.createImage() loader for 19 KB lossless PNG8 multi-frame pixel atlas
  // IMPORTANT: pass the real WxImage instance (not a plain wrapper object) so ctx.drawImage accepts it!
  setSpriteImageLoader((onReady) => {
    const img = wxApi.createImage();
    img.onload = () => {
      const sprite = img as unknown as SpriteImageLike;
      setSpriteAtlasImage(sprite);
      onReady(sprite);
    };
    img.src = 'assets/pixel-roster.png';
    return null;
  });
  // Kick off eager sprite load immediately at boot
  const bootImg = wxApi.createImage();
  bootImg.onload = () => {
    setSpriteAtlasImage(bootImg as unknown as SpriteImageLike);
  };
  bootImg.src = 'assets/pixel-roster.png';

  let vp: WxViewport = getWxViewport(wxApi);
  const syncCanvasSize = () => {
    vp = getWxViewport(wxApi);
    canvas.width = Math.round(vp.width * vp.dpr);
    canvas.height = Math.round(vp.height * vp.dpr);
    channel.mountGameClub(14, vp.safeTop + 4);
  };
  syncCanvasSize();

  // Persistent local state
  const bestScores: Record<SubjectMode, number> = {
    [SubjectMode.MATH]: Number.parseInt(storage.getItem(BEST_MATH_KEY) || '0', 10) || 0,
    [SubjectMode.WORD]: Number.parseInt(storage.getItem(BEST_WORD_KEY) || '0', 10) || 0,
  };
  let progress: PlayerProgress = loadPlayerProgress(
    Math.max(bestScores[SubjectMode.MATH], bestScores[SubjectMode.WORD]),
    storage,
  );
  let avatar: AvatarConfig = DEFAULT_AVATAR;
  try {
    const rawAv = storage.getItem(AVATAR_KEY);
    if (rawAv) avatar = { ...DEFAULT_AVATAR, ...JSON.parse(rawAv) };
  } catch {
    avatar = DEFAULT_AVATAR;
  }

  let gameState: GameState = GameState.MENU;
  let subjectMode: SubjectMode = SubjectMode.MATH;
  let playMode: PlayMode = PlayMode.QUICK_60;
  let difficulty: Difficulty = Difficulty.NORMAL;
  let dockTab: 'heroes' | 'worlds' = 'heroes';
  let rankModalOpen = false;
  let surpassBannerActive = false;
  let activeShareTicket: string | undefined;
  let rivalChallenge: RivalChallenge | null = null;
  let activeRivalRun: RivalChallenge | null = null;
  let rescueUsedThisRun = false;
  let menuCheerUntil = 0;
  let unlockBannerText = '';
  let toastText = '';
  let toastUntil = 0;

  let sim: RushSimulation = new RushSimulation(
    {
      difficulty,
      playMode,
      subjectMode,
      tuning: DEFAULT_TUNING,
      wordTuning: DEFAULT_WORD_TUNING,
      feelTuning: DEFAULT_FEEL_TUNING,
      initialLives: DIFFICULTY_CONFIG[difficulty].lives,
      wordProvider: WX_WORD_PROVIDER,
    },
    vp.width,
    vp.height,
  );

  const showToast = (msg: string, ms = 1800) => {
    toastText = msg;
    toastUntil = nowMs() + ms;
  };

  const applyLaunchOptions = (opts?: WxLaunchOptions) => {
    if (!opts) return;
    if (opts.shareTicket) {
      activeShareTicket = opts.shareTicket;
    }
    const ch = parseChallengeParam(opts.query?.ch);
    if (ch) {
      rivalChallenge = ch;
      subjectMode = ch.subjectMode;
      showToast(`收到好友同题挑战：目标 ${ch.targetScore} 题！`, 2600);
    }
  };
  applyLaunchOptions(wxApi.getLaunchOptionsSync?.());
  wxApi.onShow?.((res) => applyLaunchOptions(res));
  wxApi.onHide?.(() => {
    if (gameState === GameState.PLAYING) {
      gameState = GameState.PAUSED;
    }
  });
  wxApi.onWindowResize?.(() => syncCanvasSize());

  const startRun = (mode: PlayMode, opts?: { rival?: RivalChallenge | null }) => {
    playMode = mode;
    activeRivalRun = opts?.rival ?? null;
    if (activeRivalRun) subjectMode = activeRivalRun.subjectMode;
    rescueUsedThisRun = false;
    unlockBannerText = '';
    rankModalOpen = false;
    surpassBannerActive = false;
    channel.setGameClubVisible(false);

    sim.reset(
      {
        difficulty,
        playMode: mode,
        subjectMode,
        tuning: DEFAULT_TUNING,
        wordTuning: DEFAULT_WORD_TUNING,
        feelTuning: DEFAULT_FEEL_TUNING,
        initialLives: DIFFICULTY_CONFIG[difficulty].lives,
        dailyDate: mode === PlayMode.DAILY_60 ? getLocalDateSeed() : undefined,
        seedOverride: activeRivalRun?.seed,
        wordProvider: WX_WORD_PROVIDER,
      },
      vp.width,
      vp.height,
    );
    gameState = GameState.PLAYING;
    channel.trackEvent('br_run_start', { mode, subject: subjectMode });
  };

  const finishRun = () => {
    gameState = GameState.GAME_OVER;
    channel.setGameClubVisible(false);
    const snap = sim.getHudSnapshot();
    const isTimed = playMode === PlayMode.QUICK_60 || playMode === PlayMode.DAILY_60;
    const beatRival = activeRivalRun ? snap.score > activeRivalRun.targetScore : false;

    if (snap.score > bestScores[subjectMode]) {
      bestScores[subjectMode] = snap.score;
      storage.setItem(
        subjectMode === SubjectMode.MATH ? BEST_MATH_KEY : BEST_WORD_KEY,
        String(snap.score),
      );
      audio.playRecord();
    }

    const res = applyRunToProgress(progress, {
      subjectMode,
      solved: snap.score,
      bestStreak: snap.bestStreak,
      isTimed,
      dailyDate: playMode === PlayMode.DAILY_60 ? getLocalDateSeed() : undefined,
      beatRival,
    });
    progress = res.next;
    savePlayerProgress(progress, storage);

    if (res.unlockedWorlds.length > 0 || res.unlockedChars.length > 0) {
      const labels = [
        ...res.unlockedWorlds.map((w) => ARENA_THEMES[w].label.zh),
        ...res.unlockedChars.map((c) => getCharacterById(c).label.zh),
      ];
      unlockBannerText = `新解锁：${labels.join('、')}`;
      audio.playRecord();
    }

    const rank = computeRunRank(snap.score, snap.accuracy);
    const activeChar = resolveCharacter(avatar);
    channel.updateDefaultShare({
      subjectMode,
      seed: snap.runSeed,
      score: snap.score,
      accuracy: snap.accuracy,
      grade: rank.grade,
      charId: activeChar.id,
      appTitle: APP_TITLE,
    });

    const overallBest = Math.max(bestScores[SubjectMode.MATH], bestScores[SubjectMode.WORD]);
    const dailyIssue = getDailyIssueNumber(getLocalDateSeed());
    channel.publishCloudScore(
      overallBest,
      playMode === PlayMode.DAILY_60 ? snap.score : 0,
      dailyIssue,
      progress.bestStreak,
    );

    // Ask zero-server Open Data Context to render "再多答 N 题超越 XX" surpass card!
    const surpassW = Math.round(Math.min(312, vp.width - 64));
    const surpassH = 44;
    const shared = channel.getSharedCanvas();
    if (shared) {
      shared.width = Math.round(surpassW * vp.dpr);
      shared.height = Math.round(surpassH * vp.dpr);
      surpassBannerActive = true;
    }
    channel.postOpenData({
      type: 'surpass',
      width: surpassW,
      height: surpassH,
      dpr: vp.dpr,
      selfScore: overallBest,
    });

    if (channel.shouldShowAddToFavoritesHint(progress.completedTimedRuns)) {
      channel.markFavoritesHintShown();
      showToast('点右上角「···」添加到我的小程序，明天秒开！', 3200);
    }

    channel.trackEvent('br_run_end', {
      mode: playMode,
      score: snap.score,
      acc: snap.accuracy,
      streak: snap.bestStreak,
    });
  };

  const handleSimEvents = (events: SimEvent[]) => {
    for (const ev of events) {
      if (ev.type === 'catch') {
        audio.playCatch(ev.streak);
        vibrateLight(wxApi);
      } else if (ev.type === 'wrong' || ev.type === 'miss') {
        audio.playMiss();
        vibrateMedium(wxApi);
      } else if (ev.type === 'slam') {
        audio.playSlam();
      } else if (ev.type === 'gameover') {
        finishRun();
      }
    }
  };

  let hitRects: HitRect[] = [];
  const addButton = (
    id: string,
    x: number,
    y: number,
    w: number,
    h: number,
    label: string,
    fill: string,
    textColor: string,
    onTap: () => void,
    opts?: { border?: string; radius?: number; fontSize?: number; depthColor?: string },
  ) => {
    const r = opts?.radius ?? 11;
    if (opts?.depthColor) {
      drawRoundRect(ctx, x, y + 3, w, h, r);
      ctx.fillStyle = opts.depthColor;
      ctx.fill();
    }
    drawRoundRect(ctx, x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
    if (opts?.border) {
      ctx.strokeStyle = opts.border;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    ctx.fillStyle = textColor;
    ctx.font = `bold ${opts?.fontSize ?? 14}px sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, x + w / 2, y + h / 2 + 1, w - 12);
    hitRects.push({ id, x, y, w, h, onTap });
  };

  // Touch & PC Keyboard input
  let pointerDownInPlay = false;

  wxApi.onTouchStart((e) => {
    const pt = e.changedTouches[0] || e.touches[0];
    if (!pt) return;
    const tx = pt.clientX;
    const ty = pt.clientY;

    // UI button hit-test (reverse order so top-most overlays catch first)
    for (let i = hitRects.length - 1; i >= 0; i -= 1) {
      const r = hitRects[i];
      if (tx >= r.x && tx <= r.x + r.w && ty >= r.y && ty <= r.y + r.h) {
        r.onTap();
        return;
      }
    }

    if (gameState === GameState.MENU) {
      menuCheerUntil = nowMs() + 600;
      vibrateLight(wxApi);
      return;
    }

    if (gameState === GameState.PLAYING) {
      pointerDownInPlay = true;
      const xPct = (tx / Math.max(1, vp.width)) * 100;
      const yPct = (ty / Math.max(1, vp.height)) * 100;
      const events: SimEvent[] = [];
      sim.handleArenaTap(xPct, yPct, vp.width, vp.height, events);
      handleSimEvents(events);
    }
  });

  wxApi.onTouchMove((e) => {
    if (gameState !== GameState.PLAYING || !pointerDownInPlay) return;
    const pt = e.touches[0] || e.changedTouches[0];
    if (!pt) return;
    const xPct = (pt.clientX / Math.max(1, vp.width)) * 100;
    sim.setPointerTarget(xPct, true, vp.width, vp.height);
  });

  wxApi.onTouchEnd(() => {
    pointerDownInPlay = false;
  });

  // PC Mini-Game Keyboard Adaptation (niche-tasks/014 item #2!)
  wxApi.onKeyDown?.((e) => {
    const code = e.code || e.key || '';
    if (gameState === GameState.MENU && (code === 'Space' || code === 'Enter')) {
      startRun(PlayMode.QUICK_60);
      return;
    }
    if (gameState !== GameState.PLAYING) return;
    if (code === 'ArrowLeft' || code === 'KeyA' || code === 'a') sim.moveLeft = true;
    else if (code === 'ArrowRight' || code === 'KeyD' || code === 'd') sim.moveRight = true;
    else if (code === 'Space' || code === 'ArrowDown' || code === 'KeyS') {
      const evs: SimEvent[] = [];
      sim.triggerSlam(evs);
      handleSimEvents(evs);
    } else if (/^Digit[1-5]$/.test(code)) {
      const evs: SimEvent[] = [];
      sim.snapToLane(Number(code.slice(5)) - 1, vp.width, vp.height, evs);
      handleSimEvents(evs);
    }
  });

  wxApi.onKeyUp?.((e) => {
    const code = e.code || e.key || '';
    if (code === 'ArrowLeft' || code === 'KeyA' || code === 'a') sim.moveLeft = false;
    if (code === 'ArrowRight' || code === 'KeyD' || code === 'd') sim.moveRight = false;
  });

  // Main 60fps loop
  let rafId = 0;
  let lastTs = nowMs();

  const renderFrame = (tsRaw: number) => {
    const ts = tsRaw || nowMs();
    const dtMs = Math.min(50, Math.max(0, ts - lastTs));
    lastTs = ts;
    hitRects = [];

    const theme = getArenaTheme(progress.selectedWorld);
    const activeChar = resolveCharacter(avatar);
    ctx.setTransform(vp.dpr, 0, 0, vp.dpr, 0, 0);

    if (gameState === GameState.MENU) {
      channel.setGameClubVisible(!rankModalOpen);

      renderMenuBackdrop({
        ctx: ctx as unknown as CanvasRenderingContext2D,
        width: vp.width,
        height: vp.height,
        avatar,
        subjectMode,
        worldId: progress.selectedWorld,
        mood: nowMs() < menuCheerUntil ? 'happy' : 'waiting',
        timeMs: ts,
      });

      const topY = vp.capsuleBottom + 10;
      const panelW = Math.min(352, vp.width - 28);
      const panelX = (vp.width - panelW) / 2;

      // Top quick pills (respecting capsule button on top-right!)
      addButton(
        'rank',
        86,
        vp.safeTop + 4,
        66,
        28,
        '好友榜',
        theme.uiPanelBg,
        theme.gold,
        () => {
          rankModalOpen = true;
          surpassBannerActive = false;
          channel.setGameClubVisible(false);
          const rw = Math.round(Math.min(330, vp.width - 40));
          const rh = 330;
          const shared = channel.getSharedCanvas();
          if (shared) {
            shared.width = Math.round(rw * vp.dpr);
            shared.height = Math.round(rh * vp.dpr);
          }
          channel.postOpenData({
            type: activeShareTicket ? 'group' : 'leaderboard',
            shareTicket: activeShareTicket,
            width: rw,
            height: rh,
            dpr: vp.dpr,
            selfScore: Math.max(bestScores[SubjectMode.MATH], bestScores[SubjectMode.WORD]),
          });
        },
        { border: theme.gold, radius: 8, fontSize: 12 },
      );

      addButton(
        'mute',
        160,
        vp.safeTop + 4,
        46,
        28,
        audio.isMuted() ? '静音' : '音效',
        theme.uiPanelBg,
        theme.uiText,
        () => audio.setMuted(!audio.isMuted()),
        { border: theme.uiPanelBorder, radius: 8, fontSize: 11 },
      );

      // Strict CN title (zero English title leakage for WeChat audit!)
      ctx.fillStyle = theme.uiText;
      ctx.font = 'bold 30px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(APP_TITLE, vp.width / 2, topY + 2);

      ctx.fillStyle = theme.uiMuted;
      ctx.font = '13px sans-serif';
      const dailyNum = getDailyIssueNumber(getLocalDateSeed());
      ctx.fillText(
        `算得快，接得更爽 · 最高 ${bestScores[subjectMode]} 题`,
        vp.width / 2,
        topY + 40,
      );

      let cursorY = topY + 64;

      // Incoming Rival Duel Card
      if (rivalChallenge) {
        drawRoundRect(ctx, panelX, cursorY, panelW, 64, 12);
        ctx.fillStyle = theme.uiPanelBg;
        ctx.fill();
        ctx.strokeStyle = theme.gold;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.fillStyle = theme.gold;
        ctx.font = 'bold 13px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(
          `好友同题挑战 · 目标 ${rivalChallenge.targetScore} 题 (${rivalChallenge.targetAccuracy}%)`,
          panelX + 12,
          cursorY + 10,
          panelW - 24,
        );
        addButton(
          'accept-rival',
          panelX + 12,
          cursorY + 32,
          panelW - 24,
          26,
          '接招 · 60 秒同题开冲',
          theme.gold,
          '#1A1204',
          () => startRun(PlayMode.QUICK_60, { rival: rivalChallenge }),
          { radius: 7, fontSize: 12 },
        );
        cursorY += 72;
      }

      // Main Command Card
      drawRoundRect(ctx, panelX, cursorY, panelW, 198, 16);
      ctx.fillStyle = theme.uiPanelBg;
      ctx.fill();
      ctx.strokeStyle = theme.uiPanelBorder;
      ctx.lineWidth = 1;
      ctx.stroke();

      const halfW = (panelW - 30) / 2;
      addButton(
        'sub-math',
        panelX + 12,
        cursorY + 12,
        halfW,
        42,
        '口算 · 12×7=?',
        subjectMode === SubjectMode.MATH ? `${theme.accent}33` : theme.uiSurfaceBg,
        subjectMode === SubjectMode.MATH ? theme.accent : theme.uiText,
        () => {
          subjectMode = SubjectMode.MATH;
        },
        { border: subjectMode === SubjectMode.MATH ? theme.accent : theme.uiSurfaceBorder, fontSize: 13 },
      );
      addButton(
        'sub-word',
        panelX + 18 + halfW,
        cursorY + 12,
        halfW,
        42,
        '单词 · swift',
        subjectMode === SubjectMode.WORD ? `${theme.accent}33` : theme.uiSurfaceBg,
        subjectMode === SubjectMode.WORD ? theme.accent : theme.uiText,
        () => {
          subjectMode = SubjectMode.WORD;
        },
        { border: subjectMode === SubjectMode.WORD ? theme.accent : theme.uiSurfaceBorder, fontSize: 13 },
      );

      addButton(
        'start-60',
        panelX + 12,
        cursorY + 64,
        panelW - 24,
        48,
        '60 秒极速冲刺',
        theme.accent,
        theme.accentText,
        () => startRun(PlayMode.QUICK_60),
        { depthColor: theme.accentDeep, fontSize: 17 },
      );

      addButton(
        'start-daily',
        panelX + 12,
        cursorY + 122,
        halfW,
        40,
        `每日第 ${dailyNum} 期`,
        theme.gold,
        '#1A1204',
        () => startRun(PlayMode.DAILY_60),
        { depthColor: theme.goldDeep, fontSize: 13 },
      );

      addButton(
        'start-classic',
        panelX + 18 + halfW,
        cursorY + 122,
        halfW,
        40,
        `经典闯关(${DIFFICULTY_CONFIG[difficulty].label.zh})`,
        theme.uiSurfaceBg,
        theme.uiText,
        () => startRun(PlayMode.CLASSIC),
        { border: theme.uiSurfaceBorder, fontSize: 13 },
      );

      // Cycle difficulty compact button
      const diffs = [Difficulty.EASY, Difficulty.NORMAL, Difficulty.HARD, Difficulty.DEVIL];
      const diffW = (panelW - 24 - 18) / 4;
      diffs.forEach((d, idx) => {
        addButton(
          `diff-${d}`,
          panelX + 12 + idx * (diffW + 6),
          cursorY + 168,
          diffW,
          22,
          DIFFICULTY_CONFIG[d].label.zh,
          difficulty === d ? theme.accent : theme.uiSurfaceBg,
          difficulty === d ? theme.accentText : theme.uiMuted,
          () => {
            difficulty = d;
          },
          { radius: 6, fontSize: 11 },
        );
      });

      // Bottom Heroes / Worlds Unlock Dock
      const dockH = 148;
      const dockY = vp.height - vp.safeBottom - dockH - 6;
      drawRoundRect(ctx, panelX, dockY, panelW, dockH, 16);
      ctx.fillStyle = theme.uiPanelBg;
      ctx.fill();
      ctx.strokeStyle = theme.uiPanelBorder;
      ctx.lineWidth = 1;
      ctx.stroke();

      addButton(
        'tab-heroes',
        panelX + 10,
        dockY + 10,
        88,
        26,
        '像素角色',
        dockTab === 'heroes' ? theme.accent : theme.uiSurfaceBg,
        dockTab === 'heroes' ? theme.accentText : theme.uiMuted,
        () => {
          dockTab = 'heroes';
        },
        { radius: 7, fontSize: 12 },
      );
      addButton(
        'tab-worlds',
        panelX + 104,
        dockY + 10,
        88,
        26,
        '场景皮肤',
        dockTab === 'worlds' ? theme.accent : theme.uiSurfaceBg,
        dockTab === 'worlds' ? theme.accentText : theme.uiMuted,
        () => {
          dockTab = 'worlds';
        },
        { radius: 7, fontSize: 12 },
      );

      ctx.fillStyle = theme.uiMuted;
      ctx.font = '11px sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(`${activeChar.label.zh} · ${theme.label.zh}`, panelX + panelW - 12, dockY + 23);

      if (dockTab === 'heroes') {
        const cols = 4;
        const cellW = (panelW - 20 - (cols - 1) * 6) / cols;
        const cellH = 46;
        CHARACTER_ROSTER.forEach((ch, idx) => {
          const row = Math.floor(idx / cols);
          const col = idx % cols;
          const bx = panelX + 10 + col * (cellW + 6);
          const by = dockY + 42 + row * (cellH + 6);
          const st = getCharacterUnlockStatus(ch.id, progress);
          const sel = activeChar.id === ch.id;

          drawRoundRect(ctx, bx, by, cellW, cellH, 9);
          ctx.fillStyle = sel ? `${theme.accent}30` : theme.uiSurfaceBg;
          ctx.fill();
          ctx.strokeStyle = sel ? theme.accent : theme.uiSurfaceBorder;
          ctx.lineWidth = sel ? 1.8 : 1;
          ctx.stroke();

          ctx.save();
          drawRoundRect(ctx, bx + 1, by + 1, cellW - 2, cellH - 2, 8);
          ctx.clip();
          if (!st.unlocked) ctx.globalAlpha = 0.42;
          drawStudioCharacter(ctx as unknown as CanvasRenderingContext2D, {
            x: bx + cellW / 2,
            y: by + 27,
            size: 22,
            avatar: ch.avatar,
            mood: sel ? 'idle' : 'waiting',
            timeMs: sel ? ts : 0,
            showShadow: false,
          });
          ctx.restore();

          ctx.fillStyle = sel ? theme.accent : st.unlocked ? theme.uiText : theme.uiMuted;
          ctx.font = 'bold 10px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'bottom';
          ctx.fillText(st.unlocked ? ch.label.zh : `🔒${ch.label.zh}`, bx + cellW / 2, by + cellH - 3, cellW - 6);

          hitRects.push({
            id: `hero-${ch.id}`,
            x: bx,
            y: by,
            w: cellW,
            h: cellH,
            onTap: () => {
              if (st.unlocked) {
                avatar = ch.avatar;
                storage.setItem(AVATAR_KEY, JSON.stringify(avatar));
                menuCheerUntil = nowMs() + 600;
                vibrateLight(wxApi);
              } else {
                showToast(`解锁条件：${st.requirement.zh} (${st.progress}/${st.target})`);
              }
            },
          });
        });
      } else {
        const cellW = (panelW - 26) / 2;
        const cellH = 46;
        WORLD_ORDER.forEach((wid, idx) => {
          const row = Math.floor(idx / 2);
          const col = idx % 2;
          const bx = panelX + 10 + col * (cellW + 6);
          const by = dockY + 42 + row * (cellH + 6);
          const wTheme = ARENA_THEMES[wid];
          const st = getWorldUnlockStatus(wid, progress);
          const sel = progress.selectedWorld === wid;

          drawRoundRect(ctx, bx, by, cellW, cellH, 9);
          ctx.fillStyle = sel ? `${theme.accent}30` : theme.uiSurfaceBg;
          ctx.fill();
          ctx.strokeStyle = sel ? theme.accent : theme.uiSurfaceBorder;
          ctx.lineWidth = sel ? 1.8 : 1;
          ctx.stroke();

          // Palette swatch dots
          wTheme.swatch.forEach((colHex, si) => {
            ctx.beginPath();
            ctx.arc(bx + 14 + si * 13, by + 15, 4.5, 0, Math.PI * 2);
            ctx.fillStyle = colHex;
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,0.45)';
            ctx.lineWidth = 0.8;
            ctx.stroke();
          });

          ctx.fillStyle = sel ? theme.accent : st.unlocked ? theme.uiText : theme.uiMuted;
          ctx.font = 'bold 12px sans-serif';
          ctx.textAlign = 'left';
          ctx.textBaseline = 'bottom';
          ctx.fillText(st.unlocked ? wTheme.label.zh : `🔒 ${wTheme.label.zh}`, bx + 10, by + cellH - 6, cellW - 20);

          hitRects.push({
            id: `world-${wid}`,
            x: bx,
            y: by,
            w: cellW,
            h: cellH,
            onTap: () => {
              if (st.unlocked) {
                progress = { ...progress, selectedWorld: wid };
                savePlayerProgress(progress, storage);
                menuCheerUntil = nowMs() + 600;
                vibrateLight(wxApi);
              } else {
                showToast(`解锁条件：${st.requirement.zh} (${st.progress}/${st.target})`);
              }
            },
          });
        });
      }

      // Friend / Group Leaderboard Modal (blits zero-server OpenDataContext sharedCanvas!)
      if (rankModalOpen) {
        hitRects = [];
        ctx.fillStyle = 'rgba(0, 0, 0, 0.72)';
        ctx.fillRect(0, 0, vp.width, vp.height);
        const rw = Math.round(Math.min(330, vp.width - 40));
        const rh = 330;
        const rx = (vp.width - rw) / 2;
        const ry = (vp.height - rh) / 2 - 20;
        const shared = channel.getSharedCanvas();
        if (shared) {
          ctx.drawImage(shared, 0, 0, shared.width, shared.height, rx, ry, rw, rh);
        }
        addButton(
          'share-group-rank',
          rx,
          ry + rh + 12,
          (rw - 10) / 2,
          40,
          '发到群里比一比',
          theme.gold,
          '#1A1204',
          () => {
            const overall = Math.max(bestScores[SubjectMode.MATH], bestScores[SubjectMode.WORD]);
            channel.shareRivalDuel({
              subjectMode,
              seed: getLocalDateSeed().replace(/-/g, ''),
              score: overall,
              accuracy: 100,
              grade: computeRunRank(overall, 100).grade,
              charId: activeChar.id,
              appTitle: APP_TITLE,
            });
          },
          { fontSize: 13 },
        );
        addButton(
          'close-rank',
          rx + (rw + 10) / 2,
          ry + rh + 12,
          (rw - 10) / 2,
          40,
          '关闭',
          theme.uiSurfaceBg,
          theme.uiText,
          () => {
            rankModalOpen = false;
            channel.postOpenData({ type: 'clear' });
          },
          { border: theme.uiSurfaceBorder, fontSize: 13 },
        );
      }
    } else {
      // PLAYING / PAUSED / GAME_OVER
      if (gameState === GameState.PLAYING) {
        const events = sim.step(dtMs, vp.width, vp.height);
        if (events.length > 0) handleSimEvents(events);
      }

      renderArena({
        ctx: ctx as unknown as CanvasRenderingContext2D,
        sim,
        width: vp.width,
        height: vp.height,
        avatar,
        subjectMode,
        worldId: progress.selectedWorld,
        showLaneKeys: vp.isDesktop,
        timeMs: ts,
      });

      const snap = sim.getHudSnapshot();
      const isTimed = playMode === PlayMode.QUICK_60 || playMode === PlayMode.DAILY_60;

      // Top HUD row (respects WeChat capsule on top-right!)
      const hudY = vp.safeTop + 4;
      addButton(
        'hud-exit',
        12,
        hudY,
        34,
        32,
        '‹',
        theme.uiPanelBg,
        theme.uiText,
        () => {
          gameState = GameState.MENU;
        },
        { border: theme.uiPanelBorder, radius: 9, fontSize: 20 },
      );

      drawRoundRect(ctx, 52, hudY, 84, 32, 9);
      ctx.fillStyle = theme.uiPanelBg;
      ctx.fill();
      ctx.strokeStyle = theme.uiPanelBorder;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = snap.feverLevel >= 2 ? theme.gold : theme.uiText;
      ctx.font = 'bold 14px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(
        snap.streak >= 3 ? `${snap.score} 🔥×${snap.streak}` : `${snap.score} 题`,
        94,
        hudY + 17,
      );

      // Timer / Lives pill placed safely to the left of WeChat capsule!
      const rightEdge = Math.min(vp.capsuleLeft - 8, vp.width - 12);
      const timerW = 72;
      drawRoundRect(ctx, rightEdge - timerW - 38, hudY, timerW, 32, 9);
      ctx.fillStyle = isTimed && snap.timeLeftSec <= 10 ? theme.coral : theme.uiPanelBg;
      ctx.fill();
      ctx.strokeStyle = theme.uiPanelBorder;
      ctx.stroke();
      ctx.fillStyle = isTimed && snap.timeLeftSec <= 10 ? '#FFFFFF' : theme.uiText;
      ctx.font = 'bold 14px monospace';
      ctx.fillText(isTimed ? `${snap.timeLeftSec}s` : `♥×${snap.lives}`, rightEdge - timerW / 2 - 38, hudY + 17);

      addButton(
        'hud-pause',
        rightEdge - 32,
        hudY,
        32,
        32,
        '❚❚',
        theme.uiPanelBg,
        theme.uiText,
        () => {
          gameState = gameState === GameState.PAUSED ? GameState.PLAYING : GameState.PAUSED;
        },
        { border: theme.uiPanelBorder, radius: 9, fontSize: 12 },
      );

      // Center Prompt Board (clears runway top border cleanly + clips progress bar inside radius)
      const pW = Math.min(280, vp.width - 36);
      const pX = (vp.width - pW) / 2;
      const pY = vp.capsuleBottom + 4;
      const pH = 42;
      drawRoundRect(ctx, pX, pY, pW, pH, 13);
      ctx.fillStyle = theme.promptBg;
      ctx.fill();

      if (isTimed) {
        const pct = Math.max(0, Math.min(1, snap.timeLeftMs / 60000));
        ctx.save();
        drawRoundRect(ctx, pX, pY, pW, pH, 13);
        ctx.clip();
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.fillRect(pX, pY + pH - 4, pW, 4);
        ctx.fillStyle = snap.timeLeftSec <= 10 ? theme.coral : theme.gold;
        ctx.fillRect(pX, pY + pH - 4, pW * pct, 4);
        ctx.restore();
      }

      drawRoundRect(ctx, pX, pY, pW, pH, 13);
      ctx.strokeStyle = snap.feverLevel >= 2 ? theme.gold : theme.promptBorder;
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = theme.promptText;
      ctx.font = 'bold 24px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(snap.questionText || '…', vp.width / 2, pY + 20, pW - 20);

      // Live Rival Ghost Pace Strip
      if (activeRivalRun && isTimed) {
        const elapsed = Math.max(0, Math.min(1, (60000 - snap.timeLeftMs) / 60000));
        const ghost = Math.floor(activeRivalRun.targetScore * elapsed);
        const delta = snap.score - ghost;
        ctx.fillStyle = delta >= 0 ? theme.emerald : theme.coral;
        ctx.font = 'bold 12px sans-serif';
        ctx.fillText(
          delta > 0 ? `领先对手 +${delta} 题` : delta < 0 ? `落后对手 ${delta} 题` : '与对手持平',
          vp.width / 2,
          pY + pH + 10,
        );
      }

      // Pause Overlay
      if (gameState === GameState.PAUSED) {
        hitRects = [];
        ctx.fillStyle = 'rgba(0,0,0,0.62)';
        ctx.fillRect(0, 0, vp.width, vp.height);
        const mw = Math.min(280, vp.width - 48);
        const mx = (vp.width - mw) / 2;
        const my = vp.height / 2 - 90;
        drawRoundRect(ctx, mx, my, mw, 180, 16);
        ctx.fillStyle = theme.uiPanelBg;
        ctx.fill();
        ctx.strokeStyle = theme.uiPanelBorder;
        ctx.stroke();

        ctx.fillStyle = theme.uiText;
        ctx.font = 'bold 22px sans-serif';
        ctx.fillText('已暂停', vp.width / 2, my + 32);

        addButton('resume', mx + 18, my + 62, mw - 36, 42, '继续冲刺', theme.accent, theme.accentText, () => {
          gameState = GameState.PLAYING;
        });
        addButton(
          'menu',
          mx + 18,
          my + 114,
          mw - 36,
          40,
          '返回主页',
          theme.uiSurfaceBg,
          theme.uiText,
          () => {
            gameState = GameState.MENU;
          },
          { border: theme.uiSurfaceBorder },
        );
      }

      // Game Over Overlay (Rank Stamp + OpenData Surpass Friend Card + Optional Rewarded Ad Rescue + Viral Share!)
      if (gameState === GameState.GAME_OVER) {
        hitRects = [];
        ctx.fillStyle = 'rgba(0,0,0,0.68)';
        ctx.fillRect(0, 0, vp.width, vp.height);
        const rank = computeRunRank(snap.score, snap.accuracy);
        const canRescue = !rescueUsedThisRun && channel.canOfferRescueAd();
        const mw = Math.min(340, vp.width - 36);
        const mh =
          196 +
          (surpassBannerActive ? 52 : 0) +
          (unlockBannerText ? 38 : 0) +
          (canRescue ? 52 : 0);
        const mx = (vp.width - mw) / 2;
        const my = Math.max(vp.capsuleBottom + 12, (vp.height - mh) / 2);

        drawRoundRect(ctx, mx, my, mw, mh, 18);
        ctx.fillStyle = theme.uiPanelBg;
        ctx.fill();
        ctx.strokeStyle = theme.uiPanelBorder;
        ctx.stroke();

        // Rank Badge Stamp
        drawRoundRect(ctx, mx + 16, my + 16, 56, 50, 12);
        ctx.fillStyle = `${rank.color}24`;
        ctx.fill();
        ctx.strokeStyle = rank.color;
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = rank.color;
        ctx.font = 'bold 26px monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(rank.grade, mx + 44, my + 42);

        ctx.fillStyle = theme.uiText;
        ctx.font = 'bold 20px sans-serif';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'top';
        ctx.fillText(isTimed ? '本局结算' : '血量用完', mx + 84, my + 18);
        ctx.fillStyle = theme.uiMuted;
        ctx.font = '12px sans-serif';
        ctx.fillText(
          `答对 ${snap.score} 题 · 正确率 ${snap.accuracy}% · 最高连击 ×${snap.bestStreak}`,
          mx + 84,
          my + 45,
          mw - 98,
        );

        let ry = my + 80;

        // Zero-server Open Data Context "再多答 N 题超越 XX" viral banner!
        const shared = channel.getSharedCanvas();
        if (shared && surpassBannerActive && shared.width > 0 && shared.height > 0) {
          ctx.drawImage(shared, 0, 0, shared.width, shared.height, mx + 14, ry, mw - 28, 44);
          ry += 52;
        }

        if (unlockBannerText) {
          drawRoundRect(ctx, mx + 14, ry, mw - 28, 30, 8);
          ctx.fillStyle = `${theme.gold}28`;
          ctx.fill();
          ctx.fillStyle = theme.gold;
          ctx.font = 'bold 12px sans-serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(unlockBannerText, vp.width / 2, ry + 15, mw - 36);
          ry += 38;
        }

        // Optional High-Intent Rewarded Video Rescue (strictly user-tapped ▶ button, never forced!)
        if (canRescue) {
          addButton(
            'rescue-ad',
            mx + 14,
            ry,
            mw - 28,
            44,
            isTimed ? '▶ 看视频 +15 秒加时冲刺' : '▶ 看视频满血复活继续',
            theme.emerald,
            '#052E16',
            () => {
              void channel.showRescueRewardedAd().then((rewarded) => {
                if (rewarded) {
                  rescueUsedThisRun = true;
                  sim.rescueGrant(1, 15000, vp.width, vp.height);
                  gameState = GameState.PLAYING;
                }
              });
            },
            { fontSize: 14 },
          );
          ry += 52;
        }

        addButton(
          'play-again',
          mx + 14,
          ry,
          mw - 28,
          44,
          '再来一局',
          theme.accent,
          theme.accentText,
          () => startRun(playMode, { rival: activeRivalRun }),
          { depthColor: theme.accentDeep, fontSize: 16 },
        );
        ry += 54;

        const halfBtn = (mw - 38) / 2;
        addButton(
          'share-duel',
          mx + 14,
          ry,
          halfBtn,
          40,
          '发给好友同题 PK',
          theme.gold,
          '#1A1204',
          () =>
            channel.shareRivalDuel({
              subjectMode,
              seed: snap.runSeed,
              score: snap.score,
              accuracy: snap.accuracy,
              grade: rank.grade,
              charId: activeChar.id,
              appTitle: APP_TITLE,
            }),
          { depthColor: theme.goldDeep, fontSize: 13 },
        );
        addButton(
          'go-menu',
          mx + 24 + halfBtn,
          ry,
          halfBtn,
          40,
          '返回主页',
          theme.uiSurfaceBg,
          theme.uiText,
          () => {
            gameState = GameState.MENU;
            surpassBannerActive = false;
            channel.postOpenData({ type: 'clear' });
          },
          { border: theme.uiSurfaceBorder, fontSize: 13 },
        );
      }
    }

    // Transient Toast Banner
    if (toastText && nowMs() < toastUntil) {
      const tw = Math.min(310, vp.width - 36);
      const tx = (vp.width - tw) / 2;
      const ty = vp.height - vp.safeBottom - 44;
      drawRoundRect(ctx, tx, ty, tw, 34, 10);
      ctx.fillStyle = 'rgba(15, 23, 42, 0.94)';
      ctx.fill();
      ctx.strokeStyle = theme.gold;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = '#F8FAFC';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(toastText, vp.width / 2, ty + 17, tw - 16);
    }

    rafId = requestAnimationFrame(renderFrame);
  };

  rafId = requestAnimationFrame(renderFrame);

  return {
    destroy: () => {
      cancelAnimationFrame(rafId);
      channel.setGameClubVisible(false);
    },
  };
}

bootWechatMiniGame();
