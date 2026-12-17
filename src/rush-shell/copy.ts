/**
 * Bilingual copy dictionary for the unified Canvas Rush shell.
 * IMPORTANT: Never hardcode brand names here — always interpolate `appTitle`
 * so WeChat CN release (`WX_RELEASE_CN=1`) has strictly zero English title leakage.
 */

import type { ShellLang } from './types';

declare const __WX_CN_RELEASE__: boolean | undefined;

export interface ShellCopy {
  tagline: string;
  bestLabel: (n: number) => string;
  mathBtn: string;
  wordBtn: string;
  sprint60: string;
  dailyMode: string;
  dailyStreak: (n: number) => string;
  classicMode: string;
  startQuick60: string;
  startDaily60: string;
  startClassic: string;
  cueFirstTime: string;
  cueQuick60: string;
  cueQuick60Wechat: string;
  cueDaily60: string;
  cueClassic: (lives: number) => string;
  hintTouchWave1: string;
  heroesTab: string;
  worldsTab: string;
  customizeBtn: string;
  /** A nav label. The count belongs in the mistake book's own tabs, not here. */
  mistakesBtn: string;
  rankBtn: string;
  langToggle: string;
  rivalBannerTitle: string;
  rivalBannerSub: (score: number) => string;
  acceptDuel: string;
  dismiss: string;
  unlockToast: (req: string, prog: number, target: number) => string;
  loadingWord: string;
  hintWasd: string;
  hintArrows: string;
  pausedTitle: string;
  resume: string;
  restart: string;
  mainMenu: string;
  shareGroup: string;
  shareCopiedToast: string;
  shareDoneToast: string;
  favoritesToast: string;
  close: string;
  undo: string;
  dataCleared: string;
}

const EN_COPY: ShellCopy | null =
  typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__
    ? null
    : {
  tagline: 'Solve fast. Catch faster.',
  bestLabel: (n) => `Best: ${n} solved`,
  mathBtn: 'Math',
  wordBtn: 'Word',
  sprint60: '60s Sprint',
  dailyMode: 'Daily Challenge',
  dailyStreak: (n) => `${n}d streak`,
  classicMode: 'Classic',
  startQuick60: 'Start 60s Sprint',
  startDaily60: 'Start Daily Challenge',
  startClassic: 'Start Classic Run',
  cueFirstTime: 'Pick options below & hit Start · catch right answers',
  cueQuick60: '60s unlimited lives · mistakes saved automatically',
  cueQuick60Wechat: '60s unlimited lives · review mistakes after the run',
  cueDaily60: 'Same daily set for everyone · compare every day',
  cueClassic: (lives) => `${lives} lives · custom math topics apply in Settings`,
  hintTouchWave1: 'Tap a lane below to catch · tap again to drop',
  heroesTab: 'Heroes',
  worldsTab: 'Worlds',
  customizeBtn: 'Style',
  mistakesBtn: 'Mistakes',
  rankBtn: 'Friends',
  langToggle: '中文',
  rivalBannerTitle: 'Friend challenge',
  rivalBannerSub: (s) => `They scored ${s} in 60s · same questions`,
  acceptDuel: 'Take the challenge',
  dismiss: '×',
  unlockToast: (req, p, t) => `Unlock: ${req} (${p}/${t})`,
  loadingWord: 'Loading words…',
  hintWasd: 'A / D move · Space slam',
  hintArrows: '← / → move · Space slam',
  pausedTitle: 'Paused',
  resume: 'Resume',
  restart: 'Restart Run',
  mainMenu: 'Menu',
  shareGroup: 'Group Rank',
  shareCopiedToast: 'Challenge link copied — send to a friend!',
  shareDoneToast: 'Challenge shared!',
  favoritesToast: 'Add to Favorites for instant daily sprints!',
  close: 'Close',
  undo: 'Undo',
  dataCleared: 'Local data reset.',
};

const ZH_COPY: ShellCopy = {
  tagline: '算得快，接得更爽',
  bestLabel: (n) => `最高纪录：答对 ${n} 题`,
  mathBtn: '口算',
  wordBtn: '单词',
  sprint60: '60 秒冲刺',
  dailyMode: '每日挑战',
  dailyStreak: (n) => `连签 ${n} 天`,
  classicMode: '经典闯关',
  startQuick60: '开始 60 秒冲刺',
  startDaily60: '开始每日挑战',
  startClassic: '开始经典闯关',
  cueFirstTime: '选好选项点下方开始 · 左右接住正确答案',
  cueQuick60: '60 秒不扣命，错题自动记入错题本',
  cueQuick60Wechat: '60 秒不扣命，错题自动记录，局末一键复仇',
  cueDaily60: '全员今日同题 · 每天可对比进步',
  cueClassic: (lives) => `${lives} 条命稳打 · 支持设置里自定义题型`,
  hintTouchWave1: '点下方轨道移动接答案 · 再点脚下加速',
  heroesTab: '像素角色',
  worldsTab: '场景皮肤',
  customizeBtn: '外观',
  mistakesBtn: '错题本',
  rankBtn: '好友榜',
  langToggle: 'EN',
  rivalBannerTitle: '好友挑战',
  rivalBannerSub: (s) => `60 秒答对 ${s} 题 · 同一套题`,
  acceptDuel: '接招 · 60 秒同题开冲',
  dismiss: '×',
  unlockToast: (req, p, t) => `解锁：${req}（${p}/${t}）`,
  loadingWord: '正在加载词库…',
  hintWasd: 'A / D 移动 · 空格速降',
  hintArrows: '← / → 移动 · 空格速降',
  pausedTitle: '已暂停',
  resume: '继续冲刺',
  restart: '重开本局',
  mainMenu: '返回主页',
  shareGroup: '发到群里比一比',
  shareCopiedToast: '同题挑战链接已复制，快发给好友！',
  shareDoneToast: '已分享同题挑战！',
  favoritesToast: '点右上角「···」添加到我的小程序，明天秒开！',
  close: '关闭',
  undo: '撤销',
  dataCleared: '本机数据已重置',
};

export function getShellCopy(lang: ShellLang): ShellCopy {
  if (typeof __WX_CN_RELEASE__ !== 'undefined' && __WX_CN_RELEASE__) return ZH_COPY;
  return lang === 'zh' || !EN_COPY ? ZH_COPY : EN_COPY;
}
