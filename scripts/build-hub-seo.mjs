import { copyFile, mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { games } from './seo/catalog.mjs';
import { gamePage, homePage, llmsTxt, notFoundPage, robotsTxt, sitemapXml } from './seo/render.mjs';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const playRushDistDir = path.join(distDir, 'play', 'rush');
const rushStorefrontDir = path.join(distDir, 'rush');

async function copyPublicAssets() {
  await mkdir(playRushDistDir, { recursive: true });
  await mkdir(rushStorefrontDir, { recursive: true });
  await mkdir(path.join(distDir, 'hub'), { recursive: true });

  const rushRuntimeAssets = [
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
  const rushStorefrontAssets = [
    'brain-rush-icon.svg',
    'brain-rush-social.png',
    'brain-rush-social.svg',
  ];

  for (const file of rushRuntimeAssets) {
    await copyFile(path.join(root, 'public', file), path.join(playRushDistDir, file));
  }
  for (const file of rootAssets) {
    await copyFile(path.join(root, 'public', file), path.join(distDir, file));
  }
  for (const file of rushStorefrontAssets) {
    await copyFile(path.join(root, 'public', file), path.join(rushStorefrontDir, file));
  }
  for (const file of ['afterbell.svg', 'rewire.svg', 'rush.svg', 'flappy.svg', 'holopinch.svg']) {
    await copyFile(path.join(root, 'public', 'hub', file), path.join(distDir, 'hub', file));
  }
}

async function main() {
  await mkdir(distDir, { recursive: true });
  await rm(path.join(distDir, 'games'), { recursive: true, force: true });
  for (const game of games) {
    await rm(path.join(distDir, game.slug), { recursive: true, force: true });
  }

  await copyPublicAssets();

  await writeFile(path.join(distDir, 'index.html'), homePage());
  for (const game of games) {
    const dir = path.join(distDir, game.slug);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, 'index.html'), gamePage(game));
  }
  await writeFile(path.join(distDir, '404.html'), notFoundPage());
  await writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml());
  await writeFile(path.join(distDir, 'robots.txt'), robotsTxt());
  await writeFile(path.join(distDir, 'llms.txt'), llmsTxt());

  console.log(`Built BrainRush Arcade single-URL playable SEO pages for ${games.length} games.`);
}

await main();
