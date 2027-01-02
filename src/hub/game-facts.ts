/**
 * Lightweight routing and page-identity facts for every BrainRush game.
 *
 * This is the single slug list: catalog.ts joins the prose/FAQ payload onto `gameFacts`,
 * while the Worker imports only this module (no FAQ or long-form copy in its bundle).
 */
/**
 * How the canonical `/<slug>/` page presents the game:
 * - `iframe`: full-viewport iframe pointing at `/play/<slug>/` (static bundle or child Worker).
 * - `composed`: Worker composes the child runtime HTML into the canonical document; iframe is the fallback.
 * - `direct`: the built runtime and boot shell live in this repo and mount straight into the canonical document.
 */
export type GameMount = 'iframe' | 'composed' | 'direct';

export interface GameIcon {
  rel?: 'icon' | 'apple-touch-icon';
  href: string;
  type?: string;
  sizes?: string;
}

/**
 * Controlled gameplay vocabulary. `genre` is the single classification of what the
 * player actually does — never engine, 3D/2D, art style, run length, or marketing tags.
 */
export const GAME_GENRES = ['Arcade', 'Puzzle', 'Brawler', 'Narrative', 'Toy'] as const;
export type GameGenre = (typeof GAME_GENRES)[number];

export const GAME_STAGES = ['shipped', 'lab'] as const;
export type GameStage = (typeof GAME_STAGES)[number];

export interface GameIdentityFacts<Slug extends string = string, Binding extends string = string> {
  slug: Slug;
  stage: GameStage;
  name: string;
  zhName: string;
  altNames?: readonly string[];
  cardTitle: string;
  cardImage: string;
  cardLine?: string;
  image: string;
  genre: GameGenre;
  seoTitle: string;
  seoDescription: string;
  themeColor: string;
  icons: readonly GameIcon[];
  mount: GameMount;
  workerBinding?: Binding;
  legacyHosts?: readonly string[];
  legacyZhRedirect?: boolean;
  cameraAccess?: boolean;
}

export const HUB_THEME_COLOR = "#f7f3ec";
export const hubIcons: GameIcon[] = [
  {
    "rel": "icon",
    "href": "/favicon.ico",
    "sizes": "32x32"
  },
  {
    "rel": "icon",
    "href": "/brain-rush-icon.svg",
    "type": "image/svg+xml"
  },
  {
    "rel": "apple-touch-icon",
    "href": "/apple-touch-icon.png",
    "sizes": "180x180"
  }
];

export const hubIdentity = {
  title: "BrainRush",
  description: "Tiny browser games, science puzzles, and weird little web toys made by Liz.",
  themeColor: HUB_THEME_COLOR,
  icons: hubIcons,
};

/** Every name a game is legitimately known by, or undefined when it has none. */
export const gameAlternateNames = (
  game: Pick<GameIdentityFacts, 'zhName' | 'altNames'>,
): string[] | undefined => {
  const names = [game.zhName, ...(game.altNames ?? [])].filter((name): name is string => Boolean(name));
  return names.length > 0 ? names : undefined;
};

const gameFactList = [
  {
    "slug": "pig-highway",
    "stage": "shipped",
    "name": "Highway Pig",
    "zhName": "掉猪高速路",
    "cardTitle": "Highway Pig",
    "cardImage": "/cards/pig-highway.webp",
    "cardLine": "Fall off a packed livestock semi at 140 kg. Run real motorway traffic and shed weight until you fly.",
    "image": "https://brainrush.run/og/pig-highway.png",
    "genre": "Arcade",
    "seoTitle": "Highway Pig · 掉猪高速路 — 140 kg Pig vs. Oncoming Motorway Traffic",
    "seoDescription": "Tumble off a livestock semi at 140 kg and run real oncoming motorway traffic. Storm puddles drag you, sun burns weight 1.35× faster, and 52 kg flies.",
    "themeColor": "#0d1320",
    "icons": [
      { "href": "/pig-highway/favicon.svg", "type": "image/svg+xml" },
      { "href": "/pig-highway/favicon-32.png", "type": "image/png", "sizes": "32x32" },
      { "href": "/pig-highway/apple-touch-icon.png", "rel": "apple-touch-icon", "type": "image/png", "sizes": "180x180" }
    ],
    "mount": "iframe",
    "workerBinding": "PIG_HIGHWAY"
  },
  {
    "slug": "iron-load",
    "stage": "shipped",
    "name": "Iron Load",
    "zhName": "重铁套杆",
    "cardTitle": "Iron Load",
    "cardImage": "/cards/iron-load.webp",
    "cardLine": "Heft real IPF plates against gravity and slam the bore onto an Olympic steel sleeve.",
    "image": "https://brainrush.run/og/iron-load.png",
    "genre": "Toy",
    "seoTitle": "Iron Load · 重铁套杆 — 3D Physics Olympic Barbell Loader (Free Browser)",
    "seoDescription": "Heft real IPF weight plates from 1.25 kg to 25 kg against gravity and inertia, then slam the hollow bore onto an Olympic barbell across 4 gym skins.",
    "themeColor": "#f2eee6",
    "icons": [
      { "href": "/iron-load/favicon.svg", "type": "image/svg+xml" },
      { "href": "/iron-load/favicon-32.png", "type": "image/png", "sizes": "32x32" },
      { "href": "/iron-load/apple-touch-icon.png", "rel": "apple-touch-icon", "type": "image/png", "sizes": "180x180" }
    ],
    "mount": "composed",
    "workerBinding": "IRON_LOAD"
  },
  {
    "slug": "sizzle",
    "stage": "shipped",
    "name": "Sizzle",
    "zhName": "滋滋锅",
    "cardTitle": "Sizzle",
    "cardImage": "/cards/sizzle.webp",
    "cardLine": "Tilt the pan. Let the oil run. Hear it sizzle.",
    "image": "https://brainrush.run/og/sizzle.png",
    "genre": "Toy",
    "seoTitle": "Sizzle · 滋滋锅 — Full-Screen 3D Skillet Toy (Free Browser)",
    "seoDescription": "Play Sizzle (滋滋锅) free online: a full-screen 3D skillet toy. Tilt the pan, pool the oil, flip food mid-air, and sear it golden. Touch or phone gyro.",
    "themeColor": "#ECE6DA",
    "icons": [
      {
        "href": "/sizzle/favicon.svg",
        "type": "image/svg+xml"
      },
      {
        "href": "/sizzle/favicon-32.png",
        "type": "image/png",
        "sizes": "32x32"
      },
      {
        "href": "/sizzle/favicon-16.png",
        "type": "image/png",
        "sizes": "16x16"
      },
      {
        "href": "/sizzle/apple-touch-icon.png",
        "rel": "apple-touch-icon",
        "type": "image/png",
        "sizes": "180x180"
      }
    ],
    "mount": "iframe",
    "workerBinding": "SIZZLE"
  },
  {
    "slug": "paperbag",
    "stage": "shipped",
    "name": "Paperbag Party",
    "zhName": "纸袋派对",
    "cardTitle": "Paperbag Party",
    "cardImage": "/cards/paperbag.webp",
    "image": "https://brainrush.run/og/paperbag.png",
    "genre": "Brawler",
    "seoTitle": "Paperbag Party · 纸袋派对 — Hand-Drawn 3D Sticky Physics Brawl",
    "seoDescription": "Play Paperbag Party (纸袋派对) free: a hand-drawn 3D sticky physics brawl with goo balls, chain powder barrels, dashes, and rival paperbags to steal.",
    "themeColor": "#7CCFD0",
    "icons": [
      {
        "href": "/paperbag/favicon.svg",
        "type": "image/svg+xml"
      },
      {
        "href": "/paperbag/favicon-32.png",
        "type": "image/png",
        "sizes": "32x32"
      },
      {
        "href": "/paperbag/apple-touch-icon.png",
        "rel": "apple-touch-icon",
        "type": "image/png",
        "sizes": "180x180"
      }
    ],
    "mount": "iframe",
    "workerBinding": "PAPERBAG_PARTY"
  },
  {
    "slug": "flappy",
    "stage": "shipped",
    "name": "Flappy Canyon",
    "zhName": "",
    "altNames": [
      "Flappy FPV"
    ],
    "cardTitle": "Flappy Canyon",
    "cardImage": "/cards/flappy.webp",
    "image": "https://brainrush.run/flappy/og.png",
    "genre": "Arcade",
    "seoTitle": "Flappy Canyon — Play First-Person 3D Flappy Bird Online Free",
    "seoDescription": "Play Flappy Canyon (Flappy FPV) free online: 3D canyon Flappy Bird built in Three.js. Tap, click, or press Space to fly through pipes with zero install.",
    "themeColor": "#1b66c9",
    "icons": [
      {
        "href": "/flappy/favicon-32.png",
        "type": "image/png",
        "sizes": "32x32"
      },
      {
        "href": "/flappy/apple-touch-icon.png",
        "rel": "apple-touch-icon",
        "type": "image/png",
        "sizes": "180x180"
      }
    ],
    "mount": "iframe",
    "workerBinding": "FLAPPY_FPV",
    "legacyHosts": [
      "flappybird.lizliz.xyz"
    ],
    "legacyZhRedirect": true
  },
  {
    "slug": "rush",
    "stage": "shipped",
    "name": "Brain Rush",
    "zhName": "速算狂飙",
    "altNames": [
      "BrainRush"
    ],
    "cardTitle": "Brain Rush",
    "cardImage": "/cards/rush.webp",
    "image": "https://brainrush.run/og/rush.png",
    "genre": "Arcade",
    "seoTitle": "Brain Rush — 60s Falling-Answer Math & Vocab Arcade",
    "seoDescription": "Slide to catch the falling right answer in 60 seconds: mental math and English-Chinese vocab arcade with combos, daily challenge and mistake drills.",
    "themeColor": "#070B18",
    "icons": [
      {
        "href": "/rush/favicon.ico",
        "sizes": "32x32"
      },
      {
        "href": "/rush/brain-rush-icon.svg",
        "type": "image/svg+xml"
      },
      {
        "href": "/rush/apple-touch-icon.png",
        "rel": "apple-touch-icon",
        "type": "image/png",
        "sizes": "180x180"
      }
    ],
    "mount": "direct"
  },
  {
    "slug": "holopinch",
    "stage": "shipped",
    "name": "HoloPinch",
    "zhName": "",
    "cardTitle": "HoloPinch",
    "cardImage": "/cards/holopinch.webp",
    "image": "https://brainrush.run/holopinch/og.png",
    "genre": "Toy",
    "seoTitle": "HoloPinch — MediaPipe Hand Tracking & WebGL Hologram Demo",
    "seoDescription": "Play HoloPinch, a browser AR hologram using live MediaPipe hand tracking or mouse/keyboard controls. Five interactive 3D forms, zero install.",
    "themeColor": "#0a0a0c",
    "icons": [
      {
        "href": "/holopinch/favicon.svg",
        "type": "image/svg+xml"
      },
      {
        "href": "/holopinch/favicon-32.png",
        "type": "image/png",
        "sizes": "32x32"
      },
      {
        "href": "/holopinch/favicon.ico",
        "sizes": "any"
      },
      {
        "href": "/holopinch/apple-touch-icon.png",
        "rel": "apple-touch-icon",
        "type": "image/png",
        "sizes": "180x180"
      }
    ],
    "mount": "iframe",
    "workerBinding": "HOLOPINCH",
    "legacyHosts": [
      "holopinch.lizliz.xyz"
    ],
    "legacyZhRedirect": true,
    "cameraAccess": true
  },
  {
    "slug": "diamond-pipe",
    "stage": "lab",
    "name": "Diamond Pipe",
    "zhName": "差一铲，先翻板",
    "cardTitle": "Diamond Pipe",
    "cardImage": "/cards/diamond-pipe.webp",
    "cardLine": "Turn the classic dead-end diamond wall into a 3D quarter-pipe. Shave it razor-thin, kickflip, or break through into an infinite nested mine.",
    "image": "https://brainrush.run/og/diamond-pipe.png",
    "genre": "Arcade",
    "seoTitle": "Diamond Pipe · 差一铲，先翻板 — 3D Halfpipe Matryoshka Mine (Free Browser)",
    "seoDescription": "Carve a 3D dead-end diamond wall like a quarter-pipe, kickflip up to 20x multiplier, cash out early, or smash into an infinite nested mine.",
    "themeColor": "#201712",
    "icons": [
      { "href": "/diamond-pipe/favicon.svg", "type": "image/svg+xml" },
      { "href": "/diamond-pipe/favicon-32.png", "type": "image/png", "sizes": "32x32" },
      { "href": "/diamond-pipe/apple-touch-icon.png", "rel": "apple-touch-icon", "type": "image/png", "sizes": "180x180" }
    ],
    "mount": "composed",
    "workerBinding": "DIAMOND_PIPE"
  },
  {
    "slug": "label-find-tape",
    "stage": "lab",
    "name": "Label Find Tape",
    "zhName": "撕标找胶带",
    "cardTitle": "Label Find Tape",
    "cardImage": "/cards/label-find-tape.webp",
    "cardLine": "60s Shift: parcel tape, jam jar label, 4-edge latiao pouch—1–3 star cleanliness × speed grading, FLAWLESS ×1.5 bonus, procedural frog mascot.",
    "image": "https://brainrush.run/og/label-find-tape.png",
    "genre": "Toy",
    "seoTitle": "Label Find Tape · 撕标找胶带 — 3D Tactile Tape Peeling Toy | Brain Rush",
    "seoDescription": "Run a 60s unboxing Shift: parcel tape, jam jar label, 4-edge latiao pouch, 1–3 star cleanliness × speed grading, FLAWLESS ×1.5 bonus, local best.",
    "themeColor": "#281e16",
    "icons": [
      { "href": "/label-find-tape/favicon.svg", "type": "image/svg+xml" },
      { "href": "/label-find-tape/favicon-32.png", "type": "image/png", "sizes": "32x32" },
      { "href": "/label-find-tape/apple-touch-icon.png", "rel": "apple-touch-icon", "type": "image/png", "sizes": "180x180" }
    ],
    "mount": "iframe",
    "workerBinding": "LABEL_FIND_TAPE"
  },
  {
    "slug": "lunar-logic",
    "stage": "lab",
    "name": "Lunar Logic",
    "zhName": "朔望算局",
    "cardTitle": "Lunar Logic",
    "cardImage": "/cards/lunar-logic.webp",
    "cardLine": "Weave number patterns into moonlit card combos to shatter enemy locks.",
    "image": "https://brainrush.run/og/lunar-logic.png",
    "genre": "Puzzle",
    "seoTitle": "Lunar Logic — Moonlit Observatory Card Roguelike",
    "seoDescription": "Play Lunar Logic free in your browser: weave number patterns into moonlit card combos, shatter enemy locks, and climb the observatory.",
    "themeColor": "#0D1324",
    "icons": [
      { "href": "/lunar-logic/favicon.svg", "type": "image/svg+xml" },
      { "href": "/lunar-logic/favicon-32.png", "type": "image/png", "sizes": "32x32" },
      { "href": "/lunar-logic/apple-touch-icon.png", "rel": "apple-touch-icon", "type": "image/png", "sizes": "180x180" }
    ],
    "mount": "iframe",
    "workerBinding": "LUNAR_LOGIC"
  },
  {
    "slug": "pocket",
    "stage": "lab",
    "name": "Tilt Jar · Pocket Shell",
    "zhName": "",
    "cardTitle": "Tilt Jar",
    "cardImage": "/cards/pocket.webp",
    "image": "https://brainrush.run/og/pocket.png",
    "genre": "Puzzle",
    "seoTitle": "Tilt Jar · Pocket Shell — Physics Merge Jar Inside a 3D Toy (Free Browser)",
    "seoDescription": "Tilt a 3D pocket console to aim and roll cute creatures inside a glass jar. Drop twins to merge and evolve up to King Blob.",
    "themeColor": "#E8E4DC",
    "icons": [
      {
        "href": "/pocket/favicon-32.png",
        "type": "image/png",
        "sizes": "32x32"
      },
      {
        "href": "/pocket/apple-touch-icon.png",
        "rel": "apple-touch-icon",
        "type": "image/png",
        "sizes": "180x180"
      }
    ],
    "mount": "composed",
    "workerBinding": "POCKET_SHELL"
  },
  {
    "slug": "afterbell",
    "stage": "lab",
    "name": "Afterbell",
    "zhName": "下课铃后",
    "cardTitle": "Afterbell",
    "cardImage": "/cards/afterbell.webp",
    "image": "https://brainrush.run/og/afterbell.png",
    "genre": "Puzzle",
    "seoTitle": "Afterbell — Night-Campus Science Puzzle Game (Free Browser)",
    "seoDescription": "Play Afterbell (下课铃后), a free night-campus science puzzle game. Bend light, ring brass bells, bridge circuits, and grow vines across six wings.",
    "themeColor": "#0e1522",
    "icons": [
      {
        "href": "/afterbell/favicon.svg",
        "type": "image/svg+xml"
      },
      {
        "href": "/afterbell/favicon-32.png",
        "type": "image/png",
        "sizes": "32x32"
      },
      {
        "href": "/afterbell/apple-touch-icon.png",
        "rel": "apple-touch-icon",
        "type": "image/png",
        "sizes": "180x180"
      }
    ],
    "mount": "iframe",
    "workerBinding": "AFTERBELL",
    "legacyHosts": [
      "afterbell.brainrush.run"
    ]
  },
  {
    "slug": "rewire",
    "stage": "lab",
    "name": "Rewire City",
    "zhName": "重连之城",
    "cardTitle": "Rewire City",
    "cardImage": "/cards/rewire.webp",
    "image": "https://brainrush.run/og/rewire.png",
    "genre": "Puzzle",
    "seoTitle": "Rewire City — Physics & Sokoban Subway Puzzle (Free Online)",
    "seoDescription": "Play Rewire City, a free flooded-subway physics & sokoban puzzle. Push steel to bridge live water, block surges with wood, and time the 07:15 train.",
    "themeColor": "#060b0e",
    "icons": [
      {
        "href": "/rewire/favicon.svg",
        "type": "image/svg+xml"
      },
      {
        "href": "/rewire/favicon-32.png",
        "type": "image/png",
        "sizes": "32x32"
      },
      {
        "href": "/rewire/apple-touch-icon.png",
        "rel": "apple-touch-icon",
        "type": "image/png",
        "sizes": "180x180"
      }
    ],
    "mount": "iframe",
    "workerBinding": "REWIRE_CITY",
    "legacyHosts": [
      "rewire.brainrush.run"
    ]
  },
  {
    "slug": "trauma",
    "stage": "lab",
    "name": "Trauma",
    "zhName": "创伤",
    "cardTitle": "Trauma",
    "cardImage": "/cards/trauma.webp",
    "image": "https://brainrush.run/og/trauma.png",
    "genre": "Narrative",
    "seoTitle": "Trauma · 创伤 — Interactive Paper-Ink Narrative (Free Browser)",
    "seoDescription": "Play Trauma (创伤), a free paper-ink dinner-table narrative in your browser. Hold to swallow words, release to speak, and return to listen.",
    "themeColor": "#ece7dd",
    "icons": [
      {
        "href": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23ece7dd'/%3E%3Ccircle cx='16' cy='16' r='10' fill='none' stroke='%23141416' stroke-width='2'/%3E%3Ccircle cx='20' cy='13' r='3' fill='%23b83227'/%3E%3C/svg%3E",
        "type": "image/svg+xml"
      }
    ],
    "mount": "iframe",
    "workerBinding": "TRAUMA"
  },
  {
    "slug": "firsthand",
    "stage": "lab",
    "name": "Firsthand",
    "zhName": "亲历",
    "cardTitle": "Firsthand",
    "cardImage": "/cards/firsthand.webp",
    "cardLine": "Crank the mint and watch what your banknote can still buy.",
    "image": "https://brainrush.run/og/firsthand.png",
    "genre": "Puzzle",
    "seoTitle": "Firsthand · 亲历 — Money & Markets Puzzle Game | Brain Rush",
    "seoDescription": "Play Firsthand on Brain Rush. Operate a printing press, follow the price of bread and explore purchasing power in a free landscape browser puzzle.",
    "themeColor": "#f7f1e3",
    "icons": [
      {
        "href": "/firsthand/favicon.svg",
        "type": "image/svg+xml"
      },
      {
        "href": "/firsthand/favicon-32.png",
        "type": "image/png",
        "sizes": "32x32"
      },
      {
        "href": "/firsthand/apple-touch-icon.png",
        "rel": "apple-touch-icon",
        "type": "image/png",
        "sizes": "180x180"
      }
    ],
    "mount": "iframe",
    "workerBinding": "FIRSTHAND",
    "legacyHosts": [
      "firsthand.brainrush.run"
    ]
  }
] as const satisfies readonly GameIdentityFacts[];

type RawGameFact = (typeof gameFactList)[number];
export type GameSlug = RawGameFact['slug'];
export type WorkerBinding = Extract<RawGameFact, { workerBinding: string }>['workerBinding'];
export type GameFact = GameIdentityFacts<GameSlug, WorkerBinding>;

export const gameFacts: readonly GameFact[] = gameFactList;

export const gameSlugs: GameSlug[] = gameFacts.map((game) => game.slug);
