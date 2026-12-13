export const siteUrl = 'https://brainrush.run';
export const contentUpdatedAt = '2026-12-10';

export type GameSlug = 'flappy' | 'afterbell' | 'rewire' | 'rush' | 'holopinch' | 'trauma' | 'pocket';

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
    image: `${siteUrl}/afterbell/og-image.png`,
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
    image: `${siteUrl}/rewire/og-image.png`,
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
    name: 'GRID-7 · Pocket Shell',
    zhName: '',
    cardTitle: 'GRID-7 · Pocket Shell',
    cardImage: '/cards/pocket.webp',
    image: `${siteUrl}/og/pocket.png`,
    genre: ['Puzzle', 'Logic'],
    seoTitle: 'GRID-7 · Pocket Shell — Tactile Number-Chain Puzzle (Free Browser)',
    seoDescription:
      'Play GRID-7 · Pocket Shell free online: deterministic number-chain puzzle inside a tactile 3D pocket console with four silicone keys.',
    h1En: 'GRID-7 · Pocket Shell: a number-chain puzzle you can feel',
    h1Zh: '',
    summaryEn:
      'A deterministic 7×7 number-chain puzzle played inside a hyperreal 3D pocket console. Drop numbered discs so each tile matches the length of its row or column segment, crack sealed shells into chain reactions, and survive the rising bottom row.',
    summaryZh:
      '装在拟真 3D 掌机里的确定性 7×7 数字连锁解谜。投放数字圆片，让数字等于所在横向或纵向连续段长度；震开密封壳、打出连锁，并顶住不断上推的底行。',
    premiseEn:
      'GRID-7 turns one exact arithmetic rule into a spatial planning game: a numbered tile pops when its value equals the length of the contiguous horizontal or vertical segment it belongs to. Because the same seed always produces the same tile sequence, every run is a deterministic puzzle of column order, hold timing, gravity, and chain setup—not reflex noise or hidden randomness.',
    premiseZh:
      'GRID-7 把一条精确的算术规则变成空间规划游戏：当数字等于它所在横向或纵向连续段的长度时，这枚数字片就会爆开。相同种子会给出相同棋子序列，所以每一局本质上都是关于落柱顺序、保留时机、重力和连锁铺垫的确定性谜题，不靠反应噪音或隐藏随机性。',
    mechanics: [
      {
        en: 'Drop numbered discs into the 7×7 well. A disc pops when its value equals either its contiguous row length or its contiguous column length.',
        zh: '把数字圆片投入 7×7 棋盘。只要数字等于它所在的横向连续段长度或纵向连续段长度，就会爆开。',
      },
      {
        en: 'Cleared discs vanish, gravity pulls the column down, and newly aligned numbers can detonate again for chain-score multipliers.',
        zh: '爆开的圆片消失后，同列棋子受重力下落；新对齐的数字可能继续引爆，连锁越深得分越高。',
      },
      {
        en: 'Sealed shells hide numbers. Adjacent explosions crack them open, and the revealed number can join the same chain reaction.',
        zh: '密封壳里藏着数字。旁边发生爆炸会把壳震开，露出的数字还能接进同一条连锁反应。',
      },
      {
        en: 'Every fifth drop pushes a fresh sealed row up from the bottom. Plan space early; when the stack reaches the top, the run ends.',
        zh: '每投下五枚棋子，底部就会顶上来一排新的密封壳。要提前留空间；堆到顶部时本局结束。',
      },
    ],
    tips: [
      {
        en: 'Read the live ROW/COL preview before dropping: a tile only detonates when its printed number matches one of those segment lengths.',
        zh: '投放前先看实时 ROW/COL 预览：只有棋子上的数字等于其中一种连续段长度时才会引爆。',
      },
      {
        en: 'Use the hold slot once per turn to save a perfect 1, 2, or 7 for the segment length you are building next.',
        zh: '每回合可以用一次保留槽，把接下来要凑长度的关键 1、2 或 7 先存起来。',
      },
      {
        en: 'Do not chase single pops only. Cracking shells beside an explosion can reveal the number that starts a deeper second wave.',
        zh: '不要只追单次爆开。贴着爆炸震开密封壳，露出的数字常常是第二波深连锁的起点。',
      },
      {
        en: 'Before a run or after game over, drag the toy for free 360° inspection. During play, Focus Lock snaps the console front-and-center and ignores drags completely.',
        zh: '开局前或结算后可以拖动掌机做 360° 检查；进入游玩后 Focus Lock 会把机身锁定在正面，并完全忽略拖拽。',
      },
    ],
    devNoteEn:
      'Pocket Shell is built as an orthogonal object: the tactile 3D console owns focus, silicone keys, sound, and the backlit LCD, while GRID-7 stays a pure deterministic puzzle simulation underneath. The point is not novelty plastic—it is making a precise ruleset feel physical enough to learn in your hands.',
    devNoteZh:
      'Pocket Shell 的结构是正交的：3D 掌机只负责焦点、硅胶键、声音和背光 LCD，GRID-7 在底层保持纯确定性谜题模拟。重点不是新奇外壳，而是让一套精确规则真正变得能被手指感知和记住。',
    controls: [
      ['← / → silicone keys', 'Move the drop column left or right', '左右移动投放列'],
      ['⇄ silicone key', 'Hold or swap the active tile once per turn', '每回合保留或交换一次当前棋子'],
      ['▼ silicone key', 'Drop the tile; also start or replay a run', '投放棋子；也用于开始或重开'],
      ['A / D or ← / →', 'Keyboard column movement', '键盘左右移动投放列'],
      ['W / Shift / K / X / C', 'Keyboard hold or swap', '键盘保留或交换'],
      ['S / Space / Enter / J / Z', 'Keyboard drop, start, or replay', '键盘投放、开始或重开'],
      ['R / Esc', 'Quick restart / return to menu', '快速重开 / 返回菜单'],
    ],
    facts: [
      ['Format', '3D tactile browser puzzle console', '3D 触感浏览器解谜掌机'],
      ['Board', '7×7 deterministic number-chain well', '7×7 确定性数字连锁棋盘'],
      ['Modes', 'Daily seed and endless fresh seeds', '每日种子与无尽新种子'],
      ['Input', 'Four physical silicone keys plus keyboard parity', '四个实体硅胶键，并提供键盘等价操作'],
    ],
    faq: [
      {
        question: 'How does the GRID-7 number-chain math work?',
        answerEn:
          'Every occupied cell belongs to a contiguous horizontal segment and a contiguous vertical segment. If a numbered tile equals either segment length, it detonates; gravity then rearranges the board, which can make newly aligned numbers detonate as a chain.',
        answerZh:
          '每个已占用格子都同时属于一段横向连续段和一段纵向连续段。数字片只要等于其中一段的长度就会引爆；随后重力重排棋盘，可能让新对齐的数字继续连锁引爆。',
      },
      {
        question: 'What do the four silicone keys do?',
        answerEn:
          'Left and right choose the drop column, the amber swap key holds or exchanges the active tile once per turn, and the coral down key drops it. The same logical keys are available on touch, mouse, and keyboard.',
        answerZh:
          '左右两键选择投放列，黄色交换键每回合保留或交换一次当前棋子，红色向下键投放棋子。触屏、鼠标和键盘都映射到同一组逻辑按键。',
      },
      {
        question: 'What is Focus Lock versus 360° inspect mode?',
        answerEn:
          'On the title and result screens the shell is unlocked, so you can drag and inspect the object freely. Once a run starts, Focus Lock springs the camera to the front view and disables drag rotation so only the puzzle keys receive input.',
        answerZh:
          '标题页和结算页里掌机处于解锁状态，可以自由拖动检查；开始游玩后 Focus Lock 会把镜头弹回正面并禁用拖拽旋转，让输入只落在谜题按键上。',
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
    sameAs: ['https://lizliz.xyz/', 'https://github.com/lizliz404/BrainRush', 'https://pep-words.lizliz.xyz/'],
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
        name: 'BrainRush — 7 Free Ad-Free Browser Games (Instant Play)',
        description:
          'Seven free, ad-free browser games by Liz: Flappy FPV, Afterbell, Rewire City, Brain Rush, HoloPinch, Trauma, and GRID-7 · Pocket Shell.',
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

> BrainRush (${siteUrl}/) is a collection of seven free, ad-free, instant-play browser games built by Liz (indie maker, https://lizliz.xyz/). No account, download, or cloud save is required; game progress and scores stay locally on your device (anonymous page analytics only). Each game URL opens straight into a full-viewport playable experience (Brain Rush and GRID-7 · Pocket Shell mount directly without an iframe), publishes complete VideoGame + FAQPage JSON-LD structured data, and links via \`<link rel="alternate" type="text/markdown">\` to a full bilingual Markdown specification under \`/games/<slug>.md\`.

## Key Highlights

- **Brain Rush (${siteUrl}/rush/)**: 60-second mental math speed test & Zetamac alternative with Daily Challenge sprints, custom arithmetic drills, English-Chinese vocabulary mode, and a local mistake book.
- **Flappy FPV (${siteUrl}/flappy/)**: First-person 3D Flappy Bird built with Three.js WebGL — one-button play on desktop, Chromebook, or mobile.
- **Afterbell (${siteUrl}/afterbell/)**: Six-wing night-campus 2D pixel science puzzle adventure using light, sound, circuits, and vines.
- **Rewire City (${siteUrl}/rewire/)**: Flooded-subway HD-2D physics & sokoban logic puzzle driven by steel conduction, wood insulation, and the 07:15 train.
- **HoloPinch (${siteUrl}/holopinch/)**: MediaPipe HandLandmarker & Three.js WebGL browser AR hologram demo with optional webcam or mouse/keyboard controls.
- **Trauma · 创伤 (${siteUrl}/trauma/)**: Paper-ink interactive dinner-table narrative (Season 1 Act I preview) where one hold/release gesture shifts from swallowing words to listening.
- **GRID-7 · Pocket Shell (${siteUrl}/pocket/)**: Deterministic 7×7 number-chain puzzle inside a hyperreal 3D pocket console, played through four physical silicone keys with Focus Lock during runs.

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
