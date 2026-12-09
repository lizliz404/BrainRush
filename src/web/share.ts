import { PlayMode, SubjectMode } from '../../types';
import { encodeChallengeParam, getDailyIssueNumber } from '../game/progression';
import type { ShellSharePayload } from '../rush-shell/types';
import { getLocalDateSeed } from '../../utils/random';

export async function shareOrCopyWebDuel(
  payload: ShellSharePayload,
): Promise<'shared' | 'copied' | 'cancelled'> {
  const chParam = encodeChallengeParam({
    subjectMode: payload.subjectMode,
    seed: payload.seed,
    targetScore: Math.max(1, payload.score),
    targetAccuracy: payload.accuracy,
    rivalCharId: payload.charId,
  });
  const shareUrl = `https://brainrush.run/rush/?ch=${chParam}`;
  const modeTag =
    payload.playMode === PlayMode.DAILY_60
      ? `Daily #${getDailyIssueNumber(getLocalDateSeed())}`
      : '60s Sprint';
  const subTag = payload.subjectMode === SubjectMode.MATH ? 'Math' : 'Word';
  const text =
    payload.lang === 'zh'
      ? `${payload.appTitle} ${modeTag} (${subTag}) · ${payload.grade} 级！答对 ${payload.score} 题 · 正确率 ${payload.accuracy}% · 最高连击 ×${payload.bestStreak}\n敢来同题 60 秒反超我吗？ ${shareUrl}`
      : `${payload.appTitle} ${modeTag} (${subTag}) · ${payload.grade}-Rank! ${payload.score} solved · ${payload.accuracy}% accuracy · ×${payload.bestStreak} streak\nBeat my score on the exact same questions: ${shareUrl}`;

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      await navigator.share({ title: payload.appTitle, text, url: shareUrl });
      return 'shared';
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return 'cancelled';
    }
  }

  try {
    await navigator.clipboard.writeText(text);
    return 'copied';
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
    return 'copied';
  }
}
