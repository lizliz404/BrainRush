import React, { useState, useEffect, useRef } from 'react';
import { animate } from 'animejs';
import { AvatarConfig, Difficulty, GameState, GameTuning, GameFeelTuning, MistakeRecord, NumberRangeMode, OperationFocus, PlayMode, SubjectMode, TimedRunRecord, WordDirectionMode, WordTuning } from './types';
import GameEngine from './components/GameEngine';
import BrainRushLogoIcon from './components/BrainRushLogoIcon';
import PepWordsLogoIcon from './components/PepWordsLogoIcon';
import PixelPlayerPreview from './components/PixelPlayerPreview';
import { Play, RotateCcw, Trophy, Heart, Lock, ArrowLeft, Shirt, SlidersHorizontal, MessageCircle, Pause, Volume2, VolumeX } from 'lucide-react';
import { ArrowLeftStartOnRectangleIcon, BookOpenIcon, LanguageIcon, QuestionMarkCircleIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { initAudio, startGameBgm, startMenuBgm, stopBgm, setAudioMuted } from './services/audioService';
import { initPremiumOnePager } from './src/lib/premium-one-pager';

type Language = 'en' | 'zh';
type DeferredPointerAction = { confirm: () => void; message?: string };
type InputMode = 'keyboard' | 'touch';

type LocalDataSnapshot = {
  highScores: Record<SubjectMode, number>;
  avatar: AvatarConfig;
  tuning: GameTuning;
  wordTuning: WordTuning;
  feelTuning: GameFeelTuning;
  mistakeBook: Record<SubjectMode, MistakeRecord[]>;
  timedRunHistory: Record<SubjectMode, TimedRunRecord[]>;
  muted: boolean;
};

const isEditableTarget = (target: EventTarget | null) =>
  target instanceof HTMLElement && (
    target instanceof HTMLInputElement ||
    target instanceof HTMLTextAreaElement ||
    target instanceof HTMLSelectElement ||
    target.isContentEditable
  );

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const PEP_WORDS_URL = 'https://pep-words.lizliz.xyz';
const TRANSITION_MS = 220;
const CONFETTI_COLORS = ['#74d6c9', '#f2b84b', '#f4eddc'];

const INTERACTION_CONFIG = {
  touchTooltipMs: 1800,
  pointerConfettiIntervalMs: {
    mouse: 170,
    touch: 230,
  },
} as const;

const PARTICLE_CONFIG = {
  minParticles: 10,
  baseParticles: 26,
  maxParticles: 50,
  minSizePx: 3,
  maxSizePx: 10,
  spreadX: 240,
  spreadY: 210,
  durationMs: {
    min: 760,
    max: 1280,
  },
  staggerMs: 5,
} as const;

const TRANSLATIONS = {
  en: {
    title: 'Brain Rush',
    subtitle: 'Solve fast. Move faster.',
    difficulty: 'Difficulty',
    practiceTuning: 'Practice Tuning',
    wordPracticeTuning: 'Word Tuning',
    tuningDescription: 'Pick what to practice.',
    tuneQuestions: 'Tune Questions',
    backToMenu: 'Back',
    operationFocus: 'Operation Focus',
    numberRange: 'Number Range',
    operationRandom: 'Random Mix',
    operationAddSub: 'Mostly + / -',
    operationMulDiv: 'Mostly × / ÷',
    rangeRandom: 'Random Range',
    rangeWithin10: 'Within 10',
    rangeWithin20: 'Within 20',
    rangeAbove50: '50 and above',
    allowRemainder: 'Allow Remainder',
    allowNegative: 'Allow Negative',
    allowCloze: 'Word Meaning',
    wordDirection: 'Direction',
    directionMixed: 'Mixed',
    directionEnToZh: 'EN -> ZH',
    directionZhToEn: 'ZH -> EN',
    toggleOn: 'On',
    toggleOff: 'Off',
    presets: 'Quick Presets',
    presetBalanced: 'Balanced',
    presetAdd20: 'Add/Sub 20',
    presetMulDiv: 'Mul/Div Drill',
    presetRemainder: 'Remainder',
    presetSigned: 'Signed Challenge',
    lives: 'Lives',
    timer: 'Timer',
    accuracy: 'Accuracy',
    quickStart: '60s Timed Mode',
    quickModeNote: 'Timed mode for the current subject: harder starter questions + unlimited lives + faster drops.',
    openAdvanced: 'Advanced',
    startGame: 'START GAME',
    customize: 'Customize Avatar',
    instruction: 'Use ← → arrows or Drag to move',
    gameOver: 'GAME OVER',
    missed: 'You missed the answer!',
    score: 'Score',
    best: 'Best',
    tryAgain: 'TRY AGAIN',
    mainMenu: 'Main Menu',
    exitGame: 'Exit game',
    switchLanguage: 'Switch language',
    mistakesExported: 'Mistake book exported as CSV.',
    lockerRoom: 'Locker Room',
    head: 'Head',
    body: 'Body',
    legs: 'Legs',
    movePrompt: 'Move to the Correct Answer',
    mathMode: 'Math Rush',
    wordMode: 'Brain Rush',
    wordModeDescription: 'Solve fast. Move faster.',
    localTimedBoard: 'Local Timed Board',
    recentMistakes: 'Wrong Answer Book',
    noMistakes: 'No mistakes yet. Play a round — wrong answers land here for review.',
    yourAnswer: 'Your answer',
    correctAnswer: 'Correct answer',
    missedAnswer: 'Missed',
    timedBoardEmpty: 'No 60s runs yet. Start Timed Mode to post a local score.',
    preparingQuestion: 'Preparing first question…',
    boundaryTitle: 'What this game does',
    boundaryItems: ['Local data only', '60-second practice'],
    seoLabel: 'What is Brain Rush?',
    seoDescription: 'Brain Rush is a free 60-second mental-math and English word reaction game by Liz — calculation speed, word recognition, and attention in short rounds. Scores, mistakes, and settings stay in your local browser.',
    productNote: 'Scores, avatar, tuning, mistakes, and timed runs stay in this browser.',
    feedback: 'Feedback',
    feedbackTitle: 'Suggest a fix',
    feedbackHint: 'One sentence about what felt wrong is enough.',
    feedbackPlaceholder: 'Example: a question is too hard; mobile controls feel awkward; word mode needs…',
    feedbackSubmit: 'Submit feedback',
    feedbackSubmitting: 'Sending feedback to Liz…',
    feedbackSubmitted: 'Received. Thank you.',
    feedbackError: 'Could not reach the feedback service. Try again, or send it to Liz on WeChat.',
    feedbackTabForm: 'Submit here',
    feedbackWechat: 'WeChat',
    feedbackWechatHint: 'Scan WeChat for screenshots, recordings, or one-line feedback.',
    feedbackWechatQrAlt: "Liz's WeChat QR code",
    feedbackWechatMissing: 'WeChat QR image should be placed at public/wechat-qr.png',
    feedbackClose: 'Close',
    exportData: 'Export my data',
    clearData: 'Clear local data forever',
    clearDataConfirm: 'Clear all local Brain Rush data in this browser? This cannot be undone.',
    firstRunHint: 'Default: Math + Normal. Use Quick Mode for a low-pressure 60s run, or Advanced if you want to tune the questions.',
    storyCta: 'Why I built this',
    storyTitle: 'My brother wanted mental math as a plane-shooter game, so I actually built it',
    storyKicker: 'A real kid, a messy idea, and a small build-in-public test.',
    storyParagraphs: [
      'A while ago, my 10-year-old brother gave me a fuzzy idea: could mental math become a little game? Like a plane shooter, answers fall from the sky, and he catches the right ones while dodging the wrong ones.',
      'He said it in a chaotic kid way, without product words or educational jargon. But I understood the real request: if he has to practice mental math anyway, can it be more fun?',
      'That hit me. Basic drills are not the enemy. Mental math needs practice. Words need memorizing. The problem is that repetitive dry practice can drive both kids and parents nuts: the child cannot sit still, the parent’s blood pressure climbs, and whether the skill improves is unclear while the parent-child relationship loses a few HP.',
      'So I turned the idea into a browser mini-game called Brain Rush. Not an education platform. No login streaks, ranking pressure, membership popups, or that whole circus.',
      'Kids see a game: catch the right answer, dodge the wrong one, chase the score, switch avatars. Parents and teachers care about the result: how many questions were practiced, what the accuracy was, whether speed improved, and whether the kid wants another round.',
      'There are two small math modes right now: a 60-second quick practice with no setup, and an adjustable practice mode where operations, number ranges, remainders, and negatives can be tuned for targeted drills.',
    ],
    storyClose: 'Back to game',
    dataExported: 'Brain Rush data exported.',
    dataCleared: 'Local Brain Rush data cleared. Undo is available for 5 seconds.',
    undo: 'Undo',
    dataRestored: 'Local Brain Rush data restored.',
    paused: 'Paused',
    resume: 'Resume',
    restart: 'Restart',
    muted: 'Muted',
    unmuted: 'Sound on',
    pauseGame: 'Pause game',
    resumeGame: 'Resume game',
    muteGame: 'Mute sound',
    unmuteGame: 'Unmute sound',
    keyboardStartHint: 'Space / Enter starts instantly',
    keyboardReplayHint: 'Space / Enter restarts instantly',
    keyboardMoveHint: 'Move with A/D or ←/→',
    touchMoveHint: 'Drag or tap sideways to move',
    firstRunBadge: 'First run: one minute is enough',
    bestRunBadge: 'Best on this device',
    zeroScoreTitle: 'Warm-up round complete',
    zeroScoreHint: 'The next correct catch is one tap away.',
    emptyMistakeCta: 'Play a 60s round',
    pausedHint: 'The falling answers are frozen exactly here.',
  },
  zh: {
    title: '头脑冲刺',
    subtitle: '算得快，躲得更快。',
    difficulty: '难度',
    practiceTuning: '练习调节',
    wordPracticeTuning: '单词调节',
    tuningDescription: '开始前先选这局练什么。',
    tuneQuestions: '调节题目',
    backToMenu: '返回',
    operationFocus: '题型倾向',
    numberRange: '数值范围',
    operationRandom: '随机混合',
    operationAddSub: '偏向加减',
    operationMulDiv: '偏向乘除',
    rangeRandom: '随机范围',
    rangeWithin10: '十以内',
    rangeWithin20: '二十以内',
    rangeAbove50: '五十以上',
    allowRemainder: '允许余数',
    allowNegative: '允许负数',
    allowCloze: '单词含义',
    wordDirection: '方向',
    directionMixed: '双向混合',
    directionEnToZh: '英译中',
    directionZhToEn: '中译英',
    toggleOn: '开启',
    toggleOff: '关闭',
    presets: '快捷模板',
    presetBalanced: '均衡模式',
    presetAdd20: '20内加减',
    presetMulDiv: '乘除专项',
    presetRemainder: '余数除法',
    presetSigned: '负数挑战',
    lives: '血量',
    timer: '倒计时',
    accuracy: '正确率',
    quickStart: '60 秒计时模式',
    quickModeNote: '当前学科的计时模式：起步题更难 + 无限命 + 更快下落速度。',
    openAdvanced: '高级调节',
    startGame: '开始游戏',
    customize: '自定义外观',
    instruction: '使用 ← → 方向键或拖拽来移动',
    gameOver: '游戏结束',
    missed: '你错过了正确答案！',
    score: '得分',
    best: '最高分',
    tryAgain: '再试一次',
    mainMenu: '返回主菜单',
    exitGame: '退出游戏',
    switchLanguage: '切换语言',
    mistakesExported: '错题本已导出为 CSV。',
    lockerRoom: '更衣室',
    head: '头部',
    body: '上衣',
    legs: '下装',
    movePrompt: '移动到正确答案下方',
    mathMode: '数学冲刺',
    wordMode: '头脑冲刺',
    wordModeDescription: '算得快，躲得更快。',
    localTimedBoard: '本地 60 秒榜',
    recentMistakes: '错题本',
    noMistakes: '还没有错题。先玩一局，答错的题目会出现在这里。',
    yourAnswer: '你的答案',
    correctAnswer: '正确答案',
    missedAnswer: '漏题',
    timedBoardEmpty: '还没有 60 秒成绩。开始计时模式，成绩会记在本机榜上。',
    preparingQuestion: '正在准备第一题…',
    boundaryTitle: '这个游戏做什么',
    boundaryItems: ['数据只在本机', '60 秒练习'],
    seoLabel: 'Brain Rush 是什么？',
    seoDescription: 'Brain Rush（头脑冲刺）是 Liz 做的免费 60 秒口算与英语单词反应小游戏，适合用碎片时间练计算速度、单词识别和注意力。成绩、错题和设置都只保存在本地浏览器。',
    productNote: '分数、外观、设置、错题和计时记录只保存在当前浏览器。',
    feedback: '反馈',
    feedbackTitle: '提建议 / 报错',
    feedbackHint: '一句话说明哪里不对就行。',
    feedbackPlaceholder: '例如：某道题太难；手机操作不顺；单词模式希望增加……',
    feedbackSubmit: '提交反馈',
    feedbackSubmitting: '正在把反馈发给 Liz…',
    feedbackSubmitted: '已收到，感谢。',
    feedbackError: '反馈服务暂时连不上。请重试，或改用微信发给 Liz。',
    feedbackTabForm: '站内提交',
    feedbackWechat: '微信',
    feedbackWechatHint: '扫码加微信，发截图、录屏或一句话反馈。',
    feedbackWechatQrAlt: 'Liz 的微信二维码',
    feedbackWechatMissing: '微信二维码图片待放入 public/wechat-qr.png',
    feedbackClose: '关闭',
    exportData: '导出我的数据',
    clearData: '永久清除本机数据',
    clearDataConfirm: '清除这个浏览器里的全部 Brain Rush 本地数据？此操作无法撤销。',
    firstRunHint: '默认：数学 + 普通难度。想低压力试一下，用 60 秒模式；想调题目，再进高级调节。',
    storyCta: '为什么做这个？',
    storyTitle: '我弟想把口算做成飞机大战，真给他做出来了',
    storyKicker: '一个真实小学生、一个乱糟糟的 idea，和一次 Build In Public。',
    storyParagraphs: [
      '之前家里 10 岁弟弟跟我提过一个模糊的 idea，大概意思是：能不能把口算题做成小游戏？像飞机大战一样，答案从天上掉下来，他去接对的、躲错的。',
      '他说得挺乱，小学生也不会啥什么专业大词。但我当时听懂了他想要的是：同样是练口算，能不能更好玩？',
      '这点我挺有感触：基础练习本身没错。口算要练，单词要背。问题是，太重复、太干，容易把孩子和家长一起逼疯。孩子坐不住，家长血压升。最后练没练好不好说，亲子关系先扣几格血🥵。',
      '所以后来我把想法做成了一个网页小游戏，叫 BrainRush，头脑冲刺。没做“教育平台”，没登录打卡、排行榜、会员弹窗那一套。',
      '孩子看到的是游戏：接对、躲错、冲分、换角色。而家长和老师真正关心的是结果：练了多少题，正确率怎么样，速度有没有提高，孩子愿不愿意再来一局。',
      '当前两个小模式：1）60 秒快速练习。不用调设置。一局只有 60 秒，孩子不会觉得“又要开始漫长受刑”。结束后能看到正确率、答题量。这个模式适合快速刷一轮。',
    ],
    storyClose: '回到游戏',
    dataExported: 'Brain Rush 数据已导出。',
    dataCleared: '本地 Brain Rush 数据已清除。5 秒内可以撤销。',
    undo: '撤销',
    dataRestored: '本地 Brain Rush 数据已恢复。',
    paused: '已暂停',
    resume: '继续',
    restart: '重新开始',
    muted: '已静音',
    unmuted: '声音开启',
    pauseGame: '暂停游戏',
    resumeGame: '继续游戏',
    muteGame: '静音',
    unmuteGame: '取消静音',
    keyboardStartHint: '空格 / 回车立即开始',
    keyboardReplayHint: '空格 / 回车立即重开',
    keyboardMoveHint: '用 A/D 或 ←/→ 移动',
    touchMoveHint: '横向拖动或点按来移动',
    firstRunBadge: '第一次玩：一分钟就够',
    bestRunBadge: '本机最好成绩',
    zeroScoreTitle: '热身局结束',
    zeroScoreHint: '下一个正确答案，点一下就再来。',
    emptyMistakeCta: '玩一局 60 秒',
    pausedHint: '下落的答案就冻在这里。',
  }
};

const DIFFICULTY_CONFIG: Record<Difficulty, { lives: number; label: { en: string; zh: string } }> = {
  [Difficulty.EASY]: { lives: 4, label: { en: 'EASY', zh: '简单' } },
  [Difficulty.NORMAL]: { lives: 3, label: { en: 'NORMAL', zh: '普通' } },
  [Difficulty.HARD]: { lives: 2, label: { en: 'HARD', zh: '困难' } },
  [Difficulty.DEVIL]: { lives: 1, label: { en: 'DEVIL', zh: '地狱' } },
};

const UNLOCKABLE_SETS = [
  { score: 0,  label: { en: 'Runner', zh: '冲刺' }, head: '😄', body: '🎽', legs: '👟' },
  { score: 8,  label: { en: 'Ninja', zh: '忍者' }, head: '🥷', body: '🥋', legs: '🥾' },
  { score: 16, label: { en: 'Skater', zh: '滑板' }, head: '😎', body: '🧥', legs: '🛹' },
  { score: 24, label: { en: 'Robot', zh: '机器人' }, head: '🤖', body: '🔋', legs: '🦿' },
  { score: 32, label: { en: 'Astronaut', zh: '宇航员' }, head: '👩‍🚀', body: '🛰️', legs: '🥾' },
  { score: 40, label: { en: 'Scientist', zh: '科学家' }, head: '🧠', body: '🥼', legs: '🧪' },
  { score: 50, label: { en: 'Hero', zh: '英雄' }, head: '🦸', body: '⚡', legs: '🥾' },
  { score: 65, label: { en: 'Boss', zh: 'Boss' }, head: '😈', body: '🛡️', legs: '🔥' },
];

const DEFAULT_AVATAR: AvatarConfig = { head: '😄', body: '🎽', legs: '👟' };

const QUICK_60_MATH_TUNING: GameTuning = {
  operationFocus: OperationFocus.RANDOM,
  numberRange: NumberRangeMode.RANDOM,
  allowRemainder: false,
  allowNegative: false,
};

const DEFAULT_TUNING: GameTuning = {
  operationFocus: OperationFocus.RANDOM,
  numberRange: NumberRangeMode.RANDOM,
  allowRemainder: false,
  allowNegative: false,
};

const DEFAULT_WORD_TUNING: WordTuning = {
  allowCloze: false,
  directionMode: WordDirectionMode.MIXED,
};

const DEFAULT_FEEL_TUNING: GameFeelTuning = {
  dropSpeed: 'normal',
  moveSpeed: 'normal',
  blockLoad: 'normal',
};

const FEEL_TUNING_STORAGE_KEY = 'brainRushFeelTuning';

const HIGH_SCORE_STORAGE_KEYS: Record<SubjectMode, string> = {
  [SubjectMode.MATH]: 'brainRushHighScore_MATH',
  [SubjectMode.WORD]: 'brainRushHighScore_WORD',
};

const MISTAKE_STORAGE_KEYS: Record<SubjectMode, string> = {
  [SubjectMode.MATH]: 'brainRushMistakes_MATH',
  [SubjectMode.WORD]: 'brainRushMistakes_WORD',
};

const TIMED_RUN_STORAGE_KEYS: Record<SubjectMode, string> = {
  [SubjectMode.MATH]: 'brainRushTimedRuns_MATH',
  [SubjectMode.WORD]: 'brainRushTimedRuns_WORD',
};

const LEGACY_HIGH_SCORE_KEY = 'brainRushHighScore';
const WORD_TUNING_STORAGE_KEY = 'brainRushWordTuning';
const MUTED_STORAGE_KEY = 'brainRushMuted';
const LOCAL_DATA_KEYS = [
  ...Object.values(HIGH_SCORE_STORAGE_KEYS),
  ...Object.values(MISTAKE_STORAGE_KEYS),
  ...Object.values(TIMED_RUN_STORAGE_KEYS),
  LEGACY_HIGH_SCORE_KEY,
  WORD_TUNING_STORAGE_KEY,
  FEEL_TUNING_STORAGE_KEY,
  MUTED_STORAGE_KEY,
  'brainRushAvatar',
  'brainRushTuning',
];

const readStoredScore = (key: string): number | null => {
  const raw = localStorage.getItem(key);
  if (!raw) return null;

  const parsed = parseInt(raw, 10);
  return Number.isFinite(parsed) ? parsed : null;
};

const parseJsonOrFallback = <T extends object,>(raw: string | null, fallback: T): T => {
  if (!raw) return fallback;

  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? { ...fallback, ...parsed }
      : fallback;
  } catch {
    return fallback;
  }
};

const getMistakeKey = (mistake: MistakeRecord): string =>
  `${mistake.subjectMode}:${mistake.questionText}:${mistake.correctAnswer}`;

const mergeMistakeRecords = (incoming: MistakeRecord[], existing: MistakeRecord[], limit = 50): MistakeRecord[] => {
  const seen = new Set<string>();
  const merged: MistakeRecord[] = [];

  [...incoming, ...existing].forEach((mistake) => {
    const key = getMistakeKey(mistake);
    if (seen.has(key)) return;

    seen.add(key);
    merged.push(mistake);
  });

  return merged.slice(0, limit);
};

const loadHighScores = (): Record<SubjectMode, number> => {
  const legacyHighScore = readStoredScore(LEGACY_HIGH_SCORE_KEY) ?? 0;

  return {
    [SubjectMode.MATH]: readStoredScore(HIGH_SCORE_STORAGE_KEYS[SubjectMode.MATH]) ?? legacyHighScore,
    [SubjectMode.WORD]: readStoredScore(HIGH_SCORE_STORAGE_KEYS[SubjectMode.WORD]) ?? 0,
  };
};

const scoreValues = (scores: Record<SubjectMode, number>): number[] =>
  Object.values(scores).filter((score): score is number => Number.isFinite(score));

const loadStoredJson = <T extends object,>(key: string, fallback: T): T =>
  parseJsonOrFallback(localStorage.getItem(key), fallback);

const loadFeelTuning = (): GameFeelTuning => {
  const stored = loadStoredJson(FEEL_TUNING_STORAGE_KEY, DEFAULT_FEEL_TUNING) as Partial<GameFeelTuning> & { maxBlocks?: number };
  const legacyBlockLoad = stored.maxBlocks === 2 ? 'low' : stored.maxBlocks === 4 ? 'high' : DEFAULT_FEEL_TUNING.blockLoad;

  return {
    dropSpeed: ['slow', 'normal', 'fast'].includes(stored.dropSpeed ?? '') ? stored.dropSpeed as GameFeelTuning['dropSpeed'] : DEFAULT_FEEL_TUNING.dropSpeed,
    moveSpeed: ['slow', 'normal', 'fast'].includes(stored.moveSpeed ?? '') ? stored.moveSpeed as GameFeelTuning['moveSpeed'] : DEFAULT_FEEL_TUNING.moveSpeed,
    blockLoad: ['low', 'normal', 'high'].includes(stored.blockLoad ?? '') ? stored.blockLoad as GameFeelTuning['blockLoad'] : legacyBlockLoad,
  };
};

const loadStoredList = <T,>(key: string): T[] => {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const loadRecordsBySubject = <T,>(keys: Record<SubjectMode, string>): Record<SubjectMode, T[]> => ({
  [SubjectMode.MATH]: loadStoredList<T>(keys[SubjectMode.MATH]),
  [SubjectMode.WORD]: loadStoredList<T>(keys[SubjectMode.WORD]),
});

const fireConfettiAt = (clientX: number, clientY: number, intensity = 0.34) => {
  if (typeof document === 'undefined' || prefersReducedMotion()) return;

  const particleCount = Math.min(
    PARTICLE_CONFIG.maxParticles,
    Math.max(PARTICLE_CONFIG.minParticles, Math.round(PARTICLE_CONFIG.baseParticles * intensity))
  );
  const root = document.createElement('div');
  root.setAttribute('aria-hidden', 'true');
  root.className = 'pointer-events-none fixed left-0 top-0 z-[70] h-0 w-0 overflow-visible';
  root.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`;
  document.body.appendChild(root);

  const particles = Array.from({ length: particleCount }, (_, index) => {
    const particle = document.createElement('span');
    const size = PARTICLE_CONFIG.minSizePx + Math.random() * (PARTICLE_CONFIG.maxSizePx - PARTICLE_CONFIG.minSizePx);
    particle.className = 'absolute block rounded-full opacity-70 blur-[0.2px]';
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.background = CONFETTI_COLORS[index % CONFETTI_COLORS.length];
    particle.style.boxShadow = `0 0 ${4 + Math.random() * 8}px ${CONFETTI_COLORS[index % CONFETTI_COLORS.length]}`;
    particle.style.transform = 'translate3d(-50%, -50%, 0) scale(1)';
    root.appendChild(particle);
    return particle;
  });

  animate(particles, {
    x: () => (Math.random() - 0.5) * PARTICLE_CONFIG.spreadX * intensity,
    y: () => (Math.random() - 0.55) * PARTICLE_CONFIG.spreadY * intensity,
    scale: [1.15, 0.15],
    opacity: [0.72, 0],
    duration: () => PARTICLE_CONFIG.durationMs.min + Math.random() * (PARTICLE_CONFIG.durationMs.max - PARTICLE_CONFIG.durationMs.min),
    delay: (_target, index) => index * PARTICLE_CONFIG.staggerMs,
    ease: 'outExpo',
    onComplete: () => root.remove(),
  });
};

export default function App() {
  const [menuView, setMenuView] = useState<'main' | 'tuning'>('main');
  const [gameState, setGameState] = useState<GameState>(GameState.MENU);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(DIFFICULTY_CONFIG[Difficulty.NORMAL].lives);
  const [playMode, setPlayMode] = useState<PlayMode>(PlayMode.CLASSIC);
  const [subjectMode, setSubjectMode] = useState<SubjectMode>(SubjectMode.MATH);
  const [attempts, setAttempts] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [accuracy, setAccuracy] = useState(0);
  const [timeLeftSec, setTimeLeftSec] = useState(60);
  const [currentQuestion, setCurrentQuestion] = useState("");
  const [lang, setLang] = useState<Language>('en');
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackClosing, setFeedbackClosing] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [storyClosing, setStoryClosing] = useState(false);
  const [mistakesOpen, setMistakesOpen] = useState(false);
  const [mistakesClosing, setMistakesClosing] = useState(false);
  const [mistakesSubjectTab, setMistakesSubjectTab] = useState<SubjectMode>(SubjectMode.MATH);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackStatus, setFeedbackStatus] = useState<'idle' | 'submitting' | 'submitted' | 'error'>('idle');
  const [feedbackView, setFeedbackView] = useState<'form' | 'wechat'>('form');
  const [wechatQrReady, setWechatQrReady] = useState(true);
  const [activeTooltip, setActiveTooltip] = useState<string | null>(null);
  const [inputMode, setInputMode] = useState<InputMode>(() =>
    typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches ? 'touch' : 'keyboard'
  );
  const [muted, setMuted] = useState(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(MUTED_STORAGE_KEY) === '1';
  });
  const [undoToastOpen, setUndoToastOpen] = useState(false);
  const undoSnapshotRef = useRef<LocalDataSnapshot | null>(null);
  const undoTimerRef = useRef<number | null>(null);
  const [deferredPointerAction, setDeferredPointerAction] = useState<DeferredPointerAction | null>(null);
  const lastPointerConfettiRef = useRef(0);
  const touchTooltipRef = useRef({ key: '', shownAt: 0 });
  
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.title = lang === 'zh'
      ? 'Brain Rush｜60 秒口算训练与英语单词小游戏'
      : 'Brain Rush｜60-second mental math and English word game';

    const description = document.querySelector('meta[name="description"]');
    if (description) {
      description.setAttribute(
        'content',
        lang === 'zh'
          ? 'Brain Rush 是免费的儿童口算训练与英语单词小游戏，支持 60 秒速算、单词中英互译、错题本、本地成绩和移动端拖拽练习。'
          : 'Brain Rush is a free 60-second mental math and English word game with quick arithmetic practice, English-Chinese vocabulary choices, a wrong answer book, local scores, and mobile drag controls.'
      );
    }
  }, [lang]);

  // 附 A light: progress + noise + selection/scrollbar/prm. No chapter dots / reveal on game shell.
  useEffect(() => {
    return initPremiumOnePager({
      enableChapters: false,
      enableReveal: false,
      enableProgress: true,
      enableNoise: true,
    });
  }, []);

  useEffect(() => {
    setAudioMuted(muted);
    localStorage.setItem(MUTED_STORAGE_KEY, muted ? '1' : '0');
  }, [muted]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      setInputMode(event.pointerType === 'touch' ? 'touch' : 'keyboard');
    };
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', onPointerDown);
  }, []);

  // Load saved data
  const [highScores, setHighScores] = useState<Record<SubjectMode, number>>(() => loadHighScores());
  
  const [difficulty, setDifficulty] = useState<Difficulty>(Difficulty.NORMAL);
  
  const [avatar, setAvatar] = useState<AvatarConfig>(() => loadStoredJson('brainRushAvatar', DEFAULT_AVATAR));

  const [tuning, setTuning] = useState<GameTuning>(() => loadStoredJson('brainRushTuning', DEFAULT_TUNING));
  const [wordTuning, setWordTuning] = useState<WordTuning>(() => loadStoredJson(WORD_TUNING_STORAGE_KEY, DEFAULT_WORD_TUNING));
  const [feelTuning, setFeelTuning] = useState<GameFeelTuning>(() => loadFeelTuning());
  const [mistakeBook, setMistakeBook] = useState<Record<SubjectMode, MistakeRecord[]>>(() => loadRecordsBySubject<MistakeRecord>(MISTAKE_STORAGE_KEYS));
  const [timedRunHistory, setTimedRunHistory] = useState<Record<SubjectMode, TimedRunRecord[]>>(() => loadRecordsBySubject<TimedRunRecord>(TIMED_RUN_STORAGE_KEYS));
  const [sessionMistakes, setSessionMistakes] = useState<MistakeRecord[]>([]);
  const sessionMistakesRef = useRef<MistakeRecord[]>([]);
  const latestStatsRef = useRef({ correct: 0, attempts: 0, accuracy: 0 });

  const currentHighScore = highScores[subjectMode];
  const overallHighScore = Math.max(...scoreValues(highScores), 0);
  const currentTimedRuns = timedRunHistory[subjectMode];

  // Save when changed
  useEffect(() => {
    localStorage.setItem(HIGH_SCORE_STORAGE_KEYS[SubjectMode.MATH], highScores[SubjectMode.MATH].toString());
    localStorage.setItem(HIGH_SCORE_STORAGE_KEYS[SubjectMode.WORD], highScores[SubjectMode.WORD].toString());
  }, [highScores]);

  useEffect(() => {
    localStorage.setItem('brainRushAvatar', JSON.stringify(avatar));
  }, [avatar]);

  useEffect(() => {
    localStorage.setItem('brainRushTuning', JSON.stringify(tuning));
  }, [tuning]);

  useEffect(() => {
    localStorage.setItem(WORD_TUNING_STORAGE_KEY, JSON.stringify(wordTuning));
  }, [wordTuning]);

  useEffect(() => {
    localStorage.setItem(FEEL_TUNING_STORAGE_KEY, JSON.stringify(feelTuning));
  }, [feelTuning]);

  useEffect(() => {
    localStorage.setItem(MISTAKE_STORAGE_KEYS[SubjectMode.MATH], JSON.stringify(mistakeBook[SubjectMode.MATH]));
    localStorage.setItem(MISTAKE_STORAGE_KEYS[SubjectMode.WORD], JSON.stringify(mistakeBook[SubjectMode.WORD]));
  }, [mistakeBook]);

  useEffect(() => {
    localStorage.setItem(TIMED_RUN_STORAGE_KEYS[SubjectMode.MATH], JSON.stringify(timedRunHistory[SubjectMode.MATH]));
    localStorage.setItem(TIMED_RUN_STORAGE_KEYS[SubjectMode.WORD], JSON.stringify(timedRunHistory[SubjectMode.WORD]));
  }, [timedRunHistory]);

  const getOperationLabel = (focus: OperationFocus) => {
    switch (focus) {
      case OperationFocus.ADD_SUB:
        return t.operationAddSub;
      case OperationFocus.MUL_DIV:
        return t.operationMulDiv;
      case OperationFocus.RANDOM:
      default:
        return t.operationRandom;
    }
  };

  const getRangeLabel = (range: NumberRangeMode) => {
    switch (range) {
      case NumberRangeMode.WITHIN_10:
        return t.rangeWithin10;
      case NumberRangeMode.WITHIN_20:
        return t.rangeWithin20;
      case NumberRangeMode.ABOVE_50:
        return t.rangeAbove50;
      case NumberRangeMode.RANDOM:
      default:
        return t.rangeRandom;
    }
  };

  const getToggleLabel = (enabled: boolean) => (enabled ? t.toggleOn : t.toggleOff);
  const getWordDirectionLabel = (direction: WordDirectionMode) => {
    switch (direction) {
      case WordDirectionMode.EN_TO_ZH:
        return t.directionEnToZh;
      case WordDirectionMode.ZH_TO_EN:
        return t.directionZhToEn;
      case WordDirectionMode.MIXED:
      default:
        return t.directionMixed;
    }
  };

  const getQuestionTextClass = () => {
    const length = currentQuestion.length;
    if (subjectMode === SubjectMode.WORD && length > 36) return 'text-base md:text-3xl leading-snug';
    if (subjectMode === SubjectMode.WORD && length > 18) return 'text-lg md:text-4xl leading-tight';
    if (length > 20) return 'text-xl md:text-4xl leading-tight';
    return 'text-2xl md:text-5xl leading-none';
  };

  const getLivesLabel = () => {
    if (playMode === PlayMode.QUICK_60) return '∞';
    if (lives <= 0) return '0';
    return '❤'.repeat(lives);
  };

  const presets = [
    {
      key: 'balanced',
      label: t.presetBalanced,
      value: DEFAULT_TUNING,
    },
    {
      key: 'add20',
      label: t.presetAdd20,
      value: {
        operationFocus: OperationFocus.ADD_SUB,
        numberRange: NumberRangeMode.WITHIN_20,
        allowRemainder: false,
        allowNegative: false,
      },
    },
    {
      key: 'muldiv',
      label: t.presetMulDiv,
      value: {
        operationFocus: OperationFocus.MUL_DIV,
        numberRange: NumberRangeMode.WITHIN_20,
        allowRemainder: false,
        allowNegative: false,
      },
    },
    {
      key: 'remainder',
      label: t.presetRemainder,
      value: {
        operationFocus: OperationFocus.MUL_DIV,
        numberRange: NumberRangeMode.WITHIN_20,
        allowRemainder: true,
        allowNegative: false,
      },
    },
    {
      key: 'signed',
      label: t.presetSigned,
      value: {
        operationFocus: OperationFocus.ADD_SUB,
        numberRange: NumberRangeMode.ABOVE_50,
        allowRemainder: false,
        allowNegative: true,
      },
    },
  ];

  const isPresetActive = (presetValue: GameTuning) =>
    presetValue.operationFocus === tuning.operationFocus &&
    presetValue.numberRange === tuning.numberRange &&
    presetValue.allowRemainder === tuning.allowRemainder &&
    presetValue.allowNegative === tuning.allowNegative;

  const resetSessionMistakes = () => {
    sessionMistakesRef.current = [];
    setSessionMistakes([]);
  };

  const handleQuestionMistake = (mistake: MistakeRecord) => {
    const nextMistakes = [...sessionMistakesRef.current, mistake];
    sessionMistakesRef.current = nextMistakes;
    setSessionMistakes(nextMistakes);
  };

  const isFinePointer = () =>
    typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  const shouldRunTooltipAction = (
    _key: string,
    _event: React.MouseEvent<HTMLElement>,
    _action?: DeferredPointerAction,
  ) => {
    // Always execute immediately on all devices — single tap is enough.
    setDeferredPointerAction(null);
    return true;
  };

  const handleAmbientPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (gameState !== GameState.MENU || feedbackOpen || storyOpen || mistakesOpen || menuView !== 'main') return;

    const now = window.performance.now();
    const interval = event.pointerType === 'mouse'
      ? INTERACTION_CONFIG.pointerConfettiIntervalMs.mouse
      : INTERACTION_CONFIG.pointerConfettiIntervalMs.touch;
    if (now - lastPointerConfettiRef.current < interval) return;

    lastPointerConfettiRef.current = now;
    fireConfettiAt(event.clientX, event.clientY, event.pointerType === 'mouse' ? 0.52 : 0.46);
  };

  const handleAmbientPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (gameState !== GameState.MENU || feedbackOpen || storyOpen || mistakesOpen || menuView !== 'main') return;
    fireConfettiAt(event.clientX, event.clientY, event.pointerType === 'mouse' ? 1.05 : 0.9);
  };

  const startGame = () => {
    initAudio();
    startGameBgm();
    setPlayMode(PlayMode.CLASSIC);
    setScore(0);
    setLives(DIFFICULTY_CONFIG[difficulty].lives);
    setAttempts(0);
    setCorrect(0);
    setAccuracy(0);
    latestStatsRef.current = { correct: 0, attempts: 0, accuracy: 0 };
    setTimeLeftSec(60);
    setMenuView('main');
    resetSessionMistakes();
    setGameState(GameState.PLAYING);
  };

  const startQuickPractice = () => {
    initAudio();
    startGameBgm();
    setPlayMode(PlayMode.QUICK_60);
    setDifficulty(Difficulty.DEVIL);
    setTuning(QUICK_60_MATH_TUNING);
    setScore(0);
    setLives(Number.MAX_SAFE_INTEGER);
    setAttempts(0);
    setCorrect(0);
    setAccuracy(0);
    latestStatsRef.current = { correct: 0, attempts: 0, accuracy: 0 };
    setTimeLeftSec(60);
    setMenuView('main');
    resetSessionMistakes();
    setGameState(GameState.PLAYING);
  };

  const handleGameOver = (finalScore: number) => {
    setGameState(GameState.GAME_OVER);
    setHighScores(prev => ({
      ...prev,
      [subjectMode]: finalScore > prev[subjectMode] ? finalScore : prev[subjectMode],
    }));

    if (sessionMistakesRef.current.length > 0) {
      setMistakeBook(prev => ({
        ...prev,
        [subjectMode]: mergeMistakeRecords(sessionMistakesRef.current, prev[subjectMode]),
      }));
    }

    if (playMode === PlayMode.QUICK_60) {
      const latestStats = latestStatsRef.current;
      const run: TimedRunRecord = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        subjectMode,
        score: finalScore,
        accuracy: latestStats.accuracy,
        correct: latestStats.correct,
        attempts: latestStats.attempts,
        timestamp: new Date().toISOString(),
      };

      setTimedRunHistory(prev => ({
        ...prev,
        [subjectMode]: [...prev[subjectMode], run]
          .sort((a, b) => b.score - a.score || b.accuracy - a.accuracy || b.timestamp.localeCompare(a.timestamp))
          .slice(0, 8),
      }));
    }
  };

  useEffect(() => {
    let bgmTimer: number | null = null;

    if (gameState === GameState.MENU || gameState === GameState.GAME_OVER) {
      bgmTimer = window.setTimeout(() => {
        startMenuBgm();
      }, 1000);
    } else if (gameState === GameState.PLAYING) {
      startGameBgm();
    } else {
      stopBgm();
    }

    return () => {
      if (bgmTimer !== null) window.clearTimeout(bgmTimer);
    };
  }, [gameState]);

  const renderCustomizeMenu = () => {
    const renderOutfitButton = (set: typeof UNLOCKABLE_SETS[number]) => {
      const isUnlocked = overallHighScore >= set.score;
      const isSelected = avatar.head === set.head && avatar.body === set.body && avatar.legs === set.legs;
      const selectOutfit = () => setAvatar({ head: set.head, body: set.body, legs: set.legs });

      return (
        <button
          key={set.score}
          disabled={!isUnlocked}
          onClick={selectOutfit}
          className={`group relative flex items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-200
            ${isSelected ? 'border-cyan-200 bg-cyan-200 text-slate-950 shadow-[0_0_18px_rgba(34,211,238,0.25)]' : 'border-white/10 bg-white/[0.04] hover:border-white/25 hover:bg-white/10'}
            ${!isUnlocked ? 'cursor-not-allowed opacity-45 grayscale' : 'cursor-pointer'}
          `}
          aria-label={`${set.label[lang]} · ${t.score} ${set.score}`}
          title={`${set.label[lang]} · ${t.score} ${set.score}`}
        >
              <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-xl border ${isSelected ? 'border-slate-900/10 bg-white/70' : 'border-white/10 bg-black/20'}`}>
                <PixelPlayerPreview avatar={{ head: set.head, body: set.body, legs: set.legs }} size={56} className="h-14 w-14" />
              </div>
          <div className="min-w-0 flex-1">
            <div className={`truncate text-sm font-black ${isSelected ? 'text-slate-950' : 'text-white'}`}>{set.label[lang]}</div>
            <div className={`mt-1 text-[11px] font-bold ${isSelected ? 'text-slate-700' : 'text-slate-400'}`}>
              {isUnlocked ? (lang === 'zh' ? '可使用' : 'Unlocked') : `${t.score} ${set.score}`}
            </div>
          </div>
          {!isUnlocked && (
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-black/50 text-white/85">
              <Lock size={14} />
            </div>
          )}
        </button>
      );
    };

    return (
      <div className="absolute inset-0 z-40 flex flex-col overflow-y-auto bg-game-bg p-5 pb-[calc(5rem+env(safe-area-inset-bottom))] md:pb-5 animate-fade-in [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(34,211,238,0.14),transparent_28%),radial-gradient(circle_at_82%_12%,rgba(168,85,247,0.12),transparent_30%)]" />
        <div className="relative z-10 mx-auto flex w-full max-w-4xl items-center justify-between gap-4 pb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setGameState(GameState.MENU)}
              className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10 shadow-lg transition-colors hover:bg-white/20"
              aria-label={t.backToMenu}
            >
              <ArrowLeft size={24} />
            </button>
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-cyan-200/70">Brain Rush</p>
              <h2 className="text-3xl font-black md:text-4xl">{t.lockerRoom}</h2>
            </div>
          </div>
          <div className="rounded-full border border-white/10 bg-black/25 px-4 py-2 text-sm font-black text-slate-200 shadow-lg">
            {t.best}: {overallHighScore}
          </div>
        </div>

        <div className="relative z-10 mx-auto grid w-full max-w-4xl gap-5 md:grid-cols-[0.8fr_1.2fr]">
          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-4 shadow-[0_20px_70px_rgba(0,0,0,0.24)] backdrop-blur-md">
            <div className="rounded-[1.25rem] border border-white/10 bg-black/15 p-5 text-center">
              <div className="mx-auto mb-4 flex h-36 w-36 items-center justify-center rounded-3xl bg-white/[0.06] text-center shadow-inner">
                <PixelPlayerPreview avatar={avatar} size={144} animated className="h-36 w-36" />
              </div>
              <div className="text-xs font-black uppercase tracking-[0.2em] text-slate-400">{lang === 'zh' ? '当前套装' : 'Current outfit'}</div>
              <p className="mt-3 text-xs leading-5 text-slate-400">
                {lang === 'zh'
                  ? '整套选择，少折腾。解锁后直接换，不再拆成三排零件。'
                  : 'Pick a complete outfit. Less fiddling, cleaner unlocks.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {UNLOCKABLE_SETS.map(renderOutfitButton)}
          </div>
        </div>

        {/* Feel Tuning Section */}
        <div className="relative z-10 mx-auto mt-6 w-full max-w-4xl">
          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.05] p-5 shadow-[0_20px_70px_rgba(0,0,0,0.24)] backdrop-blur-md">
            <h2 className="mb-4 text-sm font-black uppercase tracking-wider text-slate-400">
              Fine Tuning
            </h2>
            <div className="grid gap-3">
              <div className="grid grid-cols-[6.5rem_1fr] items-center gap-2 sm:grid-cols-[8.5rem_1fr]">
                <div className="text-xs font-black uppercase tracking-[0.16em] text-cyan-200/80">
                  {lang === 'zh' ? 'Drop Pace' : 'Drop Pace'}
                </div>
                <div className="flex gap-2" role="group" aria-label={lang === 'zh' ? '方块掉落速度' : 'Block drop speed'}>
                  {(['slow', 'normal', 'fast'] as const).map((opt) => {
                    const label = lang === 'zh'
                      ? (opt === 'slow' ? '方块慢速掉落' : opt === 'normal' ? '方块正常掉落' : '方块快速掉落')
                      : (opt === 'slow' ? 'Slow block drop' : opt === 'normal' ? 'Normal block drop' : 'Fast block drop');
                    return (
                      <button
                        key={opt}
                        type="button"
                        aria-label={label}
                        title={label}
                        aria-pressed={feelTuning.dropSpeed === opt}
                        onClick={() => setFeelTuning(prev => ({ ...prev, dropSpeed: opt }))}
                        className={`flex-1 rounded-xl border px-2 py-2 text-base font-black transition-all ${
                          feelTuning.dropSpeed === opt
                            ? 'border-cyan-300 bg-cyan-400/20 text-white'
                            : 'border-white/10 bg-white/5 text-slate-400 hover:bg-white/10'
                        }`}
                      >
                        {opt === 'slow' ? '▾' : opt === 'normal' ? '▾▾' : '▾▾▾'}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-[6.5rem_1fr] items-center gap-2 sm:grid-cols-[8.5rem_1fr]">
                <div className="text-xs font-black uppercase tracking-[0.16em] text-emerald-200/80">
                  {lang === 'zh' ? 'Follow Speed' : 'Follow Speed'}
                </div>
                <div className="flex gap-2" role="group" aria-label={lang === 'zh' ? '人物移动速度' : 'Character move speed'}>
                  {(['slow', 'normal', 'fast'] as const).map((opt) => {
                    const label = lang === 'zh'
                      ? (opt === 'slow' ? '人物慢速移动' : opt === 'normal' ? '人物正常移动' : '人物快速移动')
                      : (opt === 'slow' ? 'Slow character movement' : opt === 'normal' ? 'Normal character movement' : 'Fast character movement');
                    return (
                      <button
                        key={opt}
                        type="button"
                        aria-label={label}
                        title={label}
                        aria-pressed={feelTuning.moveSpeed === opt}
                        onClick={() => setFeelTuning(prev => ({ ...prev, moveSpeed: opt }))}
                        className={`flex-1 rounded-xl border px-2 py-2 text-base font-black transition-all ${
                          feelTuning.moveSpeed === opt
                            ? 'border-emerald-300 bg-emerald-400/20 text-white'
                            : 'border-white/10 bg-white/5 text-slate-400 hover:bg-white/10'
                        }`}
                      >
                        {opt === 'slow' ? '→' : opt === 'normal' ? '→→' : '→→→'}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-[6.5rem_1fr] items-center gap-2 sm:grid-cols-[8.5rem_1fr]">
                <div className="text-xs font-black uppercase tracking-[0.16em] text-violet-200/80">
                  {lang === 'zh' ? 'Blocks' : 'Blocks'}
                </div>
                <div className="flex gap-2" role="group" aria-label={lang === 'zh' ? '答案方块密度' : 'Answer block density'}>
                  {(['low', 'normal', 'high'] as const).map((opt) => {
                    const range = opt === 'low' ? '2' : opt === 'normal' ? '2–4' : '3–5';
                    const label = lang === 'zh'
                      ? `答案方块 ${range} 个`
                      : `${range} answer blocks`;
                    return (
                      <button
                        key={opt}
                        type="button"
                        aria-label={label}
                        title={label}
                        aria-pressed={feelTuning.blockLoad === opt}
                        onClick={() => setFeelTuning(prev => ({ ...prev, blockLoad: opt }))}
                        className={`flex-1 rounded-xl border px-2 py-2 text-sm font-black transition-all ${
                          feelTuning.blockLoad === opt
                            ? 'border-violet-300 bg-violet-400/20 text-white'
                            : 'border-white/10 bg-white/5 text-slate-400 hover:bg-white/10'
                        }`}
                      >
                        {range}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    );
  };

  const renderMistakeList = (mistakes: MistakeRecord[], variant: 'dark' | 'light' = 'dark') => {
    const isLight = variant === 'light';

    return (
      <div className={`rounded-2xl border p-4 text-left ${isLight ? 'border-slate-200 bg-slate-50' : 'border-white/10 bg-black/20'}`}>
        <h3 className={`text-sm font-bold ${isLight ? 'text-game-bg' : 'text-white'}`}>{t.recentMistakes}</h3>
        {mistakes.length === 0 ? (
          <div className="mt-3">
            <p className={`text-sm ${isLight ? 'text-slate-500' : 'text-slate-400'}`}>{t.noMistakes}</p>
            {!isLight && (
              <button
                type="button"
                onClick={() => { closeMistakes(); startQuickPractice(); }}
                className="mt-3 rounded-full bg-cyan-300 px-4 py-2 text-xs font-black text-slate-950 transition hover:bg-cyan-200"
              >
                {t.emptyMistakeCta}
              </button>
            )}
          </div>
        ) : (
          <div className="mt-3 space-y-3">
            {mistakes.slice(0, 5).map(mistake => (
              <div key={mistake.id} className={`rounded-xl p-3 text-sm ${isLight ? 'border border-slate-200 bg-white text-slate-600' : 'bg-white/5 text-slate-300'}`}>
                <div className="mb-1 flex items-center gap-2">
                  <span className={`inline-flex rounded px-1.5 py-0.5 text-[10px] font-black uppercase tracking-wider ${
                    mistake.subjectMode === SubjectMode.WORD
                      ? (isLight ? 'bg-violet-100 text-violet-700' : 'bg-violet-500/20 text-violet-200')
                      : (isLight ? 'bg-sky-100 text-sky-700' : 'bg-sky-500/20 text-sky-200')
                  }`}>
                    {mistake.subjectMode === SubjectMode.WORD ? (lang === 'zh' ? '单词' : 'Word') : (lang === 'zh' ? '数学' : 'Math')}
                  </span>
                </div>
                <div className={`break-words font-bold ${isLight ? 'text-slate-950' : 'text-white'}`}>{mistake.questionText}</div>
                <div className="mt-2">
                  {t.yourAnswer}: <span className={`break-all font-semibold ${isLight ? 'text-amber-700' : 'text-amber-200'}`}>{mistake.selectedAnswer ?? t.missedAnswer}</span>
                </div>
                <div className="mt-1">
                  {t.correctAnswer}: <span className={`break-all font-semibold ${isLight ? 'text-emerald-700' : 'text-emerald-300'}`}>{mistake.correctAnswer}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  const renderTimedBoard = () => (
    <div className="rounded-2xl border border-white/10 bg-slate-100 p-4 md:p-6 mt-4 text-left">
      <h3 className="text-sm font-bold text-game-bg">{t.localTimedBoard}</h3>
      {currentTimedRuns.length === 0 ? (
        <p className="mt-3 text-sm text-slate-500">{t.timedBoardEmpty}</p>
      ) : (
        <div className="mt-3 space-y-2">
          {currentTimedRuns.slice(0, 5).map((run, index) => (
            <div key={run.id} className="flex items-center justify-between rounded-xl bg-white px-3 py-2 text-sm">
              <div className="font-bold text-slate-500">#{index + 1}</div>
              <div className="text-game-bg font-black">{run.score}</div>
              <div className="text-emerald-600 font-semibold">{run.accuracy}%</div>
              <div className="text-slate-500">{run.correct}/{run.attempts}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );


  const escapeCsvCell = (value: string | number | null | undefined) => {
    const textValue = value === null || value === undefined ? '' : String(value);
    return `"${textValue.replace(/"/g, '""')}"`;
  };

  const exportLocalData = () => {
    const rows = (Object.values(mistakeBook).flat() as MistakeRecord[])
      .sort((a, b) => b.timestamp.localeCompare(a.timestamp))
      .map(mistake => [
        mistake.timestamp,
        mistake.subjectMode,
        mistake.questionText,
        mistake.selectedAnswer ?? t.missedAnswer,
        mistake.correctAnswer,
      ]);

    const header = ['time', 'subject', 'question', 'your_answer', 'correct_answer'];
    const csv = [header, ...rows]
      .map(row => row.map(escapeCsvCell).join(','))
      .join('\n');

    const blob = new Blob([`\ufeff${csv}`], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `brain-rush-mistakes-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
    window.alert(t.mistakesExported);
  };

  const openFeedback = () => {
    setFeedbackView('form');
    setFeedbackClosing(false);
    setFeedbackOpen(true);
  };

  const closeFeedback = () => {
    setFeedbackClosing(true);
    window.setTimeout(() => {
      setFeedbackOpen(false);
      setFeedbackClosing(false);
    }, TRANSITION_MS);
  };

  const openStory = () => {
    setStoryClosing(false);
    setStoryOpen(true);
  };

  const closeStory = () => {
    setStoryClosing(true);
    window.setTimeout(() => {
      setStoryOpen(false);
      setStoryClosing(false);
    }, TRANSITION_MS);
  };

  const openMistakes = () => {
    setMistakesSubjectTab(subjectMode);
    setMistakesClosing(false);
    setMistakesOpen(true);
  };

  const closeMistakes = () => {
    setMistakesClosing(true);
    window.setTimeout(() => {
      setMistakesOpen(false);
      setMistakesClosing(false);
    }, TRANSITION_MS);
  };

  const exitGame = () => {
    setPlayMode(PlayMode.CLASSIC);
    setScore(0);
    setLives(DIFFICULTY_CONFIG[difficulty].lives);
    setAttempts(0);
    setCorrect(0);
    setAccuracy(0);
    latestStatsRef.current = { correct: 0, attempts: 0, accuracy: 0 };
    setTimeLeftSec(60);
    resetSessionMistakes();
    setGameState(GameState.MENU);
    setMenuView('main');
    stopBgm();
  };


  const pauseGame = () => {
    if (gameState !== GameState.PLAYING) return;
    setGameState(GameState.PAUSED);
  };

  const resumeGame = () => {
    if (gameState !== GameState.PAUSED) return;
    setGameState(GameState.PLAYING);
  };

  const restartCurrentMode = () => {
    if (playMode === PlayMode.QUICK_60) startQuickPractice();
    else startGame();
  };

  useEffect(() => {
    const pauseIfPlaying = () => {
      if (gameState === GameState.PLAYING) setGameState(GameState.PAUSED);
    };
    const onVisibilityChange = () => {
      if (document.hidden) pauseIfPlaying();
    };
    const onWindowBlur = () => pauseIfPlaying();
    document.addEventListener('visibilitychange', onVisibilityChange);
    window.addEventListener('blur', onWindowBlur);
    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.removeEventListener('blur', onWindowBlur);
    };
  }, [gameState]);

  useEffect(() => {
    const handleKeyboardCommand = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (isEditableTarget(event.target)) return;
      if (event.key === 'Escape' || event.code === 'Space' || event.code.startsWith('Arrow')) {
        if (gameState !== GameState.MENU) event.preventDefault();
      }
      if (event.repeat) return;

      if (event.key.length === 1 || event.code.startsWith('Arrow')) setInputMode('keyboard');

      if (event.code === 'KeyM') {
        event.preventDefault();
        setMuted(current => !current);
        return;
      }

      if (event.key === 'Escape') {
        if (feedbackOpen) { closeFeedback(); return; }
        if (storyOpen) { closeStory(); return; }
        if (mistakesOpen) { closeMistakes(); return; }
        if (gameState === GameState.MENU && menuView === 'tuning') { setMenuView('main'); return; }
        if (gameState === GameState.PLAYING) { pauseGame(); return; }
        if (gameState === GameState.PAUSED) { resumeGame(); return; }
        if (gameState === GameState.CUSTOMIZE) { setGameState(GameState.MENU); return; }
      }

      if (event.code === 'KeyP') {
        event.preventDefault();
        if (gameState === GameState.PLAYING) pauseGame();
        else if (gameState === GameState.PAUSED) resumeGame();
        return;
      }

      if (gameState === GameState.MENU) {
        if (event.code === 'Digit1') {
          event.preventDefault();
          setSubjectMode(SubjectMode.MATH);
          return;
        }
        if (event.code === 'Digit2') {
          event.preventDefault();
          setSubjectMode(SubjectMode.WORD);
          return;
        }
        if (event.code === 'Space' || event.code === 'Enter') {
          if (feedbackOpen || storyOpen || mistakesOpen) return;
          event.preventDefault();
          startGame();
          return;
        }
        if (event.code === 'KeyQ') {
          event.preventDefault();
          startQuickPractice();
          return;
        }
      }

      if (gameState === GameState.PAUSED && (event.code === 'Space' || event.code === 'Enter')) {
        event.preventDefault();
        resumeGame();
        return;
      }

      if (gameState === GameState.GAME_OVER && (event.code === 'Space' || event.code === 'Enter')) {
        event.preventDefault();
        restartCurrentMode();
      }
    };

    window.addEventListener('keydown', handleKeyboardCommand);
    return () => window.removeEventListener('keydown', handleKeyboardCommand);
  }, [gameState, menuView, feedbackOpen, storyOpen, mistakesOpen, playMode, difficulty, subjectMode]);

  const submitFeedback = async () => {
    const message = feedbackText.trim();
    if (!message) return;

    setFeedbackStatus('submitting');

    try {
      const response = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          app: 'brain-rush',
          message,
          locale: lang,
          gameState,
          subjectMode,
          playMode,
          difficulty,
          url: window.location.href,
          userAgent: navigator.userAgent,
        }),
      });

      if (!response.ok) {
        throw new Error(`Feedback request failed: ${response.status}`);
      }

      setFeedbackStatus('submitted');
      setFeedbackText('');
    } catch {
      setFeedbackStatus('error');
    }
  };

  const clearLocalData = () => {
    undoSnapshotRef.current = {
      highScores,
      avatar,
      tuning,
      wordTuning,
      feelTuning,
      mistakeBook,
      timedRunHistory,
      muted,
    };

    LOCAL_DATA_KEYS.forEach(key => localStorage.removeItem(key));
    setHighScores({ [SubjectMode.MATH]: 0, [SubjectMode.WORD]: 0 });
    setAvatar(DEFAULT_AVATAR);
    setTuning(DEFAULT_TUNING);
    setWordTuning(DEFAULT_WORD_TUNING);
    setFeelTuning(DEFAULT_FEEL_TUNING);
    setMistakeBook({ [SubjectMode.MATH]: [], [SubjectMode.WORD]: [] });
    setTimedRunHistory({ [SubjectMode.MATH]: [], [SubjectMode.WORD]: [] });
    resetSessionMistakes();
    setMuted(false);
    setUndoToastOpen(true);

    if (undoTimerRef.current !== null) window.clearTimeout(undoTimerRef.current);
    undoTimerRef.current = window.setTimeout(() => {
      undoSnapshotRef.current = null;
      setUndoToastOpen(false);
      undoTimerRef.current = null;
    }, 5000);
  };

  const undoLocalDataClear = () => {
    const snapshot = undoSnapshotRef.current;
    if (!snapshot) return;

    if (undoTimerRef.current !== null) window.clearTimeout(undoTimerRef.current);
    undoTimerRef.current = null;
    undoSnapshotRef.current = null;
    setUndoToastOpen(false);
    setHighScores(snapshot.highScores);
    setAvatar(snapshot.avatar);
    setTuning(snapshot.tuning);
    setWordTuning(snapshot.wordTuning);
    setFeelTuning(snapshot.feelTuning);
    setMistakeBook(snapshot.mistakeBook);
    setTimedRunHistory(snapshot.timedRunHistory);
    setMuted(snapshot.muted);
  };


  return (
    <div
      className="relative w-full h-screen overflow-hidden bg-game-bg text-game-text font-sans pt-[calc(env(safe-area-inset-top)+4px)] pb-[calc(env(safe-area-inset-bottom)+4px)]"
      onPointerMove={handleAmbientPointerMove}
      onPointerDown={handleAmbientPointerDown}
    >
      
      {/* Background Decor */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-[#1e1b4b] to-black opacity-80 z-0"></div>

      {/* Top Actions */}
      {gameState === GameState.MENU && menuView === 'main' && (
        <div className="absolute left-4 right-4 top-5 z-50 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <a
              href={PEP_WORDS_URL}
              onClick={(event) => {
                shouldRunTooltipAction('pep-words', event, {
                  confirm: () => window.open(PEP_WORDS_URL, '_blank', 'noopener,noreferrer'),
                  message: 'PEP Words',
                });
              }}
              onMouseEnter={() => setActiveTooltip('pep-words')}
              onMouseLeave={() => setActiveTooltip(current => (current === 'pep-words' ? null : current))}
              onFocus={() => setActiveTooltip('pep-words')}
              onBlur={() => setActiveTooltip(current => (current === 'pep-words' ? null : current))}
              className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-sky-200/25 bg-slate-950/70 text-sky-50/85 shadow-[0_18px_48px_rgba(0,0,0,0.26)] backdrop-blur-md transition-all duration-[220ms] ease-out hover:-translate-y-0.5 hover:border-sky-200/50 hover:bg-slate-900/85 hover:text-white"
              aria-label="PEP Words"
            >
              <PepWordsLogoIcon className="h-5 w-5" />
              <span className={`pointer-events-none absolute left-0 top-[calc(100%+0.55rem)] z-50 whitespace-nowrap rounded-full border border-sky-200/20 bg-slate-950/95 px-3 py-1.5 text-xs font-black text-sky-50 shadow-2xl transition ${activeTooltip === 'pep-words' ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'}`}>PEP Words</span>
            </a>
          </div>
          <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(event) => {
              if (shouldRunTooltipAction('story-top', event, { confirm: openStory, message: t.storyCta })) openStory();
            }}
            onMouseEnter={() => setActiveTooltip('story-top')}
            onMouseLeave={() => setActiveTooltip(current => (current === 'story-top' ? null : current))}
            onFocus={() => setActiveTooltip('story-top')}
            onBlur={() => setActiveTooltip(current => (current === 'story-top' ? null : current))}
            className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-cyan-200/25 bg-slate-950/70 text-cyan-50/85 shadow-[0_18px_48px_rgba(0,0,0,0.26)] backdrop-blur-md transition-all hover:border-cyan-200/50 hover:bg-slate-900/85 hover:text-white"
            aria-label={t.storyCta}
          >
            <QuestionMarkCircleIcon className="h-5 w-5" aria-hidden="true" />
            <span className={`pointer-events-none absolute right-0 top-[calc(100%+0.55rem)] z-50 whitespace-nowrap rounded-full border border-cyan-200/20 bg-slate-950/95 px-3 py-1.5 text-xs font-black text-cyan-50 shadow-2xl transition ${activeTooltip === 'story-top' ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'}`}>{t.storyCta}</span>
          </button>
          <button
            onClick={(event) => {
              if (shouldRunTooltipAction('feedback', event, { confirm: openFeedback, message: t.feedback })) openFeedback();
            }}
            onMouseEnter={() => setActiveTooltip('feedback')}
            onMouseLeave={() => setActiveTooltip(current => (current === 'feedback' ? null : current))}
            onFocus={() => setActiveTooltip('feedback')}
            onBlur={() => setActiveTooltip(current => (current === 'feedback' ? null : current))}
            className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-amber-200/25 bg-slate-950/70 text-amber-50/85 shadow-[0_18px_48px_rgba(0,0,0,0.26)] backdrop-blur-md transition-all hover:border-amber-200/50 hover:bg-slate-900/85 hover:text-white"
            aria-label={t.feedback}
          >
            <MessageCircle size={17} />
            <span className={`pointer-events-none absolute right-0 top-[calc(100%+0.55rem)] z-50 whitespace-nowrap rounded-full border border-amber-200/20 bg-slate-950/95 px-3 py-1.5 text-xs font-black text-amber-50 shadow-2xl transition ${activeTooltip === 'feedback' ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'}`}>{t.feedback}</span>
          </button>
          <button
            type="button"
            onClick={(event) => {
              if (shouldRunTooltipAction('mistakes', event, { confirm: openMistakes, message: t.recentMistakes })) openMistakes();
            }}
            onMouseEnter={() => setActiveTooltip('mistakes')}
            onMouseLeave={() => setActiveTooltip(current => (current === 'mistakes' ? null : current))}
            onFocus={() => setActiveTooltip('mistakes')}
            onBlur={() => setActiveTooltip(current => (current === 'mistakes' ? null : current))}
            className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-violet-200/25 bg-slate-950/70 text-violet-50/85 shadow-[0_18px_48px_rgba(0,0,0,0.26)] backdrop-blur-md transition-all hover:border-violet-200/50 hover:bg-slate-900/85 hover:text-white"
            aria-label={t.recentMistakes}
          >
            <BookOpenIcon className="h-5 w-5" aria-hidden="true" />
            <span className={`pointer-events-none absolute right-0 top-[calc(100%+0.55rem)] z-50 whitespace-nowrap rounded-full border border-violet-200/20 bg-slate-950/95 px-3 py-1.5 text-xs font-black text-violet-50 shadow-2xl transition ${activeTooltip === 'mistakes' ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'}`}>{t.recentMistakes}</span>
          </button>
          <button
            type="button"
            onClick={(event) => {
              const switchLanguage = () => setLang(current => (current === 'en' ? 'zh' : 'en'));
              if (shouldRunTooltipAction('language', event, { confirm: switchLanguage, message: t.switchLanguage })) switchLanguage();
            }}
            onMouseEnter={() => setActiveTooltip('language')}
            onMouseLeave={() => setActiveTooltip(current => (current === 'language' ? null : current))}
            onFocus={() => setActiveTooltip('language')}
            onBlur={() => setActiveTooltip(current => (current === 'language' ? null : current))}
            className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white/70 shadow-lg backdrop-blur-md transition-all hover:bg-white/10 hover:text-white"
            aria-label={t.switchLanguage}
          >
            <LanguageIcon className="h-5 w-5" aria-hidden="true" />
            <span className={`pointer-events-none absolute right-0 top-[calc(100%+0.55rem)] z-50 whitespace-nowrap rounded-full border border-white/15 bg-slate-950/95 px-3 py-1.5 text-xs font-black text-white shadow-2xl transition ${activeTooltip === 'language' ? 'translate-y-0 opacity-100' : '-translate-y-1 opacity-0'}`}>{t.switchLanguage}</span>
          </button>
          </div>
          {deferredPointerAction && (
            <button
              type="button"
              onClick={() => {
                const action = deferredPointerAction.confirm;
                setDeferredPointerAction(null);
                touchTooltipRef.current = { key: '', shownAt: 0 };
                setActiveTooltip(null);
                action();
              }}
              className="rounded-full border border-white/15 bg-white px-3 py-2 text-xs font-black text-slate-950 shadow-2xl transition hover:bg-sky-100 md:hidden"
              aria-label={`Confirm ${deferredPointerAction.message ?? activeTooltip ?? 'action'}`}
            >
              Confirm
            </button>
          )}
        </div>
      )}

      {storyOpen && (
        <div
          className={`absolute inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/60 px-4 py-20 backdrop-blur-md ${storyClosing ? 'animate-fade-out' : 'animate-fade-in'}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="brain-rush-story-title"
          onClick={closeStory}
        >
          <div
            className={`w-full max-w-2xl rounded-[1.75rem] border border-cyan-100/15 bg-[#171421] p-5 text-left shadow-[0_28px_90px_rgba(0,0,0,0.46)] md:p-7 ${storyClosing ? 'animate-pop-out' : 'animate-pop-in'}`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-black uppercase tracking-[0.2em] text-cyan-200/75">{t.storyKicker}</p>
                <h2 id="brain-rush-story-title" className="mt-2 text-2xl font-black text-white md:text-3xl">{t.storyTitle}</h2>
              </div>
              <button onClick={closeStory} aria-label={t.storyClose} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/10 hover:text-white">
                <XMarkIcon className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="mt-5 space-y-4 text-sm leading-7 text-slate-300 md:text-base">
              {t.storyParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button onClick={closeStory} className="rounded-full bg-cyan-300 px-5 py-2.5 text-sm font-black text-slate-950 transition hover:bg-cyan-200">
                {t.storyClose}
              </button>
            </div>
          </div>
        </div>
      )}

      {feedbackOpen && (
        <div
          className={`absolute inset-0 z-[70] flex items-start justify-center bg-black/55 px-4 pt-20 backdrop-blur-md ${feedbackClosing ? 'animate-fade-out' : 'animate-fade-in'}`}
          role="dialog"
          aria-modal="true"
          onClick={closeFeedback}
        >
          <div
            className={`w-full max-w-md rounded-[1.75rem] border border-amber-100/15 bg-[#171421] p-5 text-left shadow-[0_28px_90px_rgba(0,0,0,0.46)] ${feedbackClosing ? 'animate-pop-out' : 'animate-pop-in'}`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-2xl font-black text-white">{t.feedbackTitle}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-400">{t.feedbackHint}</p>
              </div>
              <button onClick={closeFeedback} aria-label={t.feedbackClose} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-2xl font-black leading-none text-slate-400 hover:bg-white/10 hover:text-white">
                ×
              </button>
            </div>
            <div className="mt-5 inline-flex rounded-full border border-white/10 bg-black/25 p-1">
              <button
                onClick={() => setFeedbackView('form')}
                className={`rounded-full px-3.5 py-2 text-xs font-black transition ${feedbackView === 'form' ? 'bg-white text-slate-950 shadow-sm' : 'text-slate-400 hover:text-white'}`}
              >
                {t.feedbackTabForm}
              </button>
              <button
                onClick={() => setFeedbackView('wechat')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-black transition ${feedbackView === 'wechat' ? 'bg-emerald-400 text-slate-950 shadow-sm' : 'text-slate-400 hover:text-white'}`}
                aria-label={t.feedbackWechat}
              >
                <span aria-hidden="true">💬</span>
                <span>{t.feedbackWechat}</span>
              </button>
            </div>

            {feedbackView === 'form' ? (
              <>
                <textarea
                  value={feedbackText}
                  onChange={(event) => setFeedbackText(event.target.value)}
                  placeholder={t.feedbackPlaceholder}
                  className="mt-4 min-h-32 w-full resize-y rounded-2xl border border-white/10 bg-black/30 p-4 text-sm leading-6 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-400/10"
                />
                <div className="mt-4 flex flex-wrap items-center justify-end gap-3">
                  <div className="flex items-center gap-3">
                    {feedbackStatus === 'submitted' && <span className="text-xs font-bold text-emerald-300">{t.feedbackSubmitted}</span>}
                    {feedbackStatus === 'error' && (
                      <span className="text-xs font-bold text-rose-300" role="alert">{t.feedbackError}</span>
                    )}
                    <button onClick={submitFeedback} disabled={feedbackText.trim().length === 0 || feedbackStatus === 'submitting'} className="rounded-full bg-amber-200 px-5 py-2.5 text-sm font-black text-slate-950 transition hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-40" aria-busy={feedbackStatus === 'submitting'}>
                      {feedbackStatus === 'submitting' ? t.feedbackSubmitting : t.feedbackSubmit}
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="mt-4 rounded-2xl border border-emerald-300/20 bg-emerald-400/10 p-4 text-center">
                <div className="mx-auto flex h-56 w-56 max-w-full items-center justify-center overflow-hidden rounded-2xl border border-emerald-200/20 bg-white p-2 shadow-[0_18px_50px_rgba(16,185,129,0.16)] sm:h-64 sm:w-64">
                  {wechatQrReady ? (
                    <img src={`${import.meta.env.BASE_URL}wechat-qr.png`} alt={t.feedbackWechatQrAlt} className="h-full w-full object-cover" onError={() => setWechatQrReady(false)} />
                  ) : (
                    <div className="text-sm font-black leading-6 text-slate-500">{t.feedbackWechatMissing}</div>
                  )}
                </div>
                <p className="mt-3 text-sm font-black leading-6 text-emerald-100">{t.feedbackWechatHint}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {mistakesOpen && (
        <div
          className={`absolute inset-0 z-[70] flex items-start justify-center overflow-y-auto bg-black/55 px-4 py-20 backdrop-blur-md ${mistakesClosing ? 'animate-fade-out' : 'animate-fade-in'}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="brain-rush-mistakes-title"
          onClick={closeMistakes}
        >
          <div
            className={`w-full max-w-2xl rounded-[1.75rem] border border-violet-100/15 bg-[#171421] p-5 text-left shadow-[0_28px_90px_rgba(0,0,0,0.46)] md:p-7 ${mistakesClosing ? 'animate-pop-out' : 'animate-pop-in'}`}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 id="brain-rush-mistakes-title" className="text-2xl font-black text-white md:text-3xl">{t.recentMistakes}</h2>
              </div>
              <button onClick={closeMistakes} aria-label={t.feedbackClose} className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-white/10 hover:text-white">
                <XMarkIcon className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Subject tabs */}
            <div className="mt-4 inline-flex rounded-full border border-white/10 bg-black/25 p-1">
              {([
                { key: SubjectMode.MATH, label: lang === 'zh' ? '数学' : 'Math' },
                { key: SubjectMode.WORD, label: lang === 'zh' ? '单词' : 'Word' },
              ] as const).map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setMistakesSubjectTab(key)}
                  className={`rounded-full px-3.5 py-2 text-xs font-black transition ${
                    mistakesSubjectTab === key
                      ? 'bg-white text-slate-950 shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="mt-5">
              {renderMistakeList(mistakeBook[mistakesSubjectTab])}
            </div>
          </div>
        </div>
      )}

      {/* Game Layer */}
      <div className="relative z-10 w-full h-full">
        <GameEngine 
          gameState={gameState}
          difficulty={difficulty}
          playMode={playMode}
          subjectMode={subjectMode}
          avatar={avatar}
          tuning={tuning}
          wordTuning={wordTuning}
          feelTuning={feelTuning}
          initialLives={DIFFICULTY_CONFIG[difficulty].lives}
          onScoreUpdate={setScore}
          onLivesUpdate={setLives}
          onStatsUpdate={({ correct: nextCorrect, attempts: nextAttempts, accuracy: nextAccuracy, timeLeftSec: nextTimeLeft }) => {
            latestStatsRef.current = {
              correct: nextCorrect,
              attempts: nextAttempts,
              accuracy: nextAccuracy,
            };
            setCorrect(nextCorrect);
            setAttempts(nextAttempts);
            setAccuracy(nextAccuracy);
            setTimeLeftSec(nextTimeLeft);
          }}
          onGameOver={handleGameOver}
          onQuestionUpdate={setCurrentQuestion}
          onQuestionMistake={handleQuestionMistake}
        />
      </div>

      {/* UI Overlay - HUD */}
      {gameState === GameState.PLAYING && (
        <div className="absolute top-0 left-0 w-full px-3 py-2 z-20 pointer-events-none">
          <button
            type="button"
            onClick={exitGame}
            className="pointer-events-auto absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white/75 shadow-lg backdrop-blur-md transition hover:bg-white/10 hover:text-white"
            aria-label={t.exitGame}
            title={t.exitGame}
          >
            <ArrowLeftStartOnRectangleIcon className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="pointer-events-auto absolute right-3 top-3 flex items-center gap-2">
            <button
              type="button"
              onClick={pauseGame}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white/75 shadow-lg backdrop-blur-md transition hover:bg-white/10 hover:text-white"
              aria-label={t.pauseGame}
              title={inputMode === 'keyboard' ? `${t.pauseGame} (P)` : t.pauseGame}
            >
              <Pause className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setMuted(current => !current)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-black/40 text-white/75 shadow-lg backdrop-blur-md transition hover:bg-white/10 hover:text-white"
              aria-label={muted ? t.unmuteGame : t.muteGame}
              title={inputMode === 'keyboard' ? `${muted ? t.unmuteGame : t.muteGame} (M)` : (muted ? t.unmuteGame : t.muteGame)}
            >
              {muted ? <VolumeX className="h-5 w-5" aria-hidden="true" /> : <Volume2 className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
          <div className="flex flex-col items-center gap-2">

            <div className="flex flex-wrap items-center justify-center gap-3">
              <div className="bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 shadow-lg flex items-center gap-2">
                <Heart size={16} className="text-rose-400 fill-current" />
                <span className="text-sm md:text-base font-bold text-white">
                  {t.lives}: {getLivesLabel()}
                </span>
              </div>
            </div>

            {playMode === PlayMode.QUICK_60 && (
              <div className="bg-black/30 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 shadow-lg">
                <span className="text-xs md:text-sm font-bold text-amber-200">
                  {t.timer}: {timeLeftSec}s
                </span>
              </div>
            )}

            {/* Question Card */}
            <div className="max-w-[min(88vw,38rem)] bg-white/95 text-game-bg px-3 py-2 rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] transform transition-all animate-in fade-in slide-in-from-top-4 duration-300 md:px-6 md:py-4 md:rounded-2xl">
              <h1 className={`${getQuestionTextClass()} font-black tracking-tight text-center break-words`}>
                {currentQuestion || t.preparingQuestion}
              </h1>
            </div>
            
            <p className="text-white/40 text-[11px] md:text-xs font-semibold tracking-wide uppercase mt-0.5 motion-safe:animate-pulse">
               {inputMode === 'touch' ? t.touchMoveHint : `${t.keyboardMoveHint} · P ${t.pauseGame} · M ${t.muteGame}`}
            </p>
          </div>
        </div>
      )}

      {gameState === GameState.CUSTOMIZE && renderCustomizeMenu()}

      {/* Main Menu */}
      {gameState === GameState.MENU && (
        <div
          className={`absolute inset-0 z-30 flex justify-center bg-slate-950/38 p-4 pt-[calc(2.5rem+env(safe-area-inset-top))] pb-[calc(1rem+env(safe-area-inset-bottom))] backdrop-blur-[2px] animate-fade-in md:pt-4 md:pb-4 ${menuView === 'tuning' ? 'items-end md:items-center md:justify-end md:pr-[7vw]' : 'items-start md:items-center'}`}
          onPointerDown={(event) => event.stopPropagation()}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="rush-panel relative w-full max-w-[26rem] overflow-hidden rounded-3xl p-4 pb-4 text-center max-h-full overflow-y-auto md:p-5 md:pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_74%_70%,rgba(148,163,184,0.16),transparent_58%),radial-gradient(circle_at_30%_22%,rgba(255,255,255,0.055),transparent_46%),linear-gradient(145deg,rgba(255,255,255,0.035),rgba(99,102,241,0.06)_58%,rgba(15,23,42,0.05))]" />
            <div className="relative z-10">
            {menuView === 'main' ? (
              <>
            <div className="relative z-20 flex items-center justify-between gap-2">
              <a
                href="/"
                className="rounded-full border border-white/10 bg-black/35 px-2.5 py-1.5 text-[11px] font-black text-slate-300 shadow-lg transition hover:border-white/25 hover:text-white"
                aria-label="All games / 全部游戏"
              >
                ← All Games / 全部游戏
              </a>
              <div className="bg-black/50 border border-white/10 rounded-xl p-1 flex items-center gap-1 shadow-lg">
                <button
                  onClick={() => setSubjectMode(SubjectMode.MATH)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all ${subjectMode === SubjectMode.MATH ? 'bg-white text-game-bg' : 'text-slate-300 hover:bg-white/10'}`}
                >
                  {lang === 'zh' ? '数学' : 'Math'}
                </button>
                <button
                  onClick={() => setSubjectMode(SubjectMode.WORD)}
                  className={`px-2.5 py-1.5 rounded-lg text-[11px] font-bold transition-all ${subjectMode === SubjectMode.WORD ? 'bg-white text-game-bg' : 'text-slate-300 hover:bg-white/10'}`}
                >
                  {lang === 'zh' ? '单词' : 'Word'}
                </button>
              </div>
            </div>
            <div className="mb-2 mt-2 flex justify-center">
              <BrainRushLogoIcon className="h-12 w-12 rounded-xl shadow-[0_0_24px_-8px_rgba(116,214,201,0.55)] md:h-14 md:w-14" />
            </div>
            <div className="relative mb-2 inline-flex justify-center">
              <button
                type="button"
                onClick={(event) => {
                  if (shouldRunTooltipAction('title-seo', event)) setActiveTooltip(current => (current === 'title-seo' ? null : 'title-seo'));
                }}
                onMouseEnter={() => setActiveTooltip('title-seo')}
                onMouseLeave={() => setActiveTooltip(current => (current === 'title-seo' ? null : current))}
                onFocus={() => setActiveTooltip('title-seo')}
                onBlur={() => setActiveTooltip(current => (current === 'title-seo' ? null : current))}
                className="focus:outline-none focus:ring-4 focus:ring-cyan-300/20 rounded-2xl"
                aria-label={t.seoLabel}
                aria-describedby="brain-rush-seo-description"
              >
                <h1 className="text-3xl md:text-4xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-[#f1f5f9] to-[#a5b4fc] drop-shadow-[0_0_22px_rgba(99,102,241,0.18)]">
                  {subjectMode === SubjectMode.WORD ? t.wordMode : t.title}
                </h1>
              </button>
              <p
                id="brain-rush-seo-description"
                className={`pointer-events-none absolute left-1/2 top-[calc(100%+0.65rem)] z-40 w-[min(20rem,78vw)] -translate-x-1/2 rounded-2xl border border-white/10 bg-slate-950/95 p-3 text-xs leading-5 text-slate-200 shadow-2xl transition duration-150 ${activeTooltip === 'title-seo' ? 'translate-y-0 opacity-100' : 'translate-y-1 opacity-0'}`}
              >
                <span className="mb-1 block font-black text-white">{t.seoLabel}</span>
                {t.seoDescription}
              </p>
            </div>
            <p className="text-slate-300 text-sm md:text-base mb-3 font-medium">
              {subjectMode === SubjectMode.WORD ? t.wordModeDescription : t.subtitle}
            </p>
            <p className="mb-3 text-xs font-black text-cyan-100">
              {highScores[subjectMode] > 0
                ? `${t.bestRunBadge}: ${highScores[subjectMode]}`
                : t.firstRunBadge}
            </p>
            {/* Difficulty Selector */}
            <div className="mb-3">
              <div className="flex bg-black/40 rounded-xl p-1 gap-1">
                {Object.values(Difficulty).map(diff => (
                  <button
                    key={diff}
                    onClick={() => setDifficulty(diff)}
                    className={`flex-1 rounded-lg px-1 py-1.5 text-[11px] md:text-xs font-bold transition-all duration-300 ease-out ${
                      difficulty === diff 
                        ? 'bg-white/95 text-game-bg shadow-md scale-[1.02]' 
                        : 'text-slate-400 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span className="block">{DIFFICULTY_CONFIG[diff].label[lang]}</span>
                    <span className={`mt-0.5 block text-[10px] font-semibold leading-none ${difficulty === diff ? 'text-slate-600' : 'text-slate-500'}`}>
                      {lang === 'zh'
                        ? `${DIFFICULTY_CONFIG[diff].lives} 条命`
                        : `${DIFFICULTY_CONFIG[diff].lives} ${DIFFICULTY_CONFIG[diff].lives > 1 ? 'lives' : 'life'}`}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-3 rounded-2xl border border-white/10 bg-black/20 p-3 text-left">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-sm font-bold text-white">
                  {subjectMode === SubjectMode.MATH ? t.practiceTuning : t.wordPracticeTuning}
                </h2>
                <button
                  onClick={() => setMenuView('tuning')}
                  className="shrink-0 rounded-xl bg-white/10 p-3 text-white transition-all duration-200 hover:bg-white/20 active:scale-95"
                  aria-label={t.openAdvanced}
                >
                  <SlidersHorizontal size={18} />
                </button>
              </div>
              <div className="mt-2 flex flex-wrap gap-1.5 text-[11px] font-semibold text-slate-200">
                {subjectMode === SubjectMode.MATH ? (
                  <>
                    <button
                      onClick={() => setMenuView('tuning')}
                      className="rounded-full bg-white/10 px-2.5 py-1 transition-all duration-200 hover:bg-white/20 active:scale-95"
                    >
                      {t.operationFocus}: {getOperationLabel(tuning.operationFocus)}
                    </button>
                    <button
                      onClick={() => setMenuView('tuning')}
                      className="rounded-full bg-white/10 px-2.5 py-1 transition-all duration-200 hover:bg-white/20 active:scale-95"
                    >
                      {t.numberRange}: {getRangeLabel(tuning.numberRange)}
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => setMenuView('tuning')}
                      className="rounded-full bg-white/10 px-2.5 py-1 transition-all duration-200 hover:bg-white/20 active:scale-95"
                    >
                      {t.wordDirection}: {getWordDirectionLabel(wordTuning.directionMode)}
                    </button>

                  </>
                )}
              </div>
            </div>

            {subjectMode === SubjectMode.MATH && (
              <div className="mb-3 flex flex-wrap justify-center gap-1.5" aria-label={t.presets}>
                {presets.slice(0, 3).map(preset => (
                  <button
                    key={preset.key}
                    type="button"
                    onClick={() => setTuning(preset.value)}
                    className="rounded-full border border-cyan-200/20 bg-cyan-300/10 px-2.5 py-1 text-[11px] font-black text-cyan-100 transition hover:bg-cyan-300/20"
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            )}

            <div className="mb-3 grid gap-2 md:grid-cols-2">
              <button
                onClick={startGame}
                className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-game-player py-3 text-base font-black text-game-bg transition-all duration-200 rush-primary-button hover:bg-cyan-400 hover:translate-y-1 hover:shadow-none active:translate-y-1 active:shadow-none md:py-3.5"
              >
                <Play className="h-5 w-5 fill-current" />
                {t.startGame}
              </button>

              <button
                onClick={startQuickPractice}
                className="w-full rounded-2xl bg-amber-300 py-3 text-base font-black text-game-bg transition-colors hover:bg-amber-200 md:py-3.5"
              >
                {t.quickStart}
              </button>
            </div>

            <button 
              onClick={() => setGameState(GameState.CUSTOMIZE)}
              className="w-full bg-white/10 hover:bg-white/20 text-white font-black text-sm md:text-base py-2 md:py-2.5 rounded-2xl transition-all duration-200 shadow-[0_4px_0_0_rgba(148,163,184,0.35)] hover:translate-y-1 hover:shadow-none active:translate-y-1 active:shadow-none flex items-center justify-center gap-2"
            >
              <Shirt size={18} />
              {t.customize}
            </button>
            
            
            <div className="mt-2 flex items-center justify-center gap-3 text-[10px] text-slate-500">
              <button type="button" onClick={exportLocalData} className="hover:text-slate-300 transition-colors">
                {t.exportData}
              </button>
              <span className="opacity-30">·</span>
              <button type="button" onClick={clearLocalData} className="hover:text-slate-300 transition-colors">
                {t.clearData}
              </button>
            </div>
            <div className="mt-2 text-[11px] md:text-xs text-slate-400">
              {inputMode === 'touch' ? (
                <span>{t.touchMoveHint}</span>
              ) : (
                <span className="inline-flex flex-wrap items-center justify-center gap-1.5">
                  <kbd className="rush-keycap">A</kbd><kbd className="rush-keycap">D</kbd>
                  <span>{t.keyboardMoveHint}</span>
                  <kbd className="rush-keycap">Space</kbd><span>{t.keyboardStartHint}</span>
                  <kbd className="rush-keycap">1</kbd><kbd className="rush-keycap">2</kbd><span>{lang === 'zh' ? '科目' : 'subject'}</span>
                </span>
              )}
            </div>
              </>
            ) : subjectMode === SubjectMode.MATH ? (
              <div className="text-left">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-black text-white">{t.practiceTuning}</h2>
                    <p className="mt-1 text-sm text-slate-400">{t.tuningDescription}</p>
                  </div>
                  <button
                    onClick={() => setMenuView('main')}
                    className="rounded-xl bg-white/10 px-4 py-2 text-sm font-bold text-white transition-all duration-300 hover:bg-white/20 hover:-translate-y-0.5 active:translate-y-0"
                  >
                    {t.backToMenu}
                  </button>
                </div>

                <div className="mb-6">
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">{t.operationFocus}</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      { value: OperationFocus.RANDOM, label: t.operationRandom },
                      { value: OperationFocus.ADD_SUB, label: t.operationAddSub },
                      { value: OperationFocus.MUL_DIV, label: t.operationMulDiv },
                    ].map(option => (
                      <button
                        key={option.value}
                        onClick={() => setTuning(prev => ({ ...prev, operationFocus: option.value }))}
                        className={`rounded-2xl border px-4 py-3 text-left transition-all duration-300 ease-out ${
                          tuning.operationFocus === option.value
                            ? 'border-cyan-300 bg-cyan-400/20 text-white shadow-[0_0_0_1px_rgba(34,211,238,0.25)]'
                            : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <div className="font-bold">{option.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">{t.numberRange}</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      { value: NumberRangeMode.RANDOM, label: t.rangeRandom },
                      { value: NumberRangeMode.WITHIN_10, label: t.rangeWithin10 },
                      { value: NumberRangeMode.WITHIN_20, label: t.rangeWithin20 },
                      { value: NumberRangeMode.ABOVE_50, label: t.rangeAbove50 },
                    ].map(option => (
                      <button
                        key={option.value}
                        onClick={() => setTuning(prev => ({ ...prev, numberRange: option.value }))}
                        className={`rounded-2xl border px-4 py-3 text-left transition-all duration-300 ease-out ${
                          tuning.numberRange === option.value
                            ? 'border-indigo-300 bg-indigo-400/20 text-white shadow-[0_0_0_1px_rgba(129,140,248,0.25)]'
                            : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <div className="font-bold">{option.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">{t.allowRemainder}</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[false, true].map(option => (
                      <button
                        key={String(option)}
                        onClick={() => setTuning(prev => ({ ...prev, allowRemainder: option }))}
                        className={`rounded-2xl border px-4 py-3 text-center transition-all duration-300 ease-out ${
                          tuning.allowRemainder === option
                            ? 'border-emerald-300 bg-emerald-400/20 text-white shadow-[0_0_0_1px_rgba(52,211,153,0.25)]'
                            : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <div className="font-bold">{getToggleLabel(option)}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">{t.allowNegative}</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {[false, true].map(option => (
                      <button
                        key={String(option)}
                        onClick={() => setTuning(prev => ({ ...prev, allowNegative: option }))}
                        className={`rounded-2xl border px-4 py-3 text-center transition-all duration-300 ease-out ${
                          tuning.allowNegative === option
                            ? 'border-rose-300 bg-rose-400/20 text-white shadow-[0_0_0_1px_rgba(251,113,133,0.25)]'
                            : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <div className="font-bold">{getToggleLabel(option)}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">{t.presets}</h3>
                  <div className="flex flex-wrap gap-2">
                    {presets.map(preset => (
                      <button
                        key={preset.key}
                        onClick={() => setTuning(preset.value)}
                        className={`rounded-full border px-4 py-2 text-sm font-bold transition-all duration-300 ease-out ${
                          isPresetActive(preset.value)
                            ? 'border-white bg-white text-game-bg shadow-md'
                            : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-slate-300">
                  <p>{t.operationFocus}: <span className="font-bold text-white">{getOperationLabel(tuning.operationFocus)}</span></p>
                  <p className="mt-2">{t.numberRange}: <span className="font-bold text-white">{getRangeLabel(tuning.numberRange)}</span></p>
                  <p className="mt-2">{t.allowRemainder}: <span className="font-bold text-white">{getToggleLabel(tuning.allowRemainder)}</span></p>
                  <p className="mt-2">{t.allowNegative}: <span className="font-bold text-white">{getToggleLabel(tuning.allowNegative)}</span></p>
                </div>
              </div>
            ) : (
              <div className="text-left">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-black text-white">{t.wordPracticeTuning}</h2>
                    <p className="mt-1 text-sm text-slate-400">{t.tuningDescription}</p>
                  </div>
                  <button
                    onClick={() => setMenuView('main')}
                    className="rounded-xl bg-white/10 px-4 py-2 text-sm font-bold text-white transition-all duration-300 hover:bg-white/20 hover:-translate-y-0.5 active:translate-y-0"
                  >
                    {t.backToMenu}
                  </button>
                </div>

                <div className="mb-6">
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-400">{t.wordDirection}</h3>
                  <div className="grid grid-cols-1 gap-3">
                    {[
                      { value: WordDirectionMode.MIXED, label: t.directionMixed },
                      { value: WordDirectionMode.EN_TO_ZH, label: t.directionEnToZh },
                      { value: WordDirectionMode.ZH_TO_EN, label: t.directionZhToEn },
                    ].map(option => (
                      <button
                        key={option.value}
                        onClick={() => setWordTuning(prev => ({ ...prev, directionMode: option.value }))}
                        className={`rounded-2xl border px-4 py-3 text-left transition-all duration-300 ease-out ${
                          wordTuning.directionMode === option.value
                            ? 'border-cyan-300 bg-cyan-400/20 text-white shadow-[0_0_0_1px_rgba(34,211,238,0.25)]'
                            : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                        }`}
                      >
                        <div className="font-bold">{option.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-white/10 bg-black/20 p-4 text-sm text-slate-300">
                  <p>{t.wordDirection}: <span className="font-bold text-white">{getWordDirectionLabel(wordTuning.directionMode)}</span></p>
                  <p className="mt-3 text-slate-400">
                    {lang === 'zh'
                      ? '难度会继续决定词汇池层级和选项数。当前只练中英互译与单词含义。'
                      : 'Difficulty still controls the word pool and option count. Word mode now drills only English-Chinese meaning.'}
                  </p>
                </div>
              </div>
            )}
            </div>
          </div>
          {menuView === 'main' && (
          <div className="pointer-events-none absolute right-[7vw] top-1/2 hidden w-72 -translate-y-1/2 md:block" aria-hidden="true">
            <div className="relative h-80 rounded-[2rem] border border-white/10 bg-white/[0.035] p-6 shadow-[0_30px_90px_rgba(5,7,12,0.3)] backdrop-blur-[2px]">
              <div className="absolute left-7 top-8 h-14 w-20 rounded-xl bg-[#f4eddc] text-center text-2xl font-black leading-[3.5rem] text-slate-950 shadow-lg">54</div>
              <div className="absolute left-1/2 top-24 h-14 w-20 -translate-x-1/2 rounded-xl bg-[#74d6c9] text-center text-2xl font-black leading-[3.5rem] text-slate-950 shadow-lg">56</div>
              <div className="absolute right-7 top-16 h-14 w-20 rounded-xl bg-[#f2b84b] text-center text-2xl font-black leading-[3.5rem] text-slate-950 shadow-lg">63</div>
              <div className="absolute bottom-16 left-1/2 -translate-x-1/2">
                <PixelPlayerPreview avatar={avatar} size={92} animated className="h-23 w-23" />
              </div>
              <div className="absolute bottom-5 left-6 right-6 border-t border-cyan-200/30 pt-3 text-center text-xs font-black uppercase tracking-[0.18em] text-cyan-100/70">
                {lang === 'zh' ? '接住正确答案' : 'Catch the right answer'}
              </div>
            </div>
          </div>
          )}
        </div>
      )}
      {gameState === GameState.PAUSED && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-slate-950/42 p-4 backdrop-blur-[3px] animate-fade-in">
          <div className="rush-panel w-full max-w-sm rounded-3xl p-6 text-center">
            <h2 className="text-3xl font-black text-white">{t.paused}</h2>
            <p className="mt-2 text-sm font-semibold text-slate-300">{t.pausedHint}</p>
            <div className="mt-5 grid gap-3">
              <button
                type="button"
                onClick={resumeGame}
                className="rush-primary-button flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-300 py-3 text-lg font-black text-slate-950 transition hover:bg-cyan-200"
              >
                <Play size={20} /> {t.resume}
              </button>
              <button
                type="button"
                onClick={restartCurrentMode}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-amber-300 py-3 font-black text-slate-950 transition hover:bg-amber-200"
              >
                <RotateCcw size={18} /> {t.restart}
              </button>
              <button
                type="button"
                onClick={() => setGameState(GameState.MENU)}
                className="w-full rounded-2xl border border-white/10 bg-white/8 py-3 font-black text-white transition hover:bg-white/15"
              >
                {t.mainMenu}
              </button>
            </div>
            {inputMode === 'keyboard' && (
              <p className="mt-4 text-xs font-bold text-slate-400"><kbd className="rush-keycap">Space</kbd> {t.resume} · <kbd className="rush-keycap">P</kbd> {t.resume} · <kbd className="rush-keycap">M</kbd> {t.muteGame}</p>
            )}
          </div>
        </div>
      )}

      {gameState === GameState.GAME_OVER && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-slate-950/48 p-4 backdrop-blur-[3px] animate-fade-in">
          <div className="w-full max-w-md bg-white text-game-bg p-6 md:p-8 rounded-3xl shadow-2xl text-center max-h-[90vh] overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            <h2 className="text-3xl md:text-4xl font-black text-game-wrong mb-2">{score === 0 ? t.zeroScoreTitle : t.gameOver}</h2>
            <p className="text-slate-500 font-bold mb-6 text-sm md:text-base">
              {score === 0 ? t.zeroScoreHint : (playMode === PlayMode.QUICK_60 ? `${t.timer} 60s` : t.missed)}
            </p>
            
            <div className="bg-slate-100 rounded-2xl p-4 md:p-6 mb-8">
              {playMode === PlayMode.QUICK_60 ? (
                <div className="flex justify-around">
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] md:text-xs text-slate-500 font-bold uppercase tracking-wider">{t.score}</span>
                    <span className="text-3xl md:text-4xl font-black text-game-bg">{score}</span>
                  </div>
                  <div className="w-px bg-slate-300"></div>
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] md:text-xs text-slate-500 font-bold uppercase tracking-wider">{t.accuracy}</span>
                    <span className="text-3xl md:text-4xl font-black text-emerald-600">{accuracy}%</span>
                  </div>
                  <div className="w-px bg-slate-300"></div>
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] md:text-xs text-slate-500 font-bold uppercase tracking-wider">Q</span>
                    <span className="text-3xl md:text-4xl font-black text-game-bg">{correct}/{attempts}</span>
                  </div>
                </div>
              ) : (
                <div className="flex justify-around">
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] md:text-xs text-slate-500 font-bold uppercase tracking-wider">{t.score}</span>
                    <span className="text-3xl md:text-4xl font-black text-game-bg">{score}</span>
                  </div>
                  <div className="w-px bg-slate-300"></div>
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] md:text-xs text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1">
                      <Trophy size={12} /> {t.best}
                    </span>
                    <span className="text-3xl md:text-4xl font-black text-amber-500">{currentHighScore}</span>
                  </div>
                </div>
              )}
              {playMode === PlayMode.QUICK_60 && (
                <div className="mt-4 text-xs font-semibold text-slate-500">
                  {t.quickModeNote}
                </div>
              )}
            </div>
            {playMode === PlayMode.QUICK_60 && renderTimedBoard()}
            {sessionMistakes.length > 0 && <div className="mt-4">{renderMistakeList(sessionMistakes, 'light')}</div>}

            {inputMode === 'keyboard' && (
              <p className="mb-3 text-xs font-black text-slate-500"><kbd className="rush-keycap">Space</kbd> / <kbd className="rush-keycap">Enter</kbd> {t.keyboardReplayHint}</p>
            )}
            <button 
              onClick={playMode === PlayMode.QUICK_60 ? startQuickPractice : startGame}
              className="w-full bg-game-bg hover:bg-slate-800 text-white font-black text-lg md:text-xl py-4 md:py-5 rounded-2xl transition-colors flex items-center justify-center gap-3 shadow-lg mb-4"
            >
              <RotateCcw className="w-5 h-5 md:w-6 md:h-6" />
              {t.tryAgain}
            </button>

            <button 
              onClick={() => setGameState(GameState.MENU)}
              className="w-full bg-slate-200 hover:bg-slate-300 text-slate-700 font-bold text-base md:text-lg py-3 md:py-4 rounded-2xl transition-colors"
            >
              {t.mainMenu}
            </button>
          </div>
        </div>
      )}
      {undoToastOpen && (
        <div className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-[90] flex w-[min(28rem,calc(100%-2rem))] -translate-x-1/2 items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/92 px-4 py-3 text-left shadow-2xl backdrop-blur-md animate-pop-in" role="status">
          <p className="text-sm font-bold text-white">{t.dataCleared}</p>
          <button
            type="button"
            onClick={undoLocalDataClear}
            className="shrink-0 rounded-full bg-amber-300 px-4 py-2 text-xs font-black text-slate-950 transition hover:bg-amber-200"
          >
            {t.undo}
          </button>
        </div>
      )}
    </div>
  );
}
