import { copyFile, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { games, llmsTxt, renderGameMarkdown, robotsTxt, sitemapXml } from '../src/hub/catalog.ts';
import { renderGamePage, renderRushDirectPage } from '../src/hub/GamePage.tsx';
import { renderHomePage } from '../src/hub/HomePage.tsx';
import { renderNotFoundPage } from '../src/hub/NotFoundPage.tsx';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const playRushDistDir = path.join(distDir, 'play', 'rush');
const rushStorefrontDir = path.join(distDir, 'rush');

function extractRushRuntimeHeadTags(playRushHtml: string): string {
  const tags: string[] = [];
  for (const match of playRushHtml.matchAll(/<link\b[^>]*href=["'](\/play\/rush\/assets\/[^"']+)["'][^>]*>/gi)) {
    const tag = match[0];
    if (/\brel=["'](?:stylesheet|modulepreload|preload)["']/i.test(tag)) {
      tags.push(tag);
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

  // Single lightweight pixel brand font (7.5 KB). Body text uses native OS sans (0 KB).
  await copyFile(
    path.join(root, 'node_modules/@fontsource/silkscreen/files/silkscreen-latin-700-normal.woff2'),
    path.join(fontsDistDir, 'silkscreen-latin-700-normal.woff2'),
  );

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

  // Hand-authored share cards: one 1200x630 poster per game.
  const ogCards = ['rush', 'pocket', 'trauma'];
  for (const slug of ogCards) {
    await copyFile(path.join(root, 'public', 'og', `${slug}.png`), path.join(ogDistDir, `${slug}.png`));
  }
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

  const playRushHtml = await readFile(path.join(playRushDistDir, 'index.html'), 'utf8');
  const rushRuntimeHeadHtml = extractRushRuntimeHeadTags(playRushHtml);

  await writeFile(path.join(distDir, 'index.html'), renderHomePage());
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
