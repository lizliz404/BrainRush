import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { canonicalPath, games, gameSlugs, playPath, siteUrl, type GameSlug } from '../src/hub/catalog.ts';

const root = process.cwd();
const distDir = path.join(root, 'dist');

const failures: string[] = [];
const receipts: string[] = [];
const visibleCounts: Record<string, number> = {};

function fail(message: string) {
  failures.push(message);
}

function pass(message: string) {
  receipts.push(message);
}

function decodeEntities(text: string): string {
  return text
    .replaceAll('&nbsp;', ' ')
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'")
    .replaceAll('&#x27;', "'");
}

function visibleText(html: string): string {
  return decodeEntities(
    html
      .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function getAttr(tag: string, name: string): string | null {
  const match = tag.match(new RegExp(`${name}=["']([^"']+)["']`, 'i'));
  return match?.[1] ?? null;
}

function firstTag(html: string, pattern: RegExp): string | null {
  const match = html.match(pattern);
  return match?.[0] ?? null;
}

function canonicalOf(html: string): string | null {
  const tag = firstTag(html, /<link\b[^>]*rel=["']canonical["'][^>]*>/i);
  return tag ? getAttr(tag, 'href') : null;
}

function ogUrlOf(html: string): string | null {
  const tag = firstTag(html, /<meta\b[^>]*property=["']og:url["'][^>]*>/i);
  return tag ? getAttr(tag, 'content') : null;
}

function h1Texts(html: string): string[] {
  return [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((match) => visibleText(match[1]));
}

function jsonLdBlocks(html: string, file: string): Array<Record<string, unknown>> {
  const blocks = [
    ...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi),
  ];
  if (blocks.length === 0) {
    fail(`${file}: missing JSON-LD block`);
    return [];
  }
  return blocks
    .map((block, index) => {
      try {
        return JSON.parse(block[1]) as Record<string, unknown>;
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        fail(`${file}: JSON-LD block ${index + 1} is invalid JSON: ${message}`);
        return null;
      }
    })
    .filter((item): item is Record<string, unknown> => item !== null);
}

function schemaNodes(schema: Record<string, unknown>): Array<Record<string, unknown>> {
  const graph = schema['@graph'];
  return Array.isArray(graph) ? (graph as Array<Record<string, unknown>>) : [schema];
}

function schemaTypes(node: Record<string, unknown>): unknown[] {
  const t = node['@type'];
  return Array.isArray(t) ? t : [t];
}

function findGameNode(schemas: Array<Record<string, unknown>>): Record<string, unknown> | undefined {
  return schemas.flatMap(schemaNodes).find((node) => {
    const types = schemaTypes(node);
    return types.includes('VideoGame') && types.includes('WebApplication');
  });
}

async function readDist(file: string): Promise<string> {
  return readFile(path.join(distDir, file), 'utf8');
}

async function exists(absolutePath: string): Promise<boolean> {
  try {
    await stat(absolutePath);
    return true;
  } catch {
    return false;
  }
}

async function verifyCanonicalPage(
  file: string,
  expectedCanonical: string,
  minimumVisibleChars: number,
  options: { gameSlug?: GameSlug } = {},
): Promise<number> {
  const { gameSlug } = options;
  let html: string;
  try {
    html = await readDist(file);
  } catch {
    fail(`${file}: missing`);
    return 0;
  }

  const visibleCount = visibleText(html).length;
  if (visibleCount <= minimumVisibleChars) {
    fail(`${file}: only ${visibleCount} visible characters, expected more than ${minimumVisibleChars}`);
  }
  pass(`${file}: ${visibleCount} visible characters`);

  const canonical = canonicalOf(html);
  if (canonical !== expectedCanonical) {
    fail(`${file}: canonical is ${canonical ?? 'missing'}, expected ${expectedCanonical}`);
  }

  const ogUrl = ogUrlOf(html);
  if (ogUrl !== expectedCanonical) {
    fail(`${file}: og:url is ${ogUrl ?? 'missing'}, expected ${expectedCanonical}`);
  }

  const h1s = h1Texts(html);
  if (h1s.length !== 1 || !h1s[0]) {
    fail(`${file}: expected exactly one visible H1, found ${h1s.length}`);
  }

  if (/hreflang=/i.test(html) || html.includes('/flappy/zh/') || html.includes('/holopinch/zh/')) {
    fail(`${file}: contains deprecated or unlocalized hreflang/zh alternate`);
  }

  if (/\/hub\/[^"'\s]+\.svg/i.test(html)) {
    fail(`${file}: references deleted /hub/*.svg artwork`);
  }

  const schemas = jsonLdBlocks(html, file);
  if (JSON.stringify(schemas).includes('FAQPage')) {
    fail(`${file}: contains deprecated FAQPage schema`);
  }

  if (!gameSlug) {
    // Hub anti-slop regression gates
    const headerMatch = html.match(/<header\b[^>]*>([\s\S]*?)<\/header>/i);
    if (!headerMatch) {
      fail(`${file}: missing <header> masthead`);
    } else {
      const headerHtml = headerMatch[1];
      if (/href=["']\/?#/i.test(headerHtml)) {
        fail(`${file}: header contains same-page anchor link`);
      }
      if (headerHtml.includes('llms.txt') || headerHtml.includes('robots.txt')) {
        fail(`${file}: header must not include llms.txt or robots.txt`);
      }
    }

    for (const game of games) {
      if (!html.includes(`src="${game.cardImage}"`)) {
        fail(`${file}: missing real OG artwork ${game.cardImage}`);
      }
    }
    pass(`${file}: clean header (no same-page anchor or llms/robots links) and all 5 real OG covers`);
  } else {
    const gameNode = findGameNode(schemas);
    if (!gameNode) {
      fail(`${file}: JSON-LD missing co-typed VideoGame + WebApplication node`);
    } else {
      if (gameNode.url !== expectedCanonical) {
        fail(`${file}: VideoGame url is ${String(gameNode.url)}, expected ${expectedCanonical}`);
      }
      if (gameNode.mainEntityOfPage !== expectedCanonical) {
        fail(`${file}: mainEntityOfPage is ${String(gameNode.mainEntityOfPage)}, expected ${expectedCanonical}`);
      }
      if (gameNode.isAccessibleForFree !== true) {
        fail(`${file}: isAccessibleForFree is not true`);
      }
      if (gameNode.operatingSystem !== 'Any (Web Browser)') {
        fail(`${file}: operatingSystem is ${String(gameNode.operatingSystem)}, expected Any (Web Browser)`);
      }
      if (!gameNode.image || !String(gameNode.image).startsWith(`${siteUrl}/${gameSlug}/`)) {
        fail(`${file}: image is not aligned under the canonical game subpath`);
      }
      if ('aggregateRating' in gameNode || 'review' in gameNode) {
        fail(`${file}: contains fabricated or unsupported ratings/reviews`);
      }
    }

    const iframeSrc = `src="/play/${gameSlug}/"`;
    if (!html.includes(iframeSrc)) {
      fail(`${file}: missing same-origin iframe ${iframeSrc}`);
    }
    if (
      !html.includes('allow="autoplay; fullscreen; camera; microphone; gamepad"') ||
      !/\ballowfullscreen\b/i.test(html)
    ) {
      fail(`${file}: iframe missing required allow/fullscreen attributes`);
    }
    if (!html.includes('window.location.search') || !html.includes('data-game-frame')) {
      fail(`${file}: missing query-forwarding boot script`);
    }

    // Zero-chrome anti-slop regression gates: zero floating back arrows or info pills on human stages
    const forbiddenChromeTokens = [
      'Focus',
      'Raw player',
      'Guide ↓',
      'play-header',
      'guide-jump',
      'class="br-back"',
      'guide-disclosure',
      'guide-trigger',
    ];
    for (const token of forbiddenChromeTokens) {
      if (html.includes(token)) {
        fail(`${file}: contains forbidden overlay chrome token "${token}"`);
      }
    }

    const bodyMatch = html.match(/<body\b[^>]*>([\s\S]*?)<section\b[^>]*class="game-stage"/i);
    if (!bodyMatch || /<header\b/i.test(bodyMatch[1])) {
      fail(`${file}: must start with full-bleed .game-stage with zero top chrome bar`);
    }

    if (!html.includes('<noscript>')) {
      fail(`${file}: missing <noscript> machine/crawler semantic fallback`);
    }

    for (const otherSlug of gameSlugs.filter((slug) => slug !== gameSlug)) {
      if (!html.includes(`href="/${otherSlug}/"`)) {
        fail(`${file}: missing cross-link to /${otherSlug}/`);
      }
    }
    pass(`${file}: pure full-bleed stage (zero .br-back / zero info chrome) with machine-readable JSON-LD + noscript`);
  }

  return visibleCount;
}

async function verifySitemap(): Promise<number> {
  let xml: string;
  try {
    xml = await readDist('sitemap.xml');
  } catch {
    fail('sitemap.xml: missing');
    return 0;
  }
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  const expected = [`${siteUrl}/`, ...gameSlugs.map((slug) => `${siteUrl}/${slug}/`)];
  const missing = expected.filter((url) => !urls.includes(url));
  const extra = urls.filter((url) => !expected.includes(url));
  if (missing.length) fail(`sitemap.xml: missing ${missing.join(', ')}`);
  if (extra.length) fail(`sitemap.xml: has non-canonical URLs ${extra.join(', ')}`);
  if (urls.length !== expected.length) {
    fail(`sitemap.xml: has ${urls.length} URLs, expected ${expected.length}`);
  }
  if (xml.includes('/games/') || xml.includes('/play/') || xml.includes('/zh/')) {
    fail('sitemap.xml: contains guide split, internal play, or fake zh URLs');
  }
  if (!xml.includes('<lastmod>')) fail('sitemap.xml: missing lastmod entries');
  pass(`sitemap.xml: exactly ${urls.length} canonical URLs`);
  return urls.length;
}

async function verifyRobotsAndLlms() {
  try {
    const robots = await readDist('robots.txt');
    if (
      !/^User-agent: \*$/m.test(robots) ||
      !/^Allow: \/$/m.test(robots) ||
      !robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`)
    ) {
      fail('robots.txt: missing Allow: / or correct sitemap line');
    } else if (/^Disallow:\s*\/play/im.test(robots)) {
      fail('robots.txt: must not block /play runtime resources needed for rendering');
    } else {
      pass('robots.txt: Allow: / and sitemap present without /play crawl block');
    }
  } catch {
    fail('robots.txt: missing');
  }

  try {
    const llms = await readDist('llms.txt');
    const missing = gameSlugs.filter((slug) => !llms.includes(`${siteUrl}/${slug}/`));
    if (missing.length > 0) {
      fail(`llms.txt: missing canonical URLs for ${missing.join(', ')}`);
    }
    if (llms.includes(`${siteUrl}/games/`) || llms.includes(`${siteUrl}/play/`) || llms.includes('/zh/')) {
      fail('llms.txt: contains split guide/play or fake zh URLs');
    }
    if (!llms.includes(`${siteUrl}/`)) {
      fail('llms.txt: missing hub URL');
    }
    if (missing.length === 0) pass('llms.txt: hub plus all five canonical game URLs present');
  } catch {
    fail('llms.txt: missing');
  }
}

async function verifyRushRuntime() {
  let html: string;
  try {
    html = await readDist('play/rush/index.html');
  } catch {
    fail('dist/play/rush/index.html: missing');
    return;
  }

  if (!html.includes('src="/play/rush/assets/') && !html.includes("src='/play/rush/assets/")) {
    fail('dist/play/rush/index.html: no /play/rush/assets/ script reference found');
  }
  if (/(?:src|href)=["']\/assets\//i.test(html)) {
    fail('dist/play/rush/index.html: contains broken root /assets/ reference');
  }
  if (!/noindex/i.test(html)) {
    fail('dist/play/rush/index.html: raw runtime is missing noindex metadata');
  }
  pass('dist/play/rush/index.html: exists with /play/rush/ asset URLs and noindex metadata');
}

async function verifyNoLegacyOutput() {
  if (await exists(path.join(distDir, 'games'))) {
    fail('dist/games: deprecated guide output must not exist');
  } else {
    pass('dist/games: absent');
  }

  if (await exists(path.join(root, 'public', 'hub'))) {
    fail('public/hub: deleted legacy SVG directory still exists');
  } else {
    pass('public/hub: deleted');
  }

  if (await exists(path.join(distDir, 'hub'))) {
    fail('dist/hub: deleted legacy SVG output must not exist');
  } else {
    pass('dist/hub: absent');
  }
}

visibleCounts['/'] = await verifyCanonicalPage('index.html', `${siteUrl}/`, 500);
for (const slug of gameSlugs) {
  visibleCounts[`/${slug}/`] = await verifyCanonicalPage(
    `${slug}/index.html`,
    `${siteUrl}${canonicalPath(slug)}`,
    800,
    { gameSlug: slug },
  );
}
const sitemapCount = await verifySitemap();
await verifyRobotsAndLlms();
await verifyRushRuntime();
await verifyNoLegacyOutput();

console.log('\nSEO/GEO verification receipts');
for (const receipt of receipts) console.log(`✓ ${receipt}`);
console.log('\nVisible character counts');
for (const [route, count] of Object.entries(visibleCounts)) {
  console.log(`VISIBLE_COUNT ${route} ${count}`);
}

if (failures.length > 0) {
  console.error('\nSEO/GEO verification failed');
  for (const failure of failures) console.error(`✗ ${failure}`);
  process.exit(1);
}

console.log(
  `\nPASS: all 6 canonical pages verified; sitemap URL count ${sitemapCount}; zero FAQPage; zero chrome slop; runtime embedded under ${gameSlugs.map((slug) => playPath(slug)).join(', ')}.`,
);
