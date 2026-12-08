import { mkdir, copyFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const rushDistDir = path.join(distDir, 'rush');
const siteUrl = 'https://brainrush.run';
const buildDate = new Date().toISOString().slice(0, 10);

const categories = [
  { id: 'all', label: 'All 全部' },
  { id: 'puzzle', label: 'Puzzle 解谜' },
  { id: 'arcade', label: 'Arcade 街机' },
  { id: 'study', label: 'Study 学习' },
  { id: 'ar', label: 'AR' },
];

const games = [
  {
    slug: 'afterbell',
    name: 'Afterbell',
    zhName: '下课铃后',
    category: 'puzzle',
    categoryLabel: 'Puzzle · 解谜',
    playPath: '/afterbell/',
    detailPath: '/games/afterbell/',
    image: `${siteUrl}/afterbell/og-image.png`,
    genre: ['Puzzle', 'Adventure'],
    summaryEn: 'A night-campus science puzzle adventure. After the evening blackout, a student escapes six pixel-art wings by using light, sound, circuits, and plant growth as tools.',
    summaryZh: '夜校停电后的科学解谜冒险。穿过六个像素翼区，用手电、铃声、电路和植物生长脱身。',
    premiseEn: 'The campus power cut turns ordinary school science into the way out. Every wing asks you to read the room, move objects, and use a physical rule at the right moment.',
    premiseZh: '停电后的校园把日常科学变成脱身工具。每个翼区都要先观察房间，再移动物件，在正确时机用上对应的物理或生物规律。',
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
    playPath: '/rewire/',
    detailPath: '/games/rewire/',
    image: `${siteUrl}/rewire/og-image.png`,
    genre: ['Puzzle', 'Strategy'],
    summaryEn: 'A flooded-subway HD-2D physics puzzle. Restore Rivergate B1 by bridging live water with steel, blocking surges with dry wood, and timing the 07:15 train.',
    summaryZh: '淹没地铁站里的 HD-2D 物理解谜。用钢铁接通带电积水，用干木头挡住冲击，并借助 07:15 列车恢复 Rivergate B1。',
    premiseEn: 'Rivergate Interchange is flooded and its electrical grid is down. The puzzle is material causality: what conducts, what blocks, what moves, and what the train can break.',
    premiseZh: 'Rivergate 换乘站被淹，电网中断。谜题核心是材料因果：什么导电、什么阻断、什么能被推动，以及列车能撞开什么。',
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
        en: 'Use that momentum to shear rusted doors; wood splinters before it can break them.',
        zh: '利用这股动量撞开锈死的大门；木头会先碎裂，撞不开门。',
      },
    ],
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
      ['Format', 'HD-2D physics puzzle', 'HD-2D 物理解谜'],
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
    playPath: '/rush/',
    detailPath: '/games/rush/',
    image: `${siteUrl}/brain-rush-social.png`,
    genre: ['Educational game', 'Mental math', 'Vocabulary'],
    summaryEn: 'A 60-second mental-math and English vocabulary reaction game. Questions stay at the top, answers fall, and you move to catch the right one.',
    summaryZh: '60 秒口算和英语单词反应游戏。题目在上方，答案落下来，移动角色接住正确答案。',
    premiseEn: 'Brain Rush turns short arithmetic and vocabulary drills into a falling-answer arcade round. It keeps the practice loop small: choose a subject, play a round, review mistakes, adjust the next round.',
    premiseZh: 'Brain Rush 把短时间的口算和词汇练习变成下落答案的街机回合。练习闭环很短：选科目，开一局，看错题，再调整下一局。',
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
        en: 'Review the local mistake book and 60-second score history after each run.',
        zh: '每局结束后可以查看本地错题本和 60 秒成绩记录。',
      },
    ],
    controls: [
      ['← / → or A / D', 'Move the catcher left and right', '左右移动接球角色'],
      ['Pointer drag', 'Drag horizontally to move', '横向拖动移动'],
      ['Touch drag', 'Drag horizontally with one finger', '单指横向拖动'],
      ['Menu buttons', 'Choose subject, difficulty, timed mode, tuning, avatar, mistakes, and feedback', '选择科目、难度、计时模式、题目调节、外观、错题和反馈'],
    ],
    facts: [
      ['Format', 'Falling-answer reaction game', '下落答案反应游戏'],
      ['Subjects', 'Mental math and English vocabulary', '口算和英语单词'],
      ['Round length', '60 seconds in timed mode', '计时模式 60 秒'],
      ['Data', 'Scores and mistakes stay in local browser storage', '成绩和错题保存在本地浏览器'],
    ],
    faq: [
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
      {
        question: 'Can children play it offline?',
        answerEn: 'The game is a client-side browser app with a local word bank. After the page and assets are available, rounds do not depend on an external question service.',
        answerZh: '它是纯前端浏览器游戏，词库在本地。页面和资源加载后，出题不依赖外部题库服务。',
      },
    ],
  },
  {
    slug: 'flappy',
    name: 'Flappy FPV',
    zhName: '',
    category: 'arcade',
    categoryLabel: 'Arcade · 街机',
    playPath: '/flappy/',
    detailPath: '/games/flappy/',
    image: `${siteUrl}/flappy/og.png`,
    genre: ['Arcade', 'Endless runner'],
    summaryEn: 'A first-person 3D Flappy Bird game built with Three.js. Fly straight into the pipe gaps, flap at the right moment, and chase the best score stored on this device.',
    summaryZh: '用 Three.js 做的第一人称 3D Flappy Bird。正对管道缺口飞行，抓住时机拍翅，刷新保存在本机的最好成绩。',
    premiseEn: 'The familiar pipe-dodging rule is moved behind the bird. Depth, speed, and the center of the next gap matter more than side-view timing memory.',
    premiseZh: '熟悉的躲管道规则被放到鸟的视角后面。深度、速度和下一个缺口的中心，比侧视视角里的节奏记忆更重要。',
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
        en: 'Use the mode control to switch between fixed and shifting camera views.',
        zh: '用模式按钮在固定视角和变化视角之间切换。',
      },
      {
        en: 'A new best can be shared as an image; the score itself stays on the device.',
        zh: '刷新纪录后可以分享图片，成绩本身保存在设备上。',
      },
    ],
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
        question: 'What are the controls?',
        answerEn: 'Click, tap, or press Space to flap. The same input starts a run and continues after a crash.',
        answerZh: '点击、点按或按空格拍翅。开始一局和撞墙后继续也用同一个输入。',
      },
      {
        question: 'Where is the best score stored?',
        answerEn: 'The best score is stored locally on the device in browser storage, with an in-memory fallback if storage is blocked.',
        answerZh: '最好成绩保存在设备浏览器存储里；如果存储被禁用，则在本次页面会话内临时保存。',
      },
      {
        question: 'Is there a Chinese version?',
        answerEn: 'Yes. The game has English and Chinese interface text, and the Chinese route is /flappy/zh/.',
        answerZh: '有。游戏界面支持英文和中文，中文路径是 /flappy/zh/。',
      },
    ],
  },
  {
    slug: 'holopinch',
    name: 'HoloPinch',
    zhName: '',
    category: 'ar',
    categoryLabel: 'AR',
    playPath: '/holopinch/',
    detailPath: '/games/holopinch/',
    image: `${siteUrl}/holopinch/og.png`,
    genre: ['AR sandbox', 'Browser toy'],
    summaryEn: 'A browser AR hologram sandbox. Pinch one or both hands in front of the camera and a live mesh locks between your fingers.',
    summaryZh: '浏览器里的 AR 全息沙盒。对着摄像头捏合一只手或双手，实时网格会固定在手指之间。',
    premiseEn: 'HoloPinch uses MediaPipe HandLandmarker, WebGL, and three.js in a plain browser tab. One continuous flatness value drives the object from an opaque foil card toward a translucent crystal bar.',
    premiseZh: 'HoloPinch 在普通浏览器标签页里使用 MediaPipe HandLandmarker、WebGL 和 three.js。一个连续的扁平度参数驱动物体从不透明金属薄片过渡到半透明晶体条。',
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

const displayName = (game) => game.zhName ? `${game.name} · ${game.zhName}` : game.name;
const absolute = (pathName) => `${siteUrl}${pathName}`;

const escapeHtml = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;');

const jsonLd = (value) => JSON.stringify(value, null, 2).replaceAll('<', '\\u003c');

const css = `
:root {
  color-scheme: dark;
  --ink: #0c111d;
  --ink-2: #151c2a;
  --paper: #f4eddc;
  --muted: #b8c0cc;
  --line: #344052;
  --amber: #f2b84b;
  --cyan: #74d6c9;
  --black: #05070c;
}
* { box-sizing: border-box; }
html { background: var(--ink); scroll-behavior: smooth; }
body {
  margin: 0;
  background:
    linear-gradient(90deg, rgba(244,237,220,0.035) 1px, transparent 1px) 0 0 / 72px 72px,
    var(--ink);
  color: var(--paper);
  font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans SC", sans-serif;
  line-height: 1.58;
}
a { color: inherit; }
.skip {
  position: absolute;
  left: 1rem;
  top: -4rem;
  z-index: 20;
  background: var(--amber);
  color: var(--black);
  padding: .65rem .9rem;
  font-weight: 800;
  text-decoration: none;
}
.skip:focus { top: 1rem; }
.site-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 1rem clamp(1rem, 4vw, 3rem);
  border-bottom: 1px solid var(--line);
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: .7rem;
  text-decoration: none;
  font-weight: 900;
  letter-spacing: .02em;
}
.brand img { width: 2.15rem; height: 2.15rem; border-radius: .55rem; }
.brand small { color: var(--muted); font-weight: 700; }
.header-nav { display: flex; gap: 1rem; color: var(--muted); font-size: .92rem; font-weight: 700; }
.header-nav a { text-decoration: none; }
.header-nav a:hover { color: var(--amber); }
main { width: min(1180px, calc(100% - 2rem)); margin: 0 auto; }
.hero {
  display: grid;
  grid-template-columns: minmax(4rem, .28fr) minmax(0, 1.5fr) minmax(16rem, .65fr);
  gap: clamp(1rem, 4vw, 3rem);
  padding: clamp(2.5rem, 7vw, 6rem) 0 clamp(2rem, 5vw, 4rem);
  border-bottom: 1px solid var(--line);
}
.hero-mark {
  border-left: .45rem solid var(--amber);
  color: var(--cyan);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: .82rem;
  font-weight: 800;
  line-height: 1.4;
  padding-left: .75rem;
  text-transform: uppercase;
  writing-mode: vertical-rl;
}
.kicker {
  color: var(--cyan);
  font-size: .78rem;
  font-weight: 900;
  letter-spacing: .16em;
  margin: 0 0 .8rem;
  text-transform: uppercase;
}
h1, h2, h3, p { overflow-wrap: anywhere; }
h1 {
  font-family: ui-serif, Georgia, "Noto Serif SC", serif;
  font-size: clamp(2.65rem, 7.4vw, 6.6rem);
  letter-spacing: -.055em;
  line-height: .93;
  text-wrap: balance;
  margin: 0;
  max-width: 10ch;
}
h1 .zh-title, .detail-title h1 span {
  color: var(--amber);
  display: block;
  font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans SC", sans-serif;
  font-size: .44em;
  letter-spacing: .02em;
  margin-top: .65rem;
}
.lede {
  color: var(--paper);
  font-size: clamp(1.08rem, 2vw, 1.35rem);
  line-height: 1.5;
  margin: 1.5rem 0 0;
  max-width: 43rem;
}
.lede.zh { color: var(--muted); font-size: clamp(1rem, 1.5vw, 1.12rem); margin-top: .65rem; }
.hero-note {
  align-self: end;
  background: var(--paper);
  color: var(--black);
  padding: 1.1rem;
  box-shadow: .55rem .55rem 0 var(--cyan);
}
.hero-note dt, .fact-list dt {
  color: #5b4930;
  font-size: .72rem;
  font-weight: 900;
  letter-spacing: .12em;
  text-transform: uppercase;
}
.hero-note dd, .fact-list dd { margin: .1rem 0 .8rem; font-weight: 800; }
.hero-note dd:last-child, .fact-list dd:last-child { margin-bottom: 0; }
.filters {
  align-items: center;
  border-bottom: 1px solid var(--line);
  display: flex;
  flex-wrap: wrap;
  gap: .55rem;
  padding: 1rem 0;
}
.filters strong { color: var(--muted); font-size: .82rem; margin-right: .35rem; }
.filter-button {
  appearance: none;
  background: transparent;
  border: 1px solid var(--line);
  border-radius: 999px;
  color: var(--paper);
  cursor: pointer;
  font: inherit;
  font-size: .88rem;
  font-weight: 800;
  padding: .42rem .78rem;
}
.filter-button:hover, .filter-button[aria-pressed="true"] {
  background: var(--amber);
  border-color: var(--amber);
  color: var(--black);
}
.game-index { padding: 1.25rem 0 3rem; }
.game-card {
  border-bottom: 1px solid var(--line);
  display: grid;
  grid-template-columns: 4.4rem minmax(0, 1fr) auto;
  gap: clamp(1rem, 3vw, 2rem);
  padding: clamp(1.35rem, 4vw, 2.2rem) 0;
}
.game-card[hidden] { display: none; }
.game-number {
  color: transparent;
  font-family: ui-serif, Georgia, serif;
  font-size: clamp(2.4rem, 5vw, 4.4rem);
  font-weight: 900;
  line-height: .9;
  -webkit-text-stroke: 1px var(--cyan);
}
.game-card h2 {
  font-size: clamp(1.55rem, 3.4vw, 2.7rem);
  letter-spacing: -.035em;
  line-height: 1.05;
  margin: .15rem 0 .7rem;
}
.game-card h2 span { color: var(--amber); font-size: .58em; letter-spacing: 0; margin-left: .35em; }
.category-label {
  color: var(--cyan);
  font-size: .74rem;
  font-weight: 900;
  letter-spacing: .13em;
  margin: 0;
  text-transform: uppercase;
}
.card-copy p { margin: 0; max-width: 50rem; }
.card-copy .zh { color: var(--muted); margin-top: .45rem; }
.mini-mechanics {
  color: var(--muted);
  display: flex;
  flex-wrap: wrap;
  gap: .4rem;
  list-style: none;
  margin: .9rem 0 0;
  padding: 0;
}
.mini-mechanics li {
  border: 1px solid var(--line);
  border-radius: 999px;
  font-size: .78rem;
  font-weight: 700;
  padding: .25rem .55rem;
}
.card-actions {
  align-items: flex-end;
  display: flex;
  flex-direction: column;
  gap: .6rem;
  justify-content: center;
  min-width: 9.5rem;
}
.button {
  border: 1px solid var(--paper);
  color: var(--paper);
  display: inline-flex;
  font-weight: 900;
  justify-content: center;
  min-width: 8.8rem;
  padding: .68rem .9rem;
  text-decoration: none;
}
.button.primary {
  background: var(--amber);
  border-color: var(--amber);
  color: var(--black);
}
.button:hover { border-color: var(--cyan); transform: translateY(-1px); }
.site-footer {
  border-top: 1px solid var(--line);
  color: var(--muted);
  display: flex;
  flex-wrap: wrap;
  gap: .7rem 1.4rem;
  justify-content: space-between;
  padding: 1.4rem clamp(1rem, 4vw, 3rem) 2rem;
  font-size: .9rem;
}
.site-footer a { color: var(--paper); }
.breadcrumbs {
  color: var(--muted);
  display: flex;
  flex-wrap: wrap;
  gap: .5rem;
  padding: 1.4rem 0 0;
  font-size: .9rem;
}
.breadcrumbs a { color: var(--cyan); text-decoration: none; }
.detail-hero {
  border-bottom: 1px solid var(--line);
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(16rem, 22rem);
  gap: clamp(1.5rem, 4vw, 4rem);
  padding: clamp(2rem, 6vw, 5rem) 0;
}
.detail-title h1 { max-width: 12ch; }
.detail-actions { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 1.6rem; }
.fact-list {
  background: var(--paper);
  color: var(--black);
  margin: 0;
  padding: 1.2rem;
  box-shadow: .55rem .55rem 0 var(--cyan);
}
.content-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(15rem, 19rem);
  gap: clamp(1.5rem, 4vw, 3.5rem);
  padding: 2rem 0 3rem;
}
.content-section { border-bottom: 1px solid var(--line); padding: 0 0 1.8rem; margin-bottom: 1.8rem; }
.content-section h2, .faq h2, .related h2 {
  font-family: ui-serif, Georgia, "Noto Serif SC", serif;
  font-size: clamp(1.45rem, 3vw, 2.1rem);
  letter-spacing: -.025em;
  margin: 0 0 .9rem;
}
.content-section p { margin: 0 0 .7rem; max-width: 48rem; }
.content-section .zh, .faq .zh { color: var(--muted); }
.mechanic-list { list-style: none; margin: 0; padding: 0; }
.mechanic-list li {
  border-left: .28rem solid var(--amber);
  margin: 0 0 .85rem;
  padding: .15rem 0 .15rem .85rem;
}
.mechanic-list strong { display: block; }
.mechanic-list span { color: var(--muted); display: block; margin-top: .15rem; }
.controls-table {
  border-collapse: collapse;
  width: 100%;
}
.controls-table th, .controls-table td {
  border-bottom: 1px solid var(--line);
  padding: .72rem .5rem;
  text-align: left;
  vertical-align: top;
}
.controls-table th {
  color: var(--cyan);
  font-size: .74rem;
  letter-spacing: .12em;
  text-transform: uppercase;
}
.controls-table td:first-child { color: var(--amber); font-weight: 900; white-space: nowrap; }
.controls-table .zh { color: var(--muted); display: block; font-size: .92em; margin-top: .1rem; }
.related {
  align-self: start;
  border: 1px solid var(--line);
  padding: 1rem;
  position: sticky;
  top: 1rem;
}
.related ul { list-style: none; margin: 0; padding: 0; }
.related li + li { border-top: 1px solid var(--line); }
.related a {
  display: block;
  font-weight: 900;
  padding: .75rem 0;
  text-decoration: none;
}
.related a span { color: var(--muted); display: block; font-size: .82rem; font-weight: 700; margin-top: .1rem; }
.related a:hover { color: var(--amber); }
.faq { padding: 0 0 3rem; }
.faq-item {
  border-top: 1px solid var(--line);
  display: grid;
  grid-template-columns: minmax(12rem, .7fr) minmax(0, 1.3fr);
  gap: 1.4rem;
  padding: 1.2rem 0;
}
.faq-item h3 { font-size: 1.05rem; margin: 0; }
.faq-item p { margin: 0 0 .45rem; }
.not-found-box {
  border: 1px solid var(--line);
  margin: clamp(3rem, 10vw, 7rem) auto;
  max-width: 46rem;
  padding: clamp(1.5rem, 5vw, 3rem);
}
.not-found-box h1 { font-size: clamp(3rem, 8vw, 6rem); }
@media (max-width: 820px) {
  .hero, .detail-hero, .content-grid { grid-template-columns: 1fr; }
  .hero-mark { writing-mode: horizontal-tb; border-left: 0; border-bottom: .35rem solid var(--amber); padding: 0 0 .45rem; width: max-content; }
  .game-card { grid-template-columns: 1fr; }
  .game-number { font-size: 2.2rem; }
  .card-actions { align-items: stretch; flex-direction: row; flex-wrap: wrap; }
  .button { flex: 1 1 9rem; }
  .related { position: static; }
  .faq-item { grid-template-columns: 1fr; gap: .45rem; }
}
@media (max-width: 560px) {
  .site-header { align-items: flex-start; flex-direction: column; }
  main { width: min(100% - 1.1rem, 1180px); }
  h1 { font-size: clamp(2.35rem, 15vw, 4.2rem); }
  .controls-table th:nth-child(2), .controls-table td:nth-child(2) { padding-left: .2rem; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .button, .button:hover { transition: none; transform: none; box-shadow: none; }
}
`;

function head({ title, description, canonical, image, schema }) {
  return `<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <meta name="theme-color" content="#0c111d" />
  <link rel="canonical" href="${escapeHtml(canonical)}" />
  <link rel="icon" href="/brain-rush-icon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/brain-rush-icon.svg" />
  <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="BrainRush Arcade" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${escapeHtml(canonical)}" />
  <meta property="og:image" content="${escapeHtml(image)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${escapeHtml(image)}" />
  <script type="application/ld+json">${jsonLd(schema)}</script>
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-TXVLTJJ878"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-TXVLTJJ878');
  </script>
  <style>${css}</style>
</head>`;
}

function siteHeader() {
  return `<a class="skip" href="#main">Skip to games / 跳到游戏列表</a>
<header class="site-header">
  <a class="brand" href="/" aria-label="BrainRush Arcade home">
    <img src="/brain-rush-icon.svg" alt="" width="34" height="34" />
    <span>BrainRush Arcade <small>游戏亭</small></span>
  </a>
  <nav class="header-nav" aria-label="Site navigation">
    <a href="/#games">Games 游戏</a>
    <a href="/llms.txt">llms.txt</a>
  </nav>
</header>`;
}

function siteFooter() {
  return `<footer class="site-footer">
  <span>BrainRush Arcade by <a href="https://lizliz.xyz/">Liz</a></span>
  <span>Static HTML. Games run in the browser. 静态页面，浏览器即玩。</span>
</footer>`;
}

function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: 'BrainRush Arcade',
    url: `${siteUrl}/`,
    logo: `${siteUrl}/brain-rush-icon.svg`,
    sameAs: ['https://lizliz.xyz/'],
  };
}

function homeSchema() {
  const itemListId = `${siteUrl}/#game-list`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationSchema(),
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'BrainRush Arcade',
        alternateName: ['BrainRush 游戏亭', 'Brain Rush Arcade'],
        url: `${siteUrl}/`,
        inLanguage: ['en', 'zh-CN'],
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'CollectionPage',
        '@id': `${siteUrl}/#collection`,
        name: 'BrainRush Arcade',
        description: 'A bilingual index of five free browser games by Liz: puzzle, arcade, study, and AR games.',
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
          name: displayName(game),
          url: absolute(game.detailPath),
          item: {
            '@type': 'VideoGame',
            name: displayName(game),
            url: absolute(game.playPath),
            image: game.image,
            genre: game.genre,
            gamePlatform: 'Web Browser',
            applicationCategory: 'Game',
            isAccessibleForFree: true,
          },
        })),
      },
    ],
  };
}

function homePage() {
  const title = 'BrainRush Arcade · Five browser games by Liz';
  const description = 'Play five free browser games by Liz: Afterbell, Rewire City, Brain Rush, Flappy FPV, and HoloPinch. Puzzle, arcade, study, and browser AR games with bilingual guides.';
  const cards = games.map((game, index) => {
    const mechanics = game.mechanics.slice(0, 2).map((item) => `<li>${escapeHtml(item.en)}</li>`).join('');
    return `<article class="game-card" data-category="${game.category}">
  <div class="game-number" aria-hidden="true">${String(index + 1).padStart(2, '0')}</div>
  <div class="card-copy">
    <p class="category-label">${escapeHtml(game.categoryLabel)}</p>
    <h2>${escapeHtml(game.name)}${game.zhName ? ` <span lang="zh-CN">${escapeHtml(game.zhName)}</span>` : ''}</h2>
    <p>${escapeHtml(game.summaryEn)}</p>
    <p class="zh" lang="zh-CN">${escapeHtml(game.summaryZh)}</p>
    <ul class="mini-mechanics" aria-label="Core mechanics">${mechanics}</ul>
  </div>
  <div class="card-actions">
    <a class="button primary" href="${game.playPath}">Play Now → ${game.playPath}</a>
    <a class="button" href="${game.detailPath}">Guide 指南</a>
  </div>
</article>`;
  }).join('\n');

  return `<!doctype html>
<html lang="en">
${head({ title, description, canonical: `${siteUrl}/`, image: `${siteUrl}/brain-rush-social.png`, schema: homeSchema() })}
<body>
${siteHeader()}
<main id="main">
  <section class="hero" aria-labelledby="hub-title">
    <div class="hero-mark" aria-hidden="true">05 games · one arcade</div>
    <div>
      <h1 id="hub-title">Small games, real mechanics. <span class="zh-title" lang="zh-CN">五个浏览器小游戏。</span></h1>
      <p class="lede">Five free browser games by Liz, collected in one place: night-campus science puzzles, a flooded subway circuit puzzle, a 60-second study reaction game, first-person Flappy, and a hand-tracked AR hologram.</p>
      <p class="lede zh" lang="zh-CN">这里收录 Liz 做的五个免费浏览器游戏：夜校科学解谜、淹没地铁电路谜题、60 秒学习反应游戏、第一人称 Flappy，以及手部追踪 AR 全息沙盒。</p>
    </div>
    <aside class="hero-note" aria-label="Arcade facts">
      <dl>
        <div><dt>Format</dt><dd>Browser games 浏览器游戏</dd></div>
        <div><dt>Cost</dt><dd>Free 免费</dd></div>
        <div><dt>Languages</dt><dd>English + 中文</dd></div>
      </dl>
    </aside>
  </section>

  <section class="filters" aria-label="Filter games by category">
    <strong>Filter 分类</strong>
    ${categories.map((category, index) => `<button class="filter-button" type="button" data-filter="${category.id}" aria-pressed="${index === 0 ? 'true' : 'false'}">${escapeHtml(category.label)}</button>`).join('\n    ')}
  </section>

  <section id="games" class="game-index" aria-label="All games">
    ${cards}
  </section>
</main>
${siteFooter()}
<script>
(() => {
  const buttons = Array.from(document.querySelectorAll('[data-filter]'));
  const cards = Array.from(document.querySelectorAll('.game-card[data-category]'));
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
      for (const card of cards) {
        card.hidden = filter !== 'all' && card.dataset.category !== filter;
      }
    });
  }
})();
</script>
</body>
</html>
`;
}

function videoGameSchema(game) {
  return {
    '@type': 'VideoGame',
    '@id': `${absolute(game.detailPath)}#game`,
    name: displayName(game),
    alternateName: game.zhName || undefined,
    description: game.summaryEn,
    url: absolute(game.playPath),
    mainEntityOfPage: absolute(game.detailPath),
    image: game.image,
    genre: game.genre,
    playMode: 'SinglePlayer',
    gamePlatform: 'Web Browser',
    applicationCategory: 'Game',
    operatingSystem: 'Any',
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
      price: '0',
      priceCurrency: 'USD',
    },
  };
}

function detailSchema(game) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationSchema(),
      videoGameSchema(game),
      {
        '@type': 'FAQPage',
        '@id': `${absolute(game.detailPath)}#faq`,
        mainEntity: game.faq.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: `${item.answerEn} ${item.answerZh}`,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${absolute(game.detailPath)}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'BrainRush Arcade',
            item: `${siteUrl}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: displayName(game),
            item: absolute(game.detailPath),
          },
        ],
      },
    ],
  };
}

function detailPage(game) {
  const name = displayName(game);
  const title = `${name} · Play guide and controls | BrainRush Arcade`;
  const description = `${game.summaryEn} ${game.summaryZh}`;
  const related = games.filter((candidate) => candidate.slug !== game.slug).map((candidate) => `<li><a href="${candidate.detailPath}">${escapeHtml(displayName(candidate))}<span>${escapeHtml(candidate.categoryLabel)}</span></a></li>`).join('\n        ');

  return `<!doctype html>
<html lang="en">
${head({ title, description, canonical: absolute(game.detailPath), image: game.image, schema: detailSchema(game) })}
<body>
${siteHeader()}
<main id="main">
  <nav class="breadcrumbs" aria-label="Breadcrumb">
    <a href="/">BrainRush Arcade</a>
    <span aria-hidden="true">/</span>
    <span>${escapeHtml(name)}</span>
  </nav>

  <section class="detail-hero" aria-labelledby="game-title">
    <div class="detail-title">
      <h1 id="game-title">${escapeHtml(game.name)}${game.zhName ? ` <span lang="zh-CN">${escapeHtml(game.zhName)}</span>` : ''}</h1>
      <p class="lede">${escapeHtml(game.summaryEn)}</p>
      <p class="lede zh" lang="zh-CN">${escapeHtml(game.summaryZh)}</p>
      <div class="detail-actions">
        <a class="button primary" href="${game.playPath}">Play Now → ${game.playPath}</a>
        <a class="button" href="/">All Games 全部游戏</a>
      </div>
    </div>
    <dl class="fact-list">
      ${game.facts.map(([term, en, zh]) => `<div><dt>${escapeHtml(term)}</dt><dd>${escapeHtml(en)}<br><span lang="zh-CN">${escapeHtml(zh)}</span></dd></div>`).join('\n      ')}
    </dl>
  </section>

  <div class="content-grid">
    <div>
      <section class="content-section" aria-labelledby="premise-title">
        <h2 id="premise-title">Premise 玩法背景</h2>
        <p>${escapeHtml(game.premiseEn)}</p>
        <p class="zh" lang="zh-CN">${escapeHtml(game.premiseZh)}</p>
      </section>

      <section class="content-section" aria-labelledby="mechanics-title">
        <h2 id="mechanics-title">Core mechanics 核心机制</h2>
        <ul class="mechanic-list">
          ${game.mechanics.map((item) => `<li><strong>${escapeHtml(item.en)}</strong><span lang="zh-CN">${escapeHtml(item.zh)}</span></li>`).join('\n          ')}
        </ul>
      </section>

      <section class="content-section" aria-labelledby="controls-title">
        <h2 id="controls-title">Controls 操作</h2>
        <table class="controls-table">
          <thead><tr><th>Input 输入</th><th>Action 作用</th></tr></thead>
          <tbody>
            ${game.controls.map(([input, en, zh]) => `<tr><td>${escapeHtml(input)}</td><td>${escapeHtml(en)}<span class="zh" lang="zh-CN">${escapeHtml(zh)}</span></td></tr>`).join('\n            ')}
          </tbody>
        </table>
      </section>
    </div>

    <aside class="related" aria-labelledby="related-title">
      <h2 id="related-title">Other games 其他游戏</h2>
      <ul>
        ${related}
      </ul>
    </aside>
  </div>

  <section class="faq" aria-labelledby="faq-title">
    <h2 id="faq-title">FAQ 常见问题</h2>
    ${game.faq.map((item) => `<div class="faq-item">
      <h3>${escapeHtml(item.question)}</h3>
      <div><p>${escapeHtml(item.answerEn)}</p><p class="zh" lang="zh-CN">${escapeHtml(item.answerZh)}</p></div>
    </div>`).join('\n    ')}
  </section>
</main>
${siteFooter()}
</body>
</html>
`;
}

function notFoundPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Page not found · BrainRush Arcade',
    url: `${siteUrl}/404.html`,
    isPartOf: { '@id': `${siteUrl}/#website` },
  };
  return `<!doctype html>
<html lang="en">
${head({
    title: 'Page not found · BrainRush Arcade',
    description: 'The requested BrainRush Arcade page does not exist. Return to the arcade index.',
    canonical: `${siteUrl}/404.html`,
    image: `${siteUrl}/brain-rush-social.png`,
    schema,
  })}
<body>
${siteHeader()}
<main id="main">
  <section class="not-found-box">
    <p class="kicker">404</p>
    <h1>Page not found. <span class="zh-title" lang="zh-CN">页面不存在。</span></h1>
    <p class="lede">This address is outside the arcade route map. The game index is at the home page.</p>
    <p class="lede zh" lang="zh-CN">这个地址不在游戏亭的路线图里。回首页可以看到全部游戏。</p>
    <div class="detail-actions"><a class="button primary" href="/">Back to BrainRush Arcade 返回首页</a></div>
  </section>
</main>
${siteFooter()}
</body>
</html>
`;
}

function sitemapXml() {
  const urls = [
    '/',
    ...games.map((game) => game.detailPath),
    ...games.map((game) => game.playPath),
    '/flappy/zh/',
    '/holopinch/zh/',
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${absolute(url)}</loc><lastmod>${buildDate}</lastmod></url>`).join('\n')}
</urlset>
`;
}

function robotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
}

function llmsTxt() {
  const entries = games.map((game) => `### ${displayName(game)}

- Play: ${absolute(game.playPath)}
- Guide: ${absolute(game.detailPath)}
- Category: ${game.categoryLabel}
- Premise: ${game.summaryEn}
- 中文简介: ${game.summaryZh}
- Controls: ${game.controls.map(([input, action]) => `${input} = ${action}`).join('; ')}
`).join('\n');

  return `# BrainRush Arcade

> BrainRush Arcade is Liz's collection of five free browser games at ${siteUrl}/. The hub and game guides are static bilingual HTML. Playable games are served under subpaths of brainrush.run.

## Canonical directory

- Arcade hub: ${siteUrl}/
- Sitemap: ${siteUrl}/sitemap.xml
- Robots: ${siteUrl}/robots.txt

## Games

${entries}
## Contact and provenance

BrainRush Arcade is published by Liz. Portfolio and maker site: https://lizliz.xyz/
`;
}

async function copyPublicAssets() {
  await mkdir(rushDistDir, { recursive: true });
  const rushAssets = [
    'brain-rush-icon.svg',
    'brain-rush-social.png',
    'brain-rush-social.svg',
    'pep-words-logo.svg',
    'wechat-qr.png',
  ];
  const rootAssets = [
    'brain-rush-icon.svg',
    'brain-rush-social.png',
    'brain-rush-social.svg',
  ];

  for (const file of rushAssets) {
    await copyFile(path.join(root, 'public', file), path.join(rushDistDir, file));
  }
  for (const file of rootAssets) {
    await copyFile(path.join(root, 'public', file), path.join(distDir, file));
  }
}

async function main() {
  await mkdir(distDir, { recursive: true });
  await copyPublicAssets();

  await writeFile(path.join(distDir, 'index.html'), homePage());
  for (const game of games) {
    const dir = path.join(distDir, 'games', game.slug);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, 'index.html'), detailPage(game));
  }
  await writeFile(path.join(distDir, '404.html'), notFoundPage());
  await writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml());
  await writeFile(path.join(distDir, 'robots.txt'), robotsTxt());
  await writeFile(path.join(distDir, 'llms.txt'), llmsTxt());

  console.log(`Built BrainRush Arcade static SEO/GEO pages for ${games.length} games.`);
}

await main();
