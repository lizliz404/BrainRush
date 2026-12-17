/**
 * Zero-Server WeChat Mini-Game Open Data Context (开放数据域).
 * Renders Friend Leaderboard, Group Ranking ("发到群里比一比"),
 * and Result-Screen "Surpass Next Friend" ("再多答 N 题超越 XX") directly onto sharedCanvas.
 *
 * Key lesson from niche-tasks/014 (本山德彪):
 * - Friend name field is `nickname` (NOT `nickName`); fallback safely.
 * - Zero server required; declines degrade silently without blocking gameplay.
 */

interface OpenDataKV {
  key: string;
  value: string;
}

interface OpenDataUser {
  openid?: string;
  nickname?: string;
  nickName?: string;
  avatarUrl?: string;
  KVDataList?: OpenDataKV[];
}

interface RankedEntry {
  name: string;
  score: number;
}

interface OpenDataCtx2D {
  clearRect(x: number, y: number, w: number, h: number): void;
  fillStyle: string;
  strokeStyle: string;
  lineWidth: number;
  font: string;
  textAlign: 'left' | 'center' | 'right';
  textBaseline: 'top' | 'middle' | 'bottom';
  setTransform?(a: number, b: number, c: number, d: number, e: number, f: number): void;
  beginPath?(): void;
  roundRect?(x: number, y: number, w: number, h: number, r: number): void;
  fill?(): void;
  stroke?(): void;
  fillRect(x: number, y: number, w: number, h: number): void;
  strokeRect(x: number, y: number, w: number, h: number): void;
  fillText(text: string, x: number, y: number, maxWidth?: number): void;
}

interface OpenDataWx {
  getSharedCanvas(): {
    width: number;
    height: number;
    getContext(type: '2d'): OpenDataCtx2D | null;
  };
  onMessage(cb: (msg: Record<string, unknown>) => void): void;
  getFriendCloudStorage(opts: {
    keyList: string[];
    success?: (res: { data: OpenDataUser[] }) => void;
    fail?: () => void;
  }): void;
  getGroupCloudStorage?(opts: {
    shareTicket: string;
    keyList: string[];
    success?: (res: { data: OpenDataUser[] }) => void;
    fail?: () => void;
  }): void;
}

declare const wx: OpenDataWx;

function parseBestScore(user: OpenDataUser): number {
  const item = (user.KVDataList ?? []).find((kv) => kv.key === 'br_best');
  if (!item?.value) return 0;
  try {
    const parsed = JSON.parse(item.value);
    const s = Number(parsed?.wxgame?.score ?? parsed?.score ?? 0);
    return Number.isFinite(s) ? s : 0;
  } catch {
    const n = Number.parseInt(item.value, 10);
    return Number.isFinite(n) ? n : 0;
  }
}

function toRankedEntries(users: OpenDataUser[]): RankedEntry[] {
  return users
    .map((u) => ({
      // Explicitly read `nickname` first per niche-tasks/014 pitfall!
      name: String(u.nickname || u.nickName || '好友').slice(0, 10),
      score: parseBestScore(u),
    }))
    .filter((e) => e.score > 0)
    .sort((a, b) => b.score - a.score);
}

function fillRounded(ctx: OpenDataCtx2D, x: number, y: number, w: number, h: number, r: number, fill: string, stroke?: string): void {
  if (typeof ctx.beginPath === 'function' && typeof ctx.roundRect === 'function' && typeof ctx.fill === 'function') {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke && typeof ctx.stroke === 'function') {
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  } else {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.strokeRect(x, y, w, h);
    }
  }
}

function renderLeaderboard(entries: RankedEntry[], title: string, width: number, height: number, dpr: number): void {
  const canvas = wx.getSharedCanvas();
  if (canvas.width <= 0 || canvas.height <= 0) {
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.setTransform?.(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  ctx.lineWidth = 1.5;
  fillRounded(ctx, 1, 1, width - 2, height - 2, 16, '#0F172A', '#38BDF8');

  ctx.fillStyle = '#FACC15';
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'top';
  ctx.fillText(title, width / 2, 16);

  if (entries.length === 0) {
    ctx.fillStyle = '#94A3B8';
    ctx.font = '14px sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText('暂无好友成绩，转发到群里一起比一比！', width / 2, height / 2);
    return;
  }

  const rowH = Math.min(46, Math.floor((height - 68) / Math.max(5, Math.min(8, entries.length))));
  entries.slice(0, 7).forEach((entry, idx) => {
    const y = 52 + idx * rowH;
    fillRounded(
      ctx,
      14,
      y,
      width - 28,
      rowH - 6,
      10,
      idx === 0 ? 'rgba(250, 204, 21, 0.16)' : 'rgba(30, 41, 59, 0.88)',
      idx === 0 ? 'rgba(250, 204, 21, 0.45)' : undefined,
    );

    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillStyle = idx === 0 ? '#FACC15' : idx === 1 ? '#E2E8F0' : idx === 2 ? '#FB923C' : '#94A3B8';
    ctx.font = 'bold 15px monospace';
    ctx.fillText(`#${idx + 1}`, 26, y + (rowH - 6) / 2);

    ctx.fillStyle = '#F8FAFC';
    ctx.font = 'bold 14px sans-serif';
    ctx.fillText(entry.name, 66, y + (rowH - 6) / 2, width - 146);

    ctx.textAlign = 'right';
    ctx.fillStyle = '#38BDF8';
    ctx.font = 'bold 15px monospace';
    ctx.fillText(`${entry.score} 题`, width - 26, y + (rowH - 6) / 2);
  });
}

function renderSurpassBanner(entries: RankedEntry[], selfScore: number, width: number, height: number, dpr: number): void {
  const canvas = wx.getSharedCanvas();
  if (canvas.width <= 0 || canvas.height <= 0) {
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  }
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.setTransform?.(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, width, height);
  const above = entries.filter((e) => e.score > selfScore);
  const nextTarget = above.length > 0 ? above[above.length - 1] : null;

  ctx.lineWidth = 1.5;
  fillRounded(
    ctx,
    1,
    1,
    width - 2,
    height - 2,
    10,
    'rgba(30, 41, 59, 0.94)',
    nextTarget ? '#FACC15' : '#34D399',
  );

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 13px sans-serif';
  if (nextTarget) {
    const gap = nextTarget.score - selfScore;
    ctx.fillStyle = '#FACC15';
    ctx.fillText(`再多答 ${gap} 题就能超越「${nextTarget.name}」(${nextTarget.score}题)！`, width / 2, height / 2, width - 20);
  } else if (entries.length > 0) {
    ctx.fillStyle = '#34D399';
    ctx.fillText('已登顶好友榜第 1 名！发到群里炫耀一下', width / 2, height / 2, width - 20);
  } else {
    ctx.fillStyle = '#94A3B8';
    ctx.fillText('转发给好友或微信群，立刻解锁好友榜 PK', width / 2, height / 2, width - 20);
  }
}

let requestSeq = 0;

wx.onMessage((msg) => {
  const seq = ++requestSeq;
  const type = String(msg?.type ?? '');
  const width = Math.max(200, Number(msg?.width) || 320);
  const height = Math.max(40, Number(msg?.height) || 320);
  const dpr = Math.max(1, Math.min(3, Number(msg?.dpr) || 1));
  const selfScore = Number(msg?.selfScore) || 0;

  if (type === 'clear') {
    const c = wx.getSharedCanvas();
    const ctx = c.getContext('2d');
    ctx?.setTransform?.(1, 0, 0, 1, 0, 0);
    ctx?.clearRect(0, 0, c.width, c.height);
    return;
  }

  if (type === 'group' && typeof msg?.shareTicket === 'string' && msg.shareTicket && typeof wx.getGroupCloudStorage === 'function') {
    wx.getGroupCloudStorage({
      shareTicket: msg.shareTicket,
      keyList: ['br_best'],
      success: (res) => {
        if (seq !== requestSeq) return;
        renderLeaderboard(toRankedEntries(res.data || []), '群排行榜', width, height, dpr);
      },
      fail: () => {
        if (seq !== requestSeq) return;
        renderLeaderboard([], '群排行榜', width, height, dpr);
      },
    });
    return;
  }

  if (type === 'leaderboard' || type === 'surpass' || type === 'group') {
    wx.getFriendCloudStorage({
      keyList: ['br_best'],
      success: (res) => {
        if (seq !== requestSeq) return;
        const entries = toRankedEntries(res.data || []);
        if (type === 'surpass') renderSurpassBanner(entries, selfScore, width, height, dpr);
        else renderLeaderboard(entries, '好友排行榜', width, height, dpr);
      },
      fail: () => {
        if (seq !== requestSeq) return;
        if (type === 'surpass') renderSurpassBanner([], selfScore, width, height, dpr);
        else renderLeaderboard([], '好友排行榜', width, height, dpr);
      },
    });
  }
});
