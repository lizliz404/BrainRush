import {
  GAME_GENRES,
  GAME_STAGES,
  gameFacts,
  gameAlternateNames,
  hubIdentity,
  hubIcons,
  HUB_THEME_COLOR,
  type GameGenre,
  type GameIcon,
  type GameIdentityFacts,
  type GameMount,
  type GameSlug,
  type GameStage,
  type WorkerBinding,
} from './game-facts.ts';
import { gameContent, type BilingualLine, type FaqItem, type GameContent } from './game-content.ts';

export { GAME_STAGES, gameAlternateNames, hubIdentity, hubIcons, HUB_THEME_COLOR };
export type {
  BilingualLine,
  FaqItem,
  GameContent,
  GameGenre,
  GameIcon,
  GameIdentityFacts,
  GameMount,
  GameSlug,
  GameStage,
  WorkerBinding,
};

export const siteUrl = 'https://brainrush.run';
export const contentUpdatedAt = '2026-12-31';

export interface GameEntry extends GameIdentityFacts<GameSlug, WorkerBinding>, GameContent {}

export const games: GameEntry[] = gameFacts.map((fact) => ({ ...fact, ...gameContent[fact.slug] }));
export const shippedGames: GameEntry[] = games.filter((game) => game.stage === 'shipped');
export const labGames: GameEntry[] = games.filter((game) => game.stage === 'lab');

export const gameSlugs: GameSlug[] = gameFacts.map((game) => game.slug);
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
    `- Genre: ${game.genre}`,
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
      (game) => `### ${game.cardTitle}${game.zhName ? ` · ${game.zhName}` : ''}

- Playable URL: ${absolute(canonicalPath(game.slug))}
- Genre: ${game.genre}
- Full bilingual Markdown doc: ${absolute(gameMarkdownPath(game.slug))}
- Summary: ${game.summaryEn}
- 中文简介: ${game.summaryZh}
- Controls: ${game.controls.map(([input, action]) => `${input} = ${action}`).join('; ')}
`,
    )
    .join('\n');

  return `# BrainRush

> BrainRush (${siteUrl}/) is a collection of tiny browser games, science puzzles, and interactive web toys made by Liz (https://lizliz.xyz/). Open any URL to play straight in the browser with no login or download; progress stays locally on your device (anonymous page analytics only). Each game page opens directly into a full-viewport playable experience (${games.length} games, each joined from the catalog), publishes VideoGame + FAQPage JSON-LD structured data, and links via \`<link rel="alternate" type="text/markdown">\` to a full bilingual Markdown specification under \`/games/<slug>.md\`. Every game's genre comes from one controlled gameplay vocabulary: ${GAME_GENRES.join(', ')}.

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
