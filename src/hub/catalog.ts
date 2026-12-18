export const siteUrl = 'https://brainrush.run';
export const contentUpdatedAt = '2026-12-16';

export type GameSlug = 'flappy' | 'afterbell' | 'rewire' | 'rush' | 'holopinch' | 'trauma' | 'pocket' | 'paperbag' | 'sizzle';

export interface BilingualLine {
  en: string;
  zh: string;
}

export interface FaqItem {
  question: string;
  answerEn: string;
  answerZh: string;
}

export interface GameEntry {
  slug: GameSlug;
  name: string;
  zhName: string;
  /** English/joined aliases the game is also known by, e.g. "BrainRush" for "Brain Rush". */
  altNames?: string[];
  cardTitle: string;
  cardImage: string;
  /** Optional short one-line hook shown on the hub grid card (currently Sizzle only). */
  cardLine?: string;
  image: string;
  genre: string[];
  seoTitle: string;
  seoDescription: string;
  h1En: string;
  h1Zh: string;
  summaryEn: string;
  summaryZh: string;
  premiseEn: string;
  premiseZh: string;
  mechanics: BilingualLine[];
  tips: BilingualLine[];
  devNoteEn: string;
  devNoteZh: string;
  controls: Array<[input: string, en: string, zh: string]>;
  facts: Array<[term: string, en: string, zh: string]>;
  faq: FaqItem[];
}

/**
 * Every name a game is legitimately known by, or undefined when it has none — so a game without
 * aliases omits the property instead of emitting an empty array. Single source for structured
 * data: the canonical page and the noindex play shell must not describe the same `#game` entity
 * differently.
 */
export const gameAlternateNames = (game: GameEntry): string[] | undefined => {
  const names = [game.zhName, ...(game.altNames ?? [])].filter((name): name is string => Boolean(name));
  return names.length > 0 ? names : undefined;
};

export const games: GameEntry[] = [
  {
    slug: 'flappy',
    name: 'Flappy FPV',
    zhName: '',
    cardTitle: 'Flappy FPV',
    cardImage: '/cards/flappy.webp',
    image: `${siteUrl}/flappy/og.png`,
    genre: ['Arcade', 'Endless runner'],
    seoTitle: 'Flappy FPV — Play First-Person 3D Flappy Bird Online Free',
    seoDescription:
      'Play Flappy FPV free online: first-person 3D Flappy Bird built in Three.js. Tap, click, or press Space to fly through pipes with zero install.',
    h1En: 'Flappy FPV — First-Person 3D Flappy Bird Browser Game',
    h1Zh: '',
    summaryEn:
      'A first-person 3D Flappy Bird game built with Three.js. Fly straight into the pipe gaps, tap or press Space to flap, and chase the best score stored locally on your device.',
    summaryZh:
      '用 Three.js 做的第一人称 3D Flappy Bird。正对管道缺口飞行，抓住时机拍翅，刷新保存在本机的最好成绩。',
    premiseEn:
      'The familiar pipe-dodging rule is moved behind the bird. Depth, speed, and the center of the next gap matter more than side-view timing memory. Because it runs as a free, ad-free browser game, it works on Chromebooks, school laptops, desktops, and phones with zero install or login.',
    premiseZh:
      '熟悉的躲管道规则被放到鸟的视角后面。深度、速度和下一个缺口的中心，比侧视视角里的节奏记忆更重要。游戏免费、免下载、免登录，打开浏览器就能玩。',
    mechanics: [
      {
        en: 'Tap, click, or press Space to flap and hold a clean line through each pipe gap.',
        zh: '点按、点击或按空格拍翅，对准每个管道缺口飞过去。',
      },
      {
        en: 'Score one point per cleared pipe and compare each run against your local best.',
        zh: '每穿过一个管道得一分，并和本机最好成绩比较。',
      },
      {
        en: 'Switch between fixed first-person and shifting camera modes with the mode control.',
        zh: '用模式按钮在固定第一人称和变化视角之间切换。',
      },
      {
        en: 'Share a new best as an image while keeping your score stored locally on the device.',
        zh: '刷新纪录后可以分享图片，成绩本身保存在设备上。',
      },
    ],
    tips: [
      {
        en: 'Aim for the center of the next gap rather than the nearest pipe edge. In first person, early small corrections beat late big ones.',
        zh: '瞄准下一个缺口的中心，而不是最近管道的边缘。第一人称里，提早小幅修正比临近大幅修正更安全。',
      },
      {
        en: 'Keep a steady tap rhythm. Panic flapping puts the bird high right when the next gap drops low.',
        zh: '保持稳定点击节奏。慌张连点常常会在下一个缺口偏低时把鸟送得太高。',
      },
      {
        en: 'Try the shifting camera only after the fixed first-person line feels natural; it changes depth cues.',
        zh: '先熟悉固定第一人称路线，再尝试变化视角；它会改变深度线索。',
      },
    ],
    devNoteEn:
      'The point of Flappy FPV is a perspective twist, not feature bloat. One button, one score, one local best — the first-person camera makes the old rule feel new again.',
    devNoteZh:
      'Flappy FPV 的重点是视角变化，而不是堆功能。一个按键、一个分数、一个本机纪录；第一人称镜头让老规则重新变得新鲜。',
    controls: [
      ['Space', 'Flap', '拍翅'],
      ['Mouse click', 'Flap', '拍翅'],
      ['Touch tap', 'Flap', '拍翅'],
      ['Mode button', 'Cycle camera modes', '切换视角模式'],
      ['Language button', 'Switch English and Chinese interface text', '切换英文和中文界面'],
    ],
    facts: [
      ['Format', 'First-person 3D arcade game', '第一人称 3D 街机游戏'],
      ['Renderer', 'Three.js WebGL', 'Three.js WebGL'],
      ['Scores', 'Local best on this device', '本机最好成绩'],
      ['Languages', 'English and Chinese', '英文和中文'],
    ],
    faq: [
      {
        question: 'How is Flappy FPV different from classic Flappy Bird?',
        answerEn:
          'It keeps the one-button pipe rule but renders the course in first person with Three.js, so you judge depth and aim through each gap instead of watching from the side.',
        answerZh:
          '它保留一键躲管道规则，但用 Three.js 做成第一人称，需要判断深度并瞄准缺口，而不是从侧面观察。',
      },
      {
        question: 'What are the controls?',
        answerEn:
          'Click, tap, or press Space to flap. The same input starts a run and restarts after a crash.',
        answerZh: '点击、点按或按空格拍翅。开始一局和撞墙后继续也用同一个输入。',
      },
      {
        question: 'Where is the best score stored?',
        answerEn:
          'The best score stays locally in browser storage on your device, with an in-memory fallback if storage is blocked.',
        answerZh: '最好成绩保存在当前设备的浏览器存储里；如果存储被禁用，则在本次会话内临时保存。',
      },
    ],
  },
  {
    slug: 'afterbell',
    name: 'Afterbell',
    zhName: '下课铃后',
    cardTitle: 'Afterbell',
    cardImage: '/cards/afterbell.webp',
    image: `${siteUrl}/og/afterbell.png`,
    genre: ['Puzzle', 'Adventure'],
    seoTitle: 'Afterbell — Night-Campus Science Puzzle Game (Free Browser)',
    seoDescription:
      'Play Afterbell (下课铃后), a free night-campus science puzzle game. Bend light, ring brass bells, bridge circuits, and grow vines across six wings.',
    h1En: 'Afterbell: escape the night campus with school science',
    h1Zh: '下课铃后：用日常科学逃出夜校',
    summaryEn:
      'A night-campus science puzzle adventure. After the evening blackout, a student escapes six pixel-art wings by using light, sound, circuits, and plant growth as tools.',
    summaryZh:
      '夜校停电后的科学解谜冒险。穿过六个像素翼区，用手电、铃声、电路和植物生长脱身。',
    premiseEn:
      'The campus power cut turns ordinary school science into the way out. Every wing asks you to read the room, move objects, and apply a physical rule at the right moment. It is atmospheric rather than combat-focused: the real skill is noticing what the room already tells you.',
    premiseZh:
      '停电后的校园把日常科学变成脱身工具。每个翼区都要先观察房间，再移动物件，在正确时机用上对应的物理或生物规律。它有夜晚气氛，但重点不是战斗，而是读懂房间已经给出的线索。',
    mechanics: [
      {
        en: 'Angle flashlight beams with mirrors to reveal routes and hidden threats.',
        zh: '调整镜面，让手电光束照出道路和藏在暗处的威胁。',
      },
      {
        en: 'Ring or place the brass bell to pull sound-sensitive spirits away.',
        zh: '敲响或摆放铜铃，把循声而来的鬼怪引开。',
      },
      {
        en: 'Bridge live circuits with metal and wet roots; dry wood blocks the charge.',
        zh: '用金属和湿根接通带电电路，干木头会阻断电流。',
      },
      {
        en: 'Combine water and light in the greenhouse to grow vines into a traversable path.',
        zh: '在温室里配合浇水和光照，让藤蔓长成通路。',
      },
    ],
    tips: [
      {
        en: 'Walk the room once before moving anything and note doors, reflective surfaces, terminals, and sound-reactive props.',
        zh: '移动物件前先绕房间走一圈，记住门、反光面、接线端和会对声音反应的东西。',
      },
      {
        en: 'Place the bell where a spirit travels away from your exit route rather than ringing it on the spot.',
        zh: '铜铃最好放在能把鬼怪引离自己路线的位置，而不是随手敲。',
      },
      {
        en: 'When a circuit almost closes, check the material chain: metal and wet roots conduct, dry wood interrupts.',
        zh: '电路差一点接通时，先检查材料链：金属和湿根导电，干木头会中断。',
      },
    ],
    devNoteEn:
      'Afterbell is built around a school-science fantasy: each single rule is easy to grasp, and combining them gives every wing its own rhythm.',
    devNoteZh:
      'Afterbell 的核心是“学校科学也能救命”的幻想：单条规则都容易懂，组合起来让每个翼区都有不同手感。',
    controls: [
      ['WASD / Arrow keys', 'Move', '移动'],
      ['J / Z / E', 'Use or inspect the contextual object', '使用或查看面前的场景物件'],
      ['Space / K / X', 'Tap, ring, or trigger quick action', '点按、摇铃或触发快捷动作'],
      ['L / C / F', 'Toggle the flashlight', '开关手电'],
      ['Mouse', 'Click floor to walk; move pointer to aim', '点击地面走过去；移动鼠标瞄准'],
      ['Touch', 'Left-thumb drag moves; tap aims; right buttons act and toggle light', '左手拖动移动；点按瞄准；右侧大按钮动作和开关手电'],
    ],
    facts: [
      ['Format', '2D pixel puzzle adventure', '2D 像素解谜冒险'],
      ['Structure', 'Six night-campus wings', '六个夜校翼区'],
      ['Players', 'Single player', '单人'],
      ['Languages', 'English and Chinese', '英文和中文'],
    ],
    faq: [
      {
        question: 'Is Afterbell a horror game?',
        answerEn:
          'It has an eerie night-campus atmosphere, but play focuses on reading puzzle rooms and applying science tools rather than combat.',
        answerZh: '它有夜晚校园的诡异气氛，但玩法重点是观察谜题房间并使用科学工具，不是战斗。',
      },
      {
        question: 'What are the main puzzle systems?',
        answerEn:
          'Angled flashlight beams, a brass bell that lures sound-sensitive spirits, conductive and insulating materials, and greenhouse vines that respond to water and light.',
        answerZh:
          '主要系统包括可调角度的手电光束、吸引循声鬼怪的铜铃、导电与绝缘材料，以及响应水分和光照的温室藤蔓。',
      },
      {
        question: 'Can I play Afterbell on touch devices?',
        answerEn:
          'Yes. Touch play uses a left-thumb drag to move, tap aiming, and large action buttons alongside full keyboard and mouse support.',
        answerZh: '可以。触屏用左手拖动移动、点按瞄准和右侧大按钮，同时完整支持键盘和鼠标。',
      },
    ],
  },
  {
    slug: 'rewire',
    name: 'Rewire City',
    zhName: '重连之城',
    cardTitle: 'Rewire City',
    cardImage: '/cards/rewire.webp',
    image: `${siteUrl}/og/rewire.png`,
    genre: ['Physics puzzle', 'Sokoban', 'Logic puzzle'],
    seoTitle: 'Rewire City — Physics & Sokoban Subway Puzzle (Free Online)',
    seoDescription:
      'Play Rewire City, a free flooded-subway physics & sokoban puzzle. Push steel to bridge live water, block surges with wood, and time the 07:15 train.',
    h1En: 'Rewire City: a flooded-subway physics sokoban puzzle',
    h1Zh: '重连之城：淹没地铁站里的物理推箱解谜',
    summaryEn:
      'A flooded-subway HD-2D physics puzzle. Restore Rivergate B1 by bridging live water with steel, blocking surges with dry wood, and timing the 07:15 train.',
    summaryZh:
      '淹没地铁站里的 HD-2D 物理解谜。用钢铁接通带电积水，用干木头挡住冲击，并借助 07:15 列车恢复 Rivergate B1。',
    premiseEn:
      'Rivergate Interchange is flooded and its electrical grid is down. This is a spatial physics and sokoban logic game about what conducts, what insulates, what moves, and what the 07:15 train can shear open.',
    premiseZh:
      'Rivergate 换乘站被淹，电网中断。这是空间物理加推箱子逻辑：判断什么导电、什么阻断、什么能被推动，以及 07:15 列车能撞开什么。',
    mechanics: [
      {
        en: 'Push metal crates into shallow water to bridge terminal gaps when the pulse fires.',
        zh: '把金属箱推进浅水，在脉冲释放时接通端点缺口。',
      },
      {
        en: 'Use dry wood as an insulating blocker; it refuses charge and redirects surges.',
        zh: '干木头是绝缘阻挡物，不导电，也会改变冲击传播路径。',
      },
      {
        en: 'Place steel on the rail lane so the live 07:15 train transfers momentum into seized doors.',
        zh: '把钢铁推上轨车道，让行驶中的 07:15 列车把动量传给它，撞开卡死的锈门。',
      },
      {
        en: 'Use rewind freely to test physical hypotheses and iterate quickly.',
        zh: '把回退当作解谜循环的一部分，随时验证物理猜想并撤销错误推动。',
      },
    ],
    tips: [
      {
        en: 'Read the rail lane before pushing any crate. A working electrical bridge can still fail if it fouls the train path.',
        zh: '推箱子前先看铁轨线。电桥接对了，如果挡住列车路线，仍然可能失败。',
      },
      {
        en: 'Wood is a real tool: it shapes surge paths and holds positions you need later.',
        zh: '木头不是凑数材料，它常用来改变冲击路线或守住之后要用的格子。',
      },
      {
        en: 'If a rusted door looks immovable, think momentum: static pushing and train-driven steel behave completely differently.',
        zh: '锈门看起来打不开时，想想动量：人力推和列车撞击钢铁结果完全不同。',
      },
    ],
    devNoteEn:
      'Rewire City is built around material causality rather than inventory keys. Steel, wood, water, electricity, and the train each have one clear physical rule.',
    devNoteZh:
      'Rewire City 的设计核心是材料因果，而不是背包钥匙。钢铁、木头、水、电和列车各自只有一条清楚的物理规律。',
    controls: [
      ['WASD / Arrow keys', 'Move', '移动'],
      ['J / Z', 'Pulse', '释放脉冲'],
      ['K / X', 'Nudge', '轻推'],
      ['L / C', 'Rewind', '回退'],
      ['Shift / Space', 'Roll or dash', '翻滚或冲刺'],
      ['Mouse / trackpad', 'Click floor to walk; click a crate to push it', '点击地面走过去；点击箱子靠近并推动'],
      ['Touch', 'Left thumb moves; tap floor or crates; right buttons trigger verbs', '左手移动；点按地面或箱子；右侧大按钮触发动作'],
    ],
    facts: [
      ['Format', 'HD-2D physics & sokoban logic puzzle', 'HD-2D 物理与推箱子逻辑解谜'],
      ['Setting', 'Flooded subway interchange', '被淹的地铁换乘站'],
      ['Players', 'Single player', '单人'],
      ['Languages', 'English and Chinese', '英文和中文'],
    ],
    faq: [
      {
        question: 'What is the difference between steel and wood?',
        answerEn:
          'Steel conducts electricity and carries train momentum into rusted doors. Dry wood blocks cells, refuses charge, and splinters on hard impact.',
        answerZh: '钢铁导电，也能把列车动量传给锈门。干木头占据格子、不导电，硬撞会先碎裂。',
      },
      {
        question: 'Why does the 07:15 train matter?',
        answerEn:
          'When steel sits in the rail lane, the moving train transfers momentum through it to shear open seized rusted doors.',
        answerZh: '钢铁放上铁轨后，行驶中的列车会把动量传给它，用来撞开卡死的锈门。',
      },
      {
        question: 'Which inputs does Rewire City support?',
        answerEn:
          'Keyboard (WASD + J/K/L or arrows + Z/X/C), mouse or trackpad click-to-move, touch controls, and gamepad mappings.',
        answerZh: '支持键盘（WASD+J/K/L 或方向键+Z/X/C）、鼠标/触控板点击移动、触屏和手柄映射。',
      },
    ],
  },
  {
    slug: 'rush',
    name: 'Brain Rush',
    zhName: '速算狂飙',
    altNames: ['BrainRush'],
    cardTitle: 'Brain Rush',
    cardImage: '/cards/rush.webp',
    image: `${siteUrl}/og/rush.png`,
    genre: ['Educational game', 'Mental math', 'Vocabulary'],
    seoTitle: 'Brain Rush — 60 Second Math Game & Mental Math Speed Test',
    seoDescription:
      'Play Brain Rush, a free 60-second mental math speed test & Zetamac alternative. Daily challenges, custom drills, mistake book, zero login.',
    h1En: 'Brain Rush — 60 Second Math Game & Mental Math Speed Test',
    h1Zh: '',
    summaryEn:
      'A 60 second math game and mental math speed test. Questions stay at the top, answers fall, and you move to catch the right one. Play the shared Daily Challenge or run an adjustable vocabulary sprint in the same arcade loop.',
    summaryZh:
      '60 秒数学速算和心算速度测试。题目在上方，答案落下来，移动角色接住正确答案；支持每日挑战，也可以用同一套街机玩法练英语单词中英互译。',
    premiseEn:
      'Brain Rush turns short arithmetic and vocabulary drills into a falling-answer arcade round. It works as a quick mental math speed test, a Daily Challenge sprint (benchmarking 30+ steady, 50+ fast, 70+ elite in 60 seconds), and a Zetamac alternative for instant browser play without an account.',
    premiseZh:
      '速算狂飙把短时间的口算和词汇练习变成下落答案的街机回合。它可以是快速心算速度测试，也可以是每天几分钟的算术训练；不需要账号，成绩与错题只存在本机。',
    mechanics: [
      {
        en: 'Catch correct falling answers and dodge wrong ones before they hit the ground.',
        zh: '接住落下的正确答案，躲开错误答案，不要让正确答案落地。',
      },
      {
        en: 'Tune math drills by operation mix, number range, remainders, and negative numbers.',
        zh: '数学题可以调题型倾向、数值范围、余数和负数。',
      },
      {
        en: 'Drill English-Chinese vocabulary in either direction, mixed mode, or meaning questions.',
        zh: '英语单词可以英译中、中译英、双向混合，也可以练词义题。',
      },
      {
        en: 'Use timed mode as a 60-second mental math speed test or practice mode for controlled repetition.',
        zh: '计时模式是 60 秒心算速度测试；练习模式适合放慢速度反复练。',
      },
      {
        en: 'Review the local mistake book and 60-second score history after every run.',
        zh: '每局结束后可以查看本地错题本和 60 秒成绩记录。',
      },
    ],
    tips: [
      {
        en: 'Keep your eyes near the question row and move once the answer set appears.',
        zh: '做速度测试时，视线尽量留在题目区域，等答案组出现后再移动。',
      },
      {
        en: 'If multiplication errors dominate, narrow the number range for one round instead of dropping all settings.',
        zh: '如果乘除错误最多，先把数值范围缩小练一局，不要一次把所有难度都调低。',
      },
      {
        en: 'Use the mistake book as your second round to target what you just missed.',
        zh: '把错题本当成第二轮，专门练刚刚错过的类型，提升最明显。',
      },
    ],
    devNoteEn:
      'Brain Rush was built to remove the friction before practice starts: one tap begins a round, keyboard or finger controls it, and the mistake book is ready the moment the 60 seconds end.',
    devNoteZh:
      '设计目标不是替代认真练习，而是去掉开始练习前的阻力：点一下就能开局，一分钟结束时错题复习已经准备好。',
    controls: [
      ['← / → or A / D', 'Move the catcher left and right', '左右移动接球角色'],
      ['Pointer drag', 'Drag horizontally to move', '横向拖动移动'],
      ['Touch drag', 'Drag horizontally with one finger', '单指横向拖动'],
      ['Menu buttons', 'Choose subject, difficulty, 60-second mode, tuning, avatar, and mistakes', '选择科目、难度、计时模式、题目调节、外观和错题'],
    ],
    facts: [
      ['Format', 'Falling-answer arcade drill', '下落答案反应游戏'],
      ['Subjects', 'Mental math & English-Chinese vocabulary', '心算数学和英语单词'],
      ['Timed mode', '60 seconds', '计时模式 60 秒'],
      ['Storage', 'Local browser scores & mistake book', '成绩和错题保存在本地浏览器'],
    ],
    faq: [
      {
        question: 'Is Brain Rush a Zetamac alternative?',
        answerEn:
          'Yes, for quick arithmetic speed practice. It shares the core timed mental-math habit in a browser while using a falling-answer arcade loop, local score history, and configurable operations.',
        answerZh:
          '可以当作快速算术速度练习的替代选择。同样是在浏览器里做计时心算，但用下落答案街机玩法并提供本地成绩和题型调节。',
      },
      {
        question: 'Where are scores and mistakes stored?',
        answerEn:
          'High scores, 60-second history, mistakes, avatar choices, and drill tuning stay in local browser storage on your device.',
        answerZh: '最高分、60 秒成绩、错题、角色外观和题目设置都保存在当前设备的浏览器里。',
      },
      {
        question: 'What is the 60-second timed mode?',
        answerEn:
          'Timed mode starts harder questions with unlimited lives, faster falling answers, and records a local 60-second score for the chosen subject.',
        answerZh: '计时模式从更难的题开始，不限生命，下落更快，并把所选科目的 60 秒成绩记在本机。',
      },
    ],
  },
  {
    slug: 'holopinch',
    name: 'HoloPinch',
    zhName: '',
    cardTitle: 'HoloPinch',
    cardImage: '/cards/holopinch.webp',
    image: `${siteUrl}/holopinch/og.png`,
    genre: ['AR sandbox', 'Browser toy'],
    seoTitle: 'HoloPinch — MediaPipe Hand Tracking & WebGL Hologram Demo',
    seoDescription:
      'Play HoloPinch, a browser AR hologram using live MediaPipe hand tracking or mouse/keyboard controls. Five interactive 3D forms, zero install.',
    h1En: 'HoloPinch: a browser AR hologram you control with a pinch',
    h1Zh: '用手势捏合控制的浏览器 AR 全息物体',
    summaryEn:
      'A browser AR hologram sandbox. Hold a live 3D holographic form between your hands with MediaPipe hand tracking, or manipulate it directly with mouse and keyboard in no-camera mode.',
    summaryZh:
      '浏览器里的 AR 全息沙盒。用摄像头手部追踪把 3D 全息物体捏在双手之间，也可以无摄像头直接用鼠标和键盘操作。',
    premiseEn:
      'HoloPinch runs MediaPipe HandLandmarker, WebGL, and Three.js inside a normal browser tab. Five interactive forms respond continuously to hand distance, pinch openness, and spread — with full mouse/keyboard demo controls when no camera is active.',
    premiseZh:
      'HoloPinch 在普通浏览器标签页里运行 MediaPipe HandLandmarker、WebGL 和 Three.js。五种交互形态会随着双手距离、捏合开合和展开程度连续变化，没有摄像头也能用鼠标和键盘操作。',
    mechanics: [
      {
        en: 'Pinch thumb and index finger to lock the 3D hologram between your hands.',
        zh: '捏合拇指和食指，把全息物体固定在双手之间。',
      },
      {
        en: 'Adjust hand distance and spread to morph continuously across forms and materials.',
        zh: '改变双手距离和张开程度，在不同形态和材质之间连续变形。',
      },
      {
        en: 'Camera tracking loads on demand only when you enable camera mode.',
        zh: '摄像头管线只在你主动启动摄像头模式时加载。',
      },
      {
        en: 'Use mouse, scroll, and keyboard controls anytime without granting camera access.',
        zh: '不开启摄像头也能用鼠标、滚轮和键盘完整操控。',
      },
    ],
    tips: [
      {
        en: 'Use even front lighting and keep both hands comfortably inside the camera frame for the steadiest tracking.',
        zh: '光线均匀且双手完整留在画面内时，手部追踪最稳。',
      },
      {
        en: 'Gentle pinches near the center of the frame track more cleanly than tightly pressed fingers near the edges.',
        zh: '画面中央的小幅捏合比边缘紧贴手指更容易识别。',
      },
      {
        en: 'Try mouse and scroll controls first if you want to explore all five interactive forms right away.',
        zh: '如果想立刻体验五种交互形态，可以先用鼠标和滚轮演示模式。',
      },
    ],
    devNoteEn:
      'HoloPinch is a browser toy built to make hand tracking feel physical: instead of snapping between static presets, the hologram glides smoothly as your fingers move.',
    devNoteZh:
      'HoloPinch 想让浏览器手势追踪有“碰到物体”的手感：全息物体不是在静态预设间跳变，而是随手指连续滑动变形。',
    controls: [
      ['Move hands', 'Camera mode: pinch thumb & index; demo mode: drag the orbs', '摄像头模式：捏合拇指和食指；演示模式：拖动光点'],
      ['Pinch open', 'Desktop: scroll wheel; touch: two-finger vertical drag', '桌面：滚轮；触屏：双指纵向拖动'],
      ['Finger spread', 'Desktop: Shift + scroll; touch: two-finger horizontal drag', '桌面：Shift + 滚轮；触屏：双指横向拖动'],
      ['Camera', 'Start camera, then pinch thumb and index fingers', '启动摄像头，然后捏合拇指和食指'],
    ],
    facts: [
      ['Format', 'Browser AR hologram sandbox', '浏览器 AR 全息沙盒'],
      ['Tracking', 'MediaPipe HandLandmarker', 'MediaPipe HandLandmarker'],
      ['Renderer', 'Three.js WebGL', 'Three.js WebGL'],
      ['Camera', 'Optional (mouse/keyboard fallback included)', '可选（内置鼠标键盘模式）'],
    ],
    faq: [
      {
        question: 'How do you control the hologram without a camera?',
        answerEn:
          'Drag the interactive orbs directly with your pointer, scroll to open or close the pinch, and hold Shift while scrolling to adjust spread.',
        answerZh: '直接用鼠标拖动交互光点，滚轮控制开合，按住 Shift 加滚轮控制指间展开。',
      },
      {
        question: 'What technology does HoloPinch use?',
        answerEn:
          'MediaPipe HandLandmarker supplies real-time hand landmarks while WebGL and Three.js render the five interactive 3D forms.',
        answerZh: 'MediaPipe HandLandmarker 提供实时手部关键点，WebGL 和 Three.js 负责渲染五种 3D 交互形态。',
      },
      {
        question: 'Why does camera mode require HTTPS?',
        answerEn:
          'Browser camera APIs are restricted to secure HTTPS origins and localhost, alongside camera permission and WebGL support.',
        answerZh: '浏览器摄像头 API 只在 HTTPS 安全域名和 localhost 可用，同时需要摄像头权限和 WebGL 支持。',
      },
    ],
  },
  {
    slug: 'trauma',
    name: 'Trauma',
    zhName: '创伤',
    cardTitle: 'Trauma',
    cardImage: '/cards/trauma.webp',
    image: `${siteUrl}/og/trauma.png`,
    genre: ['Interactive fiction', 'Narrative game'],
    seoTitle: 'Trauma · 创伤 — Interactive Paper-Ink Narrative (Free Browser)',
    seoDescription:
      'Play Trauma (创伤), a free paper-ink dinner-table narrative in your browser. Hold to swallow words, release to speak, and return to listen.',
    h1En: 'Trauma: back at that dinner table',
    h1Zh: '创伤：回到那张饭桌',
    summaryEn:
      'An interactive paper-ink narrative slice set around a winter family dinner table. Hold to swallow what is burning in your throat, release to speak an impulse, and return across loops as the same gesture learns to listen.',
    summaryZh:
      '围绕毕业那年冬夜饭桌展开的纸墨互动叙事（第一季第一幕试玩）。长按把话咽回去，松手说出口；回到同一张饭桌后，同一个长按动作会慢慢变成听完对方没说出口的那半句。',
    premiseEn:
      'Season 1 Act I preview opens on a familiar table: braised fish, scrambled eggs with tomato, a television nobody is watching, and a phone pushed beside your bowl with an exam-prep page open. Rather than lecturing with therapy jargon or stat bars, Trauma lets the scene shift through your own hands and voices—drawn in warm paper, monochrome ink, and one restrained vermilion accent.',
    premiseZh:
      '第一季第一幕试玩落在一张熟悉的饭桌上：红烧鱼、番茄炒蛋、开着却没人在看的电视，以及推到碗边的省考报名页。它不用心理学术语说教，也不堆数值面板，而是用纸墨画面、不同声音的字体和手上的长按/松手动作，让你重新看清同一场对话里藏在底下的人与怕。',
    mechanics: [
      {
        en: 'Hold Space, J, Z, mouse, or touch to swallow a sharp line—and in later loops, hold the same gesture to stay quiet long enough to hear what sits behind the script.',
        zh: '长按空格、J、Z、鼠标或触屏把冲口而出的话咽回去；回到后续轮次时，同一个长按会变成停下来听完对方的话。',
      },
      {
        en: 'Switch between plain-language inner impulses with A/D, arrow keys, 1–3, or pointer selection, then release to speak.',
        zh: '用 A/D、方向键、数字键 1–3 或指针切换心里浮起的念头，松手说出口。',
      },
      {
        en: 'Each typeface carries a distinct voice—rigid scripts, handwritten inner thoughts, grounded narration, and quiet records—without floating stat dashboards.',
        zh: '不同字体分别代表固定说辞、内心念头、旁白与留存物件，没有悬浮属性条或说教弹窗。',
      },
      {
        en: 'Complete a loop to uncover hidden family artifacts and carry earned thoughts back into the next return to the table.',
        zh: '走完一轮后翻出藏在饭桌背后的物件，把长出来的念头带回下一次重返饭桌。',
      },
    ],
    tips: [
      {
        en: 'Try both swallowing and speaking in your first loop—the table reacts differently to compliance, pushback, and silence.',
        zh: '第一轮里不妨分别试试顺着说、顶回去和把话咽回去，顺从、反驳和沉默会让饭桌走向不同气氛。',
      },
      {
        en: 'Watch how the typography changes when tension rises; font shifts mark when a line is a rehearsed script versus a real fear underneath.',
        zh: '留意情绪紧绷时的字体变化：字形切换往往在提示这句话是背熟的说辞，还是藏在底下的担心。',
      },
      {
        en: 'After finishing Loop 1, inspect the unlocked artifact and carry an earned thought before re-entering—the same hold gesture opens a new way to listen.',
        zh: '走完第一轮后记得翻看解锁的物件，并在重新入座前带上新念头，同一个长按动作会打开新的倾听可能。',
      },
    ],
    devNoteEn:
      'Trauma is built around one conviction: emotional perspective should never be lectured by a narrator—it should change in your own hands when a familiar gesture starts to mean something new. This Season 1 Act I preview runs directly in your browser with local save progress.',
    devNoteZh:
      '《创伤》想守住一件事：视角的变化不靠旁白说教，而是发生在玩家自己手上——当同一个长按从“忍住不说”变成“听见对方”。当前上架的是第一季第一幕试玩，打开浏览器就能玩，进度保存在本机。',
    controls: [
      ['Hold Space / J / Z', 'Swallow words (later loops: hold to listen)', '把话咽回去（后续轮次：长按倾听）'],
      ['Release Space / J / Z', 'Speak the selected inner impulse', '松手说出当前选中的念头'],
      ['A / D or ← / → or 1–3', 'Switch between inner impulses', '切换不同的内心念头'],
      ['Mouse / touch', 'Click or tap an impulse; press and hold to swallow or listen', '点击或点选念头；按住吞咽或倾听，松手说出口'],
      ['Tab / Esc', 'Open records or pause', '查看记录或暂停'],
      ['M', 'Toggle audio mute', '开关静音'],
    ],
    facts: [
      ['Format', 'Paper-ink interactive narrative', '纸墨互动叙事'],
      ['Chapter', 'Season 1 · Act I preview', '第一季 · 第一幕试玩'],
      ['Players', 'Single player', '单人'],
      ['Languages', 'Chinese narrative with bilingual guide', '中文叙事 · 双语说明'],
    ],
    faq: [
      {
        question: 'What is Trauma (创伤) about?',
        answerEn:
          'Season 1 follows a winter dinner-table conversation between parents and a newly graduated child over stability and career paths. Across short replayable loops, you discover hidden artifacts and hear what neither side knew how to say.',
        answerZh:
          '第一季围绕毕业那年冬夜父母与孩子在饭桌上关于“稳定”与出路的争执展开。通过可重玩的短轮次与隐藏物件，你会慢慢听见双方原本说不出口的恐惧与牵挂。',
      },
      {
        question: 'How do the Hold and Release controls work?',
        answerEn:
          'Select an inner impulse with A/D, arrow keys, 1–3, or your pointer. Hold Space, J, Z, mouse button, or touch to swallow the line—or release to speak it aloud. In later loops, holding transforms from holding back into listening.',
        answerZh:
          '用 A/D、方向键、1–3 或鼠标/触屏选中念头；长按空格、J、Z、鼠标或屏幕把话咽回去，松手则说出口。到后续轮次，长按会从忍住不说变成静下来倾听。',
      },
      {
        question: 'Is this the full game or a preview?',
        answerEn:
          'This playable build is the Season 1 Act I preview, complete with multiple loops, unlockable artifacts, earned thoughts, and local browser progress—no login or download required.',
        answerZh:
          '当前版本是第一季第一幕试玩，包含多轮重返饭桌、隐藏物件、可携带念头与本机进度保存，免登录、免下载即可体验。',
      },
    ],
  },
  {
    slug: 'pocket',
    name: 'Tilt Jar · Pocket Shell',
    zhName: '',
    cardTitle: 'Tilt Jar',
    cardImage: '/cards/pocket.webp',
    image: `${siteUrl}/og/pocket.png`,
    genre: ['Arcade', 'Physics', 'Puzzle'],
    seoTitle: 'Tilt Jar · Pocket Shell — Physics Merge Jar Inside a 3D Toy (Free Browser)',
    seoDescription:
      'Tilt a 3D pocket console to aim and roll cute creatures inside a glass jar. Drop twins to merge and evolve up to King Blob.',
    h1En: 'Tilt Jar · Pocket Shell: a physics merge jar inside a 3D toy',
    h1Zh: '',
    summaryEn:
      'A tactile physics merge jar played inside a ceramic chalk and charcoal 3D pocket console. Tilt the machine ±26° to steer both the drop nozzle and gravity inside the glass jar, drop matching creatures with the big coral trigger, and evolve from Pebblet all the way to King Blob.',
    summaryZh:
      '装在奶白与炭黑双色 3D 掌机里的倾斜物理合成罐。把机身左右倾斜最多 ±26°，即可同步移动投放口并改变罐内重力方向；按下大颗珊瑚红按键丢下小生物，让成对同类碰撞合成，一路进化到国王团子（King Blob）。',
    premiseEn:
      'In Tilt Jar, the 3D console pose is the controller. Tilting the pocket machine shifts the top drop nozzle and pulls gravity sideways inside the jar at the same time—so you can bank shots off the curved glass walls, roll twins together, or flick upward to shake the jar when a cluster gets stuck. Eight original pocket creatures evolve in order from Pebblet to King Blob, with optional ball-chain charms that shift weight, bounce, or twin attraction.',
    premiseZh:
      '在 Tilt Jar 里，3D 掌机本身的姿态就是控制器。倾斜机身会同时带动顶部投放轨道和罐内重力方向——你可以贴着弧形玻璃壁滑落、把两个同类滚到一起，或在卡堆时轻轻晃动罐子。八阶原创小生物从 Pebblet 一路进化到 King Blob，还可以挂上球链上的三枚实体挂饰，改变重量、弹力或同类磁吸效果。',
    mechanics: [
      {
        en: 'Drag left or right (or press A/D or ←/→) during play to tilt the console ±26°, shifting both the drop nozzle and gravity inside the glass jar.',
        zh: '游玩时左右拖拽（或按 A/D、←/→）可让机身在 ±26° 内倾斜，同步改变顶部投放口位置与罐内重力方向。',
      },
      {
        en: 'Press the big coral silicone trigger (or Space/Enter/S/↓) to drop the poised creature. Touching twins merge into the next tier with combo multipliers; two King Blobs crown and vanish for bonus points.',
        zh: '按下珊瑚红硅胶主按键（或按 Space/Enter/S/↓）投放当前小生物。相同等级的成对生物碰在一起会合并升级并触发连击倍率；两只 King Blob 相遇则会加冕消散并赢得高分。',
      },
      {
        en: 'Flick upward, tap SHAKE, or press B/W/↑/Shift to jolt the jar using one of three amber LED charges (each recharges in 9 seconds). Rapid shaking triggers a 2-second TILT lockout.',
        zh: '快速上划、点击屏幕上的 SHAKE 或按 B/W/↑/Shift 可消耗 1 颗琥珀色 LED 电量晃动罐子（每颗 9 秒恢复）。短时间连晃会触发 2 秒 TILT 过载锁定。',
      },
      {
        en: 'Keep settled creatures below the dashed danger line; if any creature stays settled above the line for 2 seconds, the jar overflows and the run ends.',
        zh: '别让落定后的小生物越过顶部虚线警戒线；若在警戒线之上停留满 2 秒，罐子就会满溢并结束本局。',
      },
    ],
    tips: [
      {
        en: 'Check the dotted aim path before tapping the trigger—tilting shifts both your drop point and the direction every creature inside the jar leans.',
        zh: '按下按键前先看玻璃罐里的虚线落点预览；倾斜掌机不仅改变投放点，也会让罐底所有生物一起向低处滚动。',
      },
      {
        en: 'Build tidy tier ladders instead of burying tiny Pebblets beneath heavy creatures. A gentle reverse tilt often rolls two separated twins straight together.',
        zh: '尽量按进化阶梯分层摆放，别把小生物压在最底下；有时轻轻反向倾斜就能让隔开的一对同类自己滚到一起。',
      },
      {
        en: 'Save your three SHAKE charges for moments when twins are wedged millimeters apart or when a creature perches above the danger line.',
        zh: '把 3 颗 SHAKE 电量留到关键时刻，用来震开只差毫厘就能合并的一对生物，或把悬在警戒线上的家伙震下来。',
      },
      {
        en: 'Try the optional ball-chain charms before a run (click a charm or press C): Lead Bell adds +40% weight, Jelly Bead boosts bounce, and Flux Core pulls matching twins together while tilted.',
        zh: '开局前可以点击球链挂饰或按 C 切换物理增益：Lead Bell 增加 40% 重量与下落速度，Jelly Bead 提高弹性并带合并小跳，Flux Core 会在倾斜时把同类彼此吸引过来。',
      },
    ],
    devNoteEn:
      'Pocket Shell evolved into a single-screen physical toy where the hardware pose is the input. One wide coral silicone trigger handles every drop, three amber LEDs track shake charges beside a ruby TILT lamp, and three dangling ball-chain charms tune the deterministic 120 Hz jar physics inside the backlit LCD.',
    devNoteZh:
      'Pocket Shell 演化成一台单屏实体玩具：机身本身的姿态就是游戏输入。一颗宽大的珊瑚红硅胶扳机键负责所有投放，三颗琥珀灯和一颗红灯对应晃动电量与 TILT 锁定，右上角球链挂饰还能直接改写 120 Hz 确定性罐中物理。',
    controls: [
      ['Drag left/right or A/D/←/→', 'Tilt machine and aim gravity; press 0/Home to center', '左右拖拽或按 A/D/←/→ 倾斜机身并瞄准重力；0/Home 回正'],
      ['Red button or Space/Enter/S', 'Drop creature or start / replay', '投放小生物或开始 / 重开'],
      ['Flick up / Shake dots / B', 'Shake jar gently (uses 1 of 3 amber LED charges)', '轻晃玻璃罐（消耗 1 颗琥珀色电量）'],
      ['Charm toggle (chain or C)', 'Equip optional physics charm (Lead Bell, Jelly Bead, Flux Core)', '点击球链或按 C 切换可选物理挂饰'],
      ['GUIDE · X/8 pill', 'Open the 8-tier creature merge guide on title or result screen', '在标题页或结算页打开 8 阶合成图鉴'],
      ['R / P / Esc', 'Quick restart / save 5:4 snapshot card / return to title', '快速重开 / 保存 5:4 纪念卡 / 返回标题'],
    ],
    facts: [
      ['Format', '3D tactile physics browser toy', '3D 触感物理网页玩具'],
      ['Physics', 'Deterministic 120 Hz fixed-step merge jar', '120 Hz 确定性固定步长物理合成罐'],
      ['Creatures', '8 evolution tiers (Pebblet to King Blob)', '8 阶进化生物（Pebblet 至 King Blob）'],
      ['Modifiers', '3 optional ball-chain charms plus SHAKE & TILT', '3 枚可选球链物理挂饰，含轻晃与 TILT 机制'],
    ],
    faq: [
      {
        question: 'How does Tilt Jar work?',
        answerEn:
          'Drag the 3D console (or press A/D or Left/Right) to tilt up to ±26°, which steers the overhead nozzle and tilts gravity inside the glass jar at the same time. Press the red trigger or Space to drop each creature; touching twins merge into the next tier up to #8 King Blob.',
        answerZh:
          '拖拽 3D 掌机（或按 A/D、左右方向键）在 ±26° 内倾斜，会同步移动顶部投放口并改变罐内重力。按红色主按键或空格丢下生物，相同等级碰在一起就能合并升级，最高进化到第 8 阶 King Blob。',
      },
      {
        question: 'What do SHAKE and TILT lockout do?',
        answerEn:
          'Flicking upward, tapping SHAKE, or pressing B/W/Up/Shift jolts the jar using one of three amber LED charges (recharging every 9 seconds). Triggering three shakes in rapid succession trips a 2-second TILT lockout that strobes the ruby LED and pauses drops.',
        answerZh:
          '快速上划、点击 SHAKE 或按 B/W/上方向键/Shift 会消耗 1 颗琥珀色电量晃动罐子（每颗 9 秒恢复）。短时间内连晃三次会触发 2 秒 TILT 过载锁定，红灯闪烁并暂停投放。',
      },
      {
        question: 'What do the ball-chain charms change?',
        answerEn:
          'Click a charm on the chain, tap the charm pill, or press C on the title or result screen to cycle three optional physics boosts: Lead Bell (+40% mass and faster drop, low bounce), Jelly Bead (high bounce and merge hop), and Flux Core (pulls matching twins together while tilted).',
        answerZh:
          '在标题页或结算页点击球链挂饰、屏幕词条按钮或按 C，可切换三枚可选物理增益：Lead Bell（+40% 重量与更快下落、低弹跳）、Jelly Bead（高弹性与合并小跳）、Flux Core（倾斜时吸引成对同类靠近）。',
      },
    ],
  },
  {
    slug: 'paperbag',
    name: 'Paperbag Party',
    zhName: '纸袋派对',
    cardTitle: 'Paperbag Party',
    cardImage: '/cards/paperbag.webp',
    image: `${siteUrl}/og/paperbag.png`,
    genre: ['Physics puzzle', 'Party brawler'],
    seoTitle: 'Paperbag Party · 纸袋派对 — Science Toy Brawler & Creek Trials',
    seoDescription:
      'Play Paperbag Party (纸袋派对) free online: a 4-rule science toy brawler with 6 creek trials, 60s bot party rounds, and zero login.',
    h1En: 'Paperbag Party: one kraft paper bag, four science rules, six trials & a 60-second brawl',
    h1Zh: '纸袋派对：一只牛皮纸袋、四条科学因果律、六关试炼与 60 秒环溪混战',
    summaryEn:
      'A chunky, thick-outlined toy science brawler where one kraft paper bag is your head, team ribbon, 4-ball pouch, and KO loot. Trigger four real scientific laws across six deterministic creek trials and 60-second bot party rounds—right in your browser with zero login.',
    summaryZh:
      '厚描边玩具风科学乱斗与益智游戏：一只牛皮纸袋兼任头套、队伍彩带、4 发弹匣与掉袋战利品。在 6 关环溪益智试炼与 60 秒派对混战中亲手触发导电、润湿结冰、燃烧灭火与动量反射四条真实科学因果律，打开浏览器免登录即玩。',
    premiseEn:
      'Every throw uses one simple aim-and-release verb, while the arena obeys four real physical and chemical rules instead of scripted tricks. Water weakens hydrogen bonds in dry kraft paper so a single rubber hit pops the bag; spark arcs race through mineral creek water and metal barrels but stop cold at dry wood and solid ice; frost freezes electrified streams into low-friction curling lanes; and water smothers burning paper or primed fuel barrels in a burst of steam.',
    premiseZh:
      '全游戏只有「瞄准 → 快投或蓄力重投」一个攻击动作，却由四条真实的物理化学规律驱动连锁与反制：水能打断牛皮纸纤维氢键让纸袋一碰就破；静电球顺着含离子溪水与铁桶连环传导，却会被干木箱和固态冰块绝缘阻断；冷霜能冻结带电溪水铺出低摩擦冰壶滑道；水气球与冷霜球还能在关键时刻浇灭着火的纸袋或已经引信的燃料桶。',
    mechanics: [
      {
        en: 'One kraft paper bag does eight jobs: headwear, color ribbon, 4-ball ammo pouch (lifting the bag to reload), material state (dry, wet, frozen, ignited), KO drop, stealable +2-point trophy, and headless recovery target.',
        zh: '纸袋一物多用：既是角色头套与归属彩带，也是 4 发球弹匣（用尽需掀袋换弹 0.9 秒）、材质状态机（干/湿/冻/燃）、KO 掉袋载体，以及可抢夺（+2 分）或无头追回的核心目标。',
      },
      {
        en: 'Four real science laws interact with five balls (rubber, water, spark, frost, ember): ion conduction & wood/ice insulation, hydrogen-bond wetting & phase-change ice friction, combustion & steam quenching, and elastic ricochet momentum.',
        zh: '五种球（弹力/水气/静电/冷霜/火星）受四条真实科学因果律约束：溪水金属离子导电与干木/固态冰绝缘、毛细润湿软化纸袋与相变结冰低摩擦、燃烧三要素与水汽灭火、弹性反射与重蓄力动量推桶。',
      },
      {
        en: 'Play 6 deterministic Ring-Creek Science Trials (15–45s puzzles with Par throws and instant R reset) to discover all 8 bilingual Field Notes naturally after triggering each effect.',
        zh: '模式 A「6 关环溪益智试炼」：16×10 确定性关卡带 Par 杆数与 R 键秒重开，先动手玩出连锁，再于底部解锁 8 条中英双语实验手记，绝无关前说教弹窗。',
      },
      {
        en: 'Jump into 60-second Ring-Creek Party brawls (1P vs 2–3 smart bots, first to 5 points or Sudden Death) with parachute drops, bag steals, and 3-choice science upgrade cards.',
        zh: '模式 B「60 秒环溪派对混战」：单人对抗 2–3 名懂科学反制的智能 Bot，先到 5 分绝杀或 60 秒结算（平分触发突然死亡），含空投箱、抢袋舔包与三选一科学强化卡。',
      },
    ],
    tips: [
      {
        en: 'Soak dry kraft bags or dry fuel threats with water first: wet paper loses hydrogen-bond strength and pops in one hit, while water quenches a primed fuel barrel before it blasts.',
        zh: '善用水气球一石二鸟：打湿干纸袋可直接破甲一击爆飞，也能在 0.8 秒内浇灭刚被点燃的燃料桶完成反制。',
      },
      {
        en: 'Freeze creek water with frost to build safe insulating bridges, or push heavy iron barrels across ice lanes with a full-charge rubber throw for a 24-unit curling strike.',
        zh: '用冷霜球冻住带电溪水既能搭桥过河又能切断电流；铺好冰道后用满蓄力弹力球推重铁桶，可借低摩擦惯性贯穿全场撞碎木箱与对手。',
      },
      {
        en: 'When your bag pops and you go headless, sprint to grab it back before a rival steals it for +2 points—recovering your own bag refills ammo and opens a 3-choice science upgrade.',
        zh: '纸袋被打飞进入无头状态后别慌：先利用 +15% 恐慌移速抢在对手舔包（+2 分）前捡回自己的袋子，不仅立刻回满弹药还能触发科学强化卡三选一。',
      },
    ],
    devNoteEn:
      'Paperbag Party pairs the physical comedy of losing and stealing paperbag heads with a deterministic 60 Hz causal simulation: four real science laws create emergent combos and counterplay without scripted special cases, playable in seconds on desktop or one-handed mobile.',
    devNoteZh:
      '《纸袋派对》把「掉袋抢袋」的物理喜剧装进一套纯确定性 60 Hz 仿真核里：不用一堆随机魔法技能，只靠四条真实科学规律就能涌现十种连锁与反制，支持桌面键鼠与手机单手触控打开即玩。',
    controls: [
      ['WASD / Arrow keys', 'Move fighter across grass, bridges, water, and ice', '在草地、木桥、溪水与冰面间移动角色'],
      ['Mouse aim + Click / J / Z', 'Aim; tap for quick throw or hold to charge heavy impulse', '鼠标瞄准；点按快投，长按蓄力重投（推动铁桶/延长弹射）'],
      ['E / K / X', 'Pick up dropped bag or interact (auto-grab nearby)', '拾取掉落纸袋或互动（靠近自动吸附兜底）'],
      ['R', 'Instant 0.1s reset in Science Trials', '益智试炼中瞬时重置当前关卡'],
      ['Touch (one-handed)', 'Drag to move, drag/hold aim zone and release to throw', '单指虚拟摇杆走位，按住蓄力松手向准星/最近目标投球'],
    ],
    facts: [
      ['Format', 'Sprite-stacking toy science puzzle & party brawler', '假 3D 厚描边玩具风科学益智与派对乱斗'],
      ['Modes', '6 Science Trials + 60s Ring-Creek Party (1P vs Bots)', '6 关环溪试炼 + 60 秒人机派对混战'],
      ['Science Laws', 'Conduction, Wetting/Ice Friction, Combustion, Momentum', '导电绝缘、润湿结冰摩擦、燃烧灭火、动量反射'],
      ['Languages', 'English and Chinese', '英文和中文双语'],
    ],
    faq: [
      {
        question: 'How do you win in Paperbag Party?',
        answerEn:
          'In the 6 Science Trials, clear each 16x10 creek puzzle by popping target bags or reaching the golden bag within Par throws. In 60-second Ring-Creek Party, reach 5 points first—or lead when the clock hits zero (+1 KO pop, +2 bag steal, +1 multi-pop chain bonus, with Sudden Death on ties).',
        answerZh:
          '在 6 关环溪试炼中，按关卡目标爆飞所有对手纸袋或跨溪夺取黄金纸袋即可通关；在 60 秒派对混战中，率先拿到 5 分立即绝杀或时间结束得分最高者胜（爆袋 +1、舔包抢袋 +2、连锁双杀额外 +1，平分进突然死亡）。',
      },
      {
        question: 'What are the four real science laws in the game?',
        answerEn:
          '1) Electrolytic conduction: mineral creek water, wet targets, and metal barrels carry spark arcs, while dry wood, dry paper, and solid ice insulate. 2) Wetting & ice phase change: water breaks hydrogen bonds so paper pops in one hit, and frost turns water into slippery insulating ice. 3) Combustion & steam quenching: ember ignites dry targets and fuel barrels, while water or frost extinguishes them. 4) Elastic reflection & impulse: rubber bounces off stone pillars and charged throws shove heavy barrels.',
        answerZh:
          '四条规律分别为：1) 离子导电与绝缘（溪水、湿目标与铁桶传导静电，干木、干纸和固态冰阻断电流）；2) 润湿与相变摩擦（水破坏氢键让纸袋一碰就破，冷霜将水冻成低摩擦绝缘冰桥）；3) 燃烧三要素与蒸汽灭火（火星引燃干物与油桶，泼水降温隔氧反制）；4) 弹性反射与动量传递（弹力球按入射角等于反射角折射，重蓄力才能推动重铁桶）。',
      },
      {
        question: 'Can I play solo without waiting for a multiplayer lobby?',
        answerEn:
          'Yes. Paperbag Party starts instantly in your browser with zero login: the 6 Science Trials are solo puzzles, and Ring-Creek Party pits you against 2–3 smart bots that obey the exact same physics, steal dropped bags, quench fires in the creek, and trigger chain reactions.',
        answerZh:
          '可以。游戏打开浏览器零登录即玩：6 关试炼为纯单人益智关卡，60 秒派对混战内置 2–3 名遵守同一套物理规则的智能 Bot，会抢舔掉落纸袋、跳溪灭火并利用溪水导电反杀。',
      },
      {
        question: 'Do I have to read physics walls of text before playing?',
        answerEn:
          'No. Paperbag Party follows a discovery-before-explanation rule: every stage opens straight into play with zero pre-level lectures, and short bilingual Field Notes unlock at the bottom only after you trigger each reaction yourself.',
        answerZh:
          '不需要。游戏坚持「先玩出连锁，后记笔记」：每关开局零弹窗零说教，只有当你亲手触发对应的物理化学反应后，底部才会出现一行短反馈并解锁对应的中英实验手记。',
      },
    ],
  },
  {
    slug: 'sizzle',
    name: 'Sizzle',
    zhName: '滋滋锅',
    cardTitle: 'Sizzle',
    cardImage: '/cards/sizzle.webp',
    cardLine: 'Tilt the pan. Let the oil run. Hear it sizzle.',
    image: `${siteUrl}/og/sizzle.png`,
    genre: ['Sensory toy', 'Physics', '3D'],
    seoTitle: 'Sizzle · 滋滋锅 — Full-Screen 3D Skillet Toy (Free Browser)',
    seoDescription:
      'Play Sizzle (滋滋锅) free online: a full-screen 3D skillet toy. Tilt the pan, pool the oil, flip food mid-air, and sear it golden. Touch or phone gyro.',
    h1En: 'Sizzle: a full-screen 3D skillet toy where you tilt, flip, and sear food golden without burning it',
    h1Zh: '滋滋锅：满屏 3D 铸铁煎锅，倾锅走油、颠勺翻面，把每一面煎到金黄不焦',
    summaryEn:
      'A full-viewport 3D cast-iron skillet you can tilt, flip, and plate. Pool glistening oil, toss ribeye steak, crispy gyoza, a smartphone, a retro CRT TV, or a mini cast-iron pan mid-air, and watch every corner brown from raw to golden to burnt in real time—with touch, keyboard, or your phone’s gyroscope, no login required.',
    summaryZh:
      '一口占满整个屏幕的 3D 铸铁煎锅：拖拽倾锅让热油流动，上滑或按空格颠勺把牛排、脆皮煎饺、手机、小电视或锅中锅抛起翻面，亲眼看着每个角落从生白慢慢煎到金黄、再到焦黑。支持触控、键盘与手机陀螺仪，免登录打开即玩。',
    premiseEn:
      'Sizzle opens straight into a hot pan with no menu, timer, or tutorial wall. Every food surface is a grid of heat cells: pale raw, glossy seared, golden Maillard crust, deep brown, then black smoke. Oil pools on the low side of the pan and shields food from scorching, while a dry pan chars it fast. Flip food into the air to turn it over, tip the pan to plate it, and read a two-sided doneness card.',
    premiseZh:
      '打开就是一口正在滋滋作响的热锅：没有主菜单、没有倒计时、没有教程弹窗。食材表面由一格格热力单元组成，从生白、半熟发亮、金黄美拉德焦壳、过火深褐一路到焦黑冒烟。热油会流向锅的低处并护住食材，干烧的地方则很快焦糊。把食材颠到空中翻面，再倾锅出盘，就能看到正反两面的熟度鉴定卡。',
    mechanics: [
      {
        en: 'Tilt the pan to steer a flowing oil pool: food sitting in oil heats evenly and resists burning, while dry hot iron chars it quickly.',
        zh: '倾斜铁锅控制流动的热油池：浸在油里的食材受热均匀、不易焦糊，干烧的锅面会让食材很快发黑冒烟。',
      },
      {
        en: 'Each food has two faces with their own heat grids, so you must sear every side and corner evenly, not just the middle.',
        zh: '每块食材都有正反两面各自独立的热力网格，必须把每一面、每个角落都煎到位，而不是只煎中间。',
      },
      {
        en: 'Flip the pan to toss food into a real mid-air 360° turn; the sizzle cuts out in flight and lands with a loud TSSSS.',
        zh: '颠勺把食材抛到空中真实翻面：飞离锅面时滋滋声戛然而止，落回锅里瞬间“滋啦”炸响。',
      },
      {
        en: 'Open the icon fry menu to toss ribeye steak, crispy pleated gyoza, an overheating smartphone, a melting retro CRT TV, or a cast-iron mini-pan inside the pan.',
        zh: '点开左上角图标菜单即可切换厚切牛排、脆皮煎饺、过热手机、复古小电视与锅中锅，万事万物皆可下锅。',
      },
      {
        en: 'Three art styles share the same physics: realistic PBR, storybook cel-shading, and crisp 3D pixel.',
        zh: '三种画风共用同一套物理：写实 PBR、赛璐璐绘本风、3D 像素风，一键切换。',
      },
    ],
    tips: [
      {
        en: 'Keep food in the oil pool while the pan heats up; move it to dry iron only when you want a harder sear.',
        zh: '锅刚热时先让食材泡在油池里匀火，想要更脆的焦壳时再把它挪到干锅面。',
      },
      {
        en: 'Flip early and often: turning food before one face passes golden is easier than rescuing a blackened side.',
        zh: '颠勺要勤：在一面刚到金黄前就翻面，比抢救烧黑的一面容易得多。',
      },
      {
        en: 'Drop the heat to low for delicate gyoza skirts and phone screens, then crank high flame for steak crust.',
        zh: '煎饺冰花脆底和手机屏幕适合中小火慢匀，厚切牛排想要焦壳再开猛火。',
      },
    ],
    devNoteEn:
      'Sizzle is a full-viewport sensory toy: a fixed-step 60 Hz thermal simulation drives the Maillard browning, oil flow, and flip physics, and touch, keyboard, and gyroscope all feed the same pan input.',
    devNoteZh:
      '《滋滋锅》是一个占满视口的感官玩具：固定 60Hz 步长的热力仿真驱动美拉德焦化、油流与颠勺物理，触控、键盘和陀螺仪共用同一条锅体输入。',
    controls: [
      ['Touch / Mouse drag', 'Drag anywhere to tilt the pan and move the oil', '拖拽屏幕任意处倾锅走油'],
      ['Swipe up / Space', 'Flip the pan to toss the food', '上滑或按空格颠勺抛翻'],
      ['1 / 2 / 3 / F', 'Set flame to low, medium, or high (F cycles)', '1/2/3 切换小/中/大火，F 循环切换'],
      ['Enter / R', 'Plate the food for a doneness card / restart the pan', '回车出盘看熟度鉴定卡；R 换锅重来'],
      ['GYRO button (phone)', 'Tilt your phone to tilt the pan and flick your wrist to flip', '手机点“体感 GYRO”，倾斜手机倾锅、轻抖手腕颠勺'],
      ['Art style buttons', 'Switch between PBR, Cel, and Pixel looks', '画风按钮切换写实 / 赛璐璐 / 3D 像素'],
    ],
    facts: [
      ['Format', 'Full-screen 3D sensory skillet toy', '满屏 3D 感官煎锅玩具'],
      ['Inputs', 'Touch, mouse, keyboard, and phone gyroscope', '触控、鼠标、键盘与手机陀螺仪'],
      ['Items', 'Steak, crispy gyoza, smartphone, CRT TV, mini-pan', '牛排、煎饺、手机、小电视、锅中锅'],
      ['Art styles', 'PBR, Cel, 3D Pixel', '写实、赛璐璐、3D 像素'],
      ['Interface', 'Near-wordless icon HUD with Chinese / English toggle', '近无字图标界面，支持中 / 英一键切换'],
    ],
    faq: [
      {
        question: 'How do you play Sizzle?',
        answerEn:
          'Drag to tilt the pan so oil pools around the food, swipe up or press Space to flip it, and press the plate button when both sides look golden. The result card shows golden, burnt, and undercooked percentages for each face.',
        answerZh:
          '拖拽倾锅让热油流到食材周围，上滑或按空格颠勺翻面，觉得两面都金黄后点“出盘”。结果卡会分别显示正反两面的金黄、焦糊与夹生比例。',
      },
      {
        question: 'Can I play Sizzle with my phone’s gyroscope?',
        answerEn:
          'Yes. Tap the GYRO button on a phone to tilt the pan by tilting the device and flick your wrist to flip. iPhones ask for motion permission once, and the Recenter button resets the zero point so you can play lying down.',
        answerZh:
          '可以。在手机上点“体感 GYRO”，倾斜手机即可倾锅，轻抖手腕颠勺。iPhone 会请求一次动作权限，“回正”按钮可以重设零点，躺着也能玩。',
      },
      {
        question: 'What items and art styles does Sizzle have?',
        answerEn:
          'Sizzle lets you fry five items—ribeye steak, crispy pleated gyoza, a smartphone, a retro CRT TV, and a cast-iron mini-pan—across three art styles on one physics core: realistic PBR, storybook cel-shaded, and crisp 3D pixel.',
        answerZh:
          '《滋滋锅》目前支持厚切牛排、脆皮煎饺、手机、小电视与锅中锅五种下锅物，以及共用同一套物理的三种画风：写实 PBR、赛璐璐绘本风与 3D 像素风。',
      },
      {
        question: 'Is Sizzle free, and does it need a login?',
        answerEn:
          'Yes, Sizzle is free and ad-free. It runs in your browser with no login, download, or account, and opens straight into the hot pan.',
        answerZh:
          '是的，《滋滋锅》免费无广告，在浏览器里无需登录、下载或注册，打开就是那口热锅。',
      },
    ],
  },
];

export const gameSlugs: GameSlug[] = games.map((game) => game.slug);
export const canonicalPath = (slug: GameSlug): string => `/${slug}/`;
export const playPath = (slug: GameSlug): string => `/play/${slug}/`;
export const gameMarkdownPath = (slug: GameSlug): string => `/games/${slug}.md`;
export const absolute = (pathName: string): string => `${siteUrl}${pathName}`;

function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: 'BrainRush',
    url: `${siteUrl}/`,
    logo: `${siteUrl}/apple-touch-icon.png`,
    sameAs: ['https://lizliz.xyz/', 'https://x.com/lizliz404', 'https://github.com/lizliz404/BrainRush'],
  };
}

export function homeSchema() {
  const itemListId = `${siteUrl}/#game-list`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationSchema(),
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'BrainRush',
        alternateName: ['Brain Rush'],
        url: `${siteUrl}/`,
        inLanguage: ['en', 'zh-CN'],
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'CollectionPage',
        '@id': `${siteUrl}/#collection`,
        name: 'BrainRush',
        description: 'Tiny browser games, science puzzles, and weird little web toys made by Liz.',
        url: `${siteUrl}/`,
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#organization` },
        mainEntity: { '@id': itemListId },
        inLanguage: ['en', 'zh-CN'],
      },
      {
        '@type': 'ItemList',
        '@id': itemListId,
        numberOfItems: games.length,
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        itemListElement: games.map((game, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: game.cardTitle,
          url: absolute(canonicalPath(game.slug)),
          item: {
            '@type': ['VideoGame', 'WebApplication'],
            name: game.cardTitle,
            alternateName: gameAlternateNames(game),
            description: game.summaryEn,
            url: absolute(canonicalPath(game.slug)),
            image: game.image,
            genre: game.genre,
            gamePlatform: 'Web Browser',
            applicationCategory: 'GameApplication',
            isAccessibleForFree: true,
          },
        })),
      },
    ],
  };
}

export function gameSchema(game: GameEntry) {
  const canonical = absolute(canonicalPath(game.slug));
  const controlsSummary = game.controls.map(([input, en, zh]) => `${input}: ${en}（${zh}）`).join('; ');
  const tipsSummary = game.tips.map((tip) => `${tip.en} ${tip.zh}`).join(' ');
  const faqEntries = [
    ...game.faq.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `${item.answerEn} ${item.answerZh}`,
      },
    })),
    {
      '@type': 'Question',
      name: `What are the controls for ${game.cardTitle}?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: controlsSummary,
      },
    },
    {
      '@type': 'Question',
      name: `Tips for playing ${game.cardTitle}`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: tipsSummary,
      },
    },
    {
      '@type': 'Question',
      name: `Why was ${game.cardTitle} designed this way?`,
      acceptedAnswer: {
        '@type': 'Answer',
        text: `${game.devNoteEn} ${game.devNoteZh}`,
      },
    },
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationSchema(),
      {
        '@type': ['VideoGame', 'WebApplication'],
        '@id': `${canonical}#game`,
        name: game.cardTitle,
        alternateName: gameAlternateNames(game),
        description: `${game.summaryEn} ${game.premiseEn} ${game.summaryZh}`,
        url: canonical,
        mainEntityOfPage: canonical,
        image: game.image,
        genre: game.genre,
        featureList: game.mechanics.map((item) => `${item.en} (${item.zh})`),
        playMode: 'SinglePlayer',
        gamePlatform: 'Web Browser',
        applicationCategory: 'GameApplication',
        operatingSystem: 'Any (Web Browser)',
        browserRequirements: 'Requires JavaScript and a modern browser',
        inLanguage: ['en', 'zh-CN'],
        isAccessibleForFree: true,
        author: {
          '@type': 'Person',
          name: 'Liz',
          url: 'https://lizliz.xyz/',
        },
        publisher: { '@id': `${siteUrl}/#organization` },
        offers: {
          '@type': 'Offer',
          price: 0,
          priceCurrency: 'USD',
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'BrainRush',
            item: `${siteUrl}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: game.cardTitle,
            item: canonical,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${canonical}#faq`,
        mainEntity: faqEntries,
      },
    ],
  };
}

export function renderGameMarkdown(game: GameEntry): string {
  const canonical = absolute(canonicalPath(game.slug));
  const otherGames = games.filter((candidate) => candidate.slug !== game.slug);
  const title = game.zhName ? `${game.cardTitle} (${game.zhName})` : game.cardTitle;
  const aliases = gameAlternateNames(game);

  const lines: string[] = [
    `# ${title}`,
    '',
    `- Play: ${canonical}`,
    `- Hub: ${siteUrl}/`,
    `- Genre: ${game.genre.join(', ')}`,
    ...(aliases ? [`- Also known as: ${aliases.join(', ')}`] : []),
    `- Updated: ${contentUpdatedAt}`,
    '',
    '## Summary',
    '',
    game.summaryEn,
    '',
    game.summaryZh,
    '',
    '## Premise / 这是什么',
    '',
    game.premiseEn,
    '',
    game.premiseZh,
    '',
    '## Quick Facts',
    '',
    '| Term | English | 中文 |',
    '|---|---|---|',
    ...game.facts.map(([term, en, zh]) => `| ${term} | ${en} | ${zh} |`),
    '',
    '## Mechanics / 怎么玩',
    '',
    ...game.mechanics.map((item) => `- ${item.en} / ${item.zh}`),
    '',
    '## Controls / 操作',
    '',
    '| Input | English | 中文 |',
    '|---|---|---|',
    ...game.controls.map(([input, en, zh]) => `| ${input} | ${en} | ${zh} |`),
    '',
    '## Tips / 技巧',
    '',
    ...game.tips.map((item) => `- ${item.en} / ${item.zh}`),
    '',
    '## Design Note / 为什么做成这样',
    '',
    game.devNoteEn,
    '',
    game.devNoteZh,
    '',
    '## FAQ',
    '',
    ...game.faq.flatMap((item) => [
      `### ${item.question}`,
      '',
      item.answerEn,
      '',
      item.answerZh,
      '',
    ]),
    '## More Games on BrainRush',
    '',
    ...otherGames.map(
      (candidate) =>
        `- ${candidate.cardTitle}: ${absolute(canonicalPath(candidate.slug))} (Markdown: ${absolute(gameMarkdownPath(candidate.slug))})`,
    ),
    '',
  ];

  return lines.join('\n');
}

export function notFoundSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Page not found · BrainRush',
    isPartOf: { '@id': `${siteUrl}/#website` },
  };
}

export function sitemapXml(): string {
  const urls = ['/', ...games.map((game) => canonicalPath(game.slug))];
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...urls.map((url) => `  <url><loc>${absolute(url)}</loc><lastmod>${contentUpdatedAt}</lastmod></url>`),
    '</urlset>',
    '',
  ].join('\n');
}

export function robotsTxt(): string {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
}

export function llmsTxt(): string {
  const entries = games
    .map(
      (game) => `### ${game.cardTitle}

- Playable URL: ${absolute(canonicalPath(game.slug))}
- Full bilingual Markdown doc: ${absolute(gameMarkdownPath(game.slug))}
- Summary: ${game.summaryEn}
- 中文简介: ${game.summaryZh}
- Controls: ${game.controls.map(([input, action]) => `${input} = ${action}`).join('; ')}
`,
    )
    .join('\n');

  return `# BrainRush

> BrainRush (${siteUrl}/) is a collection of tiny browser games, science puzzles, and interactive web toys made by Liz (https://lizliz.xyz/). Open any URL to play straight in the browser with no login or download; progress stays locally on your device (anonymous page analytics only). Each game page opens directly into a full-viewport playable experience (Brain Rush and Tilt Jar · Pocket Shell mount without an iframe), publishes VideoGame + FAQPage JSON-LD structured data, and links via \`<link rel="alternate" type="text/markdown">\` to a full bilingual Markdown specification under \`/games/<slug>.md\`.

## Key Highlights

- **Brain Rush (${siteUrl}/rush/)**: 60-second mental math speed test & Zetamac alternative with Daily Challenge sprints, custom arithmetic drills, English-Chinese vocabulary mode, and a local mistake book.
- **Flappy FPV (${siteUrl}/flappy/)**: First-person 3D Flappy Bird built with Three.js WebGL — one-button play on desktop, Chromebook, or mobile.
- **Afterbell (${siteUrl}/afterbell/)**: Six-wing night-campus 2D pixel science puzzle adventure using light, sound, circuits, and vines.
- **Rewire City (${siteUrl}/rewire/)**: Flooded-subway HD-2D physics & sokoban logic puzzle driven by steel conduction, wood insulation, and the 07:15 train.
- **HoloPinch (${siteUrl}/holopinch/)**: MediaPipe HandLandmarker & Three.js WebGL browser AR hologram demo with optional webcam or mouse/keyboard controls.
- **Trauma · 创伤 (${siteUrl}/trauma/)**: Paper-ink interactive dinner-table narrative (Season 1 Act I preview) where one hold/release gesture shifts from swallowing words to listening.
- **Tilt Jar · Pocket Shell (${siteUrl}/pocket/)**: Tilt-aim 120 Hz physics merge jar inside a ceramic chalk and charcoal 3D pocket console—roll twins together across 8 creature tiers up to King Blob.
- **Paperbag Party · 纸袋派对 (${siteUrl}/paperbag/)**: Thick-outlined toy science brawler & puzzle where one kraft paper bag and four real science laws drive 6 creek trials and 60s bot party rounds.
- **Sizzle · 滋滋锅 (${siteUrl}/sizzle/)**: Full-screen 3D skillet toy—tilt the pan, pool the oil, flip food mid-air, and sear it golden with touch, keyboard, or phone gyroscope.

## Directory

- Hub: ${siteUrl}/
- Sitemap: ${siteUrl}/sitemap.xml
- Robots: ${siteUrl}/robots.txt
- Source (Brain Rush & Hub): https://github.com/lizliz404/BrainRush

## Games

${entries}
## Author

Published by Liz — https://lizliz.xyz/
`;
}
