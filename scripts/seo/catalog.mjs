export const siteUrl = 'https://brainrush.run';
export const contentUpdatedAt = '2026-12-09';

export const categories = [
  { id: 'all', label: 'All 全部' },
  { id: 'puzzle', label: 'Puzzle 解谜' },
  { id: 'arcade', label: 'Arcade 街机' },
  { id: 'study', label: 'Study 学习' },
  { id: 'ar', label: 'AR' },
];

export const games = [
  {
    slug: 'afterbell',
    name: 'Afterbell',
    zhName: '下课铃后',
    category: 'puzzle',
    categoryLabel: 'Puzzle · 解谜',
    image: `${siteUrl}/afterbell/og-image.png`,
    genre: ['Puzzle', 'Adventure'],
    seoTitle: 'Afterbell · 下课铃后 — browser science puzzle adventure',
    seoDescription: 'Play Afterbell, a free night-campus science puzzle adventure in the browser. Use light, sound, circuits, water, and plant growth to escape six pixel-art wings.',
    h1En: 'Afterbell: escape the night campus with school science',
    h1Zh: '下课铃后：用日常科学逃出夜校',
    summaryEn: 'A night-campus science puzzle adventure. After the evening blackout, a student escapes six pixel-art wings by using light, sound, circuits, and plant growth as tools.',
    summaryZh: '夜校停电后的科学解谜冒险。穿过六个像素翼区，用手电、铃声、电路和植物生长脱身。',
    hookEn: 'Escape a blacked-out campus with light, sound, circuits, and vines.',
    hookZh: '用手电、铃声、电路和藤蔓逃出停电夜校。',
    premiseEn: 'The campus power cut turns ordinary school science into the way out. Every wing asks you to read the room, move objects, and use a physical rule at the right moment. It is atmospheric rather than combat-focused: the important skill is noticing what the room already tells you.',
    premiseZh: '停电后的校园把日常科学变成脱身工具。每个翼区都要先观察房间，再移动物件，在正确时机用上对应的物理或生物规律。它有夜晚气氛，但重点不是战斗，而是读懂房间已经给出的线索。',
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
        en: 'Bridge live circuits with metal and wet roots; wood blocks the charge.',
        zh: '用金属和湿根接通带电电路，木头会阻断电流。',
      },
      {
        en: 'Use water and light in the greenhouse to grow vines into a path.',
        zh: '在温室里配合浇水和光照，让藤蔓长成通路。',
      },
    ],
    tips: [
      {
        en: 'Before moving an object, walk the room once and note doors, reflective surfaces, terminals, and anything that reacts to sound.',
        zh: '移动物件前先绕房间走一圈，记住门、反光面、接线端和会对声音反应的东西。',
      },
      {
        en: 'The bell is most useful when you place it where a spirit will travel away from your own route.',
        zh: '铜铃最好放在能把鬼怪引离自己路线的位置，而不是随手敲。',
      },
      {
        en: 'If a circuit almost works, check the material chain: metal and wet roots conduct, dry wood interrupts.',
        zh: '电路差一点接通时，先检查材料链：金属和湿根导电，干木头会中断。',
      },
    ],
    devNoteEn: 'Afterbell is built around a simple school-science fantasy: the rules are small enough to understand, but their combinations make each wing feel different. The pixel rooms are dense because observation is part of the puzzle, not decoration.',
    devNoteZh: 'Afterbell 的核心是“学校科学也能救命”的幻想：单条规则都容易懂，但组合起来会让每个翼区有不同手感。像素房间做得密，是因为观察本身就是谜题的一部分，不只是装饰。',
    controls: [
      ['WASD / Arrow keys', 'Move', '移动'],
      ['J / Z / E', 'Use or inspect the contextual object', '使用或查看面前的场景物件'],
      ['Space / K / X', 'Tap, ring, or trigger the quick action', '点按、摇铃或触发快捷动作'],
      ['L / C / F', 'Toggle the flashlight', '开关手电'],
      ['Mouse', 'Click the floor to walk there; move the pointer to aim', '点击地面走过去；移动鼠标瞄准'],
      ['Touch', 'Left-thumb drag moves; tap aims; large buttons act and toggle the flashlight', '左手拖动移动；点按瞄准；右侧大按钮动作和开关手电'],
    ],
    facts: [
      ['Format', '2D pixel puzzle adventure', '2D 像素解谜冒险'],
      ['Structure', 'Six night-campus wings', '六个夜校翼区'],
      ['Players', 'Single player', '单人'],
      ['Languages', 'English and Chinese', '英文和中文'],
    ],
    faq: [
      {
        question: 'What is Afterbell?',
        answerEn: 'Afterbell is a single-player night-campus puzzle adventure built around everyday science: light reflection, sound lures, live circuits, and plant growth.',
        answerZh: 'Afterbell 是单人夜校解谜冒险，核心机制来自日常科学：光的反射、声音引诱、电路和植物生长。',
      },
      {
        question: 'Is Afterbell a horror game?',
        answerEn: 'It uses an eerie night-campus atmosphere, but play centers on reading each puzzle room and using science tools rather than combat.',
        answerZh: '它有夜晚校园的诡异气氛，但玩法重点是观察谜题房间并使用科学工具，不是战斗。',
      },
      {
        question: 'What are the main puzzle systems?',
        answerEn: 'The main systems are angled flashlight beams, a brass bell that attracts sound-sensitive spirits, conductive and insulating materials, and greenhouse vines that respond to water and light.',
        answerZh: '主要系统包括可调角度的手电光束、吸引循声鬼怪的铜铃、导电与绝缘材料，以及响应水分和光照的温室藤蔓。',
      },
      {
        question: 'Can I play Afterbell with touch controls?',
        answerEn: 'Yes. Touch play uses a left-thumb movement drag, tap aiming, and large on-screen action buttons. Keyboard, mouse, and click-to-walk are also supported.',
        answerZh: '可以。触屏用左手拖动移动、点按瞄准和右侧大按钮；也支持键盘、鼠标和点击移动。',
      },
    ],
  },
  {
    slug: 'rewire',
    name: 'Rewire City',
    zhName: '重连之城',
    category: 'puzzle',
    categoryLabel: 'Puzzle · 解谜',
    image: `${siteUrl}/rewire/og-image.png`,
    genre: ['Physics puzzle', 'Sokoban', 'Logic puzzle'],
    seoTitle: 'Rewire City · 重连之城 — physics sokoban logic puzzle',
    seoDescription: 'Play Rewire City, a free flooded-subway physics and sokoban logic puzzle. Push conductive steel, block charge with dry wood, rewind mistakes, and use the 07:15 train.',
    h1En: 'Rewire City: a flooded-subway physics sokoban puzzle',
    h1Zh: '重连之城：淹没地铁站里的物理推箱解谜',
    summaryEn: 'A flooded-subway HD-2D physics puzzle. Restore Rivergate B1 by bridging live water with steel, blocking surges with dry wood, and timing the 07:15 train.',
    summaryZh: '淹没地铁站里的 HD-2D 物理解谜。用钢铁接通带电积水，用干木头挡住冲击，并借助 07:15 列车恢复 Rivergate B1。',
    hookEn: 'Bridge live floodwater with steel and weaponize the 07:15 train.',
    hookZh: '用钢铁接通带电积水，借 07:15 列车撞开锈门。',
    premiseEn: 'Rivergate Interchange is flooded and its electrical grid is down. This is not a word-association “circuit” puzzle: it is a spatial physics and sokoban logic game about what conducts, what blocks, what moves, and what the train can break.',
    premiseZh: 'Rivergate 换乘站被淹，电网中断。它不是文字联想式“电路”谜题，而是空间物理加推箱子逻辑：判断什么导电、什么阻断、什么能被推动，以及列车能撞开什么。',
    mechanics: [
      {
        en: 'Push metal crates into shallow water to bridge terminal gaps when the pulse fires.',
        zh: '把金属箱推进浅水，在脉冲释放时接通端点缺口。',
      },
      {
        en: 'Use dry wood as an insulating blocker; it refuses charge and changes how surges travel.',
        zh: '干木头是绝缘阻挡物，不导电，也会改变冲击传播路径。',
      },
      {
        en: 'Put steel in the rail lane so the live 07:15 train transfers momentum into it.',
        zh: '把钢铁推上轨车道，让行驶中的 07:15 列车把动量传给它。',
      },
      {
        en: 'Use rewind as part of the puzzle loop: test a physical hypothesis, undo the bad push, and keep the lesson.',
        zh: '把回退当作解谜循环的一部分：先验证物理猜想，撤销错误推动，再保留刚才学到的规律。',
      },
    ],
    tips: [
      {
        en: 'Read the rail lane before touching a crate. A correct electrical bridge can still fail if it blocks the train line.',
        zh: '推箱子前先看铁轨线。电桥接对了，如果挡住列车路线，仍然可能失败。',
      },
      {
        en: 'Wood is not useless filler. It is often the tool that shapes the route of a surge or protects a cell you need later.',
        zh: '木头不是凑数材料。它常常用来改变冲击路线，或守住之后还要用到的格子。',
      },
      {
        en: 'If a door looks impossible, ask what can carry momentum. Static pushing and train-driven steel have different outcomes.',
        zh: '门看起来打不开时，先问谁能传递动量。人力推和列车撞击钢铁，结果完全不同。',
      },
    ],
    devNoteEn: 'Rewire City was designed around material causality rather than inventory puzzles. Steel, wood, water, electricity, and the train each have one clear physical role, so a hard room can still feel fair when the answer clicks.',
    devNoteZh: 'Rewire City 的设计核心是材料因果，而不是背包式谜题。钢铁、木头、水、电和列车各自有清楚的物理作用，所以即使房间很难，答案想通时也应该觉得公平。',
    controls: [
      ['WASD / Arrow keys', 'Move', '移动'],
      ['J / Z', 'Pulse', '释放脉冲'],
      ['K / X', 'Nudge', '轻推'],
      ['L / C', 'Rewind', '回退'],
      ['Shift / Space', 'Roll or dash', '翻滚或冲刺'],
      ['Mouse / trackpad', 'Click floor to walk; click a crate to approach and push it', '点击地面走过去；点击箱子靠近并推动'],
      ['Touch', 'Left thumb moves; tap floor or crates; large right-side buttons trigger verbs', '左手移动；点按地面或箱子；右侧大按钮触发动作'],
    ],
    facts: [
      ['Format', 'HD-2D physics and sokoban logic puzzle', 'HD-2D 物理与推箱子逻辑解谜'],
      ['Setting', 'Flooded subway interchange', '被淹的地铁换乘站'],
      ['Players', 'Single player', '单人'],
      ['Languages', 'English and Chinese', '英文和中文'],
    ],
    faq: [
      {
        question: 'What is the goal in Rewire City?',
        answerEn: 'Restore power and open a route through Rivergate B1 by solving connected material, water, circuit, and train-momentum puzzles.',
        answerZh: '通过解决材料、积水、电路和列车动量相连的谜题，恢复供电并打开 Rivergate B1 的路线。',
      },
      {
        question: 'What is the difference between steel and wood?',
        answerEn: 'Steel conducts and can carry train momentum into rusted doors. Dry wood blocks cells, refuses charge, and splinters instead of breaking rusted steel.',
        answerZh: '钢铁导电，也能把列车动量传给锈门。干木头占据格子、不导电，撞上锈钢会先碎裂。',
      },
      {
        question: 'Why does the 07:15 train matter?',
        answerEn: 'The train is part of the puzzle system. When steel is placed on the rail lane, the moving train transfers momentum that can shear seized rusted doors.',
        answerZh: '列车是谜题系统的一部分。钢铁放上铁轨后，行驶中的列车会把动量传给它，用来撞开卡死的锈门。',
      },
      {
        question: 'Which inputs does Rewire City support?',
        answerEn: 'Keyboard, mouse or trackpad, touch, and gamepad-style mappings are represented in the game. The core keyboard layout is WASD plus J/K/L, or arrows plus Z/X/C.',
        answerZh: '游戏支持键盘、鼠标或触控板、触屏，以及手柄式映射。核心键盘布局是 WASD 加 J/K/L，或方向键加 Z/X/C。',
      },
    ],
  },
  {
    slug: 'rush',
    name: 'Brain Rush',
    zhName: '头脑冲刺',
    category: 'study',
    categoryLabel: 'Study · 学习',
    image: `${siteUrl}/rush/brain-rush-social.png`,
    genre: ['Educational game', 'Mental math', 'Vocabulary'],
    seoTitle: 'Brain Rush — 60 Second Math Game & Mental Math Speed Test',
    seoDescription: 'Play Brain Rush, a free 60 second math game and mental math speed test. A fast Zetamac alternative with arithmetic drills, vocabulary mode, local scores, and no login.',
    h1En: 'Brain Rush: 60 Second Math Game and Mental Math Speed Test',
    h1Zh: '60 秒数学游戏与心算速度测试',
    summaryEn: 'A 60 second math game and mental math speed test. Questions stay at the top, answers fall, and you move to catch the right one. An adjustable vocabulary mode drills English-Chinese word recognition in the same arcade loop.',
    summaryZh: '60 秒数学速算和心算速度测试。题目在上方，答案落下来，移动角色接住正确答案；也可以用同一套街机玩法练英语单词中英互译。',
    hookEn: 'Catch the right falling answer in a 60-second math or word sprint.',
    hookZh: '60 秒数学或单词冲刺，移动角色接住正确落下的答案。',
    premiseEn: 'Brain Rush turns short arithmetic and vocabulary drills into a falling-answer arcade round. It works as a quick mental math speed test, a small daily arithmetic trainer, and a Zetamac alternative for people who want instant browser play without an account. The clean 60-second loop also makes it a useful math game for adults who want speed practice without a childish worksheet frame.',
    premiseZh: 'Brain Rush 把短时间的口算和词汇练习变成下落答案的街机回合。它可以是快速心算速度测试，也可以是每天几分钟的算术训练；不需要账号，打开浏览器就能玩。中文界面和英文界面都在同一个页面里，成绩与错题只存在本机。',
    mechanics: [
      {
        en: 'Catch correct falling answers and dodge wrong ones before they reach the ground.',
        zh: '接住落下的正确答案，躲开错误答案，不要让正确答案落地。',
      },
      {
        en: 'Tune math rounds by operation focus, number range, remainders, and negatives.',
        zh: '数学题可以调题型倾向、数值范围、余数和负数。',
      },
      {
        en: 'Practice English-Chinese vocabulary in either direction, mixed direction, or cloze-style meaning questions.',
        zh: '英语单词可以英译中、中译英、双向混合，也可以练词义题。',
      },
      {
        en: 'Use timed mode as a 60-second mental math speed test; use practice mode when you want slower, controlled repetition.',
        zh: '计时模式是 60 秒心算速度测试；练习模式适合放慢速度、控制范围反复练。',
      },
      {
        en: 'Review the local mistake book and 60-second score history after each run.',
        zh: '每局结束后可以查看本地错题本和 60 秒成绩记录。',
      },
    ],
    tips: [
      {
        en: 'For a fair speed test, keep your eyes near the question row and move only after the answer set appears.',
        zh: '做速度测试时，视线尽量留在题目区域，等答案组出现后再移动。',
      },
      {
        en: 'If multiplication errors dominate, narrow the number range for one session instead of lowering every difficulty setting.',
        zh: '如果乘除错误最多，先把数值范围缩小练一局，不要一次把所有难度都调低。',
      },
      {
        en: 'Use the mistake book as the second round: the game is most effective when the next session targets what you just missed.',
        zh: '把错题本当成第二轮：下一局专门练刚刚错过的类型，提升最明显。',
      },
    ],
    devNoteEn: 'The design goal was not to replace serious practice; it was to remove the friction before practice starts. One click starts a round, the keyboard or a finger is enough to play, and the next mistake review is already waiting when the minute ends.',
    devNoteZh: '设计目标不是替代认真练习，而是去掉开始练习前的阻力。点一下就能开局，键盘或一根手指就能玩，一分钟结束时错题复习已经准备好。',
    controls: [
      ['← / → or A / D', 'Move the catcher left and right', '左右移动接球角色'],
      ['Pointer drag', 'Drag horizontally to move', '横向拖动移动'],
      ['Touch drag', 'Drag horizontally with one finger', '单指横向拖动'],
      ['Menu buttons', 'Choose subject, difficulty, timed mode, tuning, avatar, mistakes, and feedback', '选择科目、难度、计时模式、题目调节、外观、错题和反馈'],
    ],
    facts: [
      ['Format', 'Falling-answer reaction game', '下落答案反应游戏'],
      ['Subjects', 'Mental math and English vocabulary', '心算数学和英语单词'],
      ['Round length', '60 seconds in timed mode', '计时模式 60 秒'],
      ['Data', 'Scores and mistakes stay in local browser storage', '成绩和错题保存在本地浏览器'],
    ],
    faq: [
      {
        question: 'Is Brain Rush a Zetamac alternative?',
        answerEn: 'Yes, for quick arithmetic speed practice. It covers the same core habit—timed mental-math repetition in a browser—but uses a falling-answer arcade loop, local score history, and configurable operations instead of a plain answer form.',
        answerZh: '可以把它当作快速算术速度练习的替代选择。核心习惯相同，都是在浏览器里做计时心算；不过 Brain Rush 用下落答案的街机玩法，并提供本地成绩和题型调节。',
      },
      {
        question: 'What do you practice in Brain Rush?',
        answerEn: 'Two subjects are built in: mental arithmetic with adjustable operations and number ranges, and English-Chinese vocabulary with direction and meaning-question options.',
        answerZh: '内置两类练习：可调题型和数值范围的口算，以及可调方向和词义题的英语中英互译。',
      },
      {
        question: 'Where are scores and mistakes stored?',
        answerEn: 'High scores, timed-run history, mistakes, avatar choices, and tuning settings stay in the browser on the device being used.',
        answerZh: '最高分、60 秒成绩、错题、角色外观和题目设置都保存在当前设备的浏览器里。',
      },
      {
        question: 'What is the 60-second timed mode?',
        answerEn: 'Timed mode starts harder questions, uses unlimited lives, speeds up the falling answers, and records a local 60-second score for the selected subject.',
        answerZh: '计时模式会从更难的题开始，不限生命，答案下落更快，并把所选科目的 60 秒成绩记在本机。',
      },
    ],
  },
  {
    slug: 'flappy',
    name: 'Flappy FPV',
    zhName: '',
    category: 'arcade',
    categoryLabel: 'Arcade · 街机',
    image: `${siteUrl}/flappy/og.png`,
    genre: ['Arcade', 'Endless runner'],
    seoTitle: 'Flappy FPV — First-Person 3D Flappy Bird in the Browser',
    seoDescription: 'Play Flappy FPV, a free first-person 3D Flappy Bird browser game. Tap, click, or press Space to fly through pipe gaps; no download or login.',
    h1En: 'Flappy FPV: first-person 3D Flappy Bird',
    h1Zh: '第一人称 3D Flappy Bird',
    summaryEn: 'A first-person 3D Flappy Bird game built with Three.js. Fly straight into the pipe gaps, flap at the right moment, and chase the best score stored on this device.',
    summaryZh: '用 Three.js 做的第一人称 3D Flappy Bird。正对管道缺口飞行，抓住时机拍翅，刷新保存在本机的最好成绩。',
    hookEn: 'Flap through pipe gaps from inside the bird’s first-person tunnel.',
    hookZh: '从鸟的第一人称视角拍翅穿过管道缺口。',
    premiseEn: 'The familiar pipe-dodging rule is moved behind the bird. Depth, speed, and the center of the next gap matter more than side-view timing memory. Because it runs as a free browser game with no download or login, it is also a practical Flappy Bird unblocked option anywhere normal browser games are allowed.',
    premiseZh: '熟悉的躲管道规则被放到鸟的视角后面。深度、速度和下一个缺口的中心，比侧视视角里的节奏记忆更重要。游戏免费、免下载、免登录，打开浏览器就能玩。',
    mechanics: [
      {
        en: 'Tap, click, or press Space to flap and hold the correct line through each pipe gap.',
        zh: '点按、点击或按空格拍翅，对准每个管道缺口飞过去。',
      },
      {
        en: 'Score one point per cleared pipe and compare the run with the local best.',
        zh: '每穿过一个管道得一分，并和本机最好成绩比较。',
      },
      {
        en: 'Use the mode control to switch between fixed first-person and shifting camera views.',
        zh: '用模式按钮在固定第一人称和变化视角之间切换。',
      },
      {
        en: 'A new best can be shared as an image; the score itself stays on the device.',
        zh: '刷新纪录后可以分享图片，成绩本身保存在设备上。',
      },
    ],
    tips: [
      {
        en: 'Aim for the center of the next gap, not the nearest pipe edge. In first person, early small corrections are safer than late large ones.',
        zh: '瞄准下一个缺口的中心，而不是最近管道的边缘。第一人称里，提早小幅修正比临近大幅修正更安全。',
      },
      {
        en: 'Use a steady click rhythm. Panic flapping usually puts the bird high exactly when the next gap drops low.',
        zh: '保持稳定点击节奏。慌张连点常常会在下一个缺口偏低时把鸟送得太高。',
      },
      {
        en: 'Try the shifting camera only after the first-person line feels consistent; it changes depth cues and makes the run harder to read.',
        zh: '先熟悉第一人称路线，再尝试变化视角；它会改变深度线索，让判断更难。',
      },
    ],
    devNoteEn: 'The point of Flappy FPV is a small perspective twist, not more features. One button, one score, one local best—the first-person camera is what makes the old rule feel new again.',
    devNoteZh: 'Flappy FPV 的重点是视角变化，而不是堆功能。一个按键、一个分数、一个本机纪录；第一人称镜头让老规则重新变得新鲜。',
    controls: [
      ['Space', 'Flap', '拍翅'],
      ['Mouse click', 'Flap', '拍翅'],
      ['Touch tap', 'Flap', '拍翅'],
      ['Mode button', 'Cycle camera modes', '切换视角模式'],
      ['Language button', 'Switch English and Chinese interface text', '切换英文和中文界面'],
    ],
    facts: [
      ['Format', 'First-person endless arcade game', '第一人称无尽街机游戏'],
      ['Renderer', 'Three.js 3D', 'Three.js 3D'],
      ['Score storage', 'Local best on this device', '本机最好成绩'],
      ['Languages', 'English and Chinese', '英文和中文'],
    ],
    faq: [
      {
        question: 'How is Flappy FPV different from classic Flappy Bird?',
        answerEn: 'It keeps the one-button pipe rule but renders the course in first person with Three.js, so you judge depth and aim through the gap instead of watching from the side.',
        answerZh: '它保留一键躲管道规则，但用 Three.js 做成第一人称，需要判断深度并瞄准缺口，而不是从侧面观察。',
      },
      {
        question: 'Is this a 3D Flappy Bird game?',
        answerEn: 'Yes. The pipe course, bird movement, and camera are rendered in 3D. The input stays deliberately simple: one flap control.',
        answerZh: '是。管道、鸟的移动和镜头都用 3D 渲染，但操作故意保持简单：只有一个拍翅输入。',
      },
      {
        question: 'What are the controls?',
        answerEn: 'Click, tap, or press Space to flap. The same input starts a run and continues after a crash.',
        answerZh: '点击、点按或按空格拍翅。开始一局和撞墙后继续也用同一个输入。',
      },
      {
        question: 'Where is the best score stored?',
        answerEn: 'The best score is stored locally on the device in browser storage, with an in-memory fallback if storage is blocked.',
        answerZh: '最好成绩保存在设备浏览器存储里；如果存储被禁用，则在本次页面会话内临时保存。',
      },
    ],
  },
  {
    slug: 'holopinch',
    name: 'HoloPinch',
    zhName: '',
    category: 'ar',
    categoryLabel: 'AR',
    image: `${siteUrl}/holopinch/og.png`,
    genre: ['AR sandbox', 'Browser toy'],
    seoTitle: 'HoloPinch — WebGL and MediaPipe browser AR hologram',
    seoDescription: 'Play HoloPinch, a browser AR hologram demo using MediaPipe hand tracking and WebGL. Pinch your fingers on camera or use the no-camera demo mode.',
    h1En: 'HoloPinch: a browser AR hologram you control with a pinch',
    h1Zh: '用手势捏合控制的浏览器 AR 全息物体',
    summaryEn: 'A browser AR hologram sandbox. Pinch one or both hands in front of the camera and a live mesh locks between your fingers.',
    summaryZh: '浏览器里的 AR 全息沙盒。对着摄像头捏合一只手或双手，实时网格会固定在手指之间。',
    hookEn: 'Pinch your fingers in front of the camera to shape a live hologram.',
    hookZh: '对着摄像头捏合手指，实时塑造全息网格。',
    premiseEn: 'HoloPinch uses MediaPipe HandLandmarker, WebGL, and three.js in a plain browser tab. One continuous flatness value drives the object from an opaque foil card toward a translucent crystal bar. It is an interactive browser AR hologram demo rather than a level-based game.',
    premiseZh: 'HoloPinch 在普通浏览器标签页里使用 MediaPipe HandLandmarker、WebGL 和 three.js。一个连续的扁平度参数驱动物体从不透明金属薄片过渡到半透明晶体条。它是交互式浏览器 AR 全息演示，不是关卡制游戏。',
    mechanics: [
      {
        en: 'Pinch thumb and index finger to place the hologram between your hands.',
        zh: '捏合拇指和食指，把全息物体固定在双手之间。',
      },
      {
        en: 'Change hand distance and spread to move along the foil-card to crystal-bar continuum.',
        zh: '改变双手距离和张开程度，在金属薄片和晶体条之间连续变形。',
      },
      {
        en: 'The camera pipeline loads only when camera mode starts.',
        zh: '摄像头管线只在启动摄像头模式时加载。',
      },
      {
        en: 'Demo orbs stay available when the camera is unavailable or permission is blocked.',
        zh: '摄像头不可用或权限被阻止时，仍可使用演示光点。',
      },
    ],
    tips: [
      {
        en: 'Use even lighting and keep both hands inside the camera frame before judging tracking quality.',
        zh: '判断追踪效果前，先让光线均匀，并把双手完整放在摄像头画面里。',
      },
      {
        en: 'Small pinches are easier for the tracker than fingers pressed tightly together at the edge of the frame.',
        zh: '小幅捏合比在画面边缘把手指紧紧并在一起更容易被识别。',
      },
      {
        en: 'If camera permission is unavailable, the demo mode still shows the same object continuum with draggable controls.',
        zh: '如果摄像头权限不可用，演示模式仍然能通过拖动控制看到同样的物体连续变化。',
      },
    ],
    devNoteEn: 'HoloPinch is a camera-first browser toy built to make hand tracking feel physical. The important detail is continuity: the hologram does not switch between presets, it glides along one material and geometry continuum as your fingers move.',
    devNoteZh: 'HoloPinch 是摄像头优先的浏览器玩具，目标是让手势追踪有“碰到物体”的感觉。关键细节是连续性：全息物体不是在预设之间切换，而是随着手指移动沿同一套材质和几何连续变化。',
    controls: [
      ['Move hands', 'Camera mode: pinch thumb and index; demo mode: drag the orbs', '摄像头模式：捏合拇指和食指；演示模式：拖动光点'],
      ['Pinch open', 'Desktop: scroll wheel; touch: two-finger vertical drag', '桌面：滚轮；触屏：双指纵向拖动'],
      ['Finger spread', 'Desktop: Shift + scroll; touch: two-finger horizontal drag', '桌面：Shift + 滚轮；触屏：双指横向拖动'],
      ['Camera', 'Start camera, then pinch thumb and index fingers', '启动摄像头，然后捏合拇指和食指'],
    ],
    facts: [
      ['Format', 'Browser AR hologram sandbox', '浏览器 AR 全息沙盒'],
      ['Tracking', 'MediaPipe HandLandmarker', 'MediaPipe HandLandmarker'],
      ['Rendering', 'WebGL and three.js', 'WebGL 和 three.js'],
      ['Camera requirement', 'HTTPS or localhost plus camera permission', 'HTTPS 或 localhost，并允许摄像头权限'],
    ],
    faq: [
      {
        question: 'What is HoloPinch?',
        answerEn: 'HoloPinch is a browser AR toy by Liz: hand tracking places a live holographic mesh between your fingers, with a demo mode when the camera is unavailable.',
        answerZh: 'HoloPinch 是 Liz 做的浏览器 AR 玩具：手部追踪会把实时全息网格固定在手指之间；摄像头不可用时可以玩演示模式。',
      },
      {
        question: 'How do you control the hologram?',
        answerEn: 'With the camera on, pinch and spread your fingers. In demo mode, drag the orbs; on desktop the scroll wheel opens the pinch and Shift plus scroll changes finger spread.',
        answerZh: '打开摄像头后捏合和张开手指。演示模式里拖动光点；桌面端用滚轮控制开合，用 Shift 加滚轮控制指间展开。',
      },
      {
        question: 'What technology does it use?',
        answerEn: 'MediaPipe HandLandmarker supplies hand landmarks; WebGL and three.js render the mesh and material continuum.',
        answerZh: 'MediaPipe HandLandmarker 提供手部关键点，WebGL 和 three.js 负责渲染网格和材质变化。',
      },
      {
        question: 'Why does the camera need HTTPS?',
        answerEn: 'Browser camera APIs are available on secure origins and localhost. HoloPinch also needs camera permission and WebGL support for the full AR mode.',
        answerZh: '浏览器摄像头 API 只在安全域名和 localhost 可用。完整 AR 模式还需要摄像头权限和 WebGL 支持。',
      },
    ],
  },
];

export const gameSlugs = games.map((game) => game.slug);
export const canonicalPath = (slug) => `/${slug}/`;
export const playPath = (slug) => `/play/${slug}/`;
export const displayName = (game) => game.zhName ? `${game.name} · ${game.zhName}` : game.name;
export const absolute = (pathName) => `${siteUrl}${pathName}`;
