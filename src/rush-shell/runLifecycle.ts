import { PlayMode, SubjectMode, TimedRunRecord } from '../../types';
import { resolveCharacter } from '../game/constants';
import {
  applyRunToProgress,
  computeRunRank,
  getDailyIssueNumber,
  savePlayerProgress,
} from '../game/progression';
import type { SimHudSnapshot } from '../game/simulation';
import { getLocalDateSeed } from '../../utils/random';
import { getShellCopy } from './copy';
import type { ShellPlatformAdapter, ShellSharePayload, ShellViewState } from './types';

export function buildShellSharePayload(
  state: ShellViewState,
  platform: ShellPlatformAdapter,
  seed: string,
  score: number,
  accuracy: number,
  bestStreak: number,
  grade: string,
): ShellSharePayload {
  return {
    subjectMode: state.subjectMode,
    playMode: state.playMode,
    seed: seed || getLocalDateSeed().replace(/-/g, ''),
    score,
    accuracy,
    bestStreak,
    grade,
    charId: resolveCharacter(state.avatar).id,
    appTitle: platform.appTitle(state.lang),
    lang: state.lang,
  };
}

export function finalizeRunOutcome(
  state: ShellViewState,
  snap: SimHudSnapshot,
  platform: ShellPlatformAdapter,
  showToast: (text: string, ms?: number) => void,
): void {
  const { playMode, subjectMode } = state;
  const isTimed = playMode === PlayMode.QUICK_60 || playMode === PlayMode.DAILY_60;
  const isDrill = playMode === PlayMode.MISTAKE_DRILL;
  const beatRival = state.activeRivalRun ? snap.score > state.activeRivalRun.targetScore : false;

  if (!isDrill && snap.score > state.bestScores[subjectMode]) {
    state.bestScores[subjectMode] = snap.score;
    state.isNewRecord = true;
    platform.storage.setItem(
      subjectMode === SubjectMode.MATH
        ? platform.storageKeys.bestMath
        : platform.storageKeys.bestWord,
      String(snap.score),
    );
    platform.audio.playRecord();
  } else if (beatRival) {
    platform.audio.playRecord();
  }

  const res = applyRunToProgress(state.progress, {
    subjectMode,
    solved: snap.score,
    bestStreak: snap.bestStreak,
    isTimed,
    dailyDate: playMode === PlayMode.DAILY_60 ? getLocalDateSeed() : undefined,
    beatRival,
  });
  state.progress = res.next;
  savePlayerProgress(state.progress, platform.storage);

  if (res.unlockedWorlds.length > 0 || res.unlockedChars.length > 0) {
    state.newlyUnlockedWorlds = res.unlockedWorlds;
    state.newlyUnlockedChars = res.unlockedChars;
    platform.audio.playRecord();
    platform.telemetry('br_unlock', {
      worlds: res.unlockedWorlds.join(','),
      chars: res.unlockedChars.join(','),
    });
  }

  if (isTimed && snap.score > 0) {
    const rec: TimedRunRecord = {
      id: `${platform.nowMs()}-${Math.floor(Math.random() * 1e5)}`,
      subjectMode,
      score: snap.score,
      correct: snap.correct,
      attempts: snap.attempts,
      accuracy: snap.accuracy,
      bestStreak: snap.bestStreak,
      isDaily: playMode === PlayMode.DAILY_60,
      dailyDate: playMode === PlayMode.DAILY_60 ? getLocalDateSeed() : undefined,
      timestamp: new Date().toISOString(),
    };
    const list = [rec, ...state.timedRunHistory[subjectMode]]
      .sort((a, b) => b.score - a.score || b.accuracy - a.accuracy)
      .slice(0, 12);
    state.timedRunHistory[subjectMode] = list;
    platform.storage.setItem(
      subjectMode === SubjectMode.MATH
        ? platform.storageKeys.timedRunsMath
        : platform.storageKeys.timedRunsWord,
      JSON.stringify(list),
    );
  }

  const rank = computeRunRank(snap.score, snap.accuracy);
  platform.updateDefaultShare?.(
    buildShellSharePayload(state, platform, snap.runSeed, snap.score, snap.accuracy, snap.bestStreak, rank.grade),
  );

  const overallBest = Math.max(
    state.bestScores[SubjectMode.MATH],
    state.bestScores[SubjectMode.WORD],
  );
  platform.publishCloudScore?.(
    overallBest,
    playMode === PlayMode.DAILY_60 ? snap.score : 0,
    getDailyIssueNumber(getLocalDateSeed()),
    state.progress.bestStreak,
  );

  if (platform.requestSurpassBanner) {
    const sw = Math.round(Math.min(312, state.viewport.width - 56));
    state.surpassBannerActive = platform.requestSurpassBanner(sw, 44, state.viewport.dpr, overallBest);
  }

  if (platform.shouldShowFavoritesHint?.(state.progress.completedTimedRuns)) {
    platform.markFavoritesHintShown?.();
    showToast(getShellCopy(state.lang).favoritesToast, 3200);
  }

  platform.setScreenReaderStatus?.(
    `${rank.grade}-Rank. Solved ${snap.score}, accuracy ${snap.accuracy}%, max streak ${snap.bestStreak}.`,
  );
  platform.telemetry('br_run_end', {
    mode: playMode,
    subject: subjectMode,
    score: snap.score,
    acc: snap.accuracy,
    streak: snap.bestStreak,
    grade: rank.grade,
  });
}

export async function executeShareDuel(
  state: ShellViewState,
  platform: ShellPlatformAdapter,
  payload: ShellSharePayload,
  showToast: (text: string, ms?: number) => void,
): Promise<void> {
  const result = await platform.shareRivalDuel(payload);
  const copy = getShellCopy(state.lang);
  if (result === 'shared') {
    platform.telemetry('br_share', {
      method: platform.platform === 'wechat' ? 'wx' : 'web_share',
      score: payload.score,
      subject: payload.subjectMode,
    });
    if (platform.platform === 'web') showToast(copy.shareDoneToast);
  } else if (result === 'copied') {
    platform.telemetry('br_copy_link', { score: payload.score, subject: payload.subjectMode });
    platform.telemetry('br_share', {
      method: 'clipboard',
      score: payload.score,
      subject: payload.subjectMode,
    });
    showToast(copy.shareCopiedToast);
  }
}
