import type { GameSlug } from './game-facts.ts';

export interface BilingualLine {
  en: string;
  zh: string;
}

export interface FaqItem {
  question: string;
  answerEn: string;
  answerZh: string;
}

export interface GameContent {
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


export const gameContent: Record<GameSlug, GameContent> = {
  "flappy": {
    "h1En": "Flappy FPV — First-Person 3D Flappy Bird Browser Game",
    "h1Zh": "",
    "summaryEn": "A first-person 3D Flappy Bird game built with Three.js. Fly straight into the pipe gaps, tap or press Space to flap, and chase the best score stored locally on your device.",
    "summaryZh": "用 Three.js 做的第一人称 3D Flappy Bird。正对管道缺口飞行，抓住时机拍翅，刷新保存在本机的最好成绩。",
    "premiseEn": "The familiar pipe-dodging rule is moved behind the bird. Depth, speed, and the center of the next gap matter more than side-view timing memory. Because it runs as a free, ad-free browser game, it works on Chromebooks, school laptops, desktops, and phones with zero install or login.",
    "premiseZh": "熟悉的躲管道规则被放到鸟的视角后面。深度、速度和下一个缺口的中心，比侧视视角里的节奏记忆更重要。游戏免费、免下载、免登录，打开浏览器就能玩。",
    "mechanics": [
      {
        "en": "Tap, click, or press Space to flap and hold a clean line through each pipe gap.",
        "zh": "点按、点击或按空格拍翅，对准每个管道缺口飞过去。"
      },
      {
        "en": "Score one point per cleared pipe and compare each run against your local best.",
        "zh": "每穿过一个管道得一分，并和本机最好成绩比较。"
      },
      {
        "en": "Switch between fixed first-person and shifting camera modes with the mode control.",
        "zh": "用模式按钮在固定第一人称和变化视角之间切换。"
      },
      {
        "en": "Share a new best as an image while keeping your score stored locally on the device.",
        "zh": "刷新纪录后可以分享图片，成绩本身保存在设备上。"
      }
    ],
    "tips": [
      {
        "en": "Aim for the center of the next gap rather than the nearest pipe edge. In first person, early small corrections beat late big ones.",
        "zh": "瞄准下一个缺口的中心，而不是最近管道的边缘。第一人称里，提早小幅修正比临近大幅修正更安全。"
      },
      {
        "en": "Keep a steady tap rhythm. Panic flapping puts the bird high right when the next gap drops low.",
        "zh": "保持稳定点击节奏。慌张连点常常会在下一个缺口偏低时把鸟送得太高。"
      },
      {
        "en": "Try the shifting camera only after the fixed first-person line feels natural; it changes depth cues.",
        "zh": "先熟悉固定第一人称路线，再尝试变化视角；它会改变深度线索。"
      }
    ],
    "devNoteEn": "The point of Flappy FPV is a perspective twist, not feature bloat. One button, one score, one local best — the first-person camera makes the old rule feel new again.",
    "devNoteZh": "Flappy FPV 的重点是视角变化，而不是堆功能。一个按键、一个分数、一个本机纪录；第一人称镜头让老规则重新变得新鲜。",
    "controls": [
      [
        "Space",
        "Flap",
        "拍翅"
      ],
      [
        "Mouse click",
        "Flap",
        "拍翅"
      ],
      [
        "Touch tap",
        "Flap",
        "拍翅"
      ],
      [
        "Mode button",
        "Cycle camera modes",
        "切换视角模式"
      ],
      [
        "Language button",
        "Switch English and Chinese interface text",
        "切换英文和中文界面"
      ]
    ],
    "facts": [
      [
        "Format",
        "First-person 3D arcade game",
        "第一人称 3D 街机游戏"
      ],
      [
        "Renderer",
        "Three.js WebGL",
        "Three.js WebGL"
      ],
      [
        "Scores",
        "Local best on this device",
        "本机最好成绩"
      ],
      [
        "Languages",
        "English and Chinese",
        "英文和中文"
      ]
    ],
    "faq": [
      {
        "question": "How is Flappy FPV different from classic Flappy Bird?",
        "answerEn": "It keeps the one-button pipe rule but renders the course in first person with Three.js, so you judge depth and aim through each gap instead of watching from the side.",
        "answerZh": "它保留一键躲管道规则，但用 Three.js 做成第一人称，需要判断深度并瞄准缺口，而不是从侧面观察。"
      },
      {
        "question": "What are the controls?",
        "answerEn": "Click, tap, or press Space to flap. The same input starts a run and restarts after a crash.",
        "answerZh": "点击、点按或按空格拍翅。开始一局和撞墙后继续也用同一个输入。"
      },
      {
        "question": "Where is the best score stored?",
        "answerEn": "The best score stays locally in browser storage on your device, with an in-memory fallback if storage is blocked.",
        "answerZh": "最好成绩保存在当前设备的浏览器存储里；如果存储被禁用，则在本次会话内临时保存。"
      }
    ]
  },
  "afterbell": {
    "h1En": "Afterbell: escape the night campus with school science",
    "h1Zh": "下课铃后：用日常科学逃出夜校",
    "summaryEn": "A night-campus science puzzle adventure. After the evening blackout, a student escapes six pixel-art wings by using light, sound, circuits, and plant growth as tools.",
    "summaryZh": "夜校停电后的科学解谜冒险。穿过六个像素翼区，用手电、铃声、电路和植物生长脱身。",
    "premiseEn": "The campus power cut turns ordinary school science into the way out. Every wing asks you to read the room, move objects, and apply a physical rule at the right moment. It is atmospheric rather than combat-focused: the real skill is noticing what the room already tells you.",
    "premiseZh": "停电后的校园把日常科学变成脱身工具。每个翼区都要先观察房间，再移动物件，在正确时机用上对应的物理或生物规律。它有夜晚气氛，但重点不是战斗，而是读懂房间已经给出的线索。",
    "mechanics": [
      {
        "en": "Angle flashlight beams with mirrors to reveal routes and hidden threats.",
        "zh": "调整镜面，让手电光束照出道路和藏在暗处的威胁。"
      },
      {
        "en": "Ring or place the brass bell to pull sound-sensitive spirits away.",
        "zh": "敲响或摆放铜铃，把循声而来的鬼怪引开。"
      },
      {
        "en": "Bridge live circuits with metal and wet roots; dry wood blocks the charge.",
        "zh": "用金属和湿根接通带电电路，干木头会阻断电流。"
      },
      {
        "en": "Combine water and light in the greenhouse to grow vines into a traversable path.",
        "zh": "在温室里配合浇水和光照，让藤蔓长成通路。"
      }
    ],
    "tips": [
      {
        "en": "Walk the room once before moving anything and note doors, reflective surfaces, terminals, and sound-reactive props.",
        "zh": "移动物件前先绕房间走一圈，记住门、反光面、接线端和会对声音反应的东西。"
      },
      {
        "en": "Place the bell where a spirit travels away from your exit route rather than ringing it on the spot.",
        "zh": "铜铃最好放在能把鬼怪引离自己路线的位置，而不是随手敲。"
      },
      {
        "en": "When a circuit almost closes, check the material chain: metal and wet roots conduct, dry wood interrupts.",
        "zh": "电路差一点接通时，先检查材料链：金属和湿根导电，干木头会中断。"
      }
    ],
    "devNoteEn": "Afterbell is built around a school-science fantasy: each single rule is easy to grasp, and combining them gives every wing its own rhythm.",
    "devNoteZh": "Afterbell 的核心是“学校科学也能救命”的幻想：单条规则都容易懂，组合起来让每个翼区都有不同手感。",
    "controls": [
      [
        "WASD / Arrow keys",
        "Move",
        "移动"
      ],
      [
        "J / Z / E",
        "Use or inspect the contextual object",
        "使用或查看面前的场景物件"
      ],
      [
        "Space / K / X",
        "Tap, ring, or trigger quick action",
        "点按、摇铃或触发快捷动作"
      ],
      [
        "L / C / F",
        "Toggle the flashlight",
        "开关手电"
      ],
      [
        "Mouse",
        "Click floor to walk; move pointer to aim",
        "点击地面走过去；移动鼠标瞄准"
      ],
      [
        "Touch",
        "Left-thumb drag moves; tap aims; right buttons act and toggle light",
        "左手拖动移动；点按瞄准；右侧大按钮动作和开关手电"
      ]
    ],
    "facts": [
      [
        "Format",
        "2D pixel puzzle adventure",
        "2D 像素解谜冒险"
      ],
      [
        "Structure",
        "Six night-campus wings",
        "六个夜校翼区"
      ],
      [
        "Players",
        "Single player",
        "单人"
      ],
      [
        "Languages",
        "English and Chinese",
        "英文和中文"
      ]
    ],
    "faq": [
      {
        "question": "Is Afterbell a horror game?",
        "answerEn": "It has an eerie night-campus atmosphere, but play focuses on reading puzzle rooms and applying science tools rather than combat.",
        "answerZh": "它有夜晚校园的诡异气氛，但玩法重点是观察谜题房间并使用科学工具，不是战斗。"
      },
      {
        "question": "What are the main puzzle systems?",
        "answerEn": "Angled flashlight beams, a brass bell that lures sound-sensitive spirits, conductive and insulating materials, and greenhouse vines that respond to water and light.",
        "answerZh": "主要系统包括可调角度的手电光束、吸引循声鬼怪的铜铃、导电与绝缘材料，以及响应水分和光照的温室藤蔓。"
      },
      {
        "question": "Can I play Afterbell on touch devices?",
        "answerEn": "Yes. Touch play uses a left-thumb drag to move, tap aiming, and large action buttons alongside full keyboard and mouse support.",
        "answerZh": "可以。触屏用左手拖动移动、点按瞄准和右侧大按钮，同时完整支持键盘和鼠标。"
      }
    ]
  },
  "rewire": {
    "h1En": "Rewire City: a flooded-subway physics sokoban puzzle",
    "h1Zh": "重连之城：淹没地铁站里的物理推箱解谜",
    "summaryEn": "A flooded-subway HD-2D physics puzzle. Restore Rivergate B1 by bridging live water with steel, blocking surges with dry wood, and timing the 07:15 train.",
    "summaryZh": "淹没地铁站里的 HD-2D 物理解谜。用钢铁接通带电积水，用干木头挡住冲击，并借助 07:15 列车恢复 Rivergate B1。",
    "premiseEn": "Rivergate Interchange is flooded and its electrical grid is down. This is a spatial physics and sokoban logic game about what conducts, what insulates, what moves, and what the 07:15 train can shear open.",
    "premiseZh": "Rivergate 换乘站被淹，电网中断。这是空间物理加推箱子逻辑：判断什么导电、什么阻断、什么能被推动，以及 07:15 列车能撞开什么。",
    "mechanics": [
      {
        "en": "Push metal crates into shallow water to bridge terminal gaps when the pulse fires.",
        "zh": "把金属箱推进浅水，在脉冲释放时接通端点缺口。"
      },
      {
        "en": "Use dry wood as an insulating blocker; it refuses charge and redirects surges.",
        "zh": "干木头是绝缘阻挡物，不导电，也会改变冲击传播路径。"
      },
      {
        "en": "Place steel on the rail lane so the live 07:15 train transfers momentum into seized doors.",
        "zh": "把钢铁推上轨车道，让行驶中的 07:15 列车把动量传给它，撞开卡死的锈门。"
      },
      {
        "en": "Use rewind freely to test physical hypotheses and iterate quickly.",
        "zh": "把回退当作解谜循环的一部分，随时验证物理猜想并撤销错误推动。"
      }
    ],
    "tips": [
      {
        "en": "Read the rail lane before pushing any crate. A working electrical bridge can still fail if it fouls the train path.",
        "zh": "推箱子前先看铁轨线。电桥接对了，如果挡住列车路线，仍然可能失败。"
      },
      {
        "en": "Wood is a real tool: it shapes surge paths and holds positions you need later.",
        "zh": "木头不是凑数材料，它常用来改变冲击路线或守住之后要用的格子。"
      },
      {
        "en": "If a rusted door looks immovable, think momentum: static pushing and train-driven steel behave completely differently.",
        "zh": "锈门看起来打不开时，想想动量：人力推和列车撞击钢铁结果完全不同。"
      }
    ],
    "devNoteEn": "Rewire City is built around material causality rather than inventory keys. Steel, wood, water, electricity, and the train each have one clear physical rule.",
    "devNoteZh": "Rewire City 的设计核心是材料因果，而不是背包钥匙。钢铁、木头、水、电和列车各自只有一条清楚的物理规律。",
    "controls": [
      [
        "WASD / Arrow keys",
        "Move",
        "移动"
      ],
      [
        "J / Z",
        "Pulse",
        "释放脉冲"
      ],
      [
        "K / X",
        "Nudge",
        "轻推"
      ],
      [
        "L / C",
        "Rewind",
        "回退"
      ],
      [
        "Shift / Space",
        "Roll or dash",
        "翻滚或冲刺"
      ],
      [
        "Mouse / trackpad",
        "Click floor to walk; click a crate to push it",
        "点击地面走过去；点击箱子靠近并推动"
      ],
      [
        "Touch",
        "Left thumb moves; tap floor or crates; right buttons trigger verbs",
        "左手移动；点按地面或箱子；右侧大按钮触发动作"
      ]
    ],
    "facts": [
      [
        "Format",
        "HD-2D physics & sokoban logic puzzle",
        "HD-2D 物理与推箱子逻辑解谜"
      ],
      [
        "Setting",
        "Flooded subway interchange",
        "被淹的地铁换乘站"
      ],
      [
        "Players",
        "Single player",
        "单人"
      ],
      [
        "Languages",
        "English and Chinese",
        "英文和中文"
      ]
    ],
    "faq": [
      {
        "question": "What is the difference between steel and wood?",
        "answerEn": "Steel conducts electricity and carries train momentum into rusted doors. Dry wood blocks cells, refuses charge, and splinters on hard impact.",
        "answerZh": "钢铁导电，也能把列车动量传给锈门。干木头占据格子、不导电，硬撞会先碎裂。"
      },
      {
        "question": "Why does the 07:15 train matter?",
        "answerEn": "When steel sits in the rail lane, the moving train transfers momentum through it to shear open seized rusted doors.",
        "answerZh": "钢铁放上铁轨后，行驶中的列车会把动量传给它，用来撞开卡死的锈门。"
      },
      {
        "question": "Which inputs does Rewire City support?",
        "answerEn": "Keyboard (WASD + J/K/L or arrows + Z/X/C), mouse or trackpad click-to-move, touch controls, and gamepad mappings.",
        "answerZh": "支持键盘（WASD+J/K/L 或方向键+Z/X/C）、鼠标/触控板点击移动、触屏和手柄映射。"
      }
    ]
  },
  "rush": {
    "h1En": "Brain Rush — catch the falling correct answer in math and vocabulary",
    "h1Zh": "速算狂飙：接住落下的正确答案",
    "summaryEn": "Move your catcher to grab the falling correct answer and let the wrong ones drop. Questions come from mental math or English-Chinese vocabulary; 60-second timed modes sit alongside classic lives, daily challenges, and mistake drills.",
    "summaryZh": "移动底部角色接住落下的正确答案，让错误答案掉下去。题目来自口算或英语单词中英互译；60 秒计时模式只是其中一种玩法，还有经典闯关、每日挑战和错题特训。",
    "premiseEn": "Brain Rush turns short arithmetic and vocabulary drills into a falling-answer arcade round. The core loop is moving to catch the right falling answer while dodging wrong ones; math and words are the two subjects, and 60-second timed modes sit beside classic lives-based runs, a date-seeded Daily Challenge, and mistake drills. Play runs in the browser without an account, and progress stays on your device.",
    "premiseZh": "速算狂飙把短时间口算和单词练习变成下落答案的街机回合。核心玩法是移动角色接住落下的正确答案、避开错误答案；学科有口算和英语单词，60 秒计时模式与经典扣命闯关、按本地日期出题的每日挑战、错题特训并列。打开浏览器即可游玩，不需要账号，进度只保存在本机。",
    "mechanics": [
      {
        "en": "Catch the falling correct answer; in classic mode a wrong catch or a missed correct answer costs a life.",
        "zh": "接住落下的正确答案；经典模式下抓错答案或漏接正确答案会扣命。"
      },
      {
        "en": "Tune math drills by operation mix, number range, remainders, and negative numbers; topic filters apply in classic runs while 60-second and daily modes use the standard set.",
        "zh": "数学题可以调题型倾向、数值范围、余数和负数；题型筛选作用于经典闯关，60 秒冲刺和每日挑战使用标准题。"
      },
      {
        "en": "Drill English-Chinese vocabulary in either direction, mixed mode, or meaning questions.",
        "zh": "英语单词可以英译中、中译英、双向混合，也可以练词义题。"
      },
      {
        "en": "Play 60-second timed modes (60-second Sprint and Daily Challenge) with no lives, or switch to Classic where mistakes drain lives by difficulty.",
        "zh": "60 秒计时模式（60 秒冲刺、每日挑战）不扣命、时间到才结算；经典闯关按难度扣命。"
      },
      {
        "en": "Review the local mistake book and 60-second score history after every run.",
        "zh": "每局结束后可以查看本地错题本和 60 秒成绩记录。"
      }
    ],
    "tips": [
      {
        "en": "Keep your eyes near the question row and move once the answer set appears.",
        "zh": "做速度测试时，视线尽量留在题目区域，等答案组出现后再移动。"
      },
      {
        "en": "If multiplication errors dominate, narrow the number range for one round instead of dropping all settings.",
        "zh": "如果乘除错误最多，先把数值范围缩小练一局，不要一次把所有难度都调低。"
      },
      {
        "en": "Use the mistake book as your second round to target what you just missed.",
        "zh": "把错题本当成第二轮，专门练刚刚错过的类型，提升最明显。"
      }
    ],
    "devNoteEn": "Brain Rush was built to remove the friction before practice starts: one tap begins a round, keyboard or finger controls it, and the mistake book is ready with what to review after each run.",
    "devNoteZh": "设计目标不是替代认真练习，而是去掉开始练习前的阻力：点一下就能开局，每局结束后错题复习已经准备好。",
    "controls": [
      [
        "← / → or A / D",
        "Move the catcher left and right",
        "左右移动接球角色"
      ],
      [
        "Pointer drag",
        "Drag horizontally to move",
        "横向拖动移动"
      ],
      [
        "Touch drag",
        "Drag horizontally with one finger",
        "单指横向拖动"
      ],
      [
        "Menu buttons",
        "Choose subject, difficulty, 60-second mode, tuning, avatar, and mistakes",
        "选择科目、难度、计时模式、题目调节、外观和错题"
      ]
    ],
    "facts": [
      [
        "Format",
        "Falling-answer arcade drill",
        "下落答案反应游戏"
      ],
      [
        "Subjects",
        "Mental math & English-Chinese vocabulary",
        "心算数学和英语单词"
      ],
      [
        "Timed mode",
        "60 seconds",
        "计时模式 60 秒"
      ],
      [
        "Storage",
        "Local browser scores & mistake book",
        "成绩和错题保存在本地浏览器"
      ]
    ],
    "faq": [
      {
        "question": "Is Brain Rush a Zetamac alternative?",
        "answerEn": "It can replace a timed arithmetic drill, but Brain Rush is a falling-answer catch game covering both math and vocabulary rather than a quiz page: you move to catch the right answer, and it keeps local score history and configurable operations.",
        "answerZh": "可以当作计时算术练习的一种选择，但速算狂飙是移动接落答案的街机玩法，覆盖口算和单词两类题目，不是网页答题表，并且提供本地成绩记录和题型调节。"
      },
      {
        "question": "Where are scores and mistakes stored?",
        "answerEn": "High scores, 60-second history, mistakes, avatar choices, and drill tuning stay in local browser storage on your device.",
        "answerZh": "最高分、60 秒成绩、错题、角色外观和题目设置都保存在当前设备的浏览器里。"
      },
      {
        "question": "What is the 60-second timed mode?",
        "answerEn": "The 60-second modes (60-second Sprint and Daily Challenge) give you one minute with no lives: the round ends when the clock reaches zero, the minimum drop speed is a little faster than classic Normal, and the score is saved locally for the chosen subject.",
        "answerZh": "60 秒模式（60 秒冲刺、每日挑战）在 60 秒内不限生命，时间归零才结束；最低下落速度比经典普通难度略快，成绩按所选科目保存在本机。"
      }
    ]
  },
  "holopinch": {
    "h1En": "HoloPinch: a browser AR hologram you control with a pinch",
    "h1Zh": "用手势捏合控制的浏览器 AR 全息物体",
    "summaryEn": "A browser AR hologram sandbox. Hold a live 3D holographic form between your hands with MediaPipe hand tracking, or manipulate it directly with mouse and keyboard in no-camera mode.",
    "summaryZh": "浏览器里的 AR 全息沙盒。用摄像头手部追踪把 3D 全息物体捏在双手之间，也可以无摄像头直接用鼠标和键盘操作。",
    "premiseEn": "HoloPinch runs MediaPipe HandLandmarker, WebGL, and Three.js inside a normal browser tab. Five interactive forms respond continuously to hand distance, pinch openness, and spread — with full mouse/keyboard demo controls when no camera is active.",
    "premiseZh": "HoloPinch 在普通浏览器标签页里运行 MediaPipe HandLandmarker、WebGL 和 Three.js。五种交互形态会随着双手距离、捏合开合和展开程度连续变化，没有摄像头也能用鼠标和键盘操作。",
    "mechanics": [
      {
        "en": "Pinch thumb and index finger to lock the 3D hologram between your hands.",
        "zh": "捏合拇指和食指，把全息物体固定在双手之间。"
      },
      {
        "en": "Adjust hand distance and spread to morph continuously across forms and materials.",
        "zh": "改变双手距离和张开程度，在不同形态和材质之间连续变形。"
      },
      {
        "en": "Camera tracking loads on demand only when you enable camera mode.",
        "zh": "摄像头管线只在你主动启动摄像头模式时加载。"
      },
      {
        "en": "Use mouse, scroll, and keyboard controls anytime without granting camera access.",
        "zh": "不开启摄像头也能用鼠标、滚轮和键盘完整操控。"
      }
    ],
    "tips": [
      {
        "en": "Use even front lighting and keep both hands comfortably inside the camera frame for the steadiest tracking.",
        "zh": "光线均匀且双手完整留在画面内时，手部追踪最稳。"
      },
      {
        "en": "Gentle pinches near the center of the frame track more cleanly than tightly pressed fingers near the edges.",
        "zh": "画面中央的小幅捏合比边缘紧贴手指更容易识别。"
      },
      {
        "en": "Try mouse and scroll controls first if you want to explore all five interactive forms right away.",
        "zh": "如果想立刻体验五种交互形态，可以先用鼠标和滚轮演示模式。"
      }
    ],
    "devNoteEn": "HoloPinch is a browser toy built to make hand tracking feel physical: instead of snapping between static presets, the hologram glides smoothly as your fingers move.",
    "devNoteZh": "HoloPinch 想让浏览器手势追踪有“碰到物体”的手感：全息物体不是在静态预设间跳变，而是随手指连续滑动变形。",
    "controls": [
      [
        "Move hands",
        "Camera mode: pinch thumb & index; demo mode: drag the orbs",
        "摄像头模式：捏合拇指和食指；演示模式：拖动光点"
      ],
      [
        "Pinch open",
        "Desktop: scroll wheel; touch: two-finger vertical drag",
        "桌面：滚轮；触屏：双指纵向拖动"
      ],
      [
        "Finger spread",
        "Desktop: Shift + scroll; touch: two-finger horizontal drag",
        "桌面：Shift + 滚轮；触屏：双指横向拖动"
      ],
      [
        "Camera",
        "Start camera, then pinch thumb and index fingers",
        "启动摄像头，然后捏合拇指和食指"
      ]
    ],
    "facts": [
      [
        "Format",
        "Browser AR hologram sandbox",
        "浏览器 AR 全息沙盒"
      ],
      [
        "Tracking",
        "MediaPipe HandLandmarker",
        "MediaPipe HandLandmarker"
      ],
      [
        "Renderer",
        "Three.js WebGL",
        "Three.js WebGL"
      ],
      [
        "Camera",
        "Optional (mouse/keyboard fallback included)",
        "可选（内置鼠标键盘模式）"
      ]
    ],
    "faq": [
      {
        "question": "How do you control the hologram without a camera?",
        "answerEn": "Drag the interactive orbs directly with your pointer, scroll to open or close the pinch, and hold Shift while scrolling to adjust spread.",
        "answerZh": "直接用鼠标拖动交互光点，滚轮控制开合，按住 Shift 加滚轮控制指间展开。"
      },
      {
        "question": "What technology does HoloPinch use?",
        "answerEn": "MediaPipe HandLandmarker supplies real-time hand landmarks while WebGL and Three.js render the five interactive 3D forms.",
        "answerZh": "MediaPipe HandLandmarker 提供实时手部关键点，WebGL 和 Three.js 负责渲染五种 3D 交互形态。"
      },
      {
        "question": "Why does camera mode require HTTPS?",
        "answerEn": "Browser camera APIs are restricted to secure HTTPS origins and localhost, alongside camera permission and WebGL support.",
        "answerZh": "浏览器摄像头 API 只在 HTTPS 安全域名和 localhost 可用，同时需要摄像头权限和 WebGL 支持。"
      }
    ]
  },
  "trauma": {
    "h1En": "Trauma: back at that dinner table",
    "h1Zh": "创伤：回到那张饭桌",
    "summaryEn": "An interactive paper-ink narrative slice set around a winter family dinner table. Hold to swallow what is burning in your throat, release to speak an impulse, and return across loops as the same gesture learns to listen.",
    "summaryZh": "围绕毕业那年冬夜饭桌展开的纸墨互动叙事（第一季第一幕试玩）。长按把话咽回去，松手说出口；回到同一张饭桌后，同一个长按动作会慢慢变成听完对方没说出口的那半句。",
    "premiseEn": "Season 1 Act I preview opens on a familiar table: braised fish, scrambled eggs with tomato, a television nobody is watching, and a phone pushed beside your bowl with an exam-prep page open. Rather than lecturing with therapy jargon or stat bars, Trauma lets the scene shift through your own hands and voices—drawn in warm paper, monochrome ink, and one restrained vermilion accent.",
    "premiseZh": "第一季第一幕试玩落在一张熟悉的饭桌上：红烧鱼、番茄炒蛋、开着却没人在看的电视，以及推到碗边的省考报名页。它不用心理学术语说教，也不堆数值面板，而是用纸墨画面、不同声音的字体和手上的长按/松手动作，让你重新看清同一场对话里藏在底下的人与怕。",
    "mechanics": [
      {
        "en": "Hold Space, J, Z, mouse, or touch to swallow a sharp line—and in later loops, hold the same gesture to stay quiet long enough to hear what sits behind the script.",
        "zh": "长按空格、J、Z、鼠标或触屏把冲口而出的话咽回去；回到后续轮次时，同一个长按会变成停下来听完对方的话。"
      },
      {
        "en": "Switch between plain-language inner impulses with A/D, arrow keys, 1–3, or pointer selection, then release to speak.",
        "zh": "用 A/D、方向键、数字键 1–3 或指针切换心里浮起的念头，松手说出口。"
      },
      {
        "en": "Each typeface carries a distinct voice—rigid scripts, handwritten inner thoughts, grounded narration, and quiet records—without floating stat dashboards.",
        "zh": "不同字体分别代表固定说辞、内心念头、旁白与留存物件，没有悬浮属性条或说教弹窗。"
      },
      {
        "en": "Complete a loop to uncover hidden family artifacts and carry earned thoughts back into the next return to the table.",
        "zh": "走完一轮后翻出藏在饭桌背后的物件，把长出来的念头带回下一次重返饭桌。"
      }
    ],
    "tips": [
      {
        "en": "Try both swallowing and speaking in your first loop—the table reacts differently to compliance, pushback, and silence.",
        "zh": "第一轮里不妨分别试试顺着说、顶回去和把话咽回去，顺从、反驳和沉默会让饭桌走向不同气氛。"
      },
      {
        "en": "Watch how the typography changes when tension rises; font shifts mark when a line is a rehearsed script versus a real fear underneath.",
        "zh": "留意情绪紧绷时的字体变化：字形切换往往在提示这句话是背熟的说辞，还是藏在底下的担心。"
      },
      {
        "en": "After finishing Loop 1, inspect the unlocked artifact and carry an earned thought before re-entering—the same hold gesture opens a new way to listen.",
        "zh": "走完第一轮后记得翻看解锁的物件，并在重新入座前带上新念头，同一个长按动作会打开新的倾听可能。"
      }
    ],
    "devNoteEn": "Trauma is built around one conviction: emotional perspective should never be lectured by a narrator—it should change in your own hands when a familiar gesture starts to mean something new. This Season 1 Act I preview runs directly in your browser with local save progress.",
    "devNoteZh": "《创伤》想守住一件事：视角的变化不靠旁白说教，而是发生在玩家自己手上——当同一个长按从“忍住不说”变成“听见对方”。当前上架的是第一季第一幕试玩，打开浏览器就能玩，进度保存在本机。",
    "controls": [
      [
        "Hold Space / J / Z",
        "Swallow words (later loops: hold to listen)",
        "把话咽回去（后续轮次：长按倾听）"
      ],
      [
        "Release Space / J / Z",
        "Speak the selected inner impulse",
        "松手说出当前选中的念头"
      ],
      [
        "A / D or ← / → or 1–3",
        "Switch between inner impulses",
        "切换不同的内心念头"
      ],
      [
        "Mouse / touch",
        "Click or tap an impulse; press and hold to swallow or listen",
        "点击或点选念头；按住吞咽或倾听，松手说出口"
      ],
      [
        "Tab / Esc",
        "Open records or pause",
        "查看记录或暂停"
      ],
      [
        "M",
        "Toggle audio mute",
        "开关静音"
      ]
    ],
    "facts": [
      [
        "Format",
        "Paper-ink interactive narrative",
        "纸墨互动叙事"
      ],
      [
        "Chapter",
        "Season 1 · Act I preview",
        "第一季 · 第一幕试玩"
      ],
      [
        "Players",
        "Single player",
        "单人"
      ],
      [
        "Languages",
        "Chinese narrative with bilingual guide",
        "中文叙事 · 双语说明"
      ]
    ],
    "faq": [
      {
        "question": "What is Trauma (创伤) about?",
        "answerEn": "Season 1 follows a winter dinner-table conversation between parents and a newly graduated child over stability and career paths. Across short replayable loops, you discover hidden artifacts and hear what neither side knew how to say.",
        "answerZh": "第一季围绕毕业那年冬夜父母与孩子在饭桌上关于“稳定”与出路的争执展开。通过可重玩的短轮次与隐藏物件，你会慢慢听见双方原本说不出口的恐惧与牵挂。"
      },
      {
        "question": "How do the Hold and Release controls work?",
        "answerEn": "Select an inner impulse with A/D, arrow keys, 1–3, or your pointer. Hold Space, J, Z, mouse button, or touch to swallow the line—or release to speak it aloud. In later loops, holding transforms from holding back into listening.",
        "answerZh": "用 A/D、方向键、1–3 或鼠标/触屏选中念头；长按空格、J、Z、鼠标或屏幕把话咽回去，松手则说出口。到后续轮次，长按会从忍住不说变成静下来倾听。"
      },
      {
        "question": "Is this the full game or a preview?",
        "answerEn": "This playable build is the Season 1 Act I preview, complete with multiple loops, unlockable artifacts, earned thoughts, and local browser progress—no login or download required.",
        "answerZh": "当前版本是第一季第一幕试玩，包含多轮重返饭桌、隐藏物件、可携带念头与本机进度保存，免登录、免下载即可体验。"
      }
    ]
  },
  "pocket": {
    "h1En": "Tilt Jar · Pocket Shell: a physics merge jar inside a 3D toy",
    "h1Zh": "",
    "summaryEn": "A tactile physics merge jar played inside a ceramic chalk and charcoal 3D pocket console. Tilt the machine ±26° to steer both the drop nozzle and gravity inside the glass jar, drop matching creatures with the big coral trigger, and evolve from Pebblet all the way to King Blob.",
    "summaryZh": "装在奶白与炭黑双色 3D 掌机里的倾斜物理合成罐。把机身左右倾斜最多 ±26°，即可同步移动投放口并改变罐内重力方向；按下大颗珊瑚红按键丢下小生物，让成对同类碰撞合成，一路进化到国王团子（King Blob）。",
    "premiseEn": "In Tilt Jar, the 3D console pose is the controller. Tilting the pocket machine shifts the top drop nozzle and pulls gravity sideways inside the jar at the same time—so you can bank shots off the curved glass walls, roll twins together, or flick upward to shake the jar when a cluster gets stuck. Eight original pocket creatures evolve in order from Pebblet to King Blob, with optional ball-chain charms that shift weight, bounce, or twin attraction.",
    "premiseZh": "在 Tilt Jar 里，3D 掌机本身的姿态就是控制器。倾斜机身会同时带动顶部投放轨道和罐内重力方向——你可以贴着弧形玻璃壁滑落、把两个同类滚到一起，或在卡堆时轻轻晃动罐子。八阶原创小生物从 Pebblet 一路进化到 King Blob，还可以挂上球链上的三枚实体挂饰，改变重量、弹力或同类磁吸效果。",
    "mechanics": [
      {
        "en": "Drag left or right (or press A/D or ←/→) during play to tilt the console ±26°, shifting both the drop nozzle and gravity inside the glass jar.",
        "zh": "游玩时左右拖拽（或按 A/D、←/→）可让机身在 ±26° 内倾斜，同步改变顶部投放口位置与罐内重力方向。"
      },
      {
        "en": "Press the big coral silicone trigger (or Space/Enter/S/↓) to drop the poised creature. Touching twins merge into the next tier with combo multipliers; two King Blobs crown and vanish for bonus points.",
        "zh": "按下珊瑚红硅胶主按键（或按 Space/Enter/S/↓）投放当前小生物。相同等级的成对生物碰在一起会合并升级并触发连击倍率；两只 King Blob 相遇则会加冕消散并赢得高分。"
      },
      {
        "en": "Flick upward, tap SHAKE, or press B/W/↑/Shift to jolt the jar using one of three amber LED charges (each recharges in 9 seconds). Rapid shaking triggers a 2-second TILT lockout.",
        "zh": "快速上划、点击屏幕上的 SHAKE 或按 B/W/↑/Shift 可消耗 1 颗琥珀色 LED 电量晃动罐子（每颗 9 秒恢复）。短时间连晃会触发 2 秒 TILT 过载锁定。"
      },
      {
        "en": "Keep settled creatures below the dashed danger line; if any creature stays settled above the line for 2 seconds, the jar overflows and the run ends.",
        "zh": "别让落定后的小生物越过顶部虚线警戒线；若在警戒线之上停留满 2 秒，罐子就会满溢并结束本局。"
      }
    ],
    "tips": [
      {
        "en": "Check the dotted aim path before tapping the trigger—tilting shifts both your drop point and the direction every creature inside the jar leans.",
        "zh": "按下按键前先看玻璃罐里的虚线落点预览；倾斜掌机不仅改变投放点，也会让罐底所有生物一起向低处滚动。"
      },
      {
        "en": "Build tidy tier ladders instead of burying tiny Pebblets beneath heavy creatures. A gentle reverse tilt often rolls two separated twins straight together.",
        "zh": "尽量按进化阶梯分层摆放，别把小生物压在最底下；有时轻轻反向倾斜就能让隔开的一对同类自己滚到一起。"
      },
      {
        "en": "Save your three SHAKE charges for moments when twins are wedged millimeters apart or when a creature perches above the danger line.",
        "zh": "把 3 颗 SHAKE 电量留到关键时刻，用来震开只差毫厘就能合并的一对生物，或把悬在警戒线上的家伙震下来。"
      },
      {
        "en": "Try the optional ball-chain charms before a run (click a charm or press C): Lead Bell adds +40% weight, Jelly Bead boosts bounce, and Flux Core pulls matching twins together while tilted.",
        "zh": "开局前可以点击球链挂饰或按 C 切换物理增益：Lead Bell 增加 40% 重量与下落速度，Jelly Bead 提高弹性并带合并小跳，Flux Core 会在倾斜时把同类彼此吸引过来。"
      }
    ],
    "devNoteEn": "Pocket Shell evolved into a single-screen physical toy where the hardware pose is the input. One wide coral silicone trigger handles every drop, three amber LEDs track shake charges beside a ruby TILT lamp, and three dangling ball-chain charms tune the deterministic 120 Hz jar physics inside the backlit LCD.",
    "devNoteZh": "Pocket Shell 演化成一台单屏实体玩具：机身本身的姿态就是游戏输入。一颗宽大的珊瑚红硅胶扳机键负责所有投放，三颗琥珀灯和一颗红灯对应晃动电量与 TILT 锁定，右上角球链挂饰还能直接改写 120 Hz 确定性罐中物理。",
    "controls": [
      [
        "Drag left/right or A/D/←/→",
        "Tilt machine and aim gravity; press 0/Home to center",
        "左右拖拽或按 A/D/←/→ 倾斜机身并瞄准重力；0/Home 回正"
      ],
      [
        "Red button or Space/Enter/S",
        "Drop creature or start / replay",
        "投放小生物或开始 / 重开"
      ],
      [
        "Flick up / Shake dots / B",
        "Shake jar gently (uses 1 of 3 amber LED charges)",
        "轻晃玻璃罐（消耗 1 颗琥珀色电量）"
      ],
      [
        "Charm toggle (chain or C)",
        "Equip optional physics charm (Lead Bell, Jelly Bead, Flux Core)",
        "点击球链或按 C 切换可选物理挂饰"
      ],
      [
        "GUIDE · X/8 pill",
        "Open the 8-tier creature merge guide on title or result screen",
        "在标题页或结算页打开 8 阶合成图鉴"
      ],
      [
        "R / P / Esc",
        "Quick restart / save 5:4 snapshot card / return to title",
        "快速重开 / 保存 5:4 纪念卡 / 返回标题"
      ]
    ],
    "facts": [
      [
        "Format",
        "3D tactile physics browser toy",
        "3D 触感物理网页玩具"
      ],
      [
        "Physics",
        "Deterministic 120 Hz fixed-step merge jar",
        "120 Hz 确定性固定步长物理合成罐"
      ],
      [
        "Creatures",
        "8 evolution tiers (Pebblet to King Blob)",
        "8 阶进化生物（Pebblet 至 King Blob）"
      ],
      [
        "Modifiers",
        "3 optional ball-chain charms plus SHAKE & TILT",
        "3 枚可选球链物理挂饰，含轻晃与 TILT 机制"
      ]
    ],
    "faq": [
      {
        "question": "How does Tilt Jar work?",
        "answerEn": "Drag the 3D console (or press A/D or Left/Right) to tilt up to ±26°, which steers the overhead nozzle and tilts gravity inside the glass jar at the same time. Press the red trigger or Space to drop each creature; touching twins merge into the next tier up to #8 King Blob.",
        "answerZh": "拖拽 3D 掌机（或按 A/D、左右方向键）在 ±26° 内倾斜，会同步移动顶部投放口并改变罐内重力。按红色主按键或空格丢下生物，相同等级碰在一起就能合并升级，最高进化到第 8 阶 King Blob。"
      },
      {
        "question": "What do SHAKE and TILT lockout do?",
        "answerEn": "Flicking upward, tapping SHAKE, or pressing B/W/Up/Shift jolts the jar using one of three amber LED charges (recharging every 9 seconds). Triggering three shakes in rapid succession trips a 2-second TILT lockout that strobes the ruby LED and pauses drops.",
        "answerZh": "快速上划、点击 SHAKE 或按 B/W/上方向键/Shift 会消耗 1 颗琥珀色电量晃动罐子（每颗 9 秒恢复）。短时间内连晃三次会触发 2 秒 TILT 过载锁定，红灯闪烁并暂停投放。"
      },
      {
        "question": "What do the ball-chain charms change?",
        "answerEn": "Click a charm on the chain, tap the charm pill, or press C on the title or result screen to cycle three optional physics boosts: Lead Bell (+40% mass and faster drop, low bounce), Jelly Bead (high bounce and merge hop), and Flux Core (pulls matching twins together while tilted).",
        "answerZh": "在标题页或结算页点击球链挂饰、屏幕词条按钮或按 C，可切换三枚可选物理增益：Lead Bell（+40% 重量与更快下落、低弹跳）、Jelly Bead（高弹性与合并小跳）、Flux Core（倾斜时吸引成对同类靠近）。"
      }
    ]
  },
  "paperbag": {
    "h1En": "Paperbag Party: a hand-drawn 3D sticky physics brawl",
    "h1Zh": "纸袋派对：手绘 3D 粘球物理混战",
    "summaryEn": "A hand-drawn, cel-shaded 3D sticky physics brawl. Lob rubber and sticky goo balls, chain powder barrel blasts, dash to shake off slime, and knock or steal rival paperbags in a four-fighter creek-valley arena.",
    "summaryZh": "手绘赛璐璐 3D 粘球物理混战。抛弹力球和粘粘球，引爆连环火药桶，翻滚甩掉身上的粘球，把对手的纸袋打飞甚至抢走——四名角色在溪谷竞技场里混战。",
    "premiseEn": "One player faces three bots in a sunlit Ring Creek arena crossed by four wooden bridges. Sticky goo balls cling to fighters and slow them down, charged throws arc over crates, dashing sheds goo and bumps rivals, and powder barrels set off chain blasts. Pop a paperbag and its owner goes headless until they grab it back—or a rival steals it for points.",
    "premiseZh": "一名玩家对抗三名 Bot，战场是阳光下的环溪竞技场，四座木桥横跨溪水。粘粘球会黏在角色身上，越粘越重越慢；蓄力抛球能越过木箱走抛物线；翻滚可以甩掉粘球并撞开对手；打爆火药桶会引发连环爆炸。纸袋被打飞后角色会变“无头”，要赶紧捡回自己的纸袋，否则对手抢走就能得分。",
    "mechanics": [
      {
        "en": "Charge and lob rubber or sticky goo balls. Sticky hits add mass and slow the target, and enough stuck goo pops the paperbag.",
        "zh": "蓄力抛投弹力球和粘粘球。粘球会增加目标负重并减速，黏得够多就把纸袋撑爆。"
      },
      {
        "en": "Dash or roll to shake off attached goo balls and bump rivals; when your bag pops you go headless, so recover it before a rival steals it.",
        "zh": "翻滚或冲刺可以甩掉身上的粘球并撞开对手；纸袋被打飞后进入无头状态，要赶在对手抢走前捡回自己的袋子。"
      },
      {
        "en": "Shoot powder barrels to light their fuse and trigger chain explosions; crates and stone pillars block shots while the creek slows anyone wading through it.",
        "zh": "射击火药桶点燃引信，引发连环爆炸；木箱和石柱会挡球，溪水会拖慢涉水的角色。"
      },
      {
        "en": "First to 5 points wins, or whoever leads when the 60-second match clock runs out; mid-match you pick one of three upgrade cards (Super Goo, Twin Volley, Slick Wax Coat).",
        "zh": "先拿到 5 分获胜，或者 60 秒比赛时间结束时得分领先者胜；对局中途可从三张强化卡里选一张（超级粘胶、双连弹幕、防粘蜡层）。"
      },
      {
        "en": "Trigger physics in play—sticky mass, parabolic throws, recoil, wet-grip friction, heavy rolling inertia—to unlock five bilingual Field Notes.",
        "zh": "在实战中触发粘重减速、抛物线、反冲动量、湿滑摩擦、重物滚动惯性等物理现象，即可解锁 5 条双语实验手记。"
      }
    ],
    "tips": [
      {
        "en": "Dash before sticky goo stacks too high: past four balls your sprint slows sharply, and the fifth pops the bag.",
        "zh": "别等粘球叠太高再翻滚：身上黏到四颗后冲刺明显变慢，第五颗会直接撑爆纸袋。"
      },
      {
        "en": "Aim at a powder barrel next to a rival instead of the rival directly—the blast knocks bags off and can chain to more barrels.",
        "zh": "瞄准对手身边的火药桶而不是对手本人——爆炸能炸飞纸袋，还可能引爆更多火药桶。"
      },
      {
        "en": "If you lose your bag and go headless, sprint back to the dropped bag first; a rival who grabs it scores instead.",
        "zh": "纸袋被打飞进入无头状态后，先冲回去捡自己的袋子；被对手抢先捡走就会给对方送分。"
      }
    ],
    "devNoteEn": "Paperbag Party pairs the physical comedy of losing and stealing paperbag heads with a deterministic 1/60s Rapier physics simulation rendered as hand-drawn cel-shaded 3D: sticky mass, charged lobs, chain barrels and dashing create emergent counterplay without scripted special cases.",
    "devNoteZh": "《纸袋派对》把掉袋抢袋的物理喜剧装进一套确定性 1/60 秒 Rapier 物理仿真里，再用 Three.js 手绘赛璐璐 3D 渲染：粘重、蓄力抛、连环火药桶和翻滚撞人自然涌现反制，不靠写死的技能脚本。",
    "controls": [
      [
        "WASD",
        "Move",
        "移动"
      ],
      [
        "Right-drag / Q / E",
        "Turn the third-person camera",
        "转动第三人称视角"
      ],
      [
        "Hold left click",
        "Charge and release to throw",
        "按住蓄力，松手抛球"
      ],
      [
        "Space",
        "Roll / dash to shake off goo and bump rivals",
        "翻滚或冲刺甩掉粘球并撞开对手"
      ],
      [
        "R",
        "Reload (lift the paperbag)",
        "换弹（掀袋重新装球）"
      ],
      [
        "Touch",
        "Left side moves, right side turns the camera, hold the throw zone to charge",
        "左侧移动，右侧转视角，按住抛球区蓄力松手"
      ]
    ],
    "facts": [
      [
        "Format",
        "Hand-drawn 3D sticky physics brawl",
        "手绘 3D 粘球物理混战"
      ],
      [
        "Players",
        "1 player vs 3 bots (first to 5 or 60 seconds)",
        "1 名玩家对抗 3 名 Bot（先到 5 分或 60 秒）"
      ],
      [
        "Field Notes",
        "5 physics laws unlocked by playing",
        "5 条物理规律，玩中解锁"
      ],
      [
        "Languages",
        "English and Chinese",
        "英文和中文"
      ]
    ],
    "faq": [
      {
        "question": "How do you win a match in Paperbag Party?",
        "answerEn": "Be the first to reach 5 points, or hold the lead when the 60-second match clock runs out. Popping a rival's paperbag scores, and grabbing a dropped bag before its owner can scores extra.",
        "answerZh": "先拿到 5 分立即获胜，或 60 秒比赛时间结束时得分领先者胜。打爆对手纸袋可以得分，抢先捡走别人掉落的纸袋还能额外加分。"
      },
      {
        "question": "What do sticky goo balls do?",
        "answerEn": "Sticky balls attach to a fighter, add mass, and slow movement; a fifth ball pops the paperbag. Rolling or dashing shakes off one attached ball, or two with Slick Wax Coat.",
        "answerZh": "粘粘球会黏在角色身上，增加负重并拖慢移动；黏到第五颗会把纸袋撑爆。翻滚或冲刺能甩掉身上的一颗粘球，装备防粘蜡层后一次能甩掉两颗。"
      },
      {
        "question": "Does Paperbag Party have a solo mode or physics notes?",
        "answerEn": "Everything runs solo against three bots that obey the same physics—no lobby, no login. Playing also unlocks five bilingual Field Notes explaining the sticky mass, parabolic throw, momentum, wet-friction and rolling-inertia laws you trigger.",
        "answerZh": "全程单人对战三名遵守同一套物理规则的 Bot，不需要联机大厅或登录。游玩还会解锁 5 条双语实验手记，解释你在对局中触发的粘重减速、抛物线、反冲动量、湿滑摩擦与重物滚动惯性。"
      }
    ]
  },
  "sizzle": {
    "h1En": "Sizzle: a full-screen 3D skillet toy where you tilt, flip, and sear food golden without burning it",
    "h1Zh": "滋滋锅：满屏 3D 铸铁煎锅，倾锅走油、颠勺翻面，把每一面煎到金黄不焦",
    "summaryEn": "A full-viewport 3D cast-iron skillet you can tilt, flip, and plate. Pool glistening oil, toss ribeye steak, crispy gyoza, a smartphone, a retro CRT TV, or a mini cast-iron pan mid-air, and watch every corner brown from raw to golden to burnt in real time—with touch, keyboard, or your phone’s gyroscope, no login required.",
    "summaryZh": "一口占满整个屏幕的 3D 铸铁煎锅：拖拽倾锅让热油流动，上滑或按空格颠勺把牛排、脆皮煎饺、手机、小电视或锅中锅抛起翻面，亲眼看着每个角落从生白慢慢煎到金黄、再到焦黑。支持触控、键盘与手机陀螺仪，免登录打开即玩。",
    "premiseEn": "Sizzle opens straight into a hot pan with no menu, timer, or tutorial wall. Every food surface is a grid of heat cells: pale raw, glossy seared, golden Maillard crust, deep brown, then black smoke. Oil pools on the low side of the pan and shields food from scorching, while a dry pan chars it fast. Flip food into the air to turn it over, tip the pan to plate it, and read a two-sided doneness card.",
    "premiseZh": "打开就是一口正在滋滋作响的热锅：没有主菜单、没有倒计时、没有教程弹窗。食材表面由一格格热力单元组成，从生白、半熟发亮、金黄美拉德焦壳、过火深褐一路到焦黑冒烟。热油会流向锅的低处并护住食材，干烧的地方则很快焦糊。把食材颠到空中翻面，再倾锅出盘，就能看到正反两面的熟度鉴定卡。",
    "mechanics": [
      {
        "en": "Tilt the pan to steer a flowing oil pool: food sitting in oil heats evenly and resists burning, while dry hot iron chars it quickly.",
        "zh": "倾斜铁锅控制流动的热油池：浸在油里的食材受热均匀、不易焦糊，干烧的锅面会让食材很快发黑冒烟。"
      },
      {
        "en": "Each food has two faces with their own heat grids, so you must sear every side and corner evenly, not just the middle.",
        "zh": "每块食材都有正反两面各自独立的热力网格，必须把每一面、每个角落都煎到位，而不是只煎中间。"
      },
      {
        "en": "Flip the pan to toss food into a real mid-air 360° turn; the sizzle cuts out in flight and lands with a loud TSSSS.",
        "zh": "颠勺把食材抛到空中真实翻面：飞离锅面时滋滋声戛然而止，落回锅里瞬间“滋啦”炸响。"
      },
      {
        "en": "Open the icon fry menu to toss ribeye steak, crispy pleated gyoza, an overheating smartphone, a melting retro CRT TV, or a cast-iron mini-pan inside the pan.",
        "zh": "点开左上角图标菜单即可切换厚切牛排、脆皮煎饺、过热手机、复古小电视与锅中锅，万事万物皆可下锅。"
      },
      {
        "en": "Three art styles share the same physics: realistic PBR, storybook cel-shading, and crisp 3D pixel.",
        "zh": "三种画风共用同一套物理：写实 PBR、赛璐璐绘本风、3D 像素风，一键切换。"
      }
    ],
    "tips": [
      {
        "en": "Keep food in the oil pool while the pan heats up; move it to dry iron only when you want a harder sear.",
        "zh": "锅刚热时先让食材泡在油池里匀火，想要更脆的焦壳时再把它挪到干锅面。"
      },
      {
        "en": "Flip early and often: turning food before one face passes golden is easier than rescuing a blackened side.",
        "zh": "颠勺要勤：在一面刚到金黄前就翻面，比抢救烧黑的一面容易得多。"
      },
      {
        "en": "Drop the heat to low for delicate gyoza skirts and phone screens, then crank high flame for steak crust.",
        "zh": "煎饺冰花脆底和手机屏幕适合中小火慢匀，厚切牛排想要焦壳再开猛火。"
      }
    ],
    "devNoteEn": "Sizzle is a full-viewport sensory toy: a fixed-step 60 Hz thermal simulation drives the Maillard browning, oil flow, and flip physics, and touch, keyboard, and gyroscope all feed the same pan input.",
    "devNoteZh": "《滋滋锅》是一个占满视口的感官玩具：固定 60Hz 步长的热力仿真驱动美拉德焦化、油流与颠勺物理，触控、键盘和陀螺仪共用同一条锅体输入。",
    "controls": [
      [
        "Touch / Mouse drag",
        "Drag anywhere to tilt the pan and move the oil",
        "拖拽屏幕任意处倾锅走油"
      ],
      [
        "Swipe up / Space",
        "Flip the pan to toss the food",
        "上滑或按空格颠勺抛翻"
      ],
      [
        "1 / 2 / 3 / F",
        "Set flame to low, medium, or high (F cycles)",
        "1/2/3 切换小/中/大火，F 循环切换"
      ],
      [
        "Enter / R",
        "Plate the food for a doneness card / restart the pan",
        "回车出盘看熟度鉴定卡；R 换锅重来"
      ],
      [
        "GYRO button (phone)",
        "Tilt your phone to tilt the pan and flick your wrist to flip",
        "手机点“体感 GYRO”，倾斜手机倾锅、轻抖手腕颠勺"
      ],
      [
        "Art style buttons",
        "Switch between PBR, Cel, and Pixel looks",
        "画风按钮切换写实 / 赛璐璐 / 3D 像素"
      ]
    ],
    "facts": [
      [
        "Format",
        "Full-screen 3D sensory skillet toy",
        "满屏 3D 感官煎锅玩具"
      ],
      [
        "Inputs",
        "Touch, mouse, keyboard, and phone gyroscope",
        "触控、鼠标、键盘与手机陀螺仪"
      ],
      [
        "Items",
        "Steak, crispy gyoza, smartphone, CRT TV, mini-pan",
        "牛排、煎饺、手机、小电视、锅中锅"
      ],
      [
        "Art styles",
        "PBR, Cel, 3D Pixel",
        "写实、赛璐璐、3D 像素"
      ],
      [
        "Interface",
        "Near-wordless icon HUD with Chinese / English toggle",
        "近无字图标界面，支持中 / 英一键切换"
      ]
    ],
    "faq": [
      {
        "question": "How do you play Sizzle?",
        "answerEn": "Drag to tilt the pan so oil pools around the food, swipe up or press Space to flip it, and press the plate button when both sides look golden. The result card shows golden, burnt, and undercooked percentages for each face.",
        "answerZh": "拖拽倾锅让热油流到食材周围，上滑或按空格颠勺翻面，觉得两面都金黄后点“出盘”。结果卡会分别显示正反两面的金黄、焦糊与夹生比例。"
      },
      {
        "question": "Can I play Sizzle with my phone’s gyroscope?",
        "answerEn": "Yes. Tap the GYRO button on a phone to tilt the pan by tilting the device and flick your wrist to flip. iPhones ask for motion permission once, and the Recenter button resets the zero point so you can play lying down.",
        "answerZh": "可以。在手机上点“体感 GYRO”，倾斜手机即可倾锅，轻抖手腕颠勺。iPhone 会请求一次动作权限，“回正”按钮可以重设零点，躺着也能玩。"
      },
      {
        "question": "What items and art styles does Sizzle have?",
        "answerEn": "Sizzle lets you fry five items—ribeye steak, crispy pleated gyoza, a smartphone, a retro CRT TV, and a cast-iron mini-pan—across three art styles on one physics core: realistic PBR, storybook cel-shaded, and crisp 3D pixel.",
        "answerZh": "《滋滋锅》目前支持厚切牛排、脆皮煎饺、手机、小电视与锅中锅五种下锅物，以及共用同一套物理的三种画风：写实 PBR、赛璐璐绘本风与 3D 像素风。"
      },
      {
        "question": "Is Sizzle free, and does it need a login?",
        "answerEn": "Yes, Sizzle is free and ad-free. It runs in your browser with no login, download, or account, and opens straight into the hot pan.",
        "answerZh": "是的，《滋滋锅》免费无广告，在浏览器里无需登录、下载或注册，打开就是那口热锅。"
      }
    ]
  },
  "lunar-logic": {
    "h1En": "Lunar Logic: a sunlit Renaissance observatory card roguelike where real math and physics laws shatter enemy locks",
    "h1Zh": "朔望算局：暖阳观星台手绘卡牌肉鸽，用真实数学与物理定律击碎敌方逻辑锁",
    "summaryEn": "Ascend a sunlit Mediterranean observatory in a single-player card roguelike inspired by Night of the Full Moon. Instead of quiz popups, weave real K12 laws—parity conservation, monotonic progressions, subarray sums, axial symmetry, and natural resonance—directly into your card combos, forge upgrades, and blood-pact tradeoffs.",
    "summaryZh": "一座阳光通透的地中海文艺复兴观星台单机卡牌肉鸽：局内零测验弹窗，把奇偶守恒、单调递增、连续求和、轴对称镜像与同频共振等真实 K12 定律直接织进出牌连招，搭配时钟锻炉淬炼与星盘血契博弈，一路破锁登顶月蚀穹顶。",
    "premiseEn": "Every guardian in the observatory protects itself with a Logic Lock grounded in BrainRush's shared real-world knowledge catalog. Playing cards into the Deduction Tray builds live sequences; completing the lock's invariant shatters it for burst damage, refunds Action Points, staggers the enemy's attack in half, and records your spaced-review mastery in the K12 Almanac.",
    "premiseZh": "观星台里的每位守卫都身负对应 BrainRush 共享知识库的「逻辑锁」。打出卡牌会在推演星轨中实时拼出序列；一旦满足奇偶交替、严格递增、连续和等于 10 或回文对称等定律，逻辑锁当场粉碎——触发爆发伤害、返还行动力、令敌方攻击减半，并将该定律自动记入 K12 观星图鉴。",
    "mechanics": [
      {
        "en": "Intrinsic Logic Locks: shatter parity, strictly increasing, sum-to-10, same-suit resonance, and palindrome locks directly through card order and glyph manipulation.",
        "zh": "内生逻辑破锁：通过出牌顺序与印记微调直接破解奇偶交替、严格递增、连续和 10、同维共鸣与 A-B-A 回文对称锁。"
      },
      {
        "en": "Dual Resource Economy: balance Action Points (AP) for core strikes/wards with Focus gems for parity flips, glyph shifts, and mirror copies.",
        "zh": "双资源博弈：用行动力（AP）打出攻防基干，用专注（Focus）驱动奇偶翻转、印记微调与铜镜映射等解题神技。"
      },
      {
        "en": "Clockwork Forge Encounters: between acts, choose to permanently forge a card (+1), sign a risk-reward blood pact (-6 HP for a Relic and +1 max Focus), or draft/rest.",
        "zh": "时钟锻炉三岔遭遇：幕间可在「知识锻炉永久淬炼 +1」、「星盘秘约 -6 血换遗物与 +1 专注上限」与「书库纳新 / 露台休整」间权衡。"
      },
      {
        "en": "K12 Shared-Knowledge Almanac: every broken lock persists local mastery progress linked to brainrush.knowledge/v1 everyday anchors and exam takeaways.",
        "zh": "K12 共享知识图鉴：每次破锁自动记录本地间隔复习熟练度，并关联 brainrush.knowledge/v1 的生活直觉与考点迁移。"
      }
    ],
    "tips": [
      {
        "en": "Hover or watch the glowing '破锁' / '推进锁' ribbon on your hand cards to spot lock-solving lines before spending AP.",
        "zh": "留意手牌顶部的「破锁」与「推进锁」高亮飘带，先凑出破锁序列拿返还 AP 再倾泻输出。"
      },
      {
        "en": "Shattering a lock cuts the enemy's incoming attack in half—often better than spending all your AP on raw Shield.",
        "zh": "破锁会让敌方本回合攻击直接减半，很多时候比硬叠护盾更省资源、伤害更高。"
      },
      {
        "en": "In the Clockwork Forge, upgrading a low-cost key card or taking +1 max Focus before Act 4 pays off heavily against the Eclipse Pendulum Boss.",
        "zh": "进入第四幕月蚀穹顶前，在时钟锻炉淬炼低费核心牌或签下 +1 专注上限秘约，能让 Boss 战容错率大幅跃升。"
      }
    ],
    "devNoteEn": "Lunar Logic separates its deterministic TypeScript card/lock engine from declarative TOML knowledge packs compiled and stress-tested across 1,000 multi-core simulated runs every build.",
    "devNoteZh": "《朔望算局》采用纯 TypeScript 确定性引擎与声明式 TOML 知识包物理分离架构，每次构建均经 8 核 1,000 局蒙特卡洛模拟校验平衡性。",
    "controls": [
      [
        "Click / Tap card",
        "Play a card from your hand onto the Deduction Tray",
        "点击手牌打出至推演星轨"
      ],
      [
        "Click / Tap character",
        "Interact with the standing guardian or archivist for contextual hints",
        "点击无边框角色触发互动反馈与战术台词"
      ],
      [
        "End Turn button",
        "Finish your deduction and resolve the enemy's telegraphed intent",
        "点击「结束推演」结算敌方意图并进入下一回合"
      ],
      [
        "K12 Almanac button",
        "Inspect unlocked brainrush.knowledge/v1 laws and spaced-review mastery",
        "点击右上角「K12 图鉴」查看已收录定律与复习进度"
      ]
    ],
    "facts": [
      [
        "Format",
        "Single-player observatory logic card roguelike",
        "单机观星台益智卡牌肉鸽"
      ],
      [
        "Journey",
        "7-node ascent across 6 hand-painted Renaissance scenes",
        "7 节点登塔路线 · 6 幕手绘文艺复兴实景"
      ],
      [
        "Knowledge Base",
        "Aligned with brainrush.knowledge/v1 (K12 Math & Physics)",
        "对齐 brainrush.knowledge/v1（K12 数学与物理课标）"
      ],
      [
        "Persistence",
        "Zero-login localStorage K12 mastery tracking",
        "免登录本地 localStorage 间隔复习记录"
      ]
    ],
    "faq": [
      {
        "question": "How is Lunar Logic different from a math quiz game?",
        "answerEn": "There are zero multiple-choice popups. Real K12 rules like parity conservation, monotonic progressions, axial symmetry, and resonance are the actual combat rules you exploit to break enemy locks and chain extra Action Points.",
        "answerZh": "局内没有任何多选题弹窗。奇偶守恒、单调递增、轴对称与共振等真实 K12 定律直接就是战斗规则——你需要利用它们组牌破锁、返还行动力并压制 Boss。"
      },
      {
        "question": "What happens between battles?",
        "answerEn": "You enter the Clockwork Forge and meet the Observatory Archivist, choosing between forging a deck card (+1), signing a blood pact (-6 HP for a Relic and +1 max Focus), drafting a new card, or resting to heal.",
        "answerZh": "每战结束后会步入时钟锻炉遇见观星档案官，在「锻炉淬炼卡牌 +1」、「星盘血契 -6 血换遗物与 +1 专注上限」、「书库 3 选 1 新牌」与「露台休整回血」间做出抉择。"
      },
      {
        "question": "Is Lunar Logic free and playable without an account?",
        "answerEn": "Yes. Lunar Logic runs directly in your browser with zero login or download, and saves your K12 Almanac mastery locally on your device.",
        "answerZh": "是的，《朔望算局》免费无广告、无需登录或下载，打开浏览器即玩，K12 图鉴熟练度保存在本地浏览器。"
      }
    ]
  },
  "pig-highway": {
    "h1En": "Highway Pig: escape a packed livestock semi at 140 kg and run through real motorway traffic to 52 kg",
    "h1Zh": "掉猪高速路：从满载活猪的半挂车摔落高速，逆穿真实车流一路掉秤到 52 公斤",
    "summaryEn": "You fall out the back of a towering livestock semi packed with your herd at 140 kg. No fake roadblock spam—just real oncoming semis, vans, SUVs, and sedans. Splashing through storm puddles drags your speed; blazing sun burns weight 1.35× faster; dense fog pays 1.5× for close dodges. Toggle between gritty PBR and The Witness-inspired painterly comic graphics live.",
    "summaryZh": "开局 140 公斤，你从挤满猪群的双层运猪半挂车尾门摔上湿滑高速。没有莫名其妙的高频路障，只有迎面扑来的真实半挂、厢货、SUV 与轿车。暴雨积水产生真实阻力减速与打滑，艳阳高温带来 1.35 倍暴汗燃脂，浓雾低能见度给 1.5 倍擦身加成。支持一键在写实 PBR 与《证人》式手绘漫画风之间实时切换。",
    "premiseEn": "At 140 kg you drift wide, skid late, and barely clear a bumper. Every meter and under-semi slide burns weight off your body—tightening steering, lifting jump tiers, and cranking highway speed until you're threading tight truck gaps at 52 kg.",
    "premiseZh": "140 公斤时你惯性巨大、转弯飘得厉害；每跑一米、每次伏地钻半挂车底都在实时掉秤，体型肉眼变瘦、转向回正变脆、车流节奏同步拉满，直到你化身 52 公斤飞猪穿针引线。",
    "mechanics": [
      {
        "en": "Livestock Semi Escape: seven animated pigs ride inside the slatted semi-trailer; snap the latch on Start and you alone tumble onto the wet motorway.",
        "zh": "满载半挂掉猪开场：栅栏半挂里挤满 7 头活猪，尾门崩开瞬间只有你摔上湿滑高速，其余 6 头探头看着大车远去。"
      },
      {
        "en": "Real Weather Physics: storm puddles drag your speed with hydroplane spray, sunny heat accelerates weight burn by 1.35×, and fog awards 1.5× close-call points.",
        "zh": "真实天气物理：暴雨积水拖慢速度并扬起水雾，艳阳天高温触发 1.35 倍燃脂 buff，浓雾低能见度给 1.5 倍擦身奖励。"
      },
      {
        "en": "Live Dual Art Direction: swap instantly in Settings or with T between gritty wet-asphalt PBR and painterly comic visuals.",
        "zh": "双画风实时切换：设置面板或 T 键一键在写实湿沥青 PBR 与《证人》手绘漫画风间无缝切换。"
      }
    ],
    "tips": [
      {
        "en": "Duck (S / Down) under high semi-truck trailers for a massive under-slide weight-loss burst.",
        "zh": "遇到高底盘半挂货车直接按 S / 下滑伏地钻车底，一次就能触发大幅掉秤加成。"
      },
      {
        "en": "At 140 kg, steer early to compensate for heavy drift inertia; once below 90 kg you can snap lanes effortlessly.",
        "zh": "140 公斤时转向惯性大要提前变道；掉到 90 公斤以下后手感会脱胎换骨。"
      }
    ],
    "devNoteEn": "Highway Pig runs 100% client-side in WebGL2 / Three.js with a pure DOM-free exponential weight-physics simulation and zero backend or login requirements.",
    "devNoteZh": "《掉猪高速路》100% 纯前端 WebGL2 / Three.js 运行，内置纯零 DOM 指数级体重物理引擎，零后端、免登录即开即玩。",
    "controls": [
      ["A / D or ← / → or Swipe", "Steer between highway lanes", "左右变道躲避迎面车流"],
      ["Space / W / ↑ or Swipe Up", "Hop / Hurdle / Vault over low obstacles", "跳跃越过雪糕筒与低障碍"],
      ["S / ↓ or Swipe Down", "Belly-slide under towering semi-truck trailers", "伏地滑铲钻过半挂货车底盘"],
      ["V", "Toggle 3rd-person chase & 1st-person snout view", "一键切换第三人称与第一人称猪鼻视角"]
    ],
    "facts": [
      ["Format", "3D endless motorway runner (WebGL2)", "3D 高速公路逆向躲车跑酷（WebGL2）"],
      ["Core Loop", "140 kg → 52 kg exponential weight-loss speed curve", "140 kg → 52 kg 指数级掉秤加速循环"],
      ["Weather", "4 randomized presets (Twilight, Storm, Sunny, Fog)", "4 套随机写实天气（黄昏/暴雨/晴天/浓雾）"],
      ["Persistence", "Zero-login localStorage best distance & lightest kg", "免登录本地记录最佳里程与最轻体重"]
    ],
    "faq": [
      {
        "question": "How does losing weight change gameplay in Highway Pig?",
        "answerEn": "Weight directly drives a non-linear physics engine: as you drop from 140 kg toward 52 kg, steering inertia shrinks exponentially, jump height unlocks higher tiers, your hitbox slims down, and top speed climbs.",
        "answerZh": "体重直接驱动非线性物理引擎：从 140 kg 减到 52 kg 过程中，转向惯性呈指数减小、跳跃高度解锁更高档位、碰撞包络变瘦且冲刺速度不断飙升。"
      },
      {
        "question": "Is Highway Pig free to play in the browser?",
        "answerEn": "Yes. It runs completely in your desktop or mobile browser with zero download or account required.",
        "answerZh": "完全免费，桌面和手机浏览器打开即玩，无需下载或注册。"
      }
    ]
  },
  "firsthand": {
    "h1En": "Firsthand — What can your money buy?",
    "h1Zh": "亲历 · 手里的钱还能买多少面包？",
    "summaryEn": "Firsthand is a landscape puzzle game on Brain Rush. Work the mint and follow a banknote through a changing market. Play in English or Chinese.",
    "summaryZh": "《亲历》是 Brain Rush 的横屏解谜游戏。亲手开动印钞机，再去面包店看看手里的钱还值多少。支持中英文。",
    "premiseEn": "A note still says 100 marks. If the price of a loaf doubles, how much breakfast is left? Change one thing at a time and watch the result.",
    "premiseZh": "纸币上依然印着 100 马克。面包涨了一倍，你还能买到多少早餐？每次改变一个条件，看看结果。",
    "mechanics": [
      {
        "en": "Turn the press and watch a banknote shrink as purchasing power falls.",
        "zh": "转动印钞机，观察纸币随购买力下降而缩小。"
      },
      {
        "en": "Track the price of bread against the cash in your hand.",
        "zh": "对照面包标价和手里的现金。"
      }
    ],
    "tips": [
      {
        "en": "Rotate your phone before you start.",
        "zh": "开始前先把手机横过来。"
      },
      {
        "en": "Pause and undo a move to compare outcomes.",
        "zh": "暂停后撤销一步，比较两次结果。"
      }
    ],
    "devNoteEn": "Each chapter gives you a different object to manipulate.",
    "devNoteZh": "每章用不同的物件来演示一个经济现象。",
    "controls": [
      [
        "Tap / click",
        "Select an action",
        "选择操作"
      ],
      [
        "Pause",
        "Undo or reset the chapter",
        "撤销或重置章节"
      ],
      [
        "Notes",
        "Read field notes",
        "查看笔记"
      ]
    ],
    "facts": [
      [
        "Format",
        "Browser puzzle",
        "网页解谜"
      ],
      [
        "Orientation",
        "Landscape",
        "横屏"
      ],
      [
        "Languages",
        "English and Chinese",
        "中英文"
      ]
    ],
    "faq": [
      {
        "question": "What does Firsthand teach?",
        "answerEn": "The opening puzzles explore inflation and purchasing power through a printing press and a bakery.",
        "answerZh": "开篇通过印钞机和面包店让你体验通货膨胀与购买力变化。"
      },
      {
        "question": "Can I play Firsthand on my phone?",
        "answerEn": "Yes. Open Firsthand on Brain Rush in a browser and turn your phone sideways to play.",
        "answerZh": "可以。在浏览器打开 Brain Rush 的《亲历》，横屏游玩。"
      }
    ]
  },
  "iron-load": {
    "h1En": "Iron Load: heft real IPF weight plates onto an Olympic barbell",
    "h1Zh": "重铁套杆：亲手把真实竞赛杠铃片套进奥林匹克钢杆",
    "summaryEn": "A tactile 3D physics barbell-loading toy rendered in ordered Bayer color dithering. Grab real IPF competition plates from 1.25 kg to 25 kg, feel their mass droop and swing against gravity, and thread the hollow steel bore onto a knurled Olympic sleeve.",
    "summaryZh": "3D 有序 Bayer 抖动彩色像素风的真实物理套杠铃玩具。拎起 1.25 kg 到 25 kg 的 IPF 竞赛杠铃片，感受沉重下垂与惯性摇晃，把圆孔稳稳怼进滚花奥林匹克钢套。",
    "premiseEn": "Most barbell apps are calculators that teleport numbers onto a diagram. Iron Load strips away spreadsheets and leaves one physical ring-on-a-peg obsession: fighting real gravity and inertia to slam heavy iron home.",
    "premiseZh": "市面上大多数杠铃软件都是输数字的计算器，而《重铁套杆》剥掉一切表单，只保留最解压的物理动作：拎着几十公斤真铁片对抗重力与惯性，把中空钢孔咔嚓怼上钢杆。",
    "mechanics": [
      {
        "en": "True mass-driven dragging: 1.25 kg silver plates zip effortlessly with your pointer while 25 kg red plates sag, lag, and pendulum under gravity.",
        "zh": "真实质量拖拽手感：1.25 kg 银片轻巧跟手，25 kg 红片则会明显下坠、滞后并随甩动摆荡。"
      },
      {
        "en": "Hollow 12-segment ring collision: miss the sleeve and the iron clangs off the collar; line it up and it slides home with a rubber-and-steel impact.",
        "zh": "12 段刚体围成的真中空圆孔：没对准会磕在杆头弹开，对准后丝滑滑入并砰然砸实。"
      },
      {
        "en": "Switch live between 20 kg / 15 kg bars, 4 camera angles (3/4, End-On, Front, Top), 4 gym skins, and 4 rendering styles (Bayer 8, Bayer 4, Clean 3D, 1-Bit).",
        "zh": "支持实时切换 20 kg / 15 kg 杠铃杆、4 个视角（3/4、End-On、Front、Top）、4 套健身房皮肤与 4 种渲染画风（Bayer 8、Bayer 4、Clean 3D、1-Bit）。"
      }
    ],
    "tips": [
      {
        "en": "Choose Challenge → 3 lifts to start with an empty bar. Add 20, then 10, then 5 kg on each side. Your three loading times count toward a personal best for that bar.",
        "zh": "选择 Challenge → 3 lifts 从空杆起步。左右各装 20、再加 10、再加 5 公斤。三次装片用时相加，两种杆分别保存个人最快纪录。"
      },
      {
        "en": "Switch to End-On view (V) when lining up heavy plates to stare straight down the ribbed chrome sleeve mouth.",
        "zh": "拎重片不好对准时按 V 切到 End-On 正对杆口视角，直接沿着滚花硬铬钢套瞄准穿孔。"
      },
      {
        "en": "Use IPF colors to read weight at a glance: red 25, blue 20, yellow 15, green 10, white 5, dark red 2.5, silver 1.25.",
        "zh": "按 IPF 竞赛配色一眼读重：红 25、蓝 20、黄 15、绿 10、白 5、深红 2.5、银 1.25。"
      }
    ],
    "devNoteEn": "Iron Load combines Three.js, an ordered Bayer color dither pass, and cannon-es rigid-body physics in a pure client-side browser bundle with zero login or download.",
    "devNoteZh": "《重铁套杆》基于 Three.js、有序 Bayer 彩色抖动通道与 cannon-es 刚体物理构建，纯前端浏览器即开即玩，免登录免下载。",
    "controls": [
      ["Pointer / Touch drag", "Grab, lift, and slide weight plates onto or off the sleeve", "按住拖拽抓起杠铃片，对准钢套套入或拔出"],
      ["Scroll wheel / Q & E", "Fine-tune plate pitch angle while carrying", "滚轮或 Q/E 键微调拎片俯仰倾角"],
      ["20 kg / 15 kg toggle", "Switch Olympic bar weight", "切换 20 kg / 15 kg 杠铃杆"],
      ["Strip / C", "Drop all loaded plates off the bar", "一键抖落清杆"]
    ],
    "facts": [
      ["Format", "3D Bayer-dithered physics barbell toy", "3D Bayer 抖动像素风物理套杆玩具"],
      ["Physics", "cannon-es rigid-body mass & hollow-ring collision", "cannon-es 刚体质量与中空圆环碰撞"],
      ["Plates", "7 IPF competition weights (1.25 kg – 25 kg)", "7 种 IPF 国际竞赛片（1.25 kg – 25 kg）"],
      ["Persistence", "Zero-login local browser badges & audio preference", "免登录本地保存成就徽章与音效偏好"]
    ],
    "faq": [
      {
        "question": "How is Iron Load different from a barbell plate calculator?",
        "answerEn": "Plates never teleport onto the bar. You physically lift each IPF plate against gravity and inertia and thread its hollow center ring onto the steel sleeve.",
        "answerZh": "铁片不会一键瞬移上杆。你需要亲手拎起不同质量的竞赛片，克服重力下垂和惯性摇晃，把中空圆孔套进钢杆。"
      },
      {
        "question": "Is Iron Load free to play on mobile and desktop?",
        "answerEn": "Yes. It runs directly in mobile and desktop browsers with touch drag or mouse controls and no account or install required.",
        "answerZh": "完全免费，手机和电脑浏览器打开即玩，支持单指拖拽与鼠标操作，无需下载或登录。"
      }
    ]
  },
  "diamond-pipe": {
    "h1En": "Diamond Pipe: skate the dead-end wall before you dig through",
    "h1Zh": "差一铲，先翻板：把挖钻石死胡同直接当成 3D 半管",
    "summaryEn": "A 3D WebGL2 skate-or-dig arcade game inspired by the classic dead-end diamond wall gag. Pump the curved mine tunnel, land 3D kickflips on a procedural maple board, shave the crust thinner to push your multiplier up to 20x, and choose whether to cash out or smash into a nested Matryoshka mine.",
    "summaryZh": "把经典“差一铲挖到钻石”死胡同变成 3D 半管！踩着翘头枫木滑板压弧面腾空 Kickflip，挥镐削薄土壳把倍率一路顶到 ×20，随时决定比个 🤙 收手落袋，还是砸穿墙壁钻进无限套娃的下一层矿道。",
    "premiseEn": "Everyone knows the cartoon miner who turns around one inch before diamonds. Diamond Pipe skips the misery and turns that last wall into a quarter-pipe — except breaking through might just drop you into another tunnel inside a tunnel.",
    "premiseZh": "大家都看过那张差一寸放弃挖钻石的经典梗图。这次不苦逼挥镐了，直接把死胡同土墙当半管踩板炫技——但砸穿之后可能是钻石海，也可能是无限套娃、廉价蓝石、垃圾袋或眨眼怪。",
    "mechanics": [
      {
        "en": "Thin-crust risk multiplier: shave the wall from 34 cm down toward 0 cm to multiply every trick from 1x up to 20x as glowing cracks leak what waits behind.",
        "zh": "薄壳风险倍率：挥镐把土墙从 34 cm 削薄，裂缝漏光透露墙后线索，同时把翻板倍率从 ×1 一路拉到 ×20。"
      },
      {
        "en": "Matryoshka infinite recursion vs. Mystery single layer: break through into another nested tunnel where the previous mine shrinks into a tiny doorway behind you.",
        "zh": "无限套娃 / 盲盒单层双模式：砸穿土壳钻进洞口，上一条矿道缩小成背后墙上的小门，永远纠结该收手还是再往里赌一层。"
      },
      {
        "en": "Live-swappable 3D heroes and styles: swap between 5 WebGL2 GLB skaters (H) and 3 visual passes (1/2/3: Clean 3D, bright comic, and retro Bayer dither).",
        "zh": "实时热切 5 位 3D 滑手（H 键）与 3 套渲染画风（1/2/3：Clean 3D、亮白梗图、像素抖动）。"
      }
    ],
    "tips": [
      {
        "en": "Land a flip on this layer, then exit with Q at 5 cm or less before the wall breaks. The precision bonus starts at 500 points on layer one and grows as the wall thins.",
        "zh": "在本层完成翻板落地，墙厚剩 5 厘米以内时按 Q 收手。第一层精准奖励从 500 分起，墙越薄加分越高，砸穿就失去这次机会。"
      },
      {
        "en": "Pump right (D) into the vertical curve, launch with Space, and tap Space or J/K mid-air to chain kickflips before landing cleanly.",
        "zh": "按住 D 压弧面蓄力冲墙，起跳后空中连按 Space 或 J/K 翻板，落地稳稳吃分。"
      },
      {
        "en": "Cash out early with Q when cracks turn green or red — trash bags slash your payout and blinking eyes chase you straight at the camera.",
        "zh": "看到裂缝泛绿或泛红赶紧按 Q 见好就收，砸穿垃圾袋会大缩水，砸穿眨眼怪会直接冲屏追人。"
      }
    ],
    "devNoteEn": "Built with Three.js WebGL2, number-flow odometer scoring, procedural Web Audio SFX, and a deterministic pure TypeScript ramp simulation.",
    "devNoteZh": "基于 Three.js WebGL2、number-flow 滚牌计分、纯程序化 Web Audio 音效与确定性纯 TS 弧面物理仿真构建。",
    "controls": [
      ["A / D or ← / →", "Pump back and forth along the curved quarter-pipe", "左右压板蓄力，顺着弧形土墙冲刺"],
      ["Space / W / ↑ (then J / K)", "Launch off the transition and perform mid-air flips", "起跳，空中再按执行 3D 翻板特技"],
      ["E", "Swings pickaxe to shave the crust thinner and boost multiplier", "削一铲：削薄土壳拉高倍率并透出线索"],
      ["Q", "Flash shaka and bank the current carry score", "🤙 收手：见好就收落袋当前分"],
      ["H / 1-3 / M / R", "Swap 3D hero, switch render style, mute audio, restart", "热切 3D 主角、切换画风、静音、重开"]
    ],
    "facts": [
      ["Format", "3D WebGL2 skate-or-dig arcade game", "3D WebGL2 半管挖洞街机小游戏"],
      ["Modes", "Infinite Matryoshka & Mystery single-layer", "无限套娃 / 盲盒单层双模式"],
      ["Visuals", "3 live styles & 5 swappable 3D characters", "3 套实时画风与 5 位可切换 3D 角色"],
      ["Persistence", "Zero-login local best score & thinnest survive record", "免登录本地保存最高分与最薄逃生记录"]
    ],
    "faq": [
      {
        "question": "What happens when you break all the way through the wall in Diamond Pipe?",
        "answerEn": "In Matryoshka mode you zoom straight into a nested tunnel with higher stakes; depending on the layer, you may also hit bonus diamonds, cheap blue rock, trash bags, or a blinking-eye hazard chase.",
        "answerZh": "在无限套娃模式下你会钻进倍率更高的下一层嵌套矿道；不同层还可能撞上钻石海洋、廉价蓝石、垃圾袋或眨眼怪追击。"
      },
      {
        "question": "Does Diamond Pipe work on mobile?",
        "answerEn": "Yes. Portrait and landscape mobile viewports include touch controls along the bottom bar with no login or download required.",
        "answerZh": "支持手机竖屏与横屏，底栏自带触控按键，打开即玩无需下载登录。"
      }
    ]
  },
  "label-find-tape": {
    "h1En": "Label & Find Tape: a 3D tactile everyday peeling toy",
    "h1Zh": "撕标找胶带：摸出透明胶带头、整张揭纸标与手撕辣条小包",
    "summaryEn": "A 3D tactile browser toy about everyday peeling frustrations: tilt a parcel or jam jar into side light to spot the invisible packing-tape edge, peel clean without V-splitting, rub paper residue into gray crumbs, or wrestle open a stubborn square latiao pouch by hand or with a third-person Naiwa bite assist.",
    "summaryZh": "把日常拆箱与撕标签的小烦躁做成 3D 桌面手感玩具：倾斜快递盒或果酱瓶借侧光找透明胶带头，稳稳扯整条不劈叉，低角揭纸标并把残胶搓成灰屑；第 3 关还能手撕或召唤第三人称奶蛙上嘴咬开四边撕完依然封死的辣条小包。",
    "premiseEn": "Unpacking a delivery box, peeling a paper jar label, and ripping open a slippery spicy snack pouch all live on the same tactile spectrum. Every clean strip and crumpled bit lands in a ceramic scrap tray—right until an intruder slaps a fresh sticker down or steals the prize at 100%.",
    "premiseZh": "拆快递箱、揭果酱瓶不干胶和撕方形辣条小包，在生活里本就是同一类上头的小烦躁。撕下的胶带、碎纸、胶屑和铝箔条都会堆进右下角陶瓷废料盘，清到 100% 还有人手拍新贴纸、猫爪盖章或奶蛙抢吃的尾刀反转。",
    "mechanics": [
      {
        "en": "Four-state tape edge discovery: tilt the 3D parcel or jar into grazing light and swipe across the invisible cut seam to feel the step-up, glint, and friction click.",
        "zh": "四态摸胶带头：倾斜 3D 快递盒或果酱瓶借侧光反光，划过隐藏切口靠高光和摩擦声突变摸出翘角。"
      },
      {
        "en": "Asymmetric tension peeling and label rubbing: pull packing tape steadily to avoid diagonal V-splits, and peel paper labels slowly or rub torn white backing into gray adhesive crumbs.",
        "zh": "非对称张力撕扯与搓胶：顺着方向稳拉透明胶避免斜劈叉留细丝；纸标扯破后可来回搓出灰色胶屑球清理干净。"
      },
      {
        "en": "Square latiao pouch & third-person Naiwa bite mode: rip all four serrated foil edges only to find the inner oil film still sealed, then break through by hand or let Naiwa lean in, chomp, and shake-rip.",
        "zh": "辣条小包与奶蛙嘴咬模式：四条锯齿铝箔边撕完内膜依然封死，需继续斜划破袋，或切换「奶蛙嘴咬」让桌旁第三人称奶蛙探头咬边甩头撕。"
      }
    ],
    "tips": [
      {
        "en": "Right-drag or toggle Tilt first to catch the thin specular glint along the clear packing tape seam before scratching blindly.",
        "zh": "先按右键拖拽或点「倾斜找反光」，借侧光看到透明胶带切口高光再顺势摸头。"
      },
      {
        "en": "When a paper label tears and leaves white residue, rub back and forth quickly over the patch to roll it into gray crumbs.",
        "zh": "纸标撕破留下白色残胶时，在同一片区域快速来回揉搓就能搓出灰屑球清掉。"
      },
      {
        "en": "On the latiao pouch stage, ripping all 4 outer foil edges still leaves the inner seal intact—slash diagonally across the center or let Naiwa bite straight through.",
        "zh": "辣条小包四条外边都撕完后内层油膜依然封着，记得斜划中间破袋或直接让奶蛙上嘴咬开。"
      }
    ],
    "devNoteEn": "Built with Three.js, a zero-DOM TypeScript tactile simulation using 1eurofilter and simplex-noise, and procedural Web Audio foley for tape glide, tear bursts, foil crinkles, and ceramic tray drops.",
    "devNoteZh": "基于 Three.js、接入 1eurofilter 与 simplex-noise 的零 DOM 纯 TS 物理手感仿真，以及全程序化 Web Audio 摩擦/撕裂/铝箔拟音引擎构建。",
    "controls": [
      ["Drag / Touch swipe", "Feel for the tape edge, peel tape or paper labels, rub adhesive residue, or rip foil edges", "划动找胶带头、顺向撕胶带或纸标、来回搓残胶或手撕铝箔边"],
      ["Right-drag / Tilt button", "Tilt the 3D parcel or jar into side light to reveal the tape seam", "右键拖拽或点「倾斜找反光」转动 3D 物件借侧光找切口"],
      ["Stage switcher", "Switch between Parcel Box, Jam Jar, and Latiao Pouch", "顶部切换快递盒、果酱瓶与辣条小包"],
      ["Hand / Naiwa Bite toggle", "Switch between hand ripping and third-person Naiwa chomp-and-shake on the latiao stage", "辣条关切换手撕或第三人称奶蛙嘴咬模式"]
    ],
    "facts": [
      ["Format", "3D tactile peeling browser toy", "3D 桌面触感撕标网页玩具"],
      ["Stages", "3 everyday objects (Parcel, Jam Jar, Latiao Pouch)", "3 个日常物件关卡（快递盒、果酱瓶、辣条小包）"],
      ["Audio", "Procedural Web Audio tape, paper, and foil foley", "全程序化 Web Audio 胶带、纸标与铝箔拟音"],
      ["Access", "Free in browser, zero login or download", "浏览器打开即玩，免登录免下载"]
    ],
    "faq": [
      {
        "question": "How do you find the transparent tape edge in Label & Find Tape?",
        "answerEn": "Right-drag on the canvas or click Tilt to angle the parcel box or jam jar into side light, then swipe across the tape seam until the glint, sound shift, and lifted corner catch.",
        "answerZh": "右键拖拽画面或点「倾斜找反光」让物件借侧光，再划过胶面感受反光、摩擦音变化与微小翘角即可摸出胶带头。"
      },
      {
        "question": "Why is the latiao pouch still sealed after ripping all four sides?",
        "answerEn": "That is the classic snack-pouch gag: tearing the four serrated outer foil edges leaves the inner oily plastic film intact, so you must slash diagonally across the pouch or switch to Naiwa Bite mode to break through.",
        "answerZh": "这是还原现实里最气的桥段：四条锯齿外边都撕完了内层油膜还是封着的，需要斜划袋身或切到奶蛙嘴咬模式才能真正破袋。"
      },
      {
        "question": "Is Label & Find Tape free to play on desktop and mobile?",
        "answerEn": "Yes. It runs directly in desktop and mobile browsers with mouse or touch controls and requires no account or install.",
        "answerZh": "完全免费，电脑和手机浏览器打开即玩，支持鼠标与触控操作，无需下载或登录。"
      }
    ]
  }
};
