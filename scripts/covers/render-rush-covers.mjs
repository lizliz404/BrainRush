// Renders every Brain Rush channel cover from scripts/covers/rush-cover.html.
// Usage: node scripts/covers/render-rush-covers.mjs [preset...]
// Serves the repo root itself (playwright-core resolved from a sibling install, same as scripts/cards/render.mjs).
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { extname, join, resolve } from 'node:path';

const repoRoot = resolve(import.meta.dirname, '..', '..');
const requireFrom = process.env.PLAYWRIGHT_FROM ?? `${process.env.HOME}/dev/game/pocket-shell/`;
if (!existsSync(requireFrom)) {
  console.error(`playwright-core not found near ${requireFrom}; set PLAYWRIGHT_FROM`);
  process.exit(2);
}
const { chromium } = createRequire(requireFrom)('playwright-core');

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

const server = createServer((req, res) => {
  try {
    const url = new URL(req.url, 'http://localhost');
    const rel = decodeURIComponent(url.pathname).replace(/^\/+/, '');
    const file = join(repoRoot, rel);
    if (!file.startsWith(repoRoot) || !existsSync(file)) {
      res.writeHead(404).end('not found');
      return;
    }
    res.writeHead(200, { 'content-type': MIME[extname(file).toLowerCase()] || 'application/octet-stream' });
    res.end(readFileSync(file));
  } catch (err) {
    res.writeHead(500).end(String(err));
  }
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

const TARGETS = [
  {
    name: 'og',
    preset: 'og', w: 1200, h: 630,
    png: ['public/og/rush.png', 'public/brain-rush-social.png'],
    webp: { file: 'public/cards/rush.webp', width: 800, height: 420, quality: 78 },
  },
  {
    name: 'toy',
    preset: 'toy', w: 1200, h: 900,
    png: ['bilibili-toy/assets/poster.png'],
  },
  {
    name: 'douyin',
    preset: 'douyin', w: 1080, h: 1920,
    jpg: [{ file: 'douyin-xiaozhan/assets/covers/cover-9x16.jpg', quality: 88 }],
  },
  {
    name: 'taptap',
    preset: 'taptap', w: 600, h: 800,
    webp: { file: 'taptap-play/cover.webp', quality: 86 },
  },
  {
    name: 'douyinpc',
    preset: 'douyinpc', w: 1280, h: 720,
    jpg: [{ file: 'douyin-xiaozhan/assets/covers/pc-cover-16x9.jpg', quality: 88 }],
  },
];

const only = process.argv.slice(2);
const chosen = only.length ? TARGETS.filter((t) => only.includes(t.name)) : TARGETS;

const browser = await chromium.launch({
  executablePath: '/usr/bin/google-chrome-stable',
  headless: true,
  args: ['--no-sandbox', '--hide-scrollbars', '--force-color-profile=srgb'],
});

for (const t of chosen) {
  const page = await browser.newPage({ viewport: { width: t.w, height: t.h }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  const url = `${base}/scripts/covers/rush-cover.html?preset=${t.preset}&w=${t.w}&h=${t.h}`;
  const resp = await page.goto(url, { waitUntil: 'load' });
  if (!resp || !resp.ok()) throw new Error(`${t.name}: cover page returned ${resp ? resp.status() : 'no response'}`);
  await page.evaluate(() => window.__coverReady);
  await page.waitForTimeout(120);
  const shot = `/tmp/rush-cover-${t.name}.png`;
  await page.screenshot({ path: shot });
  await page.close();
  if (errors.length) throw new Error(`${t.name}: ${errors.join(' | ')}`);

  for (const out of t.png ?? []) {
    execFileSync('magick', [shot, '-strip', join(repoRoot, out)]);
    console.log(`✓ ${out} (${t.w}x${t.h})`);
  }
  if (t.webp) {
    const args = [shot, '-strip'];
    if (t.webp.width || t.webp.height) args.push('-resize', `${t.webp.width || ''}x${t.webp.height || ''}!`);
    execFileSync('cwebp', ['-quiet', '-m', '6', '-q', String(t.webp.quality ?? 80), ...(t.webp.width ? ['-resize', String(t.webp.width), String(t.webp.height)] : []), '-o', join(repoRoot, t.webp.file), shot]);
    console.log(`✓ ${t.webp.file}`);
  }
  for (const out of t.jpg ?? []) {
    execFileSync('magick', [shot, '-strip', '-quality', String(out.quality ?? 88), join(repoRoot, out.file)]);
    console.log(`✓ ${out.file}`);
  }
}

await browser.close();
server.close();
