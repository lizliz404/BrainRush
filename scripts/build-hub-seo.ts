import { copyFile, cp, mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { games, llmsTxt, renderGameMarkdown, robotsTxt, sitemapXml } from '../src/hub/catalog.ts';
import { renderGamePage, renderRushDirectPage } from '../src/hub/GamePage.tsx';
import { hubHomeCss } from '../src/hub/Document.tsx';
import { renderHomePage } from '../src/hub/HomePage.tsx';
import { renderNotFoundPage } from '../src/hub/NotFoundPage.tsx';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const playRushDistDir = path.join(distDir, 'play', 'rush');
const rushStorefrontDir = path.join(distDir, 'rush');

async function buildRushPreloadTags(): Promise<string[]> {
  const assetsDir = path.join(playRushDistDir, 'assets');
  const entries = await readdir(assetsDir);
  const preloads: string[] = [];
  const spriteAtlas = entries.find((f) => /^pixel-roster-.*\.png$/i.test(f));
  if (spriteAtlas) {
    preloads.push(`<link rel="preload" href="/play/rush/assets/${spriteAtlas}" as="image" type="image/png">`);
  }
  const displayFont = entries.find((f) => /^alimama-shuheiti-ui-.*\.woff2$/i.test(f));
  if (displayFont) {
    preloads.push(
      `<link rel="preload" href="/play/rush/assets/${displayFont}" as="font" type="font/woff2" crossorigin>`,
    );
  }
  return preloads;
}

function extractRushRuntimeHeadTags(playRushHtml: string, extraPreloads: string[]): string {
  const tags: string[] = [];
  const seenHrefs = new Set<string>();
  for (const match of playRushHtml.matchAll(/<link\b[^>]*href=["'](\/play\/rush\/assets\/[^"']+)["'][^>]*>/gi)) {
    const tag = match[0];
    if (/\brel=["'](?:stylesheet|modulepreload|preload)["']/i.test(tag)) {
      tags.push(tag);
      seenHrefs.add(match[1]);
    }
  }
  for (const tag of extraPreloads) {
    const href = tag.match(/href=["']([^"']+)["']/i)?.[1];
    if (href && !seenHrefs.has(href)) {
      tags.push(tag);
      seenHrefs.add(href);
    }
  }
  const moduleScripts = [
    ...playRushHtml.matchAll(/<script\b[^>]*type=["']module["'][^>]*src=["'](\/play\/rush\/assets\/[^"']+\.js)["'][^>]*><\/script>/gi),
  ].map((match) => match[0]);
  if (moduleScripts.length === 0) {
    throw new Error('dist/play/rush/index.html has no /play/rush/assets/*.js module script; run `vite build` first.');
  }
  tags.push(...moduleScripts);
  return tags.join('');
}

async function copyPublicAssets() {
  const cardsDistDir = path.join(distDir, 'cards');
  const ogDistDir = path.join(distDir, 'og');
  const fontsDistDir = path.join(distDir, 'fonts');
  await mkdir(playRushDistDir, { recursive: true });
  await mkdir(rushStorefrontDir, { recursive: true });
  await mkdir(cardsDistDir, { recursive: true });
  await mkdir(ogDistDir, { recursive: true });
  await mkdir(fontsDistDir, { recursive: true });

  // Brand fonts reused from the gameplay bundle: Silkscreen 400/700 (pixel display) + JetBrains Mono variable (UI mono).
  const fontFiles: Array<[string, string]> = [
    ['node_modules/@fontsource/silkscreen/files/silkscreen-latin-700-normal.woff2', 'silkscreen-latin-700-normal.woff2'],
    ['node_modules/@fontsource/silkscreen/files/silkscreen-latin-400-normal.woff2', 'silkscreen-latin-400-normal.woff2'],
    [
      'node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2',
      'jetbrains-mono-latin-wght-normal.woff2',
    ],
  ];
  for (const [src, dest] of fontFiles) {
    await copyFile(path.join(root, src), path.join(fontsDistDir, dest));
  }

  const rushRuntimeAssets = [
    'brain-rush-icon.svg',
    'brain-rush-social.png',
    'brain-rush-social.svg',
    'pep-words-logo.svg',
    'wechat-qr.png',
    'favicon.ico',
    'apple-touch-icon.png',
  ];
  const sharedBrandAssets = [
    'brain-rush-icon.svg',
    'brain-rush-social.png',
    'brain-rush-social.svg',
  ];
  const rootIconAssets = [
    'favicon.ico',
    'apple-touch-icon.png',
  ];

  for (const file of rushRuntimeAssets) {
    await copyFile(path.join(root, 'public', file), path.join(playRushDistDir, file));
  }
  for (const file of sharedBrandAssets) {
    await copyFile(path.join(root, 'public', file), path.join(distDir, file));
    await copyFile(path.join(root, 'public', file), path.join(rushStorefrontDir, file));
  }
  for (const file of rootIconAssets) {
    await copyFile(path.join(root, 'public', file), path.join(distDir, file));
  }
  for (const game of games) {
    await copyFile(
      path.join(root, 'public', 'cards', `${game.slug}.webp`),
      path.join(cardsDistDir, `${game.slug}.webp`),
    );
  }

  // Hand-authored share cards: one 1200x630 poster for the hub and per upgraded game.
  const ogCards = ['hub', 'rush', 'pocket', 'trauma', 'paperbag', 'sizzle', 'afterbell', 'rewire'];
  for (const slug of ogCards) {
    await copyFile(path.join(root, 'public', 'og', `${slug}.png`), path.join(ogDistDir, `${slug}.png`));
  }

  // Embedded static game bundles (served directly by env.ASSETS until standalone Worker binding is provisioned).
  const playPaperbagSrcDir = path.join(root, 'public', 'play', 'paperbag');
  const playPaperbagDistDir = path.join(distDir, 'play', 'paperbag');
  await rm(playPaperbagDistDir, { recursive: true, force: true });
  await cp(playPaperbagSrcDir, playPaperbagDistDir, { recursive: true });

  const playSizzleSrcDir = path.join(root, 'public', 'play', 'sizzle');
  const playSizzleDistDir = path.join(distDir, 'play', 'sizzle');
  await rm(playSizzleDistDir, { recursive: true, force: true });
  await cp(playSizzleSrcDir, playSizzleDistDir, { recursive: true });
}

async function main() {
  await mkdir(distDir, { recursive: true });
  await rm(path.join(distDir, 'games'), { recursive: true, force: true });
  await rm(path.join(distDir, 'hub'), { recursive: true, force: true });
  await rm(path.join(distDir, 'fonts'), { recursive: true, force: true });
  for (const game of games) {
    await rm(path.join(distDir, game.slug), { recursive: true, force: true });
  }

  await copyPublicAssets();

  const playRushHtmlPath = path.join(playRushDistDir, 'index.html');
  let playRushHtml = await readFile(playRushHtmlPath, 'utf8');
  const rushPreloads = await buildRushPreloadTags();
  const missingPreloads = rushPreloads.filter((tag) => {
    const href = tag.match(/href=["']([^"']+)["']/i)?.[1];
    return href ? !playRushHtml.includes(href) : false;
  });
  if (missingPreloads.length > 0 && playRushHtml.includes('</head>')) {
    playRushHtml = playRushHtml.replace('</head>', `    ${missingPreloads.join('\n    ')}\n  </head>`);
    await writeFile(playRushHtmlPath, playRushHtml);
  }
  const rushRuntimeHeadHtml = extractRushRuntimeHeadTags(playRushHtml, rushPreloads);

  await writeFile(path.join(distDir, 'index.html'), renderHomePage());
  await writeFile(path.join(distDir, 'hub.css'), hubHomeCss);
  const gamesMdDir = path.join(distDir, 'games');
  await mkdir(gamesMdDir, { recursive: true });
  for (const game of games) {
    const dir = path.join(distDir, game.slug);
    await mkdir(dir, { recursive: true });
    const html = game.slug === 'rush' ? renderRushDirectPage(game, rushRuntimeHeadHtml) : renderGamePage(game);
    await writeFile(path.join(dir, 'index.html'), html);
    await writeFile(path.join(gamesMdDir, `${game.slug}.md`), renderGameMarkdown(game));
  }
  await writeFile(path.join(distDir, '404.html'), renderNotFoundPage());
  await writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml());
  await writeFile(path.join(distDir, 'robots.txt'), robotsTxt());
  await writeFile(path.join(distDir, 'llms.txt'), llmsTxt());
  await rm(path.join(distDir, '_headers'), { force: true });

  console.log(`Built BrainRush React SSG pages for ${games.length} games (direct-mount /rush/).`);
}

await main();
