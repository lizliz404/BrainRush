import { AvatarConfig, PlayMode, SubjectMode, WorldId } from '../../types';
import { drawStudioCharacter } from './characterSprites';
import { computeRunRank, getDailyIssueNumber } from './progression';
import { getArenaTheme } from './themes';
import { getLocalDateSeed } from '../../utils/random';

export interface ScoreCardPayload {
  score: number;
  accuracy: number;
  bestStreak: number;
  playMode: PlayMode;
  subjectMode: SubjectMode;
  avatar: AvatarConfig;
  worldId: WorldId;
  beatRival?: boolean;
  rivalScore?: number;
}

/**
 * Renders a crisp 800x440 arcade score poster PNG on an offscreen Canvas
 * so students can save/drop their S-Rank / Daily #N / Rival Victory card into chats!
 */
export const downloadScoreCardPng = (payload: ScoreCardPayload): void => {
  const { score, accuracy, bestStreak, playMode, subjectMode, avatar, worldId, beatRival, rivalScore } =
    payload;
  const theme = getArenaTheme(worldId);
  const rank = computeRunRank(score, accuracy);

  const canvas = document.createElement('canvas');
  canvas.width = 800;
  canvas.height = 440;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Background gradient
  const bg = ctx.createLinearGradient(0, 0, 0, 440);
  bg.addColorStop(0, theme.skyTop);
  bg.addColorStop(1, theme.skyBottom);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 800, 440);

  // Subtle decorative border
  ctx.strokeStyle = theme.accent;
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, 764, 404);

  // Brand + Mode Tag
  const modeLabel =
    playMode === PlayMode.DAILY_60
      ? `DAILY #${getDailyIssueNumber(getLocalDateSeed())}`
      : playMode === PlayMode.QUICK_60
        ? '60S SPRINT'
        : playMode === PlayMode.MISTAKE_DRILL
          ? 'MISTAKE DRILL'
          : 'CLASSIC';
  const subjectLabel = subjectMode === SubjectMode.MATH ? 'MATH' : 'WORD';

  ctx.fillStyle = theme.accent;
  ctx.font = '700 18px "Silkscreen", "JetBrains Mono Variable", monospace';
  ctx.fillText(`BRAIN RUSH · ${modeLabel} · ${subjectLabel}`, 48, 66);

  // Giant Rank Stamp
  ctx.fillStyle = rank.color;
  ctx.font = '700 104px "Silkscreen", "JetBrains Mono Variable", monospace';
  ctx.fillText(rank.grade, 48, 186);

  ctx.fillStyle = theme.uiText;
  ctx.font = '700 22px "Space Grotesk Variable", sans-serif';
  ctx.fillText(rank.label.en, 48, 224);

  if (beatRival && rivalScore !== undefined) {
    ctx.fillStyle = theme.emerald;
    ctx.font = '700 17px "JetBrains Mono Variable", monospace';
    ctx.fillText(`RIVAL DEFEATED (${score} vs ${rivalScore})`, 48, 256);
  }

  // Stats strip
  const stats = [
    { k: 'SOLVED', v: String(score) },
    { k: 'ACCURACY', v: `${accuracy}%` },
    { k: 'MAX STREAK', v: `×${bestStreak}` },
  ];
  stats.forEach((st, i) => {
    const sx = 48 + i * 170;
    ctx.fillStyle = theme.uiMuted;
    ctx.font = '700 13px "JetBrains Mono Variable", monospace';
    ctx.fillText(st.k, sx, 314);
    ctx.fillStyle = theme.uiText;
    ctx.font = '700 36px "JetBrains Mono Variable", monospace';
    ctx.fillText(st.v, sx, 354);
  });

  // Character showcase on the right
  ctx.strokeStyle = theme.floorLine;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(575, 344);
  ctx.lineTo(745, 344);
  ctx.stroke();

  drawStudioCharacter(ctx, {
    x: 660,
    y: 344,
    size: 108,
    avatar,
    mood: 'happy',
    timeMs: 120,
    showShadow: true,
    shadowColor: theme.isLight ? 'rgba(15,23,42,0.16)' : 'rgba(0,0,0,0.45)',
    feverColor: theme.gold,
  });

  // Footer domain
  ctx.fillStyle = theme.uiMuted;
  ctx.font = '700 16px "JetBrains Mono Variable", monospace';
  ctx.fillText('brainrush.run/rush/', 48, 398);

  const url = canvas.toDataURL('image/png');
  const link = document.createElement('a');
  link.href = url;
  link.download = `brain-rush-${rank.grade.replace('+', 'plus')}-${score}.png`;
  link.click();
};
