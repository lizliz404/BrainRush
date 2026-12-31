import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { handleRequest, type Env } from '../worker/index.ts';
import { games } from '../src/hub/catalog.ts';
import { GAME_GENRES, gameFacts } from '../src/hub/game-facts.ts';
import { renderGamePage } from '../src/hub/GamePage.tsx';

type Fetcher = Env['ASSETS'];

const htmlResponse = (body: string, status = 200, headers: HeadersInit = {}) =>
  new Response(body, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8', ...headers },
  });

const pocketGame = games.find((game) => game.slug === 'pocket');
if (!pocketGame) throw new Error('Missing pocket game fixture');
const POCKET_PARENT_HTML = renderGamePage(pocketGame);

const POCKET_CHILD_HTML = `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>RAW CHILD TITLE MUST NOT WIN</title>
  <meta name="description" content="raw child metadata must not win">
  <script type="module" async fetchpriority="low" src="https://brainrush.run/.webmcp/bridge.js"></script>
  <link rel="preload" href="assets/console.bin" as="fetch" crossorigin>
  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html, body { height: 100%; overflow: hidden; touch-action: none; user-select: none; }
    #stage { position: fixed; inset: 0; width: 100%; height: 100%; opacity: 0; }
    #boot { position: fixed; inset: 0; display: grid; place-content: center; justify-items: center; gap: 14px; }
    .boot-pulse { width: 12px; height: 12px; border-radius: 50%; background: #E04A2E; }
  </style>
  <script type="module" crossorigin src="./assets/index-test123.js"></script>
</head>
<body>
  <canvas id="stage" aria-label="Tilt Jar pocket console. Drag to tilt, press the trigger or Space to drop."></canvas>
  <div id="boot" role="status" aria-live="polite">
    <div class="boot-pulse" aria-hidden="true"></div>
    <div class="boot-word" data-boot-status>TILT JAR</div>
  </div>
</body>
</html>`;

const urlOf = (input: Request | string) => new URL(typeof input === 'string' ? input : input.url);
const methodOf = (input: Request | string, init?: RequestInit) => (typeof input === 'string' ? init?.method ?? 'GET' : input.method);
const headerOf = (input: Request | string, name: string, init?: RequestInit) => {
  if (typeof input !== 'string') return input.headers.get(name);
  return new Headers(init?.headers).get(name);
};

function childResponse(body = 'child ok', headers: HeadersInit = {}) {
  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': body.includes('<') ? 'text/html; charset=utf-8' : 'application/octet-stream',
      'Cache-Control': 'public, max-age=0, must-revalidate',
      'X-Frame-Options': 'DENY',
      'Content-Security-Policy': "default-src 'self'; frame-ancestors 'none'",
      ...headers,
    },
  });
}

const REALISTIC_404_HTML = `<!doctype html>
<html lang="en">
<head><meta charset="UTF-8"><title>Page not found · BrainRush</title><meta name="robots" content="noindex, follow"></head>
<body><main class="not-found-main"><h1>Page not found</h1><p>${'This route is not part of BrainRush. Pick one of the nine games below or return to the index. '.repeat(6)}</p></main></body>
</html>`;

function makeEnv(overrides: Partial<Env> = {}): Env {
  const assets: Fetcher = {
    fetch: async (input) => {
      const url = urlOf(input);
      if (url.pathname === '/') return new Response('<h1>hub</h1>', { status: 200, headers: { 'Content-Type': 'text/html' } });
      if (url.pathname === '/404.html') {
        return new Response(null, { status: 307, headers: { Location: '/404' } });
      }
      if (url.pathname === '/404') return htmlResponse(REALISTIC_404_HTML);
      if (url.pathname === '/flappy/') return htmlResponse('<h1>flappy canonical</h1>');
      if (url.pathname === '/holopinch/') return htmlResponse('<h1>holopinch canonical</h1>');
      if (url.pathname === '/rush/') return htmlResponse('<h1>rush canonical</h1>');
      if (url.pathname === '/trauma/') return htmlResponse('<h1>trauma canonical</h1>');
      if (url.pathname === '/pocket/') return htmlResponse('<h1>pocket canonical</h1>');
      if (url.pathname === '/paperbag/') return htmlResponse('<h1>paperbag canonical</h1>');
      if (url.pathname === '/play/paperbag/') return htmlResponse('<h1>paperbag static play</h1>');
      if (url.pathname === '/play/paperbag/og.png') return new Response('png', { status: 200, headers: { 'Content-Type': 'image/png' } });
      if (url.pathname.startsWith('/play/paperbag/assets/')) return new Response('paperbag-asset', {
        status: 200,
        headers: { 'Content-Type': 'application/javascript', 'Cache-Control': 'public, max-age=0, must-revalidate' },
      });
      if (url.pathname === '/sizzle/') return htmlResponse('<h1>sizzle canonical</h1>');
      if (url.pathname === '/play/sizzle/') return htmlResponse('<h1>sizzle static play</h1>');
      if (url.pathname === '/play/sizzle/og.png') return new Response('png', { status: 200, headers: { 'Content-Type': 'image/png' } });
      if (url.pathname.startsWith('/play/sizzle/assets/')) return new Response('sizzle-asset', {
        status: 200,
        headers: { 'Content-Type': 'application/javascript', 'Cache-Control': 'public, max-age=0, must-revalidate' },
      });
      if (url.pathname === '/play/rush/') return htmlResponse('<h1>rush raw</h1>');
      if (url.pathname === '/play/rush/assets/missing.js') return new Response('asset missing', { status: 404 });
      if (url.pathname.startsWith('/play/rush/assets/')) return new Response('asset', {
        status: 200,
        headers: { 'Content-Type': 'application/javascript', 'Cache-Control': 'public, max-age=0, must-revalidate' },
      });
      return new Response('asset missing', { status: 404 });
    },
  };
  const child = (): Fetcher => ({ fetch: async () => childResponse('<h1>child</h1>') });
  const childBindings = Object.fromEntries(
    games.flatMap((game) => (game.workerBinding ? [[game.workerBinding, child()]] : [])),
  ) as Partial<Env>;

  return {
    ASSETS: assets,
    ...childBindings,
    ...overrides,
  };
}

async function testHttpsAndWwwCanonicalization() {
  const cases = [
    ['http://brainrush.run/', 'https://brainrush.run/'],
    ['http://brainrush.run/rush/?a=1', 'https://brainrush.run/rush/?a=1'],
    ['http://www.brainrush.run/x?a=1', 'https://brainrush.run/x?a=1'],
    ['https://www.brainrush.run/games/rush/?subject=math&mode=60', 'https://brainrush.run/games/rush/?subject=math&mode=60'],
  ] as const;

  for (const [input, expected] of cases) {
    const response = await handleRequest(new Request(input), makeEnv());
    assert.equal(response.status, 301, input);
    assert.equal(response.headers.get('Location'), expected, input);
  }
  console.log('✓ HTTP and www canonicalize to HTTPS apex in one redirect');
}

async function testLegacyHostRedirects() {
  const cases = [
    ['https://firsthand.brainrush.run/?ref=old', 'https://brainrush.run/firsthand/?ref=old'],
    ['https://pep-words.brainrush.run/lesson/3?utm=legacy', 'https://pep-words.lizliz.xyz/lesson/3?utm=legacy'],
    ['https://afterbell.brainrush.run/wing/physics?x=1', 'https://brainrush.run/afterbell/wing/physics?x=1'],
    ['https://rewire.brainrush.run/interchange?x=1', 'https://brainrush.run/rewire/interchange?x=1'],
    ['https://flappybird.lizliz.xyz/zh/?x=1', 'https://brainrush.run/flappy/?x=1'],
    ['https://holopinch.lizliz.xyz/zh/?x=1', 'https://brainrush.run/holopinch/?x=1'],
  ] as const;

  for (const [input, expected] of cases) {
    const response = await handleRequest(new Request(input), makeEnv());
    assert.equal(response.status, 301, input);
    assert.equal(response.headers.get('Location'), expected, input);
  }

  const root = await handleRequest(new Request('https://afterbell.brainrush.run/'), makeEnv());
  assert.equal(root.headers.get('Location'), 'https://brainrush.run/afterbell/');
  console.log('✓ legacy game and PEP Words hosts redirect toward canonical subpaths');
}

async function testGamesAndLocaleRedirects() {
  const cases = [
    ['https://brainrush.run/games/flappy?x=1', 'https://brainrush.run/flappy/?x=1'],
    ['https://brainrush.run/games/flappy/?x=1', 'https://brainrush.run/flappy/?x=1'],
    ['https://brainrush.run/games/rush/?subject=math', 'https://brainrush.run/rush/?subject=math'],
    ['https://brainrush.run/games/trauma?x=1', 'https://brainrush.run/trauma/?x=1'],
    ['https://brainrush.run/games/trauma/?x=1', 'https://brainrush.run/trauma/?x=1'],
    ['https://brainrush.run/games/pocket?x=1', 'https://brainrush.run/pocket/?x=1'],
    ['https://brainrush.run/games/pocket/?x=1', 'https://brainrush.run/pocket/?x=1'],
    ['https://brainrush.run/games/paperbag?x=1', 'https://brainrush.run/paperbag/?x=1'],
    ['https://brainrush.run/games/paperbag/?x=1', 'https://brainrush.run/paperbag/?x=1'],
    ['https://brainrush.run/games/sizzle?x=1', 'https://brainrush.run/sizzle/?x=1'],
    ['https://brainrush.run/games/sizzle/?x=1', 'https://brainrush.run/sizzle/?x=1'],
    ['https://brainrush.run/flappy/zh/?x=1', 'https://brainrush.run/flappy/?x=1'],
    ['https://brainrush.run/holopinch/zh?x=1', 'https://brainrush.run/holopinch/?x=1'],
    ['https://brainrush.run/rush?x=1', 'https://brainrush.run/rush/?x=1'],
    ['https://brainrush.run/afterbell?x=1', 'https://brainrush.run/afterbell/?x=1'],
    ['https://brainrush.run/trauma?x=1', 'https://brainrush.run/trauma/?x=1'],
    ['https://brainrush.run/pocket?x=1', 'https://brainrush.run/pocket/?x=1'],
    ['https://brainrush.run/paperbag?x=1', 'https://brainrush.run/paperbag/?x=1'],
    ['https://brainrush.run/sizzle?x=1', 'https://brainrush.run/sizzle/?x=1'],
  ] as const;

  for (const [input, expected] of cases) {
    const response = await handleRequest(new Request(input), makeEnv());
    assert.equal(response.status, 301, input);
    assert.equal(response.headers.get('Location'), expected, input);
  }
  console.log('✓ /games split URLs and fake /zh alternates collapse to canonical game URLs');
}

async function testPlayServicePrefixStripping() {
  const cases = [
    ['afterbell', 'AFTERBELL'],
    ['rewire', 'REWIRE_CITY'],
    ['flappy', 'FLAPPY_FPV'],
    ['holopinch', 'HOLOPINCH'],
    ['trauma', 'TRAUMA'],
    ['pocket', 'POCKET_SHELL'],
    ['paperbag', 'PAPERBAG_PARTY'],
    ['sizzle', 'SIZZLE'],
  ] as const;

  for (const [slug, binding] of cases) {
    const seen: Array<{ pathname: string; search: string; method: string; testHeader: string | null }> = [];
    const service: Fetcher = {
      fetch: async (input, init) => {
        const url = urlOf(input);
        seen.push({
          pathname: url.pathname,
          search: url.search,
          method: methodOf(input, init),
          testHeader: headerOf(input, 'x-test', init),
        });
        return childResponse('<h1>child</h1>');
      },
    };
    const env = makeEnv({ [binding]: service } as Partial<Env>);
    const request = new Request(`https://brainrush.run/play/${slug}/deep/path?x=1&y=2`, {
      method: 'POST',
      headers: { 'x-test': 'preserved' },
    });
    const response = await handleRequest(request, env);
    assert.equal(response.status, 200);
    assert.deepEqual(seen, [{ pathname: '/deep/path', search: '?x=1&y=2', method: 'POST', testHeader: 'preserved' }]);

    const bodies: string[] = [];
    const bodyService: Fetcher = {
      fetch: async (input, init) => {
        bodies.push(typeof input === 'string' ? String(init?.body ?? '') : await input.text());
        return childResponse('ok');
      },
    };
    const bodyRequest = new Request(`https://brainrush.run/play/${slug}/submit`, {
      method: 'POST',
      body: 'payload-body',
      duplex: 'half',
    } as RequestInit & { duplex: 'half' });
    await handleRequest(bodyRequest, makeEnv({ [binding]: bodyService } as Partial<Env>));
    assert.deepEqual(bodies, ['payload-body']);
  }

  const rootSeen: string[] = [];
  const rootService: Fetcher = {
    fetch: async (input) => {
      rootSeen.push(urlOf(input).pathname);
      return childResponse('<h1>root</h1>');
    },
  };
  await handleRequest(new Request('https://brainrush.run/play/afterbell/?x=1'), makeEnv({ AFTERBELL: rootService }));
  assert.deepEqual(rootSeen, ['/']);
  console.log('✓ /play child bindings receive stripped paths, methods, headers, bodies, and queries');
}

async function testPlayHeadersAndFramePolicy() {
  const response = await handleRequest(new Request('https://brainrush.run/play/flappy/assets/index-abc123.js'), makeEnv());
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('X-Robots-Tag'), 'noindex, follow');
  assert.equal(response.headers.get('X-Frame-Options'), 'SAMEORIGIN');
  assert.equal(response.headers.get('Cache-Control'), 'public, max-age=31536000, immutable');
  assert.equal(response.headers.get('X-Content-Type-Options'), 'nosniff');
  assert.match(response.headers.get('Content-Security-Policy') ?? '', /frame-ancestors 'self'/);
  assert.doesNotMatch(response.headers.get('Content-Security-Policy') ?? '', /frame-ancestors 'none'/);

  const holo = await handleRequest(new Request('https://brainrush.run/play/holopinch/'), makeEnv());
  assert.equal(holo.headers.get('X-Robots-Tag'), 'noindex, follow');
  assert.equal(holo.headers.get('Permissions-Policy'), 'camera=(self), microphone=()');
  assert.equal(holo.headers.get('Referrer-Policy'), 'strict-origin-when-cross-origin');

  const traumaPlay = await handleRequest(new Request('https://brainrush.run/play/trauma/'), makeEnv());
  assert.equal(traumaPlay.status, 200);
  assert.equal(traumaPlay.headers.get('X-Robots-Tag'), 'noindex, follow');
  assert.equal(traumaPlay.headers.get('X-Frame-Options'), 'SAMEORIGIN');
  assert.equal(traumaPlay.headers.get('Permissions-Policy'), 'camera=(), microphone=()');

  const traumaAsset = await handleRequest(new Request('https://brainrush.run/play/trauma/assets/app-abc123.js'), makeEnv());
  assert.equal(traumaAsset.status, 200);
  assert.equal(traumaAsset.headers.get('Cache-Control'), 'public, max-age=31536000, immutable');

  const pocketPlay = await handleRequest(new Request('https://brainrush.run/play/pocket/'), makeEnv());
  assert.equal(pocketPlay.status, 200);
  assert.equal(pocketPlay.headers.get('X-Robots-Tag'), 'noindex, follow');
  assert.equal(pocketPlay.headers.get('X-Frame-Options'), 'SAMEORIGIN');
  assert.equal(pocketPlay.headers.get('Permissions-Policy'), 'camera=(), microphone=()');

  const pocketAsset = await handleRequest(new Request('https://brainrush.run/play/pocket/assets/app-abc123.js'), makeEnv());
  assert.equal(pocketAsset.status, 200);
  assert.equal(pocketAsset.headers.get('Cache-Control'), 'public, max-age=31536000, immutable');

  const paperbagPlay = await handleRequest(new Request('https://brainrush.run/play/paperbag/'), makeEnv());
  assert.equal(paperbagPlay.status, 200);
  assert.equal(paperbagPlay.headers.get('X-Robots-Tag'), 'noindex, follow');
  assert.equal(paperbagPlay.headers.get('X-Frame-Options'), 'SAMEORIGIN');
  assert.equal(paperbagPlay.headers.get('Permissions-Policy'), 'camera=(), microphone=()');

  const paperbagAsset = await handleRequest(new Request('https://brainrush.run/play/paperbag/assets/app-abc123.js'), makeEnv());
  assert.equal(paperbagAsset.status, 200);
  assert.equal(paperbagAsset.headers.get('Cache-Control'), 'public, max-age=31536000, immutable');

  const paperbagStaticPlay = await handleRequest(
    new Request('https://brainrush.run/play/paperbag/'),
    makeEnv({ PAPERBAG_PARTY: undefined }),
  );
  assert.equal(paperbagStaticPlay.status, 200);
  assert.equal(paperbagStaticPlay.headers.get('X-Robots-Tag'), 'noindex, follow');
  assert.equal(paperbagStaticPlay.headers.get('X-Frame-Options'), 'SAMEORIGIN');

  const paperbagStaticOg = await handleRequest(
    new Request('https://brainrush.run/paperbag/og.png'),
    makeEnv({ PAPERBAG_PARTY: undefined }),
  );
  assert.equal(paperbagStaticOg.status, 200);
  assert.equal(paperbagStaticOg.headers.get('Content-Type'), 'image/png');

  const sizzlePlay = await handleRequest(new Request('https://brainrush.run/play/sizzle/'), makeEnv());
  assert.equal(sizzlePlay.status, 200);
  assert.equal(sizzlePlay.headers.get('X-Robots-Tag'), 'noindex, follow');
  assert.equal(sizzlePlay.headers.get('X-Frame-Options'), 'SAMEORIGIN');
  assert.equal(sizzlePlay.headers.get('Permissions-Policy'), 'camera=(), microphone=()');

  const sizzleAsset = await handleRequest(new Request('https://brainrush.run/play/sizzle/assets/app-abc123.js'), makeEnv());
  assert.equal(sizzleAsset.status, 200);
  assert.equal(sizzleAsset.headers.get('Cache-Control'), 'public, max-age=31536000, immutable');

  const sizzleStaticPlay = await handleRequest(
    new Request('https://brainrush.run/play/sizzle/'),
    makeEnv({ SIZZLE: undefined }),
  );
  assert.equal(sizzleStaticPlay.status, 200);
  assert.equal(sizzleStaticPlay.headers.get('X-Robots-Tag'), 'noindex, follow');
  assert.equal(sizzleStaticPlay.headers.get('X-Frame-Options'), 'SAMEORIGIN');

  const sizzleStaticOg = await handleRequest(
    new Request('https://brainrush.run/sizzle/og.png'),
    makeEnv({ SIZZLE: undefined }),
  );
  assert.equal(sizzleStaticOg.status, 200);
  assert.equal(sizzleStaticOg.headers.get('Content-Type'), 'image/png');
  console.log('✓ /play responses are noindex, frameable same-origin, immutable for hashed assets, and camera-safe for HoloPinch/Trauma/Pocket Shell/Paperbag Party/Sizzle');
}

async function testPlay404AssetsNeverReceiveImmutableCache() {
  const missingChild: Fetcher = {
    fetch: async () =>
      new Response('Not Found', {
        status: 404,
        headers: {
          'Content-Type': 'text/plain',
          'Cache-Control': 'public, max-age=31536000, immutable',
        },
      }),
  };

  const afterbell404 = await handleRequest(
    new Request('https://brainrush.run/play/afterbell/assets/missing.js'),
    makeEnv({ AFTERBELL: missingChild }),
  );
  assert.equal(afterbell404.status, 404);
  assert.equal(afterbell404.headers.get('Cache-Control'), 'no-store');
  assert.doesNotMatch(afterbell404.headers.get('Cache-Control') ?? '', /immutable/i);

  const rush404 = await handleRequest(
    new Request('https://brainrush.run/play/rush/assets/missing.js'),
    makeEnv(),
  );
  assert.equal(rush404.status, 404);
  assert.equal(rush404.headers.get('Cache-Control'), 'no-store');
  assert.doesNotMatch(rush404.headers.get('Cache-Control') ?? '', /immutable/i);

  const trauma404 = await handleRequest(
    new Request('https://brainrush.run/play/trauma/assets/missing.js'),
    makeEnv({ TRAUMA: missingChild }),
  );
  assert.equal(trauma404.status, 404);
  assert.equal(trauma404.headers.get('Cache-Control'), 'no-store');
  assert.doesNotMatch(trauma404.headers.get('Cache-Control') ?? '', /immutable/i);

  const pocket404 = await handleRequest(
    new Request('https://brainrush.run/play/pocket/assets/missing.js'),
    makeEnv({ POCKET_SHELL: missingChild }),
  );
  assert.equal(pocket404.status, 404);
  assert.equal(pocket404.headers.get('Cache-Control'), 'no-store');
  assert.doesNotMatch(pocket404.headers.get('Cache-Control') ?? '', /immutable/i);

  const paperbag404 = await handleRequest(
    new Request('https://brainrush.run/play/paperbag/assets/missing.js'),
    makeEnv({ PAPERBAG_PARTY: missingChild }),
  );
  assert.equal(paperbag404.status, 404);
  assert.equal(paperbag404.headers.get('Cache-Control'), 'no-store');
  assert.doesNotMatch(paperbag404.headers.get('Cache-Control') ?? '', /immutable/i);

  const sizzle404 = await handleRequest(
    new Request('https://brainrush.run/play/sizzle/assets/missing.js'),
    makeEnv({ SIZZLE: missingChild }),
  );
  assert.equal(sizzle404.status, 404);
  assert.equal(sizzle404.headers.get('Cache-Control'), 'no-store');
  assert.doesNotMatch(sizzle404.headers.get('Cache-Control') ?? '', /immutable/i);

  console.log('✓ HTTP 404 asset responses return Cache-Control: no-store and never immutable');
}
async function testRushPlayServedFromAssets() {
  const seen: string[] = [];
  const assets: Fetcher = {
    fetch: async (input) => {
      const url = urlOf(input);
      seen.push(url.pathname);
      if (url.pathname === '/play/rush/') return htmlResponse('<h1>rush raw</h1>');
      return new Response('missing', { status: 404 });
    },
  };
  const response = await handleRequest(new Request('https://brainrush.run/play/rush/?seed=1'), makeEnv({ ASSETS: assets }));
  assert.equal(response.status, 200);
  assert.equal(await response.text(), '<h1>rush raw</h1>');
  assert.deepEqual(seen, ['/play/rush/']);
  assert.equal(response.headers.get('X-Robots-Tag'), 'noindex, follow');
  console.log('✓ /play/rush/ is served from local ASSETS with noindex headers');
}

async function testStorefrontAssetProxy() {
  const seen: string[] = [];
  const flappy: Fetcher = {
    fetch: async (input) => {
      seen.push(urlOf(input).pathname);
      return new Response('png bytes', {
        status: 200,
        headers: {
          'Content-Type': 'image/png',
          'Cache-Control': 'public, max-age=0, must-revalidate',
          'Content-Security-Policy': "default-src 'self'",
          'X-Frame-Options': 'DENY',
        },
      });
    },
  };
  const response = await handleRequest(new Request('https://brainrush.run/flappy/og.png?v=1'), makeEnv({ FLAPPY_FPV: flappy }));
  assert.equal(response.status, 200);
  assert.deepEqual(seen, ['/og.png']);
  assert.equal(response.headers.get('X-Robots-Tag'), null);
  assert.equal(response.headers.get('Cache-Control'), 'public, max-age=86400');
  assert.equal(response.headers.get('X-Content-Type-Options'), 'nosniff');
  assert.equal(response.headers.get('Content-Security-Policy'), null);
  assert.equal(response.headers.get('X-Frame-Options'), null);
  assert.match(response.headers.get('Strict-Transport-Security') ?? '', /max-age=31536000/);

  const afterbellSeen: string[] = [];
  const afterbell: Fetcher = {
    fetch: async (input) => {
      afterbellSeen.push(urlOf(input).pathname);
      return new Response('svg', { status: 200, headers: { 'Content-Type': 'image/svg+xml' } });
    },
  };
  await handleRequest(new Request('https://brainrush.run/afterbell/favicon.svg'), makeEnv({ AFTERBELL: afterbell }));
  assert.deepEqual(afterbellSeen, ['/favicon.svg']);

  const traumaSeen: string[] = [];
  const trauma: Fetcher = {
    fetch: async (input) => {
      traumaSeen.push(urlOf(input).pathname);
      return new Response('trauma og png', {
        status: 200,
        headers: {
          'Content-Type': 'image/png',
          'Cache-Control': 'public, max-age=0, must-revalidate',
          'Content-Security-Policy': "default-src 'self'",
          'X-Frame-Options': 'DENY',
        },
      });
    },
  };
  const traumaOg = await handleRequest(new Request('https://brainrush.run/trauma/og.png'), makeEnv({ TRAUMA: trauma }));
  assert.equal(traumaOg.status, 200);
  assert.deepEqual(traumaSeen, ['/og.png']);
  assert.equal(traumaOg.headers.get('X-Robots-Tag'), null);
  assert.equal(traumaOg.headers.get('Cache-Control'), 'public, max-age=86400');
  assert.equal(traumaOg.headers.get('X-Content-Type-Options'), 'nosniff');
  assert.equal(traumaOg.headers.get('Content-Security-Policy'), null);
  assert.equal(traumaOg.headers.get('X-Frame-Options'), null);

  const pocketSeen: string[] = [];
  const pocket: Fetcher = {
    fetch: async (input) => {
      const pathname = urlOf(input).pathname;
      pocketSeen.push(pathname);
      return new Response(pathname.includes('favicon') ? 'pocket favicon png' : 'pocket og png', {
        status: 200,
        headers: {
          'Content-Type': 'image/png',
          'Cache-Control': 'public, max-age=0, must-revalidate',
          'Content-Security-Policy': "default-src 'self'",
          'X-Frame-Options': 'DENY',
        },
      });
    },
  };
  const pocketEnv = makeEnv({ POCKET_SHELL: pocket });
  const pocketOg = await handleRequest(new Request('https://brainrush.run/pocket/og.png'), pocketEnv);
  assert.equal(pocketOg.status, 200);
  assert.equal(pocketOg.headers.get('X-Robots-Tag'), null);
  assert.equal(pocketOg.headers.get('Cache-Control'), 'public, max-age=86400');
  assert.equal(pocketOg.headers.get('X-Content-Type-Options'), 'nosniff');
  assert.equal(pocketOg.headers.get('Content-Security-Policy'), null);
  assert.equal(pocketOg.headers.get('X-Frame-Options'), null);
  const pocketFavicon = await handleRequest(new Request('https://brainrush.run/pocket/favicon-32.png'), pocketEnv);
  assert.equal(pocketFavicon.status, 200);
  assert.equal(pocketFavicon.headers.get('Cache-Control'), 'public, max-age=86400');
  assert.deepEqual(pocketSeen, ['/og.png', '/favicon-32.png']);

  const paperbagSeen: string[] = [];
  const paperbag: Fetcher = {
    fetch: async (input) => {
      paperbagSeen.push(urlOf(input).pathname);
      return new Response('paperbag og png', {
        status: 200,
        headers: {
          'Content-Type': 'image/png',
          'Cache-Control': 'public, max-age=0, must-revalidate',
          'Content-Security-Policy': "default-src 'self'",
          'X-Frame-Options': 'DENY',
        },
      });
    },
  };
  const paperbagOg = await handleRequest(
    new Request('https://brainrush.run/paperbag/og.png'),
    makeEnv({ PAPERBAG_PARTY: paperbag }),
  );
  assert.equal(paperbagOg.status, 200);
  assert.deepEqual(paperbagSeen, ['/og.png']);
  assert.equal(paperbagOg.headers.get('X-Robots-Tag'), null);
  assert.equal(paperbagOg.headers.get('Cache-Control'), 'public, max-age=86400');
  assert.equal(paperbagOg.headers.get('X-Content-Type-Options'), 'nosniff');
  assert.equal(paperbagOg.headers.get('Content-Security-Policy'), null);
  assert.equal(paperbagOg.headers.get('X-Frame-Options'), null);

  const sizzleSeen: string[] = [];
  const sizzle: Fetcher = {
    fetch: async (input) => {
      sizzleSeen.push(urlOf(input).pathname);
      return new Response('sizzle og png', {
        status: 200,
        headers: {
          'Content-Type': 'image/png',
          'Cache-Control': 'public, max-age=0, must-revalidate',
          'Content-Security-Policy': "default-src 'self'",
          'X-Frame-Options': 'DENY',
        },
      });
    },
  };
  const sizzleOg = await handleRequest(
    new Request('https://brainrush.run/sizzle/og.png'),
    makeEnv({ SIZZLE: sizzle }),
  );
  assert.equal(sizzleOg.status, 200);
  assert.deepEqual(sizzleSeen, ['/og.png']);
  const sizzleShare = await handleRequest(new Request('https://brainrush.run/sizzle/og-share.png'), makeEnv({ SIZZLE: sizzle }));
  assert.equal(sizzleShare.status, 200);
  assert.equal(sizzleOg.headers.get('X-Robots-Tag'), null);
  assert.equal(sizzleOg.headers.get('Cache-Control'), 'public, max-age=86400');
  assert.equal(sizzleOg.headers.get('X-Content-Type-Options'), 'nosniff');
  assert.equal(sizzleOg.headers.get('Content-Security-Policy'), null);
  assert.equal(sizzleOg.headers.get('X-Frame-Options'), null);

  const rushAssetsSeen: string[] = [];
  const rushAssets: Fetcher = {
    fetch: async (input) => {
      const url = urlOf(input);
      rushAssetsSeen.push(url.pathname);
      if (url.pathname === '/rush/brain-rush-social.png') {
        return new Response('rush png', { status: 200, headers: { 'Content-Type': 'image/png' } });
      }
      return new Response('missing', { status: 404 });
    },
  };
  const rushSocial = await handleRequest(new Request('https://brainrush.run/rush/brain-rush-social.png'), makeEnv({ ASSETS: rushAssets }));
  assert.equal(rushSocial.status, 200);
  assert.equal(await rushSocial.text(), 'rush png');
  assert.deepEqual(rushAssetsSeen, ['/rush/brain-rush-social.png']);
  console.log('✓ storefront OG/favicon asset URLs proxy to child workers without noindex; Rush social stays local');
}

async function testPocketCanonicalDirectComposition() {
  const childCalls: Array<{ pathname: string; search: string }> = [];
  const pocketChild: Fetcher = {
    fetch: async (input) => {
      const url = urlOf(input);
      childCalls.push({ pathname: url.pathname, search: url.search });
      return childResponse(POCKET_CHILD_HTML);
    },
  };
  const assets: Fetcher = {
    fetch: async (input) => {
      const url = urlOf(input);
      if (url.pathname === '/pocket/') {
        return htmlResponse(POCKET_PARENT_HTML, 200, {
          'Cache-Control': 'public, max-age=0, must-revalidate',
          ETag: '"stale-parent-etag"',
          'Content-Length': '999999',
        });
      }
      return new Response('asset missing', { status: 404 });
    },
  };

  const response = await handleRequest(
    new Request('https://brainrush.run/pocket/?seed=daily'),
    makeEnv({ ASSETS: assets, POCKET_SHELL: pocketChild }),
  );
  assert.equal(response.status, 200);
  assert.deepEqual(childCalls, [{ pathname: '/', search: '?seed=daily' }]);

  const body = await response.text();
  assert.ok(!body.includes('<iframe'), 'composed /pocket/ must not contain an iframe');
  assert.ok(body.includes('<base href="/play/pocket/">'), 'composed document needs the controlled Pocket base');
  assert.ok(body.includes('<canvas id="stage"'), 'Pocket runtime canvas missing');
  assert.ok(body.includes('id="boot"'), 'Pocket boot markup missing');
  assert.ok(body.includes('data-boot-status>TILT JAR</div>'), 'Pocket boot status markup missing');
  assert.ok(body.includes('href="assets/console.bin"'), 'Pocket preload hint missing');
  assert.ok(!body.includes('RAW CHILD TITLE MUST NOT WIN'), 'child title leaked into composed metadata');
  assert.ok(!body.includes('raw child metadata must not win'), 'child meta description leaked into composed metadata');
  const pocketMeta = pocketGame!;
  assert.ok(body.includes(`<meta name="description" content="${pocketMeta.seoDescription}"/>`), 'composed page lost the catalog description');
  assert.ok(body.includes(`<meta name="theme-color" content="${pocketMeta.themeColor}"/>`), 'composed page lost the catalog theme-color');
  for (const icon of pocketMeta.icons) {
    assert.ok(body.includes(`href="${icon.href}"`), `composed page lost favicon ${icon.href}`);
  }
  assert.ok(!body.includes('.webmcp/bridge.js'), 'child/injected runtime-adjacent scripts must not be duplicated');
  assert.ok(body.includes('<link rel="canonical" href="https://brainrush.run/pocket/"/>'), 'canonical link missing or changed');
  assert.ok(body.includes('<link rel="alternate" type="text/markdown" href="/games/pocket.md"/>'), 'markdown alternate link missing');
  assert.ok(body.includes('https://brainrush.run/pocket/#game'), 'parent game schema missing');
  assert.ok(body.includes('"@type":"FAQPage"'), 'FAQPage structured data missing');
  const headCloseIdx = body.indexOf('</head>');
  const jsonLdIdx = body.indexOf('type="application/ld+json"');
  assert.ok(headCloseIdx > 0 && jsonLdIdx > headCloseIdx, 'JSON-LD must live at the end of <body>, not in <head>');
  assert.ok(!/<main\b/i.test(body), 'human-visible <main> colophon/guide must not exist on game pages');
  assert.ok(!body.includes('game-note') && !body.includes('guide-shell'), 'game-note/guide-shell markup must not exist');
  assert.ok(!body.includes('<h2>这是什么</h2>') && !body.includes('<h2>几点技巧</h2>'), 'AI template manual sections must stay removed');
  assert.ok(/<h1\b/i.test(body), 'accessible H1 missing from composed HTML source');
  assert.ok(!body.includes('.machine-only'), 'machine-only display guard must not be reintroduced');

  const baseIndex = body.indexOf('<base href="/play/pocket/">');
  const moduleIndex = body.indexOf('src="./assets/index-test123.js"');
  const titleIndex = body.indexOf('<title>Tilt Jar · Pocket Shell');
  assert.ok(baseIndex >= 0 && moduleIndex > baseIndex, 'module script must be controlled by the Pocket base');
  assert.ok(titleIndex > moduleIndex, 'module script should be discoverable before the large inline CSS/head payload');
  const childFixedIndex = body.indexOf('#stage { position: fixed;');
  const integrationIndex = body.indexOf('body.is-game-page .game-stage[data-game-slug="pocket"] > #stage');
  assert.ok(childFixedIndex >= 0 && integrationIndex > childFixedIndex, 'direct integration CSS must follow child runtime CSS');
  assert.ok(body.includes('overflow: hidden;'), 'direct document must remain unscrollable');

  assert.equal(response.headers.get('X-Robots-Tag'), null);
  assert.equal(response.headers.get('X-Frame-Options'), 'SAMEORIGIN');
  assert.equal(response.headers.get('Permissions-Policy'), 'camera=(), microphone=()');
  assert.equal(response.headers.get('Referrer-Policy'), 'strict-origin-when-cross-origin');
  assert.equal(response.headers.get('Cache-Control'), 'public, max-age=0, must-revalidate');
  assert.equal(response.headers.get('ETag'), null);
  assert.equal(response.headers.get('Content-Length'), null);

  const csp = response.headers.get('Content-Security-Policy') ?? '';
  assert.match(csp, /frame-ancestors 'self'/);
  assert.match(csp, /object-src 'none'/);
  assert.match(csp, /base-uri 'self'/);
  assert.match(csp, /'sha256-/);
  const scriptDirective = csp.split(';').map((part) => part.trim()).find((part) => part.startsWith('script-src')) ?? '';
  assert.doesNotMatch(scriptDirective, /wasm-unsafe-eval/);
  assert.match(scriptDirective, /https:\/\/www\.googletagmanager\.com/);
  assert.doesNotMatch(scriptDirective, /unsafe-inline/);
  console.log('✓ /pocket/ composes Pocket boot markup, runtime discovery, hidden machine-readable guide copy, and strict hashed CSP into one document');
}

async function testPocketCompositionFallsBackToStaticParent() {
  const childCalls: string[] = [];
  const invalidChild: Fetcher = {
    fetch: async (input) => {
      childCalls.push(urlOf(input).pathname);
      return childResponse('<h1>not a pocket runtime document</h1>');
    },
  };
  const assets: Fetcher = {
    fetch: async (input) => {
      const url = urlOf(input);
      if (url.pathname === '/pocket/') return htmlResponse(POCKET_PARENT_HTML);
      return new Response('asset missing', { status: 404 });
    },
  };

  const response = await handleRequest(new Request('https://brainrush.run/pocket/'), makeEnv({ ASSETS: assets, POCKET_SHELL: invalidChild }));
  assert.equal(response.status, 200);
  assert.deepEqual(childCalls, ['/']);
  const body = await response.text();
  assert.ok(body.includes('<iframe'), 'invalid child composition should preserve the static iframe fallback');
  assert.ok(body.includes('src="/play/pocket/"'), 'fallback should keep the embeddable child runtime URL');
  assert.ok(!body.includes('<base href="/play/pocket/">'), 'fallback must not emit the direct-composition base');
  assert.equal(response.headers.get('Content-Security-Policy'), null);

  const failingChild: Fetcher = { fetch: async () => new Response('child down', { status: 500 }) };
  const degraded = await handleRequest(new Request('https://brainrush.run/pocket/'), makeEnv({ ASSETS: assets, POCKET_SHELL: failingChild }));
  assert.equal(degraded.status, 200);
  assert.ok((await degraded.text()).includes('src="/play/pocket/"'));
  console.log('✓ invalid or unavailable Pocket child output degrades to the existing static iframe parent');
}

async function testIronLoadComposedDirectMount() {
  const ironMeta = games.find((game) => game.slug === 'iron-load');
  assert.ok(ironMeta);
  const parentHtml = POCKET_PARENT_HTML
    .replaceAll('pocket', 'iron-load')
    .replaceAll('Tilt Jar', 'Iron Load');
  const childHtml = `<!doctype html><html lang="en"><head>
    <title>Iron Load</title>
    <script type="module" crossorigin src="./assets/index-DHDOcDp8.js"></script>
    <link rel="stylesheet" crossorigin href="./assets/index-uyU4wPQV.css">
  </head><body>
    <div id="app"><div id="stage"></div><section id="opener" hidden></section></div>
    <script>document.getElementById('opener')?.setAttribute('data-boot','1');</script>
  </body></html>`;
  const assets: Fetcher = {
    fetch: async (input) => (urlOf(input).pathname === '/iron-load/' ? htmlResponse(parentHtml) : new Response('missing', { status: 404 })),
  };
  const ironChild: Fetcher = {
    fetch: async (input) => (urlOf(input).pathname === '/' ? htmlResponse(childHtml) : new Response('missing', { status: 404 })),
  };
  const response = await handleRequest(
    new Request('https://brainrush.run/iron-load/'),
    makeEnv({ ASSETS: assets, IRON_LOAD: ironChild }),
  );
  assert.equal(response.status, 200);
  const body = await response.text();
  assert.ok(!body.includes('<iframe'), 'composed /iron-load/ must not contain an iframe');
  assert.ok(body.includes('<base href="/play/iron-load/">'), 'composed /iron-load/ needs controlled base');
  assert.ok(body.includes('id="app"') && body.includes('id="stage"') && body.includes('id="opener"'));
  assert.match(response.headers.get('Content-Security-Policy') ?? '', /'sha256-[^']+'/);
  console.log('✓ /iron-load/ composes #app/#stage runtime directly with hashed CSP and no iframe');
}

async function testCanonicalPageUsesAssetsNotChild() {
  const childCalls: string[] = [];
  const flappy: Fetcher = {
    fetch: async (input) => {
      childCalls.push(urlOf(input).pathname);
      return childResponse('<h1>wrong child</h1>');
    },
  };
  const response = await handleRequest(new Request('https://brainrush.run/flappy/'), makeEnv({ FLAPPY_FPV: flappy }));
  assert.equal(response.status, 200);
  assert.equal(await response.text(), '<h1>flappy canonical</h1>');
  assert.deepEqual(childCalls, []);
  assert.equal(response.headers.get('X-Frame-Options'), 'SAMEORIGIN');
  assert.equal(response.headers.get('Referrer-Policy'), 'strict-origin-when-cross-origin');
  assert.equal(response.headers.get('Strict-Transport-Security'), 'max-age=31536000; includeSubDomains');
  assert.equal(response.headers.get('Permissions-Policy'), 'camera=(), microphone=()');

  const home = await handleRequest(new Request('https://brainrush.run/'), makeEnv());
  assert.equal(home.headers.get('Content-Type'), 'text/html; charset=utf-8');
  assert.equal(home.headers.get('Strict-Transport-Security'), 'max-age=31536000; includeSubDomains');

  const holo = await handleRequest(new Request('https://brainrush.run/holopinch/'), makeEnv());
  assert.equal(holo.headers.get('Permissions-Policy'), 'camera=(self), microphone=()');

  const traumaChildCalls: string[] = [];
  const traumaChild: Fetcher = {
    fetch: async (input) => {
      traumaChildCalls.push(urlOf(input).pathname);
      return childResponse('<h1>wrong trauma child</h1>');
    },
  };
  const traumaCanonical = await handleRequest(new Request('https://brainrush.run/trauma/'), makeEnv({ TRAUMA: traumaChild }));
  assert.equal(traumaCanonical.status, 200);
  assert.equal(await traumaCanonical.text(), '<h1>trauma canonical</h1>');
  assert.deepEqual(traumaChildCalls, []);
  assert.equal(traumaCanonical.headers.get('Permissions-Policy'), 'camera=(), microphone=()');

  const paperbagChildCalls: string[] = [];
  const paperbagChild: Fetcher = {
    fetch: async (input) => {
      paperbagChildCalls.push(urlOf(input).pathname);
      return childResponse('<h1>wrong paperbag child</h1>');
    },
  };
  const paperbagCanonical = await handleRequest(
    new Request('https://brainrush.run/paperbag/'),
    makeEnv({ PAPERBAG_PARTY: paperbagChild }),
  );
  assert.equal(paperbagCanonical.status, 200);
  assert.equal(await paperbagCanonical.text(), '<h1>paperbag canonical</h1>');
  assert.deepEqual(paperbagChildCalls, []);
  assert.equal(paperbagCanonical.headers.get('Permissions-Policy'), 'camera=(), microphone=()');

  const sizzleChildCalls: string[] = [];
  const sizzleChild: Fetcher = {
    fetch: async (input) => {
      sizzleChildCalls.push(urlOf(input).pathname);
      return childResponse('<h1>wrong sizzle child</h1>');
    },
  };
  const sizzleCanonical = await handleRequest(
    new Request('https://brainrush.run/sizzle/'),
    makeEnv({ SIZZLE: sizzleChild }),
  );
  assert.equal(sizzleCanonical.status, 200);
  assert.equal(await sizzleCanonical.text(), '<h1>sizzle canonical</h1>');
  assert.deepEqual(sizzleChildCalls, []);
  assert.equal(sizzleCanonical.headers.get('Permissions-Policy'), 'camera=(), microphone=()');

  console.log('✓ non-Pocket canonical /<slug>/ HTML is served from static ASSETS with HSTS, UTF-8 charset, and Permissions-Policy');
}

async function testChildRedirectRewriteUnderPlay() {
  const service: Fetcher = {
    fetch: async () => new Response(null, {
      status: 302,
      headers: { Location: '/zh/?from=child' },
    }),
  };
  const response = await handleRequest(new Request('https://brainrush.run/play/flappy/start'), makeEnv({ FLAPPY_FPV: service }));
  assert.equal(response.status, 302);
  assert.equal(response.headers.get('Location'), 'https://brainrush.run/play/flappy/zh/?from=child');

  const externalService: Fetcher = {
    fetch: async () => new Response(null, {
      status: 302,
      headers: { Location: 'https://example.com/outside' },
    }),
  };
  const external = await handleRequest(new Request('https://brainrush.run/play/flappy/start'), makeEnv({ FLAPPY_FPV: externalService }));
  assert.equal(external.headers.get('Location'), 'https://example.com/outside');
  console.log('✓ child redirects stay under /play/<slug>/ unless external');
}

async function testPlaySlashRedirect() {
  const response = await handleRequest(new Request('https://brainrush.run/play/flappy?x=1'), makeEnv());
  assert.equal(response.status, 301);
  assert.equal(response.headers.get('Location'), 'https://brainrush.run/play/flappy/?x=1');

  const traumaResponse = await handleRequest(new Request('https://brainrush.run/play/trauma?x=1'), makeEnv());
  assert.equal(traumaResponse.status, 301);
  assert.equal(traumaResponse.headers.get('Location'), 'https://brainrush.run/play/trauma/?x=1');

  const pocketResponse = await handleRequest(new Request('https://brainrush.run/play/pocket?x=1'), makeEnv());
  assert.equal(pocketResponse.status, 301);
  assert.equal(pocketResponse.headers.get('Location'), 'https://brainrush.run/play/pocket/?x=1');

  const paperbagResponse = await handleRequest(new Request('https://brainrush.run/play/paperbag?x=1'), makeEnv());
  assert.equal(paperbagResponse.status, 301);
  assert.equal(paperbagResponse.headers.get('Location'), 'https://brainrush.run/play/paperbag/?x=1');

  const sizzleResponse = await handleRequest(new Request('https://brainrush.run/play/sizzle?x=1'), makeEnv());
  assert.equal(sizzleResponse.status, 301);
  assert.equal(sizzleResponse.headers.get('Location'), 'https://brainrush.run/play/sizzle/?x=1');
  console.log('✓ /play/<slug> without slash redirects with query preserved');
}

async function testReal404() {
  const requested: string[] = [];
  const assets: Fetcher = {
    fetch: async (input) => {
      const url = urlOf(input);
      requested.push(url.pathname);
      if (url.pathname === '/404.html') {
        return new Response(null, { status: 307, headers: { Location: '/404' } });
      }
      if (url.pathname === '/404') return htmlResponse(REALISTIC_404_HTML);
      return new Response('asset missing', { status: 404 });
    },
  };
  const missing = await handleRequest(new Request('https://brainrush.run/not-a-page?x=1'), makeEnv({ ASSETS: assets }));
  assert.equal(missing.status, 404);
  const missingBody = await missing.text();
  assert.ok(missingBody.length > 500, `expected 404 HTML body > 500 bytes, got ${missingBody.length}`);
  assert.match(missingBody, /<h1>Page not found<\/h1>/);
  assert.equal(missing.headers.get('Cache-Control'), 'no-store');
  assert.equal(missing.headers.get('X-Robots-Tag'), 'noindex, follow');
  assert.equal(missing.headers.get('Strict-Transport-Security'), 'max-age=31536000; includeSubDomains');
  assert.deepEqual(requested, ['/not-a-page', '/404']);

  // Direct /404 and /404.html requests must also return HTTP 404 with full HTML body (never 200 or 307)
  for (const directPath of ['/404', '/404.html']) {
    const direct = await handleRequest(new Request(`https://brainrush.run${directPath}`), makeEnv({ ASSETS: assets }));
    assert.equal(direct.status, 404, directPath);
    const directBody = await direct.text();
    assert.ok(directBody.length > 500, `${directPath} body should be > 500 bytes`);
    assert.equal(direct.headers.get('Cache-Control'), 'no-store', directPath);
  }

  console.log('✓ unknown paths and direct /404(/404.html) return real HTTP 404 with >500 B HTML body and no-store');
}

async function testFontAndCardCaching() {
  const assets: Fetcher = {
    fetch: async (input) => {
      const url = urlOf(input);
      if (url.pathname === '/fonts/silkscreen-latin-700-normal.woff2') {
        return new Response('woff2', {
          status: 200,
          headers: { 'Content-Type': 'font/woff2', 'Cache-Control': 'public, max-age=0, must-revalidate' },
        });
      }
      if (url.pathname === '/cards/trauma.webp') {
        return new Response('webp', {
          status: 200,
          headers: { 'Content-Type': 'image/webp', 'Cache-Control': 'public, max-age=0, must-revalidate' },
        });
      }
      return new Response('missing', { status: 404 });
    },
  };

  const fontRes = await handleRequest(
    new Request('https://brainrush.run/fonts/silkscreen-latin-700-normal.woff2'),
    makeEnv({ ASSETS: assets }),
  );
  assert.equal(fontRes.status, 200);
  assert.equal(fontRes.headers.get('Cache-Control'), 'public, max-age=31536000, immutable');

  const cardRes = await handleRequest(
    new Request('https://brainrush.run/cards/trauma.webp'),
    makeEnv({ ASSETS: assets }),
  );
  assert.equal(cardRes.status, 200);
  assert.equal(cardRes.headers.get('Cache-Control'), 'public, max-age=604800, stale-while-revalidate=86400');

  const missingFont = await handleRequest(
    new Request('https://brainrush.run/fonts/missing.woff2'),
    makeEnv({ ASSETS: assets }),
  );
  assert.equal(missingFont.status, 404);
  assert.equal(missingFont.headers.get('Cache-Control'), 'no-store');
  console.log('✓ /fonts/* receives immutable cache, /cards/* receives 7d SWR cache, and 404s receive no-store');
}

async function testGameMarkdownEndpoints() {
  const assets: Fetcher = {
    fetch: async (input) => {
      const url = urlOf(input);
      if (url.pathname === '/games/rush.md' || url.pathname === '/games/flappy.md') {
        return new Response('# Game Doc\n', {
          status: 200,
          headers: { 'Content-Type': 'application/octet-stream', 'Cache-Control': 'public, max-age=0, must-revalidate' },
        });
      }
      return new Response('missing', { status: 404 });
    },
  };

  for (const slug of ['rush', 'flappy']) {
    const res = await handleRequest(
      new Request(`https://brainrush.run/games/${slug}.md`),
      makeEnv({ ASSETS: assets }),
    );
    assert.equal(res.status, 200, slug);
    assert.equal(res.headers.get('Content-Type'), 'text/markdown; charset=utf-8', slug);
    assert.equal(res.headers.get('Cache-Control'), 'public, max-age=3600, stale-while-revalidate=86400', slug);
  }
  console.log('✓ /games/<slug>.md serves 200 text/markdown; charset=utf-8 without colliding with /games/<slug>/ redirects');
}

async function testCatalogIdentityComplete() {
  assert.ok(games.length > 0);
  const slugs = new Set<string>();
  for (const game of gameFacts) {
    assert.ok(!slugs.has(game.slug), `duplicate slug ${game.slug}`);
    slugs.add(game.slug);
    assert.ok(game.seoTitle.trim().length > 0, `${game.slug}: missing title`);
    assert.ok(game.seoDescription.trim().length > 0, `${game.slug}: missing description`);
    assert.match(game.themeColor, /^#[0-9a-fA-F]{6}$/, `${game.slug}: invalid themeColor`);
    assert.ok(Array.isArray(game.icons) && game.icons.length > 0, `${game.slug}: missing favicons`);
    assert.ok(game.icons.some((icon) => (icon.rel ?? 'icon') === 'icon'), `${game.slug}: missing rel=icon`);
    for (const icon of game.icons) {
      assert.ok(
        icon.href.startsWith(`/${game.slug}/`) || icon.href.startsWith('data:image/svg+xml,'),
        `${game.slug}: icon ${icon.href} is not game-owned`,
      );
    }
    assert.ok(
      (GAME_GENRES as readonly string[]).includes(game.genre),
      `${game.slug}: genre ${String(game.genre)} is outside the controlled gameplay vocabulary`,
    );
  }
  console.log(`✓ catalog identity complete for all ${games.length} games (title, description, theme-color, favicons, controlled genre)`);
}

async function testCatalogDrivenRoutesAndMissingGames() {
  for (const game of games) {
    const noSlash = await handleRequest(new Request(`https://brainrush.run/${game.slug}?x=1`), makeEnv());
    assert.equal(noSlash.status, 301, `${game.slug}: slash redirect status`);
    assert.equal(noSlash.headers.get('Location'), `https://brainrush.run/${game.slug}/?x=1`);

    const legacySplit = await handleRequest(new Request(`https://brainrush.run/games/${game.slug}?x=1`), makeEnv());
    assert.equal(legacySplit.status, 301, `${game.slug}: /games/ redirect`);
    assert.equal(legacySplit.headers.get('Location'), `https://brainrush.run/${game.slug}/?x=1`);

    if (game.legacyZhRedirect) {
      const legacyZh = await handleRequest(new Request(`https://brainrush.run/${game.slug}/zh/?x=1`), makeEnv());
      assert.equal(legacyZh.status, 301, `${game.slug}: legacy /zh/ redirect`);
      assert.equal(legacyZh.headers.get('Location'), `https://brainrush.run/${game.slug}/?x=1`);
    }

    if (game.workerBinding) {
      const seen: Array<{ pathname: string; search: string }> = [];
      const service: Fetcher = {
        fetch: async (input) => {
          const url = urlOf(input);
          seen.push({ pathname: url.pathname, search: url.search });
          return childResponse('<h1>child</h1>');
        },
      };
      const res = await handleRequest(
        new Request(`https://brainrush.run/play/${game.slug}/deep/path?x=1`),
        makeEnv({ [game.workerBinding]: service } as Partial<Env>),
      );
      assert.equal(res.status, 200, `${game.slug}: play route`);
      assert.deepEqual(seen, [{ pathname: '/deep/path', search: '?x=1' }], `${game.slug}: child path stripping`);
    } else {
      const seen: string[] = [];
      const assets: Fetcher = {
        fetch: async (input) => {
          seen.push(urlOf(input).pathname);
          return htmlResponse('<h1>static play</h1>');
        },
      };
      const res = await handleRequest(
        new Request(`https://brainrush.run/play/${game.slug}/?x=1`),
        makeEnv({ ASSETS: assets }),
      );
      assert.equal(res.status, 200, `${game.slug}: static play route`);
      assert.deepEqual(seen, [`/play/${game.slug}/`]);
    }
  }

  for (const ghostPath of ['/ghost/', '/ghost', '/games/ghost', '/games/ghost/', '/play/ghost/', '/ghost/zh/']) {
    const res = await handleRequest(new Request(`https://brainrush.run${ghostPath}`), makeEnv());
    assert.equal(res.status, 404, `${ghostPath}: unknown games must not be routed or redirected`);
  }
  console.log(`✓ catalog drives redirects and play routes for all ${games.length} games; unknown slugs stay HTTP 404`);
}

async function testCatalogFaviconUrlsResolve() {
  for (const game of games) {
    const httpIcons = game.icons.filter((icon) => !icon.href.startsWith('data:'));
    if (httpIcons.length === 0) {
      for (const icon of game.icons) {
        const decoded = decodeURIComponent(icon.href.slice(icon.href.indexOf(',') + 1));
        assert.ok(decoded.includes('<svg'), `${game.slug}: inline favicon is not SVG`);
      }
      continue;
    }
    if (game.workerBinding) {
      const seen: string[] = [];
      const service: Fetcher = {
        fetch: async (input) => {
          const url = urlOf(input);
          seen.push(url.pathname);
          return new Response('icon-bytes', {
            status: 200,
            headers: {
              'Content-Type': url.pathname.endsWith('.svg') ? 'image/svg+xml' : 'image/png',
              'Cache-Control': 'public, max-age=0, must-revalidate',
              'Content-Security-Policy': "default-src 'self'",
              'X-Frame-Options': 'DENY',
            },
          });
        },
      };
      const env = makeEnv({ [game.workerBinding]: service } as Partial<Env>);
      for (const icon of httpIcons) {
        const res = await handleRequest(new Request(`https://brainrush.run${icon.href}`), env);
        assert.equal(res.status, 200, `${game.slug}: favicon ${icon.href}`);
        assert.equal(res.headers.get('X-Robots-Tag'), null, `${game.slug}: favicon must not be noindex`);
        assert.match(res.headers.get('Content-Type') ?? '', /^image\//, `${game.slug}: favicon content-type`);
      }
      assert.deepEqual(
        seen,
        httpIcons.map((icon) => icon.href.slice(`/${game.slug}`.length)),
        `${game.slug}: favicon paths proxied to child binding`,
      );
    } else {
      const seen: string[] = [];
      const assets: Fetcher = {
        fetch: async (input) => {
          const url = urlOf(input);
          seen.push(url.pathname);
          return new Response('icon-bytes', {
            status: 200,
            headers: { 'Content-Type': url.pathname.endsWith('.svg') ? 'image/svg+xml' : 'image/png' },
          });
        },
      };
      for (const icon of httpIcons) {
        const res = await handleRequest(new Request(`https://brainrush.run${icon.href}`), makeEnv({ ASSETS: assets }));
        assert.equal(res.status, 200, `${game.slug}: favicon ${icon.href}`);
      }
      assert.deepEqual(seen, httpIcons.map((icon) => icon.href), `${game.slug}: static favicon paths served from ASSETS`);
    }
    for (const icon of httpIcons) {
      assert.ok(icon.href.startsWith(`/${game.slug}/`), `${game.slug}: favicon ${icon.href} must be game-owned`);
    }
  }
  console.log(`✓ all declared favicon URLs for ${games.length} games resolve to 200 image responses without leaking hub icons`);
}

async function testEmbeddedStaticFaviconFallback() {
  const publicPlayDir = path.join(process.cwd(), 'public', 'play');
  const embeddedGames = games.filter((game) => existsSync(path.join(publicPlayDir, game.slug)));
  const embeddedSlugs = embeddedGames.map((game) => game.slug);
  if (embeddedGames.length === 0) {
    // All child games are now served via independent Workers + Service Bindings.
    // Still verify that when a binding is absent at runtime, favicon URLs fall back cleanly to ASSETS /play/<slug>/...
    const sampleGame = games.find((game) => game.workerBinding && game.icons.some((icon) => !icon.href.startsWith('data:')));
    assert.ok(sampleGame, 'expected at least one service-bound game with HTTP icons');
    const seen: string[] = [];
    const assets: Fetcher = {
      fetch: async (input) => {
        const url = urlOf(input);
        seen.push(url.pathname);
        const type = url.pathname.endsWith('.svg') ? 'image/svg+xml' : 'image/png';
        const body = url.pathname.endsWith('.svg')
          ? '<svg xmlns="http://www.w3.org/2000/svg"></svg>'
          : new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
        return new Response(body, { status: 200, headers: { 'Content-Type': type } });
      },
    };
    const overrides: Record<string, unknown> = { ASSETS: assets, [sampleGame.workerBinding!]: undefined };
    const env = makeEnv(overrides as Partial<Env>);
    const httpIcons = sampleGame.icons.filter((icon) => !icon.href.startsWith('data:'));
    for (const icon of httpIcons) {
      const response = await handleRequest(new Request(`https://brainrush.run${icon.href}`), env);
      assert.equal(response.status, 200, `${sampleGame.slug}: static fallback ${icon.href}`);
      assert.equal(response.headers.get('X-Robots-Tag'), null, `${sampleGame.slug}: static fallback must stay indexable`);
    }
    assert.deepEqual(seen, httpIcons.map((icon) => `/play${icon.href}`));
    console.log(`✓ all child games use independent Worker service bindings (verified synthetic ASSETS fallback on ${sampleGame.slug})`);
    return;
  }

  for (const game of embeddedGames) {
    const seen: string[] = [];
    const assets: Fetcher = {
      fetch: async (input) => {
        const url = urlOf(input);
        seen.push(url.pathname);
        const prefix = `/play/${game.slug}/`;
        assert.ok(url.pathname.startsWith(prefix), `${game.slug}: unexpected ASSETS fallback path ${url.pathname}`);
        const file = path.join(publicPlayDir, game.slug, url.pathname.slice(prefix.length));
        const body = readFileSync(file);
        const type = file.endsWith('.svg') ? 'image/svg+xml' : file.endsWith('.ico') ? 'image/vnd.microsoft.icon' : 'image/png';
        return new Response(body, {
          status: 200,
          headers: {
            'Content-Type': type,
            'Cache-Control': 'public, max-age=0, must-revalidate',
            'Content-Security-Policy': "default-src 'self'",
            'X-Frame-Options': 'DENY',
          },
        });
      },
    };
    const overrides: Record<string, unknown> = { ASSETS: assets };
    if (game.workerBinding) overrides[game.workerBinding] = undefined;
    const env = makeEnv(overrides as Partial<Env>);
    const httpIcons = game.icons.filter((icon) => !icon.href.startsWith('data:'));
    for (const icon of httpIcons) {
      const response = await handleRequest(new Request(`https://brainrush.run${icon.href}`), env);
      assert.equal(response.status, 200, `${game.slug}: static fallback ${icon.href}`);
      assert.equal(response.headers.get('X-Robots-Tag'), null, `${game.slug}: static fallback must stay indexable`);
      assert.match(response.headers.get('Content-Type') ?? '', /^image\//, `${game.slug}: static fallback content-type`);
      const bytes = new Uint8Array(await response.arrayBuffer());
      assert.ok(bytes.length > 0, `${game.slug}: static fallback ${icon.href} returned empty body`);
      if (icon.href.endsWith('.svg')) assert.ok(Buffer.from(bytes).toString('utf8').includes('<svg'));
      if (icon.href.endsWith('.png')) assert.deepEqual([...bytes.slice(0, 4)], [0x89, 0x50, 0x4e, 0x47]);
    }
    assert.deepEqual(seen, httpIcons.map((icon) => `/play${icon.href}`), `${game.slug}: static fallback paths`);
  }
  console.log(`✓ binding-less ${embeddedSlugs.join('/')} favicon URLs fall back to real public/play static files with valid image bytes`);
}

await testHttpsAndWwwCanonicalization();
await testLegacyHostRedirects();
await testGamesAndLocaleRedirects();
await testPlayServicePrefixStripping();
await testPlayHeadersAndFramePolicy();
await testPlay404AssetsNeverReceiveImmutableCache();
await testFontAndCardCaching();
await testGameMarkdownEndpoints();
await testRushPlayServedFromAssets();
await testStorefrontAssetProxy();
await testPocketCanonicalDirectComposition();
await testPocketCompositionFallsBackToStaticParent();
await testIronLoadComposedDirectMount();
await testCanonicalPageUsesAssetsNotChild();
await testChildRedirectRewriteUnderPlay();
await testPlaySlashRedirect();
await testReal404();
await testCatalogIdentityComplete();
await testCatalogDrivenRoutesAndMissingGames();
await testCatalogFaviconUrlsResolve();
await testEmbeddedStaticFaviconFallback();

console.log('Worker router tests passed.');
