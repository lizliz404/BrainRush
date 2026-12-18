type Fetcher = {
  fetch(input: Request | string, init?: RequestInit): Promise<Response>;
};

export interface Env {
  ASSETS: Fetcher;
  AFTERBELL: Fetcher;
  REWIRE_CITY: Fetcher;
  FLAPPY_FPV: Fetcher;
  HOLOPINCH: Fetcher;
  TRAUMA: Fetcher;
  POCKET_SHELL: Fetcher;
  PAPERBAG_PARTY?: Fetcher;
  SIZZLE?: Fetcher;
  GITHUB_TOKEN?: string;
  GITHUB_REPO?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
}

type ChildServiceBinding = 'AFTERBELL' | 'REWIRE_CITY' | 'FLAPPY_FPV' | 'HOLOPINCH' | 'TRAUMA' | 'POCKET_SHELL' | 'PAPERBAG_PARTY' | 'SIZZLE';

type FeedbackPayload = {
  app?: string;
  message?: string;
  locale?: string;
  gameState?: string;
  subjectMode?: string;
  playMode?: string;
  difficulty?: string;
  url?: string;
  userAgent?: string;
};

const GAME_SLUGS = ['afterbell', 'rewire', 'rush', 'flappy', 'holopinch', 'trauma', 'pocket', 'paperbag', 'sizzle'] as const;
type GameSlug = (typeof GAME_SLUGS)[number];

const CHILD_SERVICES: Array<{ slug: Exclude<GameSlug, 'rush'>; binding: ChildServiceBinding; redirectHosts: string[] }> = [
  { slug: 'afterbell', binding: 'AFTERBELL', redirectHosts: ['afterbell.brainrush.run'] },
  { slug: 'rewire', binding: 'REWIRE_CITY', redirectHosts: ['rewire.brainrush.run'] },
  { slug: 'flappy', binding: 'FLAPPY_FPV', redirectHosts: ['flappybird.lizliz.xyz'] },
  { slug: 'holopinch', binding: 'HOLOPINCH', redirectHosts: ['holopinch.lizliz.xyz'] },
  { slug: 'trauma', binding: 'TRAUMA', redirectHosts: [] },
  { slug: 'pocket', binding: 'POCKET_SHELL', redirectHosts: [] },
  { slug: 'paperbag', binding: 'PAPERBAG_PARTY', redirectHosts: [] },
  { slug: 'sizzle', binding: 'SIZZLE', redirectHosts: [] },
];

const CHILD_BY_SLUG = new Map(CHILD_SERVICES.map((child) => [child.slug, child]));
const EXACT_SLASH_REDIRECTS = new Set(GAME_SLUGS.map((slug) => `/${slug}`));
const APEX_HOST = 'brainrush.run';
const WWW_HOST = 'www.brainrush.run';
const LEGACY_HOST_REDIRECTS: Record<string, { targetOrigin: string; prefix?: string }> = {
  'pep-words.brainrush.run': { targetOrigin: 'https://pep-words.lizliz.xyz' },
  'afterbell.brainrush.run': { targetOrigin: 'https://brainrush.run', prefix: '/afterbell' },
  'rewire.brainrush.run': { targetOrigin: 'https://brainrush.run', prefix: '/rewire' },
  'flappybird.lizliz.xyz': { targetOrigin: 'https://brainrush.run', prefix: '/flappy' },
  'holopinch.lizliz.xyz': { targetOrigin: 'https://brainrush.run', prefix: '/holopinch' },
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });

const redirectTo = (url: URL) =>
  new Response(null, {
    status: 301,
    headers: { Location: url.toString() },
  });

function withHeaders(response: Response, update: (headers: Headers) => void): Response {
  const headers = new Headers(response.headers);
  update(headers);
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

async function handleFeedback(request: Request, env: Env): Promise<Response> {
  let payload: FeedbackPayload;

  try {
    payload = await request.json();
  } catch {
    return json({ ok: false, error: 'Invalid JSON' }, 400);
  }

  const message = payload.message?.trim();
  if (!message) {
    return json({ ok: false, error: 'Feedback message is required' }, 400);
  }

  const app = payload.app || 'brain-rush';
  const title = `[${app}] ${message.slice(0, 72).replace(/\s+/g, ' ')}`;
  const body = [
    message,
    '',
    '---',
    `URL: ${payload.url || 'unknown'}`,
    `Locale: ${payload.locale || 'unknown'}`,
    `Game state: ${payload.gameState || 'unknown'}`,
    `Subject: ${payload.subjectMode || 'unknown'}`,
    `Play mode: ${payload.playMode || 'unknown'}`,
    `Difficulty: ${payload.difficulty || 'unknown'}`,
    `User-Agent: ${payload.userAgent || request.headers.get('user-agent') || 'unknown'}`,
  ].join('\n');

  const results: string[] = [];
  const hasGitHubDelivery = Boolean(env.GITHUB_TOKEN && env.GITHUB_REPO);
  const hasTelegramDelivery = Boolean(env.TELEGRAM_BOT_TOKEN && env.TELEGRAM_CHAT_ID);

  if (!hasGitHubDelivery && !hasTelegramDelivery) {
    return json({ ok: false, error: 'No feedback delivery channel configured' }, 503);
  }

  if (hasGitHubDelivery) {
    const issueResponse = await fetch(`https://api.github.com/repos/${env.GITHUB_REPO}/issues`, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.GITHUB_TOKEN}`,
        Accept: 'application/vnd.github+json',
        'Content-Type': 'application/json',
        'User-Agent': 'brain-rush-feedback',
      },
      body: JSON.stringify({ title, body, labels: ['feedback'] }),
    });

    if (!issueResponse.ok) {
      return json({ ok: false, error: 'GitHub issue creation failed' }, 502);
    }

    results.push('github');
  }

  if (hasTelegramDelivery) {
    const telegramResponse = await fetch(`https://api.telegram.org/bot${env.TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: env.TELEGRAM_CHAT_ID, text: `${title}\n\n${body}` }),
    });

    if (!telegramResponse.ok) {
      return json({ ok: false, error: 'Telegram delivery failed' }, 502);
    }

    results.push('telegram');
  }

  return json({ ok: true, deliveredTo: results });
}

function legacyRedirectUrl(url: URL, targetOrigin: string, prefix?: string): URL {
  let pathname = `${prefix ?? ''}${url.pathname === '/' ? '/' : url.pathname}`;
  if (prefix && url.pathname !== '/') {
    pathname = `${prefix}${url.pathname}`;
  }

  if ((prefix === '/flappy' || prefix === '/holopinch') && (pathname === `${prefix}/zh` || pathname === `${prefix}/zh/`)) {
    pathname = `${prefix}/`;
  }

  return new URL(`${targetOrigin}${pathname}${url.search}`);
}

function rewriteChildLocation(location: string, publicPrefix: string, childUrl: URL, redirectHosts: string[]): string {
  let target: URL;
  try {
    target = new URL(location, childUrl);
  } catch {
    return location;
  }

  const childHostnames = new Set([childUrl.hostname, ...redirectHosts]);
  if (!childHostnames.has(target.hostname)) {
    return location;
  }

  if (target.pathname !== publicPrefix && !target.pathname.startsWith(`${publicPrefix}/`)) {
    target.pathname = target.pathname === '/' ? `${publicPrefix}/` : `${publicPrefix}${target.pathname}`;
  }
  target.protocol = childUrl.protocol;
  target.hostname = childUrl.hostname;
  target.port = childUrl.port;
  return target.toString();
}

function relaxFrameAncestors(csp: string): string {
  const directives = csp.split(';').map((directive) => directive.trim()).filter(Boolean);
  let found = false;
  const rewritten = directives.map((directive) => {
    if (!directive.toLowerCase().startsWith('frame-ancestors')) return directive;
    found = true;
    return "frame-ancestors 'self'";
  });
  if (!found) rewritten.push("frame-ancestors 'self'");
  return rewritten.join('; ');
}

const HSTS_HEADER = 'max-age=31536000; includeSubDomains';

const isImmutableAssetPath = (pathname: string) =>
  pathname.startsWith('/assets/') ||
  pathname.startsWith('/fonts/') ||
  /^\/play\/[^/]+\/assets\//.test(pathname);

const isCacheableMediaPath = (pathname: string) => /\.(?:png|webp|jpe?g|ico|svg|woff2)$/i.test(pathname);

function ensureTextCharset(headers: Headers, pathname: string) {
  if (/\.wasm$/i.test(pathname)) {
    headers.set('Content-Type', 'application/wasm');
    return;
  }
  if (/\.md$/i.test(pathname)) {
    headers.set('Content-Type', 'text/markdown; charset=utf-8');
    return;
  }
  const contentType = headers.get('Content-Type') ?? '';
  if (contentType.toLowerCase().includes('text/html') && !/charset=/i.test(contentType)) {
    headers.set('Content-Type', 'text/html; charset=utf-8');
  }
}

function applyImmutableAssetCache(headers: Headers, status: number, pathname: string) {
  if (status >= 400) {
    headers.set('Cache-Control', 'no-store');
    return;
  }
  if (status !== 200) return;

  if (/\/sw\.js$/i.test(pathname)) {
    headers.set('Cache-Control', 'no-cache, max-age=0, must-revalidate');
    return;
  }

  if (isImmutableAssetPath(pathname)) {
    const cacheControl = headers.get('Cache-Control') ?? '';
    if (!cacheControl.includes('immutable')) {
      headers.set('Cache-Control', 'public, max-age=31536000, immutable');
    }
    return;
  }

  if (isCacheableMediaPath(pathname)) {
    const cacheControl = headers.get('Cache-Control') ?? '';
    if (!cacheControl || cacheControl.includes('max-age=0')) {
      headers.set('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
    }
    return;
  }

  if (/\.md$/i.test(pathname)) {
    const cacheControl = headers.get('Cache-Control') ?? '';
    if (!cacheControl || cacheControl.includes('max-age=0')) {
      headers.set('Cache-Control', 'public, max-age=3600, stale-while-revalidate=86400');
    }
  }
}

function normalizePublicResponse(response: Response, pathname: string): Response {
  return withHeaders(response, (headers) => {
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Strict-Transport-Security', HSTS_HEADER);
    applyImmutableAssetCache(headers, response.status, pathname);
    ensureTextCharset(headers, pathname);

    if ((headers.get('Content-Type') ?? '').toLowerCase().includes('text/html')) {
      headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
      headers.set('X-Frame-Options', 'SAMEORIGIN');
      headers.set(
        'Permissions-Policy',
        pathname === '/holopinch/' ? 'camera=(self), microphone=()' : 'camera=(), microphone=()',
      );
    }
  });
}

function normalizePlayResponse(response: Response, pathname: string, slug: GameSlug): Response {
  return withHeaders(response, (headers) => {
    headers.set('X-Robots-Tag', 'noindex, follow');
    headers.set('X-Frame-Options', 'SAMEORIGIN');
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Strict-Transport-Security', HSTS_HEADER);
    applyImmutableAssetCache(headers, response.status, pathname);
    ensureTextCharset(headers, pathname);

    if ((headers.get('Content-Type') ?? '').toLowerCase().includes('text/html')) {
      headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
    }

    const csp = headers.get('Content-Security-Policy');
    if (csp) {
      headers.set('Content-Security-Policy', relaxFrameAncestors(csp));
    }

    if (!headers.has('Permissions-Policy')) {
      headers.set(
        'Permissions-Policy',
        slug === 'holopinch' ? 'camera=(self), microphone=()' : 'camera=(), microphone=()',
      );
    }
  });
}

function normalizeStorefrontAssetResponse(response: Response): Response {
  return withHeaders(response, (headers) => {
    headers.set('X-Content-Type-Options', 'nosniff');
    headers.set('Strict-Transport-Security', HSTS_HEADER);
    headers.delete('Content-Security-Policy');
    headers.delete('X-Frame-Options');
    headers.delete('Permissions-Policy');

    if (response.status >= 400) {
      headers.set('Cache-Control', 'no-store');
    } else if (response.status === 200) {
      headers.set('Cache-Control', 'public, max-age=86400');
    }
  });
}

const POCKET_PUBLIC_PREFIX = '/pocket';
const POCKET_PLAY_BASE = '/play/pocket/';

const POCKET_DIRECT_CSS = `
body.is-game-page .game-stage[data-game-slug="pocket"] > #stage,
body.is-game-page .game-stage[data-game-slug="pocket"] > #boot {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}
`;

type PocketRuntimeParts = {
  resourceHtml: string;
  styleHtml: string;
  bodyHtml: string;
};

function tagAttribute(tag: string, name: string): string | null {
  const match = tag.match(new RegExp(`\\b${name}\\s*=\\s*["']([^"']*)["']`, 'i'));
  return match?.[1] ?? null;
}

function isRelativeRuntimeUrl(value: string): boolean {
  return !/^[a-z][a-z0-9+.-]*:/i.test(value) && !value.startsWith('//') && !value.startsWith('/');
}

function isPocketModuleScript(tag: string): boolean {
  const type = tagAttribute(tag, 'type')?.toLowerCase();
  if (type !== 'module') return false;
  const src = tagAttribute(tag, 'src');
  return src !== null && isRelativeRuntimeUrl(src);
}

function isPocketResourceHint(tag: string): boolean {
  const rel = new Set((tagAttribute(tag, 'rel') ?? '').toLowerCase().split(/\s+/).filter(Boolean));
  if (!['preload', 'modulepreload', 'prefetch', 'stylesheet'].some((kind) => rel.has(kind))) return false;
  const href = tagAttribute(tag, 'href');
  return href !== null && isRelativeRuntimeUrl(href);
}

function extractPocketRuntimeParts(childHtml: string): PocketRuntimeParts | null {
  const headOpen = childHtml.indexOf('<head');
  const headClose = childHtml.indexOf('</head>');
  const bodyOpen = childHtml.indexOf('<body');
  const bodyClose = childHtml.lastIndexOf('</body>');
  if (headOpen < 0 || headClose < 0 || bodyOpen < 0 || bodyClose < 0) return null;

  const headOpenEnd = childHtml.indexOf('>', headOpen);
  const bodyOpenEnd = childHtml.indexOf('>', bodyOpen);
  if (headOpenEnd < 0 || headOpenEnd > headClose || bodyOpenEnd < 0 || bodyOpenEnd > bodyClose) return null;

  const childHead = childHtml.slice(headOpenEnd + 1, headClose);
  const styleTags = childHead.match(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi) ?? [];
  const scriptTags = childHead.match(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi) ?? [];
  const linkTags = childHead.match(/<link\b[^>]*>/gi) ?? [];
  const moduleScripts = scriptTags.filter(isPocketModuleScript);
  const resourceHints = linkTags.filter(isPocketResourceHint);
  if (moduleScripts.length !== 1) return null;

  const bodyHtml = childHtml.slice(bodyOpenEnd + 1, bodyClose).trim();
  if (!/id=["']stage["']/.test(bodyHtml) || !/id=["']boot["']/.test(bodyHtml)) return null;

  return {
    resourceHtml: [...resourceHints, ...moduleScripts].join('\n'),
    styleHtml: styleTags.join('\n'),
    bodyHtml,
  };
}

function composePocketDirectDocument(parentHtml: string, childHtml: string): string | null {
  const runtime = extractPocketRuntimeParts(childHtml);
  if (!runtime) return null;

  const headOpen = parentHtml.indexOf('<head');
  const headClose = parentHtml.indexOf('</head>');
  if (headOpen < 0 || headClose < 0) return null;
  const headOpenEnd = parentHtml.indexOf('>', headOpen);
  if (headOpenEnd < 0 || headOpenEnd > headClose) return null;

  const parentStyleStart = parentHtml.indexOf('<style', headOpenEnd);
  if (parentStyleStart < 0 || parentStyleStart > headClose) return null;

  const bodyStart = parentHtml.indexOf('<body', headClose);
  const stageMarker = parentHtml.indexOf('data-game-slug="pocket"', bodyStart);
  if (bodyStart < 0 || stageMarker < 0) return null;
  const stageStart = parentHtml.lastIndexOf('<section', stageMarker);
  const stageOpenEnd = parentHtml.indexOf('>', stageMarker);
  const stageClose = parentHtml.indexOf('</section>', stageOpenEnd);
  if (stageStart < 0 || stageOpenEnd < 0 || stageClose < 0) return null;

  const stageOpenTag = parentHtml.slice(stageStart, stageOpenEnd + 1);
  if (!stageOpenTag.includes('game-stage')) return null;

  const earlyHeadInsert = parentHtml.indexOf('<title', headOpenEnd);
  if (earlyHeadInsert < 0 || earlyHeadInsert > parentStyleStart) return null;

  return [
    parentHtml.slice(0, earlyHeadInsert),
    `<base href="${POCKET_PLAY_BASE}">`,
    runtime.resourceHtml,
    parentHtml.slice(earlyHeadInsert, parentStyleStart),
    runtime.styleHtml,
    parentHtml.slice(parentStyleStart, headClose),
    `<style>${POCKET_DIRECT_CSS}</style>`,
    parentHtml.slice(headClose, stageOpenEnd + 1),
    '\n',
    runtime.bodyHtml,
    '\n',
    parentHtml.slice(stageClose),
  ].join('\n');
}

function responseWithTransformedHtml(response: Response, html: string): Response {
  const headers = new Headers(response.headers);
  headers.delete('Content-Length');
  headers.delete('Content-Encoding');
  headers.delete('ETag');
  return new Response(html, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

async function sha256Base64(value: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value));
  const bytes = new Uint8Array(digest);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

async function inlineScriptHashes(html: string): Promise<string[]> {
  const hashes: string[] = [];
  const seen = new Set<string>();
  for (const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi)) {
    const attributes = match[1];
    const source = match[2];
    if (/\bsrc\s*=/i.test(attributes) || !source.trim() || seen.has(source)) continue;
    seen.add(source);
    hashes.push(`'sha256-${await sha256Base64(source)}'`);
  }
  return hashes;
}

async function pocketDirectCsp(html: string): Promise<string> {
  const hashes = await inlineScriptHashes(html);
  return [
    "default-src 'self'",
    `script-src 'self' blob: https://www.googletagmanager.com https://static.cloudflareinsights.com ${hashes.join(' ')}`.trim(),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob: https://*.google-analytics.com https://*.googletagmanager.com https://stats.g.doubleclick.net",
    "font-src 'self' data:",
    "connect-src 'self' data: blob: https://cloudflareinsights.com https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com https://stats.g.doubleclick.net",
    "media-src 'self' blob:",
    "worker-src 'self' blob:",
    "manifest-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'",
    "frame-ancestors 'self'",
  ].join('; ');
}

async function fetchPocketDirectDocument(request: Request, env: Env): Promise<Response> {
  const child = CHILD_BY_SLUG.get('pocket');
  if (!child) return fetchAssetWithReal404(request, env);

  const [parentResult, childResult] = await Promise.allSettled([
    env.ASSETS.fetch(request),
    fetchChildService(request, env, POCKET_PUBLIC_PREFIX, child.binding, child.redirectHosts),
  ]);

  if (parentResult.status === 'rejected') throw parentResult.reason;
  const parentResponse = parentResult.value;
  const useParentFallback = (response: Response, html?: string) =>
    normalizePublicResponse(html === undefined ? response : responseWithTransformedHtml(response, html), '/pocket/');

  if (parentResponse.status !== 200 || !(parentResponse.headers.get('Content-Type') ?? '').toLowerCase().includes('text/html')) {
    return useParentFallback(parentResponse);
  }
  if (childResult.status === 'rejected') return useParentFallback(parentResponse);

  const childResponse = childResult.value;
  if (childResponse.status !== 200 || !(childResponse.headers.get('Content-Type') ?? '').toLowerCase().includes('text/html')) {
    return useParentFallback(parentResponse);
  }

  const [parentHtml, childHtml] = await Promise.all([parentResponse.text(), childResponse.text()]);
  const composedHtml = composePocketDirectDocument(parentHtml, childHtml);
  if (!composedHtml) return useParentFallback(parentResponse, parentHtml);

  const headers = new Headers(parentResponse.headers);
  headers.delete('Content-Length');
  headers.delete('Content-Encoding');
  headers.delete('ETag');
  headers.set('Content-Security-Policy', await pocketDirectCsp(composedHtml));
  return normalizePublicResponse(
    new Response(composedHtml, {
      status: parentResponse.status,
      statusText: parentResponse.statusText,
      headers,
    }),
    '/pocket/',
  );
}

async function fetchChildService(
  request: Request,
  env: Env,
  publicPrefix: string,
  binding: ChildServiceBinding,
  redirectHosts: string[],
): Promise<Response> {
  const childUrl = new URL(request.url);
  childUrl.pathname = childUrl.pathname.slice(publicPrefix.length) || '/';

  const childRequest = new Request(childUrl.toString(), request);
  const service = env[binding];
  if (!service) {
    return new Response('Service unavailable', { status: 503 });
  }
  const response = await service.fetch(childRequest);
  const location = response.headers.get('Location');

  if (response.status >= 300 && response.status < 400 && location) {
    return withHeaders(response, (headers) => {
      headers.set('Location', rewriteChildLocation(location, publicPrefix, childUrl, redirectHosts));
    });
  }

  return response;
}

async function fetchPlayService(request: Request, env: Env, child: (typeof CHILD_SERVICES)[number]): Promise<Response> {
  const publicPrefix = `/play/${child.slug}`;
  const response = env[child.binding]
    ? await fetchChildService(request, env, publicPrefix, child.binding, child.redirectHosts)
    : await env.ASSETS.fetch(request);
  return normalizePlayResponse(response, new URL(request.url).pathname, child.slug);
}

async function fetchRushPlayAsset(request: Request, env: Env): Promise<Response> {
  const response = await env.ASSETS.fetch(request);
  return normalizePlayResponse(response, new URL(request.url).pathname, 'rush');
}

function storefrontAssetMatch(pathname: string): { slug: Exclude<GameSlug, 'rush'>; assetPath: string } | null {
  const match = pathname.match(/^\/(afterbell|rewire|flappy|holopinch|trauma|pocket|paperbag|sizzle)\/(og-image\.png|og\.png|og-share\.png|favicon(?:-[^/.]+)?\.[^/]+|apple-touch-icon\.png|manifest\.webmanifest|brain-rush-social\.png|audio\/bgm\.mp3)$/);
  if (!match) return null;
  return {
    slug: match[1] as Exclude<GameSlug, 'rush'>,
    assetPath: `/${match[2]}`,
  };
}

async function fetchStorefrontAsset(request: Request, env: Env, slug: Exclude<GameSlug, 'rush'>): Promise<Response> {
  const child = CHILD_BY_SLUG.get(slug);
  if (!child) return normalizeStorefrontAssetResponse(new Response('Not found', { status: 404 }));
  let response: Response;
  if (env[child.binding]) {
    response = await fetchChildService(request, env, `/${slug}`, child.binding, child.redirectHosts);
  } else {
    const fallbackUrl = new URL(request.url);
    fallbackUrl.pathname = `/play${fallbackUrl.pathname}`;
    response = await env.ASSETS.fetch(new Request(fallbackUrl.toString(), request));
  }
  return normalizeStorefrontAssetResponse(response);
}

async function fetchNotFoundTemplate(request: Request, env: Env): Promise<Response | null> {
  const method = request.method === 'HEAD' ? 'HEAD' : 'GET';
  for (const candidatePath of ['/404', '/404.html']) {
    const candidateUrl = new URL(request.url);
    candidateUrl.pathname = candidatePath;
    candidateUrl.search = '';
    const res = await env.ASSETS.fetch(new Request(candidateUrl.toString(), { method }));
    if (res.status === 200) {
      return res;
    }
    if (res.status >= 300 && res.status < 400) {
      const location = res.headers.get('Location');
      if (location) {
        const redirectUrl = new URL(location, candidateUrl);
        if (redirectUrl.origin === candidateUrl.origin && redirectUrl.pathname !== candidateUrl.pathname) {
          const followed = await env.ASSETS.fetch(new Request(redirectUrl.toString(), { method }));
          if (followed.status === 200) {
            return followed;
          }
        }
      }
    }
  }
  return null;
}

async function buildNotFoundResponse(request: Request, env: Env, fallback?: Response): Promise<Response> {
  const url = new URL(request.url);
  const template = await fetchNotFoundTemplate(request, env);
  if (!template) {
    return normalizePublicResponse(
      fallback ?? new Response('Not Found', { status: 404, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }),
      url.pathname,
    );
  }
  const headers = new Headers(template.headers);
  headers.set('X-Robots-Tag', 'noindex, follow');
  return normalizePublicResponse(
    new Response(template.body, {
      status: 404,
      statusText: 'Not Found',
      headers,
    }),
    url.pathname,
  );
}

async function fetchAssetWithReal404(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  if (url.pathname === '/404' || url.pathname === '/404/' || url.pathname === '/404.html') {
    return buildNotFoundResponse(request, env);
  }

  const assetResponse = await env.ASSETS.fetch(request);

  if (assetResponse.status !== 404) {
    return normalizePublicResponse(assetResponse, url.pathname);
  }

  return buildNotFoundResponse(request, env, assetResponse);
}

function playRouteMatch(pathname: string): { slug: GameSlug; slashMissing: boolean } | null {
  for (const slug of GAME_SLUGS) {
    const prefix = `/play/${slug}`;
    if (pathname === prefix) return { slug, slashMissing: true };
    if (pathname.startsWith(`${prefix}/`)) return { slug, slashMissing: false };
  }
  return null;
}

export async function handleRequest(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const legacyRedirect = LEGACY_HOST_REDIRECTS[url.hostname];

  if (legacyRedirect) {
    return redirectTo(legacyRedirectUrl(url, legacyRedirect.targetOrigin, legacyRedirect.prefix));
  }

  if ((url.hostname === APEX_HOST || url.hostname === WWW_HOST) && (url.protocol === 'http:' || url.hostname === WWW_HOST)) {
    const canonicalUrl = new URL(request.url);
    canonicalUrl.protocol = 'https:';
    canonicalUrl.hostname = APEX_HOST;
    canonicalUrl.port = '';
    return redirectTo(canonicalUrl);
  }

  const gamesMatch = url.pathname.match(/^\/games\/(afterbell|rewire|rush|flappy|holopinch|trauma|pocket|paperbag|sizzle)\/?$/);
  if (gamesMatch) {
    const canonicalUrl = new URL(request.url);
    canonicalUrl.pathname = `/${gamesMatch[1]}/`;
    return redirectTo(canonicalUrl);
  }

  const localeMatch = url.pathname.match(/^\/(flappy|holopinch)\/zh\/?$/);
  if (localeMatch) {
    const canonicalUrl = new URL(request.url);
    canonicalUrl.pathname = `/${localeMatch[1]}/`;
    return redirectTo(canonicalUrl);
  }

  if (EXACT_SLASH_REDIRECTS.has(url.pathname as `/${GameSlug}`)) {
    const canonicalUrl = new URL(request.url);
    canonicalUrl.pathname = `${url.pathname}/`;
    return redirectTo(canonicalUrl);
  }

  if (url.pathname === '/api/feedback' && request.method === 'POST') {
    return handleFeedback(request, env);
  }

  const playRoute = playRouteMatch(url.pathname);
  if (playRoute?.slashMissing) {
    const canonicalUrl = new URL(request.url);
    canonicalUrl.pathname = `${url.pathname}/`;
    return redirectTo(canonicalUrl);
  }

  if (playRoute) {
    if (playRoute.slug === 'rush') {
      return fetchRushPlayAsset(request, env);
    }
    const child = CHILD_BY_SLUG.get(playRoute.slug as Exclude<GameSlug, 'rush'>);
    if (child) {
      return fetchPlayService(request, env, child);
    }
  }

  if (url.pathname === '/pocket/' && request.method === 'GET') {
    return fetchPocketDirectDocument(request, env);
  }

  const storefrontAsset = storefrontAssetMatch(url.pathname);
  if (storefrontAsset) {
    return fetchStorefrontAsset(request, env, storefrontAsset.slug);
  }

  return fetchAssetWithReal404(request, env);
}

export default {
  fetch: handleRequest,
};
