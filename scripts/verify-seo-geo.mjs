import { readFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const siteUrl = 'https://brainrush.run';
const gameSlugs = ['afterbell', 'rewire', 'rush', 'flappy', 'holopinch'];

const failures = [];
const receipts = [];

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

function h1Of(html) {
  const match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  return match ? visibleText(match[1]) : '';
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

function schemaTypes(schema) {
  const nodes = schema?.['@graph'] ?? [schema];
  return new Set(nodes.flatMap((node) => Array.isArray(node?.['@type']) ? node['@type'] : [node?.['@type']]).filter(Boolean));
}

async function readDist(file) {
  return readFile(path.join(distDir, file), 'utf8');
}

async function verifyPrerenderedPage(file, expectedCanonical, requiredTypes) {
  let html;
  try {
    html = await readDist(file);
  } catch {
    fail(`${file}: missing`);
    return 0;
  }

  const visibleCount = visibleText(html).length;
  if (visibleCount <= 500) {
    fail(`${file}: only ${visibleCount} visible characters, expected more than 500`);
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

  const h1 = h1Of(html);
  if (!h1) {
    fail(`${file}: missing visible H1 text`);
  }

  const schemas = jsonLdBlocks(html, file);
  const types = new Set(schemas.flatMap((schema) => [...schemaTypes(schema)]));
  for (const type of requiredTypes) {
    if (!types.has(type)) {
      fail(`${file}: JSON-LD missing @type ${type}`);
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
    ...gameSlugs.map((slug) => `${siteUrl}/games/${slug}/`),
    `${siteUrl}/afterbell/`,
    `${siteUrl}/rewire/`,
    `${siteUrl}/rush/`,
    `${siteUrl}/flappy/`,
    `${siteUrl}/holopinch/`,
    `${siteUrl}/flappy/zh/`,
    `${siteUrl}/holopinch/zh/`,
  ];
  for (const url of expected) {
    if (!urls.includes(url)) fail(`sitemap.xml: missing ${url}`);
  }
  if (urls.length !== expected.length) {
    fail(`sitemap.xml: has ${urls.length} URLs, expected ${expected.length}`);
  }
  if (!xml.includes('<lastmod>')) {
    fail('sitemap.xml: missing lastmod entries');
  }
  pass(`sitemap.xml: ${urls.length} URLs`);
  return urls.length;
}

async function verifyRobotsAndLlms() {
  try {
    const robots = await readDist('robots.txt');
    if (!/^User-agent: \*$/m.test(robots) || !/^Allow: \/$/m.test(robots) || !robots.includes(`Sitemap: ${siteUrl}/sitemap.xml`)) {
      fail('robots.txt: missing Allow: / or correct sitemap line');
    } else {
      pass('robots.txt: Allow: / and sitemap present');
    }
  } catch {
    fail('robots.txt: missing');
  }

  try {
    const llms = await readDist('llms.txt');
    const missing = gameSlugs.filter((slug) => !llms.includes(`${siteUrl}/${slug}/`) || !llms.includes(`${siteUrl}/games/${slug}/`));
    if (missing.length > 0) {
      fail(`llms.txt: missing play or guide URLs for ${missing.join(', ')}`);
    } else {
      pass('llms.txt: all five play and guide URLs present');
    }
  } catch {
    fail('llms.txt: missing');
  }
}

async function verifyRushBuild() {
  let html;
  try {
    html = await readDist('rush/index.html');
  } catch {
    fail('dist/rush/index.html: missing');
    return;
  }

  if (!html.includes('src="/rush/assets/') && !html.includes("src='/rush/assets/")) {
    fail('dist/rush/index.html: no /rush/assets/ script reference found');
  }
  if (/(?:src|href)=["']\/assets\//i.test(html)) {
    fail('dist/rush/index.html: contains broken root /assets/ reference');
  }
  if (canonicalOf(html) !== `${siteUrl}/rush/`) {
    fail(`dist/rush/index.html: canonical is ${canonicalOf(html) ?? 'missing'}, expected ${siteUrl}/rush/`);
  }
  pass('dist/rush/index.html: exists with /rush/ asset URLs and canonical');
}

const visibleCounts = {};
visibleCounts.index = await verifyPrerenderedPage(
  'index.html',
  `${siteUrl}/`,
  ['Organization', 'WebSite', 'CollectionPage', 'ItemList'],
);
for (const slug of gameSlugs) {
  visibleCounts[slug] = await verifyPrerenderedPage(
    `games/${slug}/index.html`,
    `${siteUrl}/games/${slug}/`,
    ['VideoGame', 'FAQPage', 'BreadcrumbList'],
  );
}
const sitemapCount = await verifySitemap();
await verifyRobotsAndLlms();
await verifyRushBuild();

console.log('\nSEO/GEO verification receipts');
for (const receipt of receipts) console.log(`✓ ${receipt}`);

if (failures.length > 0) {
  console.error('\nSEO/GEO verification failed');
  for (const failure of failures) console.error(`✗ ${failure}`);
  process.exit(1);
}

console.log(`\nPASS: pre-rendered pages all exceed 500 visible characters; sitemap URL count ${sitemapCount}.`);
