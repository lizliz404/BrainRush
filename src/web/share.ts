import { PlayMode, SubjectMode } from '../../types';
import { encodeChallengeParam, getDailyIssueNumber } from '../game/progression';
import type { ShellSharePayload } from '../rush-shell/types';
import { getLocalDateSeed } from '../../utils/random';

/** The mode the sharer actually played, in the sharer's language. */
function modeTag(mode: PlayMode, issue: number, zh: boolean): string {
  switch (mode) {
    case PlayMode.DAILY_60:
      return zh ? `每日第 ${issue} 期` : `Daily #${issue}`;
    case PlayMode.CLASSIC:
      return zh ? '经典闯关' : 'Classic';
    case PlayMode.MISTAKE_DRILL:
      return zh ? '错题复仇' : 'Revenge Drill';
    default:
      return zh ? '60 秒冲刺' : '60s Sprint';
  }
}

/** Builds the message a player sends; the invitee always gets a 60-second run of the same questions. */
export function buildShareText(payload: ShellSharePayload, shareUrl: string): string {
  const zh = payload.lang === 'zh';
  const tag = modeTag(payload.playMode, getDailyIssueNumber(getLocalDateSeed()), zh);
  const subject = payload.subjectMode === SubjectMode.MATH ? (zh ? '口算' : 'Math') : zh ? '单词' : 'Word';
  return zh
    ? `${payload.appTitle} ${tag}（${subject}）· ${payload.grade} 级！答对 ${payload.score} 题 · 正确率 ${payload.accuracy}% · 最高连击 ×${payload.bestStreak}\n敢来同题 60 秒反超我吗？ ${shareUrl}`
    : `${payload.appTitle} ${tag} (${subject}) · ${payload.grade}-Rank! ${payload.score} solved · ${payload.accuracy}% accuracy · ×${payload.bestStreak} streak\nBeat my score on the exact same questions: ${shareUrl}`;
}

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
  const text = buildShareText(payload, shareUrl);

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
