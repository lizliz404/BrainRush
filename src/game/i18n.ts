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
  mistakeDrill: string;
  best: string;
  score: string;
  solved: string;
  accuracy: string;
  streak: string;
  bestStreak: string;
  pace: string;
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
  pickRunner: string;
  tapRunnerHint: string;
  tapRunnerHintTouch: string;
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
  allGames: string;
  livesUnit: (n: number) => string;
}

export const COPY: Record<Language, CopyDict> = {
  en: {
    brand: 'Brain Rush',
    tagline: 'Solve fast. Catch faster.',
    mathMode: 'Math Sprint',
    mathSample: '12 × 7 = ?',
    wordMode: 'Word Sprint',
    wordSample: 'swift · 敏捷',
    sprint60: '60s Sprint',
    classicMode: 'Classic',
    dailySprint: 'Daily 60s',
    mistakeDrill: 'Mistake Drill',
    best: 'Best',
    score: 'Solved',
    solved: 'Solved',
    accuracy: 'Accuracy',
    streak: 'Streak',
    bestStreak: 'Max Streak',
    pace: 'Q / min',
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
    presets: 'Presets',
    presetBalanced: 'Balanced',
    presetAdd20: 'Add/Sub 20',
    presetMulDiv: 'Mul/Div',
    presetRemainder: 'Remainders',
    presetSigned: 'Signed 50+',
    dropPace: 'Drop Speed',
    moveSpeed: 'Runner Speed',
    blockCount: 'Lanes',
    paceSlow: 'Chill',
    paceNormal: 'Crisp',
    paceFast: 'Turbo',
    pickRunner: 'Runner',
    tapRunnerHint: 'Click to cheer',
    tapRunnerHintTouch: 'Tap to cheer',
    paused: 'Paused',
    pausedHint: 'Tiles are frozen right where you left them.',
    resume: 'Resume',
    restart: 'Restart',
    mainMenu: 'Menu',
    tryAgain: 'Play Again',
    runComplete: 'Sprint Complete',
    timeUp: '60 seconds up',
    drillComplete: 'Mistakes Cleared',
    outOfLives: 'Out of lives',
    copyResult: 'Copy Result',
    copiedResult: 'Copied!',
    practiceMistakes: 'Drill Mistakes',
    mistakesCount: 'Mistakes',
    mistakeBook: 'Mistake Book',
    exportCsv: 'Export CSV',
    clearMistakes: 'Clear',
    noMistakes: 'Clean slate — missed answers appear here for fast review and replay.',
    yourAnswer: 'Picked',
    correctAnswer: 'Answer',
    missedLabel: 'Missed',
    timedBoard: 'Local 60s Top Runs',
    timedBoardEmpty: 'Finish a 60s sprint to log your personal record.',
    desktopMoveHintWasd: 'A / D move',
    desktopMoveHintArrows: '← / → move',
    desktopSlamHint: '↓ / Space slam',
    desktopLaneHint: '1–5 lane',
    touchArenaHint: 'Slide or tap any tile to catch',
    feedback: 'Feedback',
    feedbackTitle: 'Send Feedback',
    feedbackHint: 'Spot a bug or have an idea? Tell Liz directly.',
    feedbackPlaceholder: 'e.g. Great feel on 60s sprint; would love bigger multiplication range…',
    feedbackSubmit: 'Send',
    feedbackSubmitting: 'Sending…',
    feedbackSubmitted: 'Sent — thank you!',
    feedbackError: 'Could not reach feedback server. Try again or message Liz on WeChat.',
    feedbackTabForm: 'Message',
    feedbackWechat: 'WeChat',
    feedbackWechatHint: 'Scan to reach Liz directly with screenshots or suggestions.',
    feedbackWechatQrAlt: 'Liz WeChat QR code',
    storyTitle: 'How Brain Rush started',
    storyKicker: 'A 10-year-old brother, falling answers, and a 60-second arcade sprint.',
    storyParagraphs: [
      'Liz’s 10-year-old brother asked for a math game that felt like an arcade shooter: answers dropping from the sky while you sprint underneath to catch the right one.',
      'Brain Rush keeps the loop tight and immediate. Jump straight into a 60-second sprint, slam answers down as fast as you solve them, build combo fever, and drill any mistakes right after.',
      'Everything stays fast and private in your own browser — scores, daily sprints, mistake reviews, and custom pace settings save locally on this device.',
    ],
    storyClose: 'Back to Game',
    exportData: 'Export JSON',
    clearData: 'Reset local data',
    dataExported: 'Local data exported.',
    dataCleared: 'Local data reset.',
    undo: 'Undo',
    close: 'Close',
    done: 'Done',
    soundOn: 'Mute sound',
    soundOff: 'Unmute sound',
    pauseGame: 'Pause',
    exitGame: 'Back to menu',
    help: 'About Brain Rush',
    pepWordsTooltip: 'PEP Words',
    allGames: 'All Games',
    livesUnit: (n) => `${n} ${n === 1 ? 'life' : 'lives'}`,
  },
  zh: {
    brand: '头脑冲刺',
    tagline: '算得快，接得更准。',
    mathMode: '口算冲刺',
    mathSample: '12 × 7 = ?',
    wordMode: '单词冲刺',
    wordSample: 'swift · 敏捷',
    sprint60: '60 秒冲刺',
    classicMode: '闯关模式',
    dailySprint: '每日同题 60 秒',
    mistakeDrill: '错题复仇',
    best: '最高',
    score: '答对',
    solved: '答对题数',
    accuracy: '正确率',
    streak: '连击',
    bestStreak: '最高连击',
    pace: '题 / 分',
    timer: '倒计时',
    lives: '血量',
    newRecord: '刷新纪录',
    fever: '狂热',
    flow: '手感火热',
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
    pickRunner: '选择角色',
    tapRunnerHint: '点小人互动',
    tapRunnerHintTouch: '点小人互动',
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
    copyResult: '复制战绩',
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
    feedbackPlaceholder: '例如：60 秒节奏很爽，想增加两位数乘法范围……',
    feedbackSubmit: '发送反馈',
    feedbackSubmitting: '发送中…',
    feedbackSubmitted: '已收到，感谢！',
    feedbackError: '暂时连不上反馈接口，可稍后重试或微信直接发给 Liz。',
    feedbackTabForm: '站内提交',
    feedbackWechat: '微信',
    feedbackWechatHint: '扫码直接发截图、录屏或建议给 Liz。',
    feedbackWechatQrAlt: 'Liz 微信二维码',
    storyTitle: '为什么做头脑冲刺',
    storyKicker: '一个 10 岁弟弟的街机点子，做成 60 秒节奏冲刺。',
    storyParagraphs: [
      '家里 10 岁弟弟最初提了个点子：能不能把口算题做成接答案小游戏，让正确数字从天上掉下来，跑去接对的、躲错的？',
      '头脑冲刺把节奏做得更干脆：一打开就能冲 60 秒，看懂答案立刻速降连击，连对进狂热状态，结束后顺手把错题一轮刷完。',
      '所有战绩、每日同题、错题本和手感设置都保存在当前设备浏览器里，打开即玩、零等待。',
    ],
    storyClose: '回到游戏',
    exportData: '导出 JSON',
    clearData: '重置本机数据',
    dataExported: '本机数据已导出。',
    dataCleared: '本机数据已重置。',
    undo: '撤销',
    close: '关闭',
    done: '完成',
    soundOn: '静音',
    soundOff: '开启声音',
    pauseGame: '暂停',
    exitGame: '返回主页',
    help: '关于头脑冲刺',
    pepWordsTooltip: 'PEP Words 背词工具',
    allGames: '全部游戏',
    livesUnit: (n) => `${n} 条命`,
  },
};
