import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { canonicalPath, games, gameSlugs, playPath, siteUrl, type GameSlug } from '../src/hub/catalog.ts';

const root = process.cwd();

/**
 * Independent oracle, hard-coded on purpose. The `#game` entity is shared between the canonical
 * page and the noindex play shell, so a catalog edit that silently drops an alias must fail here
 * instead of shipping aliases only on the page search engines never index.
 */
const EXPECTED_GAME_ALIASES: Record<GameSlug, string[]> = {
  flappy: [],
  afterbell: ['下课铃后'],
  rewire: ['重连之城'],
  rush: ['速算狂飙', 'BrainRush'],
  holopinch: [],
  trauma: ['创伤'],
  pocket: [],
  paperbag: ['纸袋派对'],
  sizzle: ['滋滋锅'],
};
const distDir = path.join(root, 'dist');

const failures: string[] = [];
const receipts: string[] = [];
const machineReadableCounts: Record<string, number> = {};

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

function stripNoscript(html: string): string {
  return html.replace(/<noscript\b[\s\S]*?<\/noscript>/gi, ' ');
}

function visibleText(html: string): string {
  return decodeEntities(
    stripNoscript(html)
      .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function rawInnerText(fragment: string): string {
  return decodeEntities(
    fragment
      .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
      .replace(/<!--[\s\S]*?-->/g, ' ')
      .replace(/<[^>]+>/g, ' '),
  )
    .replace(/\s+/g, ' ')
    .trim();
}

function metaDescriptionOf(html: string): string | null {
  const tag = firstTag(html, /<meta\b[^>]*name=["']description["'][^>]*>/i);
  return tag ? decodeEntities(getAttr(tag, 'content') ?? '') : null;
}

function appleTouchIconOf(html: string): string | null {
  const tag = firstTag(html, /<link\b[^>]*rel=["']apple-touch-icon["'][^>]*>/i);
  return tag ? getAttr(tag, 'href') : null;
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
  return [...stripNoscript(html).matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((match) => visibleText(match[1]));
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

function findFaqNode(schemas: Array<Record<string, unknown>>): Record<string, unknown> | undefined {
  return schemas.flatMap(schemaNodes).find((node) => schemaTypes(node).includes('FAQPage'));
}

function headOf(html: string): string {
  return html.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i)?.[0] ?? '';
}

function bodyOf(html: string): string {
  return html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i)?.[0] ?? '';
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
  minimumMachineReadableChars: number,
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

  const machineReadableHtml = stripNoscript(html);

  const noscriptBlocks = [...html.matchAll(/<noscript\b[^>]*>([\s\S]*?)<\/noscript>/gi)];
  for (const block of noscriptBlocks) {
    const inner = block[1];
    if (/<h1\b/i.test(inner) || /<main\b/i.test(inner)) {
      fail(`${file}: <noscript> contains <h1> or <main> (JS cloaking violation)`);
    }
    const noscriptChars = rawInnerText(inner).length;
    if (noscriptChars > 300) {
      fail(`${file}: <noscript> contains ${noscriptChars} chars of editorial text (max 300)`);
    }
  }

  const machineReadableCount = visibleText(machineReadableHtml).length;
  if (machineReadableCount <= minimumMachineReadableChars) {
    fail(`${file}: only ${machineReadableCount} machine-readable characters, expected more than ${minimumMachineReadableChars}`);
  }
  pass(`${file}: ${machineReadableCount} machine-readable characters in HTML source (excluding <noscript>)`);

  const metaDescription = metaDescriptionOf(html);
  const minDescriptionChars = gameSlug ? 110 : 55;
  if (!metaDescription || metaDescription.length < minDescriptionChars || metaDescription.length > 155) {
    fail(
      `${file}: meta description length is ${metaDescription?.length ?? 0}, expected ${minDescriptionChars}-155 chars`,
    );
  }

  const touchIcon = appleTouchIconOf(html);
  if (!touchIcon || touchIcon.endsWith('.svg')) {
    fail(`${file}: apple-touch-icon is "${touchIcon ?? 'missing'}", must be raster PNG (not .svg)`);
  }
  if (!html.includes('href="/favicon.ico"')) {
    fail(`${file}: missing /favicon.ico link`);
  }

  const canonical = canonicalOf(html);
  if (canonical !== expectedCanonical) {
    fail(`${file}: canonical is ${canonical ?? 'missing'}, expected ${expectedCanonical}`);
  }

  const ogUrl = ogUrlOf(html);
  if (ogUrl !== expectedCanonical) {
    fail(`${file}: og:url is ${ogUrl ?? 'missing'}, expected ${expectedCanonical}`);
  }

  const h1s = h1Texts(machineReadableHtml);
  if (h1s.length !== 1 || !h1s[0]) {
    fail(`${file}: expected exactly one machine-readable H1, found ${h1s.length}`);
  }

  if (/hreflang=/i.test(html) || html.includes('/flappy/zh/') || html.includes('/holopinch/zh/')) {
    fail(`${file}: contains deprecated or unlocalized hreflang/zh alternate`);
  }

  if (/\/hub\/[^"'\s]+\.svg/i.test(html)) {
    fail(`${file}: references deleted /hub/*.svg artwork`);
  }

  const headHtml = headOf(html);
  const bodyHtml = bodyOf(html);
  if (/type=["']application\/ld\+json["']/i.test(headHtml)) {
    fail(`${file}: JSON-LD must live at the end of <body>, not inside <head>`);
  }
  const schemas = jsonLdBlocks(bodyHtml, file);

  if (!gameSlug) {
    // Hub anti-slop & craft gates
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
      if (headerHtml.includes('data-plant')) {
        fail(`${file}: plant toy must live in the footer, not the masthead header`);
      }
    }

    const footerMatch = html.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/i);
    if (!footerMatch) {
      fail(`${file}: missing human sign-off footer with Liz links`);
    } else {
      const footerHtml = footerMatch[1];
      if (!footerHtml.includes('data-plant')) {
        fail(`${file}: footer missing interactive pixel plant toy`);
      }
      if (!footerHtml.includes('https://lizliz.xyz/')) {
        fail(`${file}: footer missing Liz sign-off links`);
      }
    }

    if (/zero\s+ads,\s*zero\s+login/i.test(html)) {
      fail(`${file}: contains retired top-bar marketing tagline`);
    }

    const imagePreloads = html.match(/<link\b[^>]*rel=["']preload["'][^>]*as=["']image["'][^>]*>/gi) ?? [];
    if (imagePreloads.length > 2) {
      fail(`${file}: hoists ${imagePreloads.length} eager image preloads (max 2: icon + LCP card)`);
    }

    const MAX_CARD_IMAGE_BYTES = 50 * 1024;
    for (const game of games) {
      if (!machineReadableHtml.includes(`src="${game.cardImage}"`)) {
        fail(`${file}: missing card artwork ${game.cardImage}`);
      } else {
        const assetFullPath = path.join(distDir, game.cardImage.replace(/^\//, ''));
        try {
          const info = await stat(assetFullPath);
          if (info.size > MAX_CARD_IMAGE_BYTES) {
            fail(`${file}: card image ${game.cardImage} is ${(info.size / 1024).toFixed(1)} KB (cap 50 KB)`);
          }
        } catch {
          fail(`${file}: card image file missing in dist: ${game.cardImage}`);
        }
      }
    }
    const headBytes = Buffer.byteLength(headHtml);
    if (headBytes > 8 * 1024) {
      fail(`${file}: <head> is ${headBytes} B (cap 8192 B; keep JSON-LD in <body>)`);
    }
    pass(`${file}: clean masthead header, footer plant toy + human links, ${headBytes} B <head>, body JSON-LD, <=2 image preloads (${imagePreloads.length}), all ${games.length} cards <=50 KB`);
  } else {
    const gameNode = findGameNode(schemas);
    if (!gameNode) {
      fail(`${file}: body JSON-LD missing co-typed VideoGame + WebApplication node`);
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
      if (!Array.isArray(gameNode.featureList) || gameNode.featureList.length === 0) {
        fail(`${file}: VideoGame JSON-LD missing featureList mapped from mechanics`);
      }

      const expectedAliases = EXPECTED_GAME_ALIASES[gameSlug];
      const declared = gameNode.alternateName;
      const declaredAliases = (Array.isArray(declared) ? declared : declared == null ? [] : [declared]).map(String);
      if (declaredAliases.join('|') !== expectedAliases.join('|')) {
        fail(
          `${file}: alternateName ${JSON.stringify(declaredAliases)} does not match the expected alias set ${JSON.stringify(expectedAliases)}`,
        );
      }
      if (!gameNode.image || !new RegExp(`^${siteUrl}/(og/)?${gameSlug}/|^${siteUrl}/og/${gameSlug}\.png`).test(String(gameNode.image))) {
        fail(`${file}: image is not aligned under the canonical game subpath or /og/${gameSlug}.png`);
      }
      if ('aggregateRating' in gameNode || 'review' in gameNode) {
        fail(`${file}: contains fabricated or unsupported ratings/reviews`);
      }
    }

    const faqNode = findFaqNode(schemas);
    const faqEntities = faqNode && Array.isArray(faqNode.mainEntity) ? faqNode.mainEntity : [];
    if (!faqNode || faqEntities.length < 4) {
      fail(`${file}: body JSON-LD missing FAQPage with >= 4 structured Q&A entries (found ${faqEntities.length})`);
    }

    // GEO Markdown alternate link in <head> + real dist/games/<slug>.md file
    const mdHref = `/games/${gameSlug}.md`;
    if (!headHtml.includes(`rel="alternate" type="text/markdown" href="${mdHref}"`)) {
      fail(`${file}: <head> missing <link rel="alternate" type="text/markdown" href="${mdHref}">`);
    }
    try {
      const mdContent = await readDist(`games/${gameSlug}.md`);
      if (Buffer.byteLength(mdContent) < 800 || !mdContent.includes('## Controls') || !mdContent.includes('## FAQ')) {
        fail(`dist/games/${gameSlug}.md: incomplete markdown knowledge file (${Buffer.byteLength(mdContent)} B)`);
      }
    } catch {
      fail(`dist/games/${gameSlug}.md: missing GEO markdown file`);
    }

    // Zero human-visible clutter on game pages: zero chrome, zero colophon, zero AI manual, zero hidden div cloaking
    const forbiddenGameTokens = [
      'data-focus-game',
      '>Focus</button>',
      'Raw player',
      'Guide ↓',
      'play-header',
      'guide-jump',
      'class="br-back"',
      'guide-disclosure',
      'guide-trigger',
      'class="game-note"',
      'id="about"',
      'id="guide"',
      'class="guide-shell"',
      'machine-only',
      '<h2>这是什么</h2>',
      '<h2>几点技巧</h2>',
      '<h2>为什么做成这样</h2>',
    ];
    for (const token of forbiddenGameTokens) {
      if (html.includes(token)) {
        fail(`${file}: contains forbidden human-visible chrome/colophon/manual token "${token}"`);
      }
    }
    if (/<main\b/i.test(bodyHtml)) {
      fail(`${file}: game page must not render a visible <main> section below the stage`);
    }

    const headBytes = Buffer.byteLength(headHtml);
    if (headBytes > 5 * 1024) {
      fail(`${file}: <head> is ${headBytes} B (cap 5120 B; keep JSON-LD in <body>)`);
    }

    if (gameSlug === 'rush') {
      if (/<iframe\b/i.test(html)) {
        fail(`${file}: /rush/ must mount directly without an iframe`);
      }
      if (!html.includes('src="/play/rush/assets/') && !html.includes("src='/play/rush/assets/")) {
        fail(`${file}: direct-mount /rush/ is missing /play/rush/assets/ module script`);
      }
      if (!html.includes('id="root"')) {
        fail(`${file}: direct-mount /rush/ is missing #root mount point`);
      }
      pass(`${file}: direct-mount Brain Rush (${headBytes} B <head>, 0 iframe, body VideoGame+FAQPage JSON-LD, /games/rush.md)`);
    } else {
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
      if (!html.includes('location.search') || !html.includes('data-game-frame')) {
        fail(`${file}: missing query-forwarding boot script`);
      }

      const bodyMatch = html.match(/<body\b[^>]*>([\s\S]*?)<section\b[^>]*class="game-stage"/i);
      if (!bodyMatch || /<header\b/i.test(bodyMatch[1])) {
        fail(`${file}: must start with full-bleed .game-stage with zero top chrome bar`);
      }
      pass(`${file}: pure 100dvh stage (${headBytes} B <head>, 0 visible clutter, body VideoGame+FAQPage JSON-LD, /games/${gameSlug}.md)`);
    }
  }

  return machineReadableCount;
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
  if (urls.length !== expected.length || urls.length !== 10) {
    fail(`sitemap.xml: has ${urls.length} URLs, expected ${expected.length} (10 canonical URLs)`);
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
    const missingMd = gameSlugs.filter((slug) => !llms.includes(`${siteUrl}/games/${slug}.md`));
    if (missingMd.length > 0) {
      fail(`llms.txt: missing /games/<slug>.md URLs for ${missingMd.join(', ')}`);
    }
    if (llms.includes(`${siteUrl}/play/`) || llms.includes('/zh/')) {
      fail('llms.txt: contains internal /play/ or fake /zh/ URLs');
    }
    if (!llms.includes(`${siteUrl}/`)) {
      fail('llms.txt: missing hub URL');
    }
    if (missing.length === 0 && missingMd.length === 0) {
      pass(`llms.txt: hub plus all ${games.length} canonical URLs and /games/<slug>.md docs indexed`);
    }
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
  if (html.includes('G-TXVLTJJ878') && !html.includes('window.self === window.top')) {
    fail('dist/play/rush/index.html: gtag must be guarded with window.self === window.top to avoid double GA4');
  }
  pass('dist/play/rush/index.html: exists with /play/rush/ asset URLs, noindex metadata, and top-frame GA4 guard');
}

async function verifyHubCssAndIcons() {
  const hubCss = await readFile(path.join(root, 'src', 'hub', 'hub.css'), 'utf8');
  if (/\.machine-only|\.game-note|\.guide-shell/i.test(hubCss)) {
    fail('src/hub/hub.css: must not contain .machine-only, .game-note, or .guide-shell rules');
  }
  const gamePageRules = [...hubCss.matchAll(/([^{}]*is-game-page[^{}]*)\{([^}]*)\}/gi)];
  const locksGamePageScroll = gamePageRules.some(([, selector, body]) =>
    /html:has\(body\.is-game-page\)/i.test(selector)
    && /body\.is-game-page/i.test(selector)
    && /\boverflow\s*:\s*hidden\b/i.test(body),
  );
  if (!locksGamePageScroll) {
    fail('src/hub/hub.css: html/body.is-game-page must lock overflow: hidden so game stages have zero vertical clutter/scroll');
  }
  pass('src/hub/hub.css: game pages locked to 100dvh overflow:hidden; zero machine-only/game-note/guide-shell rules');

  for (const iconFile of ['favicon.ico', 'apple-touch-icon.png']) {
    const full = path.join(distDir, iconFile);
    try {
      const info = await stat(full);
      if (info.size === 0) fail(`dist/${iconFile}: file is empty`);
    } catch {
      fail(`dist/${iconFile}: missing`);
    }
  }
  pass('dist/favicon.ico and dist/apple-touch-icon.png present');

  const hubFonts = [
    'fonts/silkscreen-latin-700-normal.woff2',
    'fonts/silkscreen-latin-400-normal.woff2',
    'fonts/jetbrains-mono-latin-wght-normal.woff2',
  ];
  for (const fontFile of hubFonts) {
    try {
      const info = await stat(path.join(distDir, fontFile));
      if (info.size === 0) fail(`dist/${fontFile}: file is empty`);
    } catch {
      fail(`dist/${fontFile}: missing`);
    }
  }
  for (const retiredFont of ['fonts/lxgw-wenkai.woff2', 'fonts/zcool-huangyou-ui.woff2']) {
    if (await exists(path.join(distDir, retiredFont))) {
      fail(`dist/${retiredFont}: retired heavy CJK webfont must not be shipped`);
    }
  }
  pass('dist/fonts: Silkscreen 400/700 + JetBrains Mono variable emitted; heavy CJK webfonts absent');

  try {
    const hubCss = await readDist('hub.css');
    if (hubCss.length === 0) fail('dist/hub.css: file is empty');
    else if (!hubCss.includes('.plant-toy')) fail('dist/hub.css: missing plant toy styles');
    else pass(`dist/hub.css: ${Buffer.byteLength(hubCss)} B home stylesheet emitted`);
  } catch {
    fail('dist/hub.css: missing');
  }

  try {
    const notFoundHtml = await readDist('404.html');
    if (notFoundHtml.length <= 500) {
      fail(`dist/404.html: body too short (${notFoundHtml.length} B, expected > 500 B)`);
    }
    if (canonicalOf(notFoundHtml)) {
      fail('dist/404.html: must not emit rel="canonical" on 404 page');
    }
    if (!/noindex,\s*follow/i.test(notFoundHtml)) {
      fail('dist/404.html: missing noindex, follow robots directive');
    }
    pass(`dist/404.html: ${notFoundHtml.length} B, noindex/follow, no self-canonical`);
  } catch {
    fail('dist/404.html: missing');
  }
}

function robotsDisallowsAgent(robotsContent: string, agent: string): boolean {
  const lines = robotsContent.split(/\r?\n/);
  let active = false;
  for (const rawLine of lines) {
    const line = rawLine.replace(/#.*$/, '').trim();
    if (!line) {
      active = false;
      continue;
    }
    const uaMatch = line.match(/^User-agent:\s*(.+)$/i);
    if (uaMatch) {
      const ua = uaMatch[1].trim();
      if (ua.toLowerCase() === agent.toLowerCase()) {
        active = true;
      }
      continue;
    }
    if (active && /^Disallow:\s*\/\s*$/i.test(line)) {
      return true;
    }
  }
  return false;
}

async function verifyLive(baseUrl: string) {
  const origin = baseUrl.replace(/\/+$/, '');
  const fetchManual = (pathname: string) =>
    fetch(`${origin}${pathname}`, {
      redirect: 'manual',
      headers: { 'User-Agent': 'BrainRush-SEO-Verifier/1.0' },
    });

  // 1. Live /robots.txt crawler block check
  const robotsRes = await fetchManual('/robots.txt');
  if (robotsRes.status !== 200) {
    fail(`live /robots.txt: status ${robotsRes.status}, expected 200`);
  } else {
    const robotsText = await robotsRes.text();
    const watchedBots = ['Baiduspider', 'GPTBot', 'ClaudeBot', 'Google-Extended', 'GoogleOther'];
    const blocked = watchedBots.filter((bot) => robotsDisallowsAgent(robotsText, bot));
    if (blocked.length > 0) {
      fail(`live /robots.txt: unexpectedly blocks crawlers (${blocked.join(', ')})`);
    } else {
      pass(`live /robots.txt: 200 OK with zero unexpected blocks on ${watchedBots.join(', ')}`);
    }
  }

  // 2. Live real 404 body check (unknown path + direct /404)
  for (const probePath of ['/nonexistent-404-probe', '/404']) {
    const res = await fetchManual(probePath);
    const body = await res.text();
    if (res.status !== 404) {
      fail(`live ${probePath}: status ${res.status}, expected 404`);
    } else if (body.length <= 500) {
      fail(`live ${probePath}: 404 body is ${body.length} B, expected > 500 B`);
    } else {
      pass(`live ${probePath}: HTTP 404 with ${body.length} B HTML body`);
    }
  }

  // 3. Live 404 asset must never receive immutable cache
  const missingAssetRes = await fetchManual('/play/afterbell/assets/missing.js');
  const missingCache = missingAssetRes.headers.get('cache-control') ?? '';
  if (missingAssetRes.status !== 404) {
    fail(`live /play/afterbell/assets/missing.js: status ${missingAssetRes.status}, expected 404`);
  } else if (missingCache.toLowerCase().includes('immutable')) {
    fail(`live /play/afterbell/assets/missing.js: poisoned with immutable cache (${missingCache})`);
  } else {
    pass(`live /play/afterbell/assets/missing.js: HTTP 404 without immutable (${missingCache || 'none'})`);
  }

  // 4. Live HSTS + UTF-8 check on /
  const homeRes = await fetchManual('/');
  const hsts = homeRes.headers.get('strict-transport-security') ?? '';
  const contentType = homeRes.headers.get('content-type') ?? '';
  if (!/max-age=\d+/i.test(hsts)) {
    fail(`live /: missing Strict-Transport-Security header (got "${hsts}")`);
  } else if (!/charset=utf-8/i.test(contentType)) {
    fail(`live /: missing charset=utf-8 in Content-Type (got "${contentType}")`);
  } else {
    pass(`live /: HSTS (${hsts}) and UTF-8 Content-Type (${contentType}) verified`);
  }
}

async function verifyNoLegacyOutput() {
  for (const slug of gameSlugs) {
    if (await exists(path.join(distDir, 'games', slug))) {
      fail(`dist/games/${slug}: deprecated HTML guide directory must not exist`);
    }
  }
  pass(`dist/games/*.md: all ${gameSlugs.length} GEO markdown files verified; zero deprecated HTML guide dirs`);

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

const liveFlagIndex = process.argv.indexOf('--live');
const liveBaseUrl = liveFlagIndex >= 0 ? process.argv[liveFlagIndex + 1] : undefined;

if (liveFlagIndex >= 0) {
  if (!liveBaseUrl || !/^https?:\/\//i.test(liveBaseUrl)) {
    console.error('Usage: tsx scripts/verify-seo-geo.ts --live https://brainrush.run');
    process.exit(2);
  }
  await verifyLive(liveBaseUrl);

  console.log('\nLive SEO/GEO verification receipts');
  for (const receipt of receipts) console.log(`✓ ${receipt}`);

  if (failures.length > 0) {
    console.error('\nLive SEO/GEO verification failed');
    for (const failure of failures) console.error(`✗ ${failure}`);
    process.exit(1);
  }
  console.log(`\nPASS: live SEO/GEO probe succeeded for ${liveBaseUrl}.`);
  process.exit(0);
}

// Hub has masthead + plant toy + cards + human footer; game pages are pure 100dvh stages with sr-only H1 + body JSON-LD + /games/<slug>.md.
machineReadableCounts['/'] = await verifyCanonicalPage('index.html', `${siteUrl}/`, 100);
for (const slug of gameSlugs) {
  machineReadableCounts[`/${slug}/`] = await verifyCanonicalPage(
    `${slug}/index.html`,
    `${siteUrl}${canonicalPath(slug)}`,
    10,
    { gameSlug: slug },
  );
}
const sitemapCount = await verifySitemap();
await verifyRobotsAndLlms();
await verifyRushRuntime();
await verifyHubCssAndIcons();
await verifyNoLegacyOutput();

console.log('\nSEO/GEO verification receipts');
for (const receipt of receipts) console.log(`✓ ${receipt}`);
console.log('\nMachine-readable character counts');
for (const [route, count] of Object.entries(machineReadableCounts)) {
  console.log(`MACHINE_READABLE_COUNT ${route} ${count}`);
}

if (failures.length > 0) {
  console.error('\nSEO/GEO verification failed');
  for (const failure of failures) console.error(`✗ ${failure}`);
  process.exit(1);
}

console.log(
  `\nPASS: all ${games.length + 1} canonical pages verified; sitemap URL count ${sitemapCount}; body VideoGame+FAQPage JSON-LD + /games/<slug>.md verified; 0 human-visible clutter on game stages.`,
);
