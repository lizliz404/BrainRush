/**
 * Bilingual copy dictionary for the unified Canvas Rush shell.
 * IMPORTANT: Never hardcode brand names here — always interpolate `appTitle`
 * so WeChat CN release (`WX_RELEASE_CN=1`) has strictly zero English title leakage.
 */

import type { ShellLang } from './types';

export interface ShellCopy {
  tagline: string;
  bestLabel: (n: number) => string;
  mathBtn: string;
  wordBtn: string;
  subjectSection: string;
  modeSection: string;
  modeHint: string;
  difficultySection: string;
  sprint60: string;
  sprint60Sub: string;
  dailyMode: string;
  dailyModeSub: (n: number) => string;
  dailyStreak: (n: number) => string;
  classicMode: string;
  classicModeSub: string;
  difficultyLives: (n: number) => string;
  heroesTab: string;
  worldsTab: string;
  customizeBtn: string;
  tuneBtn: string;
  mistakesBtn: (n: number) => string;
  feedbackBtn: string;
  rankBtn: string;
  soundOn: string;
  soundOff: string;
  langToggle: string;
  rivalBannerTitle: string;
  rivalBannerSub: (score: number, acc: number) => string;
  acceptDuel: string;
  dismiss: string;
  rivalAhead: (d: number) => string;
  rivalBehind: (d: number) => string;
  rivalTied: string;
  rivalWon: (score: number, target: number) => string;
  rivalLost: (score: number, target: number) => string;
  unlockToast: (req: string, prog: number, target: number) => string;
  rivalReceivedToast: (score: number) => string;
  loadingWord: string;
  hintWasd: string;
  hintArrows: string;
  hintTouch: string;
  pausedTitle: string;
  pausedSub: string;
  resume: string;
  restart: string;
  mainMenu: string;
  runComplete: string;
  outOfLives: string;
  drillComplete: string;
  newBest: string;
  solved: string;
  accuracy: string;
  maxStreak: string;
  best: string;
  gapToBest: (n: number) => string;
  gapToRank: (n: number, grade: string) => string;
  unlockedBanner: string;
  equip: string;
  equipped: string;
  revengeDrill: (n: number) => string;
  rescueTimed: string;
  rescueClassic: string;
  playAgain: string;
  duelFriend: string;
  shareGroup: string;
  saveCard: string;
  shareCopiedToast: string;
  shareDoneToast: string;
  cardSavedToast: string;
  favoritesToast: string;
  tuningTitle: string;
  presets: string;
  presetBalanced: string;
  presetAdd20: string;
  presetMulDiv: string;
  presetRemainder: string;
  presetSigned: string;
  operations: string;
  opMixed: string;
  opAddSub: string;
  opMulDiv: string;
  range: string;
  rangeAuto: string;
  range10: string;
  range20: string;
  range50: string;
  remainders: string;
  negatives: string;
  wordDirection: string;
  dirMixed: string;
  dirEnZh: string;
  dirZhEn: string;
  on: string;
  off: string;
  feelSection: string;
  dropPace: string;
  moveSpeed: string;
  lanes: string;
  slow: string;
  normal: string;
  fast: string;
  done: string;
  close: string;
  undo: string;
  dataCleared: string;
}

const EN_COPY: ShellCopy = {
  tagline: 'Solve fast. Catch faster.',
  bestLabel: (n) => `Best ${n}`,
  mathBtn: 'Math',
  wordBtn: 'Word',
  subjectSection: 'Practice',
  modeSection: 'Mode',
  modeHint: 'tap to start',
  difficultySection: 'Difficulty',
  sprint60: '60s Sprint',
  sprint60Sub: 'fast round',
  dailyMode: 'Daily Set',
  dailyModeSub: (n) => `set #${n}`,
  dailyStreak: (n) => `${n}d streak`,
  classicMode: 'Classic',
  classicModeSub: 'untimed',
  difficultyLives: (n) => `${n} ${n === 1 ? 'life' : 'lives'}`,
  heroesTab: 'Heroes',
  worldsTab: 'Worlds',
  customizeBtn: 'Style',
  tuneBtn: 'Tune',
  mistakesBtn: (n) => (n > 0 ? `Mistakes (${n})` : 'Mistakes'),
  feedbackBtn: 'Info',
  rankBtn: 'Friends',
  soundOn: 'SFX',
  soundOff: 'Mute',
  langToggle: '中文',
  rivalBannerTitle: 'Rival Duel',
  rivalBannerSub: (s, a) => `Target ${s} solved (${a}%) · same seed`,
  acceptDuel: 'Accept 60s Duel',
  dismiss: '×',
  rivalAhead: (d) => `+${d} ahead of rival`,
  rivalBehind: (d) => `${d} behind rival`,
  rivalTied: 'Tied with rival',
  rivalWon: (s, t) => `Rival defeated! ${s} vs ${t}`,
  rivalLost: (s, t) => `Rival edged you (${s} vs ${t})`,
  unlockToast: (req, p, t) => `Goal: ${req} (${p}/${t})`,
  rivalReceivedToast: (s) => `Rival challenge loaded: beat ${s}!`,
  loadingWord: 'Loading word deck…',
  hintWasd: 'A / D move  ·  Space / S slam  ·  1–5 lane',
  hintArrows: '← / → move  ·  Space / ↓ slam  ·  1–5 lane',
  hintTouch: 'Slide or tap any tile to catch',
  pausedTitle: 'Paused',
  pausedSub: 'Tiles are frozen right where you left them.',
  resume: 'Resume',
  restart: 'Restart Run',
  mainMenu: 'Menu',
  runComplete: 'Sprint Complete',
  outOfLives: 'Out of Lives',
  drillComplete: 'Mistakes Cleared',
  newBest: 'NEW BEST',
  solved: 'SOLVED',
  accuracy: 'ACCURACY',
  maxStreak: 'STREAK',
  best: 'BEST',
  gapToBest: (n) => `Only ${n} away from Personal Best!`,
  gapToRank: (n, g) => `Only ${n} more for ${g}-Rank!`,
  unlockedBanner: 'NEW UNLOCK!',
  equip: 'Equip',
  equipped: 'Active',
  revengeDrill: (n) => `Revenge Drill (${n} ${n === 1 ? 'mistake' : 'mistakes'})`,
  rescueTimed: '▶ Watch Ad · +15s Overtime',
  rescueClassic: '▶ Watch Ad · Revive & Continue',
  playAgain: 'Play Again',
  duelFriend: 'Duel Friend',
  shareGroup: 'Group Rank',
  saveCard: 'Save Card',
  shareCopiedToast: 'Challenge link copied — send to a friend!',
  shareDoneToast: 'Challenge shared!',
  cardSavedToast: 'Score card PNG saved!',
  favoritesToast: 'Add to Favorites for instant daily sprints!',
  tuningTitle: 'Practice & Arena Feel',
  presets: 'Quick Presets',
  presetBalanced: 'Balanced',
  presetAdd20: 'Add ≤20',
  presetMulDiv: 'Mul/Div',
  presetRemainder: 'Rem',
  presetSigned: 'Signed',
  operations: 'Operations',
  opMixed: 'Mixed',
  opAddSub: '+ / −',
  opMulDiv: '× / ÷',
  range: 'Range',
  rangeAuto: 'Auto',
  range10: '≤ 10',
  range20: '≤ 20',
  range50: '50+',
  remainders: 'Remainders',
  negatives: 'Negatives',
  wordDirection: 'Direction',
  dirMixed: 'Mixed',
  dirEnZh: 'EN → ZH',
  dirZhEn: 'ZH → EN',
  on: 'ON',
  off: 'OFF',
  feelSection: 'Arena Feel',
  dropPace: 'Drop',
  moveSpeed: 'Move',
  lanes: 'Lanes',
  slow: 'Chill',
  normal: 'Snappy',
  fast: 'Turbo',
  done: 'Done',
  close: 'Close',
  undo: 'Undo',
  dataCleared: 'Local data reset.',
};

const ZH_COPY: ShellCopy = {
  tagline: '算得快，接得更爽',
  bestLabel: (n) => `最高 ${n} 题`,
  mathBtn: '口算',
  wordBtn: '单词',
  subjectSection: '练什么',
  modeSection: '怎么玩',
  modeHint: '点一下直接开局',
  difficultySection: '难度',
  sprint60: '60 秒冲刺',
  sprint60Sub: '限时快冲',
  dailyMode: '每日同题',
  dailyModeSub: (n) => `第 ${n} 期`,
  dailyStreak: (n) => `连签 ${n} 天`,
  classicMode: '经典闯关',
  classicModeSub: '不限时',
  difficultyLives: (n) => `${n} 条命`,
  heroesTab: '像素角色',
  worldsTab: '场景皮肤',
  customizeBtn: '换装',
  tuneBtn: '设置',
  mistakesBtn: (n) => (n > 0 ? `错题(${n})` : '错题本'),
  feedbackBtn: '关于',
  rankBtn: '好友榜',
  soundOn: '音效',
  soundOff: '静音',
  langToggle: 'EN',
  rivalBannerTitle: '好友同题挑战',
  rivalBannerSub: (s, a) => `目标 ${s} 题 (${a}%) · 同套题PK`,
  acceptDuel: '接招 · 60 秒同题开冲',
  dismiss: '×',
  rivalAhead: (d) => `领先对手 +${d} 题`,
  rivalBehind: (d) => `落后对手 ${d} 题`,
  rivalTied: '与对手持平',
  rivalWon: (s, t) => `反超对手！${s} : ${t}`,
  rivalLost: (s, t) => `惜败对手（${s} : ${t}）`,
  unlockToast: (req, p, t) => `解锁条件：${req} (${p}/${t})`,
  rivalReceivedToast: (s) => `收到好友同题挑战：目标 ${s} 题！`,
  loadingWord: '正在加载词库…',
  hintWasd: 'A / D 移动  ·  空格 / S 速降  ·  1–5 选道',
  hintArrows: '← / → 移动  ·  空格 / ↓ 速降  ·  1–5 选道',
  hintTouch: '滑动或点击方块直接接住',
  pausedTitle: '已暂停',
  pausedSub: '方块已定格在当前位置',
  resume: '继续冲刺',
  restart: '重开本局',
  mainMenu: '返回主页',
  runComplete: '本局结算',
  outOfLives: '血量用完',
  drillComplete: '错题清零',
  newBest: '破纪录',
  solved: '答对',
  accuracy: '正确率',
  maxStreak: '最高连击',
  best: '最高分',
  gapToBest: (n) => `只差 ${n} 题打破个人纪录！`,
  gapToRank: (n, g) => `再多答 ${n} 题冲上 ${g} 级！`,
  unlockedBanner: '新解锁！',
  equip: '立即换上',
  equipped: '已装备',
  revengeDrill: (n) => `错题复仇（${n} 题）`,
  rescueTimed: '▶ 看视频 +15 秒加时冲刺',
  rescueClassic: '▶ 看视频满血复活继续',
  playAgain: '再来一局',
  duelFriend: '好友同题 PK',
  shareGroup: '发到群里比一比',
  saveCard: '存战绩图',
  shareCopiedToast: '同题挑战链接已复制，快发给好友！',
  shareDoneToast: '已分享同题挑战！',
  cardSavedToast: '战绩图已保存！',
  favoritesToast: '点右上角「···」添加到我的小程序，明天秒开！',
  tuningTitle: '题型与手感设置',
  presets: '快捷方案',
  presetBalanced: '均衡',
  presetAdd20: '20内加减',
  presetMulDiv: '乘除',
  presetRemainder: '余数',
  presetSigned: '负数',
  operations: '运算类型',
  opMixed: '混合',
  opAddSub: '加减',
  opMulDiv: '乘除',
  range: '数值范围',
  rangeAuto: '渐进',
  range10: '10以内',
  range20: '20以内',
  range50: '50以上',
  remainders: '带余数',
  negatives: '含负数',
  wordDirection: '出题方向',
  dirMixed: '中英混合',
  dirEnZh: '英 → 中',
  dirZhEn: '中 → 英',
  on: '开',
  off: '关',
  feelSection: '手感调节',
  dropPace: '下落',
  moveSpeed: '移动',
  lanes: '道数',
  slow: '舒缓',
  normal: '爽快',
  fast: '极速',
  done: '完成',
  close: '关闭',
  undo: '撤销',
  dataCleared: '本机数据已重置',
};

export function getShellCopy(lang: ShellLang): ShellCopy {
  return lang === 'zh' ? ZH_COPY : EN_COPY;
}
