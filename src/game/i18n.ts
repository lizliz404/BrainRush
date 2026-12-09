import { Language } from './storage';

export interface CopyDict {
  brand: string;
  tagline: string;
  mathMode: string;
  mathSample: string;
  wordMode: string;
  wordSample: string;
  sprint60: string;
  classicMode: string;
  dailySprint: string;
  dailyIssue: (n: number) => string;
  dailyStreak: (n: number) => string;
  mistakeDrill: string;
  best: string;
  score: string;
  solved: string;
  accuracy: string;
  streak: string;
  bestStreak: string;
  timer: string;
  lives: string;
  newRecord: string;
  fever: string;
  flow: string;
  difficulty: string;
  tuning: string;
  tuningTitle: string;
  questionSettings: string;
  feelSettings: string;
  operationFocus: string;
  numberRange: string;
  operationRandom: string;
  operationAddSub: string;
  operationMulDiv: string;
  rangeRandom: string;
  rangeWithin10: string;
  rangeWithin20: string;
  rangeAbove50: string;
  allowRemainder: string;
  allowNegative: string;
  wordDirection: string;
  directionMixed: string;
  directionEnToZh: string;
  directionZhToEn: string;
  toggleOn: string;
  toggleOff: string;
  presets: string;
  presetBalanced: string;
  presetAdd20: string;
  presetMulDiv: string;
  presetRemainder: string;
  presetSigned: string;
  dropPace: string;
  moveSpeed: string;
  blockCount: string;
  paceSlow: string;
  paceNormal: string;
  paceFast: string;
  heroesTab: string;
  worldsTab: string;
  lockedHint: string;
  newUnlockTitle: string;
  equipNow: string;
  equippedLabel: string;
  rivalBannerTitle: string;
  rivalBannerDesc: (score: number, acc: number) => string;
  acceptDuel: string;
  dismissDuel: string;
  rivalHudLabel: string;
  rivalAhead: (diff: number) => string;
  rivalBehind: (diff: number) => string;
  rivalTied: string;
  rivalWon: (score: number, target: number) => string;
  rivalLost: (score: number, target: number) => string;
  challengeFriend: string;
  challengeCopied: string;
  savePoster: string;
  gapToNextRank: (gap: number, grade: string) => string;
  gapToBest: (gap: number) => string;
  paused: string;
  pausedHint: string;
  resume: string;
  restart: string;
  mainMenu: string;
  tryAgain: string;
  runComplete: string;
  timeUp: string;
  drillComplete: string;
  outOfLives: string;
  copyResult: string;
  copiedResult: string;
  practiceMistakes: string;
  mistakesCount: string;
  mistakeBook: string;
  exportCsv: string;
  clearMistakes: string;
  noMistakes: string;
  yourAnswer: string;
  correctAnswer: string;
  missedLabel: string;
  timedBoard: string;
  timedBoardEmpty: string;
  desktopMoveHintWasd: string;
  desktopMoveHintArrows: string;
  desktopSlamHint: string;
  desktopLaneHint: string;
  touchArenaHint: string;
  feedback: string;
  feedbackTitle: string;
  feedbackHint: string;
  feedbackPlaceholder: string;
  feedbackSubmit: string;
  feedbackSubmitting: string;
  feedbackSubmitted: string;
  feedbackError: string;
  feedbackTabForm: string;
  feedbackWechat: string;
  feedbackWechatHint: string;
  feedbackWechatQrAlt: string;
  storyTitle: string;
  storyKicker: string;
  storyParagraphs: string[];
  storyClose: string;
  exportData: string;
  clearData: string;
  dataExported: string;
  dataCleared: string;
  undo: string;
  close: string;
  done: string;
  soundOn: string;
  soundOff: string;
  pauseGame: string;
  exitGame: string;
  help: string;
  pepWordsTooltip: string;
  livesUnit: (n: number) => string;
}

export const COPY: Record<Language, CopyDict> = {
  en: {
    brand: 'Brain Rush',
    tagline: 'Solve fast. Catch faster.',
    mathMode: 'Math',
    mathSample: '12 × 7 = ?',
    wordMode: 'Word',
    wordSample: 'swift · 敏捷',
    sprint60: '60s Sprint',
    classicMode: 'Classic',
    dailySprint: 'Daily',
    dailyIssue: (n) => `Daily #${n}`,
    dailyStreak: (n) => `${n}d streak`,
    mistakeDrill: 'Mistake Drill',
    best: 'Best',
    score: 'Solved',
    solved: 'Solved',
    accuracy: 'Accuracy',
    streak: 'Streak',
    bestStreak: 'Max Streak',
    timer: 'Time',
    lives: 'Lives',
    newRecord: 'NEW BEST',
    fever: 'FEVER',
    flow: 'FLOW',
    difficulty: 'Difficulty',
    tuning: 'Tune',
    tuningTitle: 'Practice & Pace',
    questionSettings: 'Questions',
    feelSettings: 'Arena Feel',
    operationFocus: 'Operations',
    numberRange: 'Range',
    operationRandom: 'Mixed',
    operationAddSub: '+ / −',
    operationMulDiv: '× / ÷',
    rangeRandom: 'Adaptive',
    rangeWithin10: '≤ 10',
    rangeWithin20: '≤ 20',
    rangeAbove50: '50+',
    allowRemainder: 'Remainders',
    allowNegative: 'Negatives',
    wordDirection: 'Direction',
    directionMixed: 'Mixed',
    directionEnToZh: 'EN → ZH',
    directionZhToEn: 'ZH → EN',
    toggleOn: 'On',
    toggleOff: 'Off',
    presets: 'Quick Presets',
    presetBalanced: 'Balanced',
    presetAdd20: 'Add/Sub ≤20',
    presetMulDiv: 'Mul/Div',
    presetRemainder: 'Remainders',
    presetSigned: 'Signed 50+',
    dropPace: 'Drop Speed',
    moveSpeed: 'Runner Speed',
    blockCount: 'Lanes',
    paceSlow: 'Chill',
    paceNormal: 'Snappy',
    paceFast: 'Turbo',
    heroesTab: 'Heroes',
    worldsTab: 'Worlds',
    lockedHint: 'Unlock goal',
    newUnlockTitle: 'Unlocked!',
    equipNow: 'Equip',
    equippedLabel: 'Active',
    rivalBannerTitle: 'Rival Challenge',
    rivalBannerDesc: (s, a) => `Target ${s} solved (${a}%) on the exact same question set.`,
    acceptDuel: 'Accept 60s Duel',
    dismissDuel: 'Dismiss',
    rivalHudLabel: 'Rival',
    rivalAhead: (d) => `+${d} ahead`,
    rivalBehind: (d) => `${d} behind`,
    rivalTied: 'Tied',
    rivalWon: (s, t) => `You beat the rival! ${s} vs ${t}`,
    rivalLost: (s, t) => `Rival edged you (${s} vs ${t}) — rematch!`,
    challengeFriend: 'Duel Friend',
    challengeCopied: 'Copied!',
    savePoster: 'Save Card',
    gapToNextRank: (g, gr) => `Only ${g} more for ${gr}-Rank`,
    gapToBest: (g) => `Only ${g} away from your Personal Best`,
    paused: 'Paused',
    pausedHint: 'Tiles are frozen right where you left them.',
    resume: 'Resume',
    restart: 'Restart Run',
    mainMenu: 'Menu',
    tryAgain: 'Play Again',
    runComplete: 'Sprint Complete',
    timeUp: '60 seconds up',
    drillComplete: 'Mistakes Cleared',
    outOfLives: 'Out of lives',
    copyResult: 'Copy Text',
    copiedResult: 'Copied!',
    practiceMistakes: 'Drill Mistakes',
    mistakesCount: 'Mistakes',
    mistakeBook: 'Mistake Book',
    exportCsv: 'Export CSV',
    clearMistakes: 'Clear',
    noMistakes: 'Zero mistakes right now. Missed questions land here for quick review.',
    yourAnswer: 'Picked',
    correctAnswer: 'Answer',
    missedLabel: 'Missed',
    timedBoard: 'Local 60s Best Runs',
    timedBoardEmpty: 'Complete a 60s Sprint to record local runs.',
    desktopMoveHintWasd: 'A / D move',
    desktopMoveHintArrows: '← / → move',
    desktopSlamHint: '↓ / Space slam',
    desktopLaneHint: '1–5 lane',
    touchArenaHint: 'Slide or tap any tile to catch',
    feedback: 'Feedback',
    feedbackTitle: 'Send Feedback',
    feedbackHint: 'Tell Liz what felt off or what you want next.',
    feedbackPlaceholder: 'e.g. Love the Starfield world! Would love a 3-digit mental math preset…',
    feedbackSubmit: 'Send Feedback',
    feedbackSubmitting: 'Sending…',
    feedbackSubmitted: 'Sent — thank you!',
    feedbackError: 'Could not reach feedback service right now.',
    feedbackTabForm: 'Message',
    feedbackWechat: 'WeChat',
    feedbackWechatHint: 'Scan to message Liz directly with ideas or screenshots.',
    feedbackWechatQrAlt: 'Liz WeChat QR code',
    storyTitle: 'Why Brain Rush exists',
    storyKicker: 'Born from a 10-year-old brother’s arcade challenge.',
    storyParagraphs: [
      'A 10-year-old brother asked for a faster way to practice mental math: drop answers from the sky, sprint under the right tile, and chain combos before the timer runs out.',
      'Brain Rush keeps every run tight and competitive: 60-second sprints, numbered daily seeds, rival challenge links on identical question sets, unlockable worlds and pixel heroes, and instant mistake drills.',
      'All scores, unlocks, mistakes, and settings stay locally in your browser — no login, instant play.',
    ],
    storyClose: 'Back to game',
    exportData: 'Export JSON',
    clearData: 'Reset data',
    dataExported: 'Local data exported.',
    dataCleared: 'Local data reset.',
    undo: 'Undo',
    close: 'Close',
    done: 'Done',
    soundOn: 'Mute',
    soundOff: 'Unmute',
    pauseGame: 'Pause',
    exitGame: 'Back to menu',
    help: 'About & Feedback',
    pepWordsTooltip: 'PEP Words',
    livesUnit: (n) => (n === 1 ? '1 life' : `${n} lives`),
  },
  zh: {
    brand: '头脑冲刺',
    tagline: '算得快，接得更爽。',
    mathMode: '口算冲刺',
    mathSample: '12 × 7 = ?',
    wordMode: '单词冲刺',
    wordSample: 'swift · 敏捷',
    sprint60: '60 秒冲刺',
    classicMode: '经典闯关',
    dailySprint: '每日一关',
    dailyIssue: (n) => `每日第 ${n} 期`,
    dailyStreak: (n) => `连签 ${n} 天`,
    mistakeDrill: '错题复仇',
    best: '最高',
    score: '答对',
    solved: '答对',
    accuracy: '正确率',
    streak: '连击',
    bestStreak: '最高连击',
    timer: '倒计时',
    lives: '生命',
    newRecord: '破纪录',
    fever: '狂热',
    flow: '心流',
    difficulty: '难度',
    tuning: '设置',
    tuningTitle: '题型与手感设置',
    questionSettings: '出题设置',
    feelSettings: '手感调节',
    operationFocus: '运算类型',
    numberRange: '数值范围',
    operationRandom: '随机混合',
    operationAddSub: '加减法',
    operationMulDiv: '乘除法',
    rangeRandom: '渐进难度',
    rangeWithin10: '10 以内',
    rangeWithin20: '20 以内',
    rangeAbove50: '50 以上',
    allowRemainder: '带余数除法',
    allowNegative: '包含负数',
    wordDirection: '出题方向',
    directionMixed: '中英混合',
    directionEnToZh: '英 → 中',
    directionZhToEn: '中 → 英',
    toggleOn: '开',
    toggleOff: '关',
    presets: '快捷方案',
    presetBalanced: '均衡',
    presetAdd20: '20 内加减',
    presetMulDiv: '乘除专项',
    presetRemainder: '余数练习',
    presetSigned: '50+ 负数',
    dropPace: '下落速度',
    moveSpeed: '移动速度',
    blockCount: '同时选项',
    paceSlow: '舒缓',
    paceNormal: '爽快',
    paceFast: '极速',
    heroesTab: '像素角色',
    worldsTab: '场景皮肤',
    lockedHint: '解锁条件',
    newUnlockTitle: '新解锁！',
    equipNow: '立即换上',
    equippedLabel: '使用中',
    rivalBannerTitle: '好友同题挑战',
    rivalBannerDesc: (s, a) => `对手在这套题答对了 ${s} 题（正确率 ${a}%），60 秒内反超 TA！`,
    acceptDuel: '接招 · 60 秒开冲',
    dismissDuel: '取消挑战',
    rivalHudLabel: '对手',
    rivalAhead: (d) => `领先 +${d}`,
    rivalBehind: (d) => `落后 ${d}`,
    rivalTied: '持平',
    rivalWon: (s, t) => `成功反超对手！${s} : ${t}`,
    rivalLost: (s, t) => `惜败给对手（${s} : ${t}）— 再战一局！`,
    challengeFriend: '同题 PK',
    challengeCopied: '已复制!',
    savePoster: '存战绩图',
    gapToNextRank: (g, gr) => `再多答 ${g} 题就能冲上 ${gr} 级`,
    gapToBest: (g) => `只差 ${g} 题就能打破你的个人纪录`,
    paused: '已暂停',
    pausedHint: '答案方块已经定格在这里。',
    resume: '继续',
    restart: '重开本局',
    mainMenu: '返回主页',
    tryAgain: '再来一局',
    runComplete: '本局结算',
    timeUp: '60 秒时间到',
    drillComplete: '错题全部清零',
    outOfLives: '血量用完',
    copyResult: '复制文字',
    copiedResult: '已复制！',
    practiceMistakes: '重刷本局错题',
    mistakesCount: '错题',
    mistakeBook: '错题本',
    exportCsv: '导出 CSV',
    clearMistakes: '清空',
    noMistakes: '目前零错题——答错或漏掉的题目会收在这里，随时一键重刷。',
    yourAnswer: '你选了',
    correctAnswer: '正确答案',
    missedLabel: '漏接',
    timedBoard: '本机 60 秒榜',
    timedBoardEmpty: '完成一局 60 秒冲刺，成绩会记在这里。',
    desktopMoveHintWasd: 'A / D 移动',
    desktopMoveHintArrows: '← / → 移动',
    desktopSlamHint: '↓ / 空格速降',
    desktopLaneHint: '1–5 直选道',
    touchArenaHint: '滑动或点选方块即可接住',
    feedback: '反馈',
    feedbackTitle: '提建议 / 报错',
    feedbackHint: '一句话说明哪里不顺手就行。',
    feedbackPlaceholder: '例如：星空和暖木皮肤很爽，希望再加一个三位数口算方案……',
    feedbackSubmit: '发送反馈',
    feedbackSubmitting: '发送中…',
    feedbackSubmitted: '已收到，感谢！',
    feedbackError: '暂时连不上反馈接口，可稍后重试或微信直接发给 Liz。',
    feedbackTabForm: '站内提交',
    feedbackWechat: '微信',
    feedbackWechatHint: '扫码直接发截图、录屏或建议给 Liz。',
    feedbackWechatQrAlt: 'Liz 微信二维码',
    storyTitle: '为什么做头脑冲刺',
    storyKicker: '一个 10 岁弟弟的街机点子，做成 60 秒竞技冲刺。',
    storyParagraphs: [
      '家里 10 岁弟弟最初提了个点子：能不能把口算题做成接答案小游戏，让正确数字从天上掉下来，跑去接对的、躲错的？',
      '头脑冲刺把节奏做得更上头：60 秒极速冲刺、每日同题连签、甩链接和好友同题 PK、局内解锁不同场景皮肤和像素小人，结束后顺手一轮清光错题。',
      '所有成绩、解锁进度、错题本和手感设置都保存在当前设备浏览器里，打开即玩、零等待。',
    ],
    storyClose: '回到游戏',
    exportData: '导出 JSON',
    clearData: '重置数据',
    dataExported: '本机数据已导出。',
    dataCleared: '本机数据已重置。',
    undo: '撤销',
    close: '关闭',
    done: '完成',
    soundOn: '静音',
    soundOff: '开启声音',
    pauseGame: '暂停',
    exitGame: '返回主页',
    help: '关于与反馈',
    pepWordsTooltip: 'PEP Words',
    livesUnit: (n) => `${n} 条命`,
  },
};
