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

export interface GameCardTag {
  label: string;
  color: string;
}

export interface GameIdentityFacts<Slug extends string = string, Binding extends string = string> {
  slug: Slug;
  name: string;
  zhName: string;
  altNames?: readonly string[];
  cardTitle: string;
  cardImage: string;
  cardLine?: string;
  image: string;
  genre: readonly string[];
  seoTitle: string;
  seoDescription: string;
  themeColor: string;
  icons: readonly GameIcon[];
  tags: readonly GameCardTag[];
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
    "slug": "flappy",
    "name": "Flappy FPV",
    "zhName": "",
    "cardTitle": "Flappy FPV",
    "cardImage": "/cards/flappy.webp",
    "image": "https://brainrush.run/flappy/og.png",
    "genre": [
      "Arcade",
      "Endless runner"
    ],
    "seoTitle": "Flappy FPV — Play First-Person 3D Flappy Bird Online Free",
    "seoDescription": "Play Flappy FPV free online: first-person 3D Flappy Bird built in Three.js. Tap, click, or press Space to fly through pipes with zero install.",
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
    "tags": [
      {
        "label": "Arcade",
        "color": "#2563eb"
      },
      {
        "label": "3D",
        "color": "#0ea5e9"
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
    "slug": "afterbell",
    "name": "Afterbell",
    "zhName": "下课铃后",
    "cardTitle": "Afterbell",
    "cardImage": "/cards/afterbell.webp",
    "image": "https://brainrush.run/og/afterbell.png",
    "genre": [
      "Puzzle",
      "Adventure"
    ],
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
    "tags": [
      {
        "label": "Puzzle",
        "color": "#147d78"
      },
      {
        "label": "Pixel",
        "color": "#d97706"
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
    "name": "Rewire City",
    "zhName": "重连之城",
    "cardTitle": "Rewire City",
    "cardImage": "/cards/rewire.webp",
    "image": "https://brainrush.run/og/rewire.png",
    "genre": [
      "Physics puzzle",
      "Sokoban",
      "Logic puzzle"
    ],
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
    "tags": [
      {
        "label": "Physics",
        "color": "#0284c7"
      },
      {
        "label": "Puzzle",
        "color": "#147d78"
      }
    ],
    "mount": "iframe",
    "workerBinding": "REWIRE_CITY",
    "legacyHosts": [
      "rewire.brainrush.run"
    ]
  },
  {
    "slug": "rush",
    "name": "Brain Rush",
    "zhName": "速算狂飙",
    "altNames": [
      "BrainRush"
    ],
    "cardTitle": "Brain Rush",
    "cardImage": "/cards/rush.webp",
    "image": "https://brainrush.run/og/rush.png",
    "genre": [
      "Educational game",
      "Mental math",
      "Vocabulary"
    ],
    "seoTitle": "Brain Rush — 60 Second Math Game & Mental Math Speed Test",
    "seoDescription": "Play Brain Rush, a free 60-second mental math speed test & Zetamac alternative. Daily challenges, custom drills, mistake book, zero login.",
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
    "tags": [
      {
        "label": "Math",
        "color": "#2563eb"
      },
      {
        "label": "60s",
        "color": "#e8643c"
      }
    ],
    "mount": "direct"
  },
  {
    "slug": "holopinch",
    "name": "HoloPinch",
    "zhName": "",
    "cardTitle": "HoloPinch",
    "cardImage": "/cards/holopinch.webp",
    "image": "https://brainrush.run/holopinch/og.png",
    "genre": [
      "AR sandbox",
      "Browser toy"
    ],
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
    "tags": [
      {
        "label": "AR Toy",
        "color": "#0d9488"
      },
      {
        "label": "3D",
        "color": "#0ea5e9"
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
    "slug": "trauma",
    "name": "Trauma",
    "zhName": "创伤",
    "cardTitle": "Trauma",
    "cardImage": "/cards/trauma.webp",
    "image": "https://brainrush.run/og/trauma.png",
    "genre": [
      "Interactive fiction",
      "Narrative game"
    ],
    "seoTitle": "Trauma · 创伤 — Interactive Paper-Ink Narrative (Free Browser)",
    "seoDescription": "Play Trauma (创伤), a free paper-ink dinner-table narrative in your browser. Hold to swallow words, release to speak, and return to listen.",
    "themeColor": "#ece7dd",
    "icons": [
      {
        "href": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' fill='%23ece7dd'/%3E%3Ccircle cx='16' cy='16' r='10' fill='none' stroke='%23141416' stroke-width='2'/%3E%3Ccircle cx='20' cy='13' r='3' fill='%23b83227'/%3E%3C/svg%3E",
        "type": "image/svg+xml"
      }
    ],
    "tags": [
      {
        "label": "Story",
        "color": "#b83227"
      },
      {
        "label": "Ink",
        "color": "#57534e"
      }
    ],
    "mount": "iframe",
    "workerBinding": "TRAUMA"
  },
  {
    "slug": "pocket",
    "name": "Tilt Jar · Pocket Shell",
    "zhName": "",
    "cardTitle": "Tilt Jar",
    "cardImage": "/cards/pocket.webp",
    "image": "https://brainrush.run/og/pocket.png",
    "genre": [
      "Arcade",
      "Physics",
      "Puzzle"
    ],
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
    "tags": [
      {
        "label": "3D Toy",
        "color": "#e8643c"
      },
      {
        "label": "Physics",
        "color": "#147d78"
      }
    ],
    "mount": "composed",
    "workerBinding": "POCKET_SHELL"
  },
  {
    "slug": "paperbag",
    "name": "Paperbag Party",
    "zhName": "纸袋派对",
    "cardTitle": "Paperbag Party",
    "cardImage": "/cards/paperbag.webp",
    "image": "https://brainrush.run/og/paperbag.png",
    "genre": [
      "Physics puzzle",
      "Party brawler"
    ],
    "seoTitle": "Paperbag Party · 纸袋派对 — Science Toy Brawler & Creek Trials",
    "seoDescription": "Play Paperbag Party (纸袋派对) free online: a 4-rule science toy brawler with 6 creek trials, 60s bot party rounds, and zero login.",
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
    "tags": [
      {
        "label": "Party",
        "color": "#e8643c"
      },
      {
        "label": "3D",
        "color": "#16a34a"
      }
    ],
    "mount": "iframe",
    "workerBinding": "PAPERBAG_PARTY"
  },
  {
    "slug": "sizzle",
    "name": "Sizzle",
    "zhName": "滋滋锅",
    "cardTitle": "Sizzle",
    "cardImage": "/cards/sizzle.webp",
    "cardLine": "Tilt the pan. Let the oil run. Hear it sizzle.",
    "image": "https://brainrush.run/og/sizzle.png",
    "genre": [
      "Sensory toy",
      "Physics",
      "3D"
    ],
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
    "tags": [
      {
        "label": "3D Toy",
        "color": "#e8532a"
      },
      {
        "label": "Physics",
        "color": "#147d78"
      }
    ],
    "mount": "iframe",
    "workerBinding": "SIZZLE"
  }
] as const satisfies readonly GameIdentityFacts[];

type RawGameFact = (typeof gameFactList)[number];
export type GameSlug = RawGameFact['slug'];
export type WorkerBinding = Extract<RawGameFact, { workerBinding: string }>['workerBinding'];
export type GameFact = GameIdentityFacts<GameSlug, WorkerBinding>;

export const gameFacts: readonly GameFact[] = gameFactList;

export const gameSlugs: GameSlug[] = gameFacts.map((game) => game.slug);
