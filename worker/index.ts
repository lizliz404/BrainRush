type Fetcher = {
  fetch(input: Request | string, init?: RequestInit): Promise<Response>;
};

export interface Env {
  ASSETS: Fetcher;
  AFTERBELL: Fetcher;
  REWIRE_CITY: Fetcher;
  FLAPPY_FPV: Fetcher;
  HOLOPINCH: Fetcher;
  GITHUB_TOKEN?: string;
  GITHUB_REPO?: string;
  TELEGRAM_BOT_TOKEN?: string;
  TELEGRAM_CHAT_ID?: string;
}

type ChildServiceBinding = 'AFTERBELL' | 'REWIRE_CITY' | 'FLAPPY_FPV' | 'HOLOPINCH';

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

const CHILD_SERVICES: Array<{ prefix: string; binding: ChildServiceBinding; redirectHosts: string[] }> = [
  { prefix: '/afterbell', binding: 'AFTERBELL', redirectHosts: ['afterbell.brainrush.run'] },
  { prefix: '/rewire', binding: 'REWIRE_CITY', redirectHosts: ['rewire.brainrush.run'] },
  { prefix: '/flappy', binding: 'FLAPPY_FPV', redirectHosts: ['flappybird.lizliz.xyz'] },
  { prefix: '/holopinch', binding: 'HOLOPINCH', redirectHosts: ['holopinch.lizliz.xyz'] },
];

const EXACT_SLASH_REDIRECTS = new Set(['/afterbell', '/rewire', '/flappy', '/holopinch', '/rush']);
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

function rewriteChildLocation(location: string, prefix: string, childUrl: URL, redirectHosts: string[]): string {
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

  if (target.pathname !== prefix && !target.pathname.startsWith(`${prefix}/`)) {
    target.pathname = target.pathname === '/' ? `${prefix}/` : `${prefix}${target.pathname}`;
  }
  target.protocol = childUrl.protocol;
  target.hostname = childUrl.hostname;
  target.port = childUrl.port;
  return target.toString();
}

async function fetchChildService(
  request: Request,
  env: Env,
  prefix: string,
  binding: ChildServiceBinding,
  redirectHosts: string[],
): Promise<Response> {
  const childUrl = new URL(request.url);
  childUrl.pathname = childUrl.pathname.slice(prefix.length) || '/';

  const childRequest = new Request(childUrl.toString(), request);
  const response = await env[binding].fetch(childRequest);
  const location = response.headers.get('Location');

  if (response.status >= 300 && response.status < 400 && location) {
    const headers = new Headers(response.headers);
    headers.set('Location', rewriteChildLocation(location, prefix, childUrl, redirectHosts));
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }

  return response;
}

async function fetchAssetWithReal404(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const assetResponse = await env.ASSETS.fetch(request);

  if (assetResponse.status !== 404 || url.pathname.startsWith('/rush/')) {
    return assetResponse;
  }

  const notFoundUrl = new URL(request.url);
  notFoundUrl.pathname = '/404.html';
  notFoundUrl.search = '';
  const notFoundResponse = await env.ASSETS.fetch(new Request(notFoundUrl.toString(), request));

  if (!notFoundResponse.ok) {
    return assetResponse;
  }

  return new Response(notFoundResponse.body, {
    status: 404,
    statusText: 'Not Found',
    headers: notFoundResponse.headers,
  });
}

export async function handleRequest(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);
  const legacyRedirect = LEGACY_HOST_REDIRECTS[url.hostname];

  if (legacyRedirect) {
    return redirectTo(new URL(`${legacyRedirect.targetOrigin}${legacyRedirect.prefix ?? ''}${url.pathname}${url.search}`));
  }

  if (url.hostname === WWW_HOST) {
    const canonicalUrl = new URL(request.url);
    canonicalUrl.hostname = APEX_HOST;
    return redirectTo(canonicalUrl);
  }

  if (EXACT_SLASH_REDIRECTS.has(url.pathname) || /^\/games\/[^/]+$/.test(url.pathname)) {
    const canonicalUrl = new URL(request.url);
    canonicalUrl.pathname = `${url.pathname}/`;
    return redirectTo(canonicalUrl);
  }

  if (url.pathname === '/api/feedback' && request.method === 'POST') {
    return handleFeedback(request, env);
  }

  for (const child of CHILD_SERVICES) {
    if (url.pathname === child.prefix || url.pathname.startsWith(`${child.prefix}/`)) {
      return fetchChildService(request, env, child.prefix, child.binding, child.redirectHosts);
    }
  }

  return fetchAssetWithReal404(request, env);
}

export default {
  fetch: handleRequest,
};
