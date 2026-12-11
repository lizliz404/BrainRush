import { copyFile, mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { games, llmsTxt, robotsTxt, sitemapXml } from '../src/hub/catalog.ts';
import { renderGamePage } from '../src/hub/GamePage.tsx';
import { renderHomePage } from '../src/hub/HomePage.tsx';
import { renderNotFoundPage } from '../src/hub/NotFoundPage.tsx';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const playRushDistDir = path.join(distDir, 'play', 'rush');
const rushStorefrontDir = path.join(distDir, 'rush');

async function copyPublicAssets() {
  const cardsDistDir = path.join(distDir, 'cards');
  const ogDistDir = path.join(distDir, 'og');
  const fontsDistDir = path.join(distDir, 'fonts');
  await mkdir(playRushDistDir, { recursive: true });
  await mkdir(rushStorefrontDir, { recursive: true });
  await mkdir(cardsDistDir, { recursive: true });
  await mkdir(ogDistDir, { recursive: true });
  await mkdir(fontsDistDir, { recursive: true });

  const hubFontAssets: Array<[source: string, fileName: string]> = [
    [
      path.join(root, 'node_modules/@fontsource/silkscreen/files/silkscreen-latin-700-normal.woff2'),
      'silkscreen-latin-700-normal.woff2',
    ],
    [
      path.join(root, 'node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2'),
      'jetbrains-mono-latin-wght-normal.woff2',
    ],
    [
      path.join(root, 'src/assets/fonts/zcool-huangyou-ui.woff2'),
      'zcool-huangyou-ui.woff2',
    ],
  ];

  for (const [source, fileName] of hubFontAssets) {
    await copyFile(source, path.join(fontsDistDir, fileName));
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

  // Hand-authored share cards: one 1200x630 poster per game, also used as the hub card art.
  const ogCards = ['rush', 'pocket', 'trauma'];
  for (const slug of ogCards) {
    await copyFile(path.join(root, 'public', 'og', `${slug}.png`), path.join(ogDistDir, `${slug}.png`));
  }
}

async function main() {
  await mkdir(distDir, { recursive: true });
  await rm(path.join(distDir, 'games'), { recursive: true, force: true });
  await rm(path.join(distDir, 'hub'), { recursive: true, force: true });
  for (const game of games) {
    await rm(path.join(distDir, game.slug), { recursive: true, force: true });
  }

  await copyPublicAssets();

  await writeFile(path.join(distDir, 'index.html'), renderHomePage());
  for (const game of games) {
    const dir = path.join(distDir, game.slug);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, 'index.html'), renderGamePage(game));
  }
  await writeFile(path.join(distDir, '404.html'), renderNotFoundPage());
  await writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml());
  await writeFile(path.join(distDir, 'robots.txt'), robotsTxt());
  await writeFile(path.join(distDir, 'llms.txt'), llmsTxt());

  console.log(`Built BrainRush React SSG pages for ${games.length} games.`);
}

await main();
