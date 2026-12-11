// Renders the hand-authored share cards in this folder into public/og/<slug>.png (1200x630 @2x).
// Run: node scripts/cards/render.mjs <slug...>   (serve the repo root on PORT first, default 4200)
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

// playwright-core is not a BrainRush dependency; resolve it from a sibling install.
const requireFrom = process.env.PLAYWRIGHT_FROM ?? `${process.env.HOME}/dev/game/pocket-shell/`;
if (!existsSync(requireFrom)) {
  console.error(`playwright-core not found near ${requireFrom}; set PLAYWRIGHT_FROM`);
  process.exit(2);
}
const { chromium } = createRequire(requireFrom)('playwright-core');

const slugs = process.argv.slice(2);
if (slugs.length === 0) {
  console.error('usage: node scripts/cards/render.mjs <slug...>');
  process.exit(2);
}

const port = process.env.PORT ?? '4200';
const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome-stable',
  headless: true,
  args: ['--no-sandbox', '--hide-scrollbars'],
});

for (const slug of slugs) {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(`http://localhost:${port}/scripts/cards/${slug}.html`, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(350);
  await page.screenshot({ path: `/tmp/card-${slug}.png` });
  await page.close();
  // OG: 1200x630 PNG (share previews). Card: same art as a light webp for the hub grid.
  execFileSync('magick', [`/tmp/card-${slug}.png`, '-resize', '1200x630', '-strip', `public/og/${slug}.png`]);
  execFileSync('magick', [`/tmp/card-${slug}.png`, '-resize', '1200x630', '-strip', '-quality', '86', `public/cards/${slug}.webp`]);
  if (errors.length > 0) {
    console.error(`✗ ${slug}: ${errors.join(' | ')}`);
    process.exitCode = 1;
  } else {
    console.log(`✓ public/og/${slug}.png`);
  }
}

await browser.close();
