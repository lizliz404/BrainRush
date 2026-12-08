import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { canonicalPath, gameSlugs, playPath, siteUrl } from './seo/catalog.mjs';

const root = process.cwd();
const distDir = path.join(root, 'dist');

const failures = [];
const receipts = [];
const visibleCounts = {};

function fail(message) {
  failures.push(message);
}

function pass(message) {
  receipts.push(message);
}

function decodeEntities(text) {
  return text
    .replaceAll('&nbsp;', ' ')
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&#39;', "'");
}

function visibleText(html) {
  return decodeEntities(html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();
}

function getAttr(tag, name) {
  const match = tag.match(new RegExp(`${name}=["']([^"']+)["']`, 'i'));
  return match?.[1] ?? null;
}

function firstTag(html, pattern) {
  const match = html.match(pattern);
  return match?.[0] ?? null;
}

function canonicalOf(html) {
  const tag = firstTag(html, /<link\b[^>]*rel=["']canonical["'][^>]*>/i);
  return tag ? getAttr(tag, 'href') : null;
}

function ogUrlOf(html) {
  const tag = firstTag(html, /<meta\b[^>]*property=["']og:url["'][^>]*>/i);
  return tag ? getAttr(tag, 'content') : null;
}

function h1Texts(html) {
  return [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((match) => visibleText(match[1]));
}

function jsonLdBlocks(html, file) {
  const blocks = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (blocks.length === 0) {
    fail(`${file}: missing JSON-LD block`);
    return [];
  }
  return blocks.map((block, index) => {
    try {
      return JSON.parse(block[1]);
    } catch (error) {
      fail(`${file}: JSON-LD block ${index + 1} is invalid JSON: ${error.message}`);
      return null;
    }
  }).filter(Boolean);
}

function schemaNodes(schema) {
  return schema?.['@graph'] ?? [schema];
}

function schemaTypes(node) {
  return Array.isArray(node?.['@type']) ? node['@type'] : [node?.['@type']];
}

function findGameNode(schemas) {
  return schemas.flatMap(schemaNodes).find((node) => {
    const types = schemaTypes(node);
    return types.includes('VideoGame') && types.includes('WebApplication');
  });
}

async function readDist(file) {
  return readFile(path.join(distDir, file), 'utf8');
}

async function exists(file) {
  try {
    await stat(path.join(distDir, file));
    return true;
  } catch {
    return false;
  }
}

async function verifyCanonicalPage(file, expectedCanonical, minimumVisibleChars, { gameSlug = null } = {}) {
  let html;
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

  const schemas = jsonLdBlocks(html, file);
  if (JSON.stringify(schemas).includes('FAQPage')) {
    fail(`${file}: contains deprecated FAQPage schema`);
  }

  if (gameSlug) {
    const gameNode = findGameNode(schemas);
    if (!gameNode) {
      fail(`${file}: JSON-LD missing co-typed VideoGame + WebApplication node`);
    } else {
      if (gameNode.url !== expectedCanonical) fail(`${file}: VideoGame url is ${gameNode.url}, expected ${expectedCanonical}`);
      if (gameNode.mainEntityOfPage !== expectedCanonical) fail(`${file}: mainEntityOfPage is ${gameNode.mainEntityOfPage}, expected ${expectedCanonical}`);
      if (gameNode.isAccessibleForFree !== true) fail(`${file}: isAccessibleForFree is not true`);
      if (gameNode.operatingSystem !== 'Any (Web Browser)') fail(`${file}: operatingSystem is ${gameNode.operatingSystem}, expected Any (Web Browser)`);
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
    if (!html.includes('allow="autoplay; fullscreen; camera; microphone; gamepad"') || !html.includes('allowfullscreen')) {
      fail(`${file}: iframe missing required allow/fullscreen attributes`);
    }
    if (!html.includes('window.location.search') || !html.includes('data-direct-play')) {
      fail(`${file}: missing query-forwarding/direct-play boot script`);
    }

    for (const otherSlug of gameSlugs.filter((slug) => slug !== gameSlug)) {
      if (!html.includes(`href="/${otherSlug}/"`)) {
        fail(`${file}: missing cross-link to /${otherSlug}/`);
      }
    }
  }

  return visibleCount;
}

async function verifySitemap() {
  let xml;
  try {
    xml = await readDist('sitemap.xml');
  } catch {
    fail('sitemap.xml: missing');
    return 0;
  }
  const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  const expected = [
    `${siteUrl}/`,
    ...gameSlugs.map((slug) => `${siteUrl}/${slug}/`),
  ];
  const missing = expected.filter((url) => !urls.includes(url));
  const extra = urls.filter((url) => !expected.includes(url));
  if (missing.length) fail(`sitemap.xml: missing ${missing.join(', ')}`);
  if (extra.length) fail(`sitemap.xml: has non-canonical URLs ${extra.join(', ')}`);
  if (urls.length !== expected.length) fail(`sitemap.xml: has ${urls.length} URLs, expected ${expected.length}`);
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
    if (!/^User-agent: \*$/m.test(robots) || !/^Allow: \/$/m.test(robots) || !robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`)) {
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
      fail('llms.txt: missing arcade hub URL');
    }
    if (missing.length === 0) pass('llms.txt: hub plus all five canonical game URLs present');
  } catch {
    fail('llms.txt: missing');
  }
}

async function verifyRushRuntime() {
  let html;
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
  if (await exists('games')) {
    fail('dist/games: deprecated guide output must not exist');
  } else {
    pass('dist/games: absent');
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
for (const [route, count] of Object.entries(visibleCounts)) console.log(`VISIBLE_COUNT ${route} ${count}`);

if (failures.length > 0) {
  console.error('\nSEO/GEO verification failed');
  for (const failure of failures) console.error(`✗ ${failure}`);
  process.exit(1);
}

console.log(`\nPASS: all 6 canonical pages verified; sitemap URL count ${sitemapCount}; zero FAQPage; runtime embedded under ${gameSlugs.map((slug) => playPath(slug)).join(', ')}.`);
