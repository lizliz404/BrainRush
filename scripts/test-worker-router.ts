import assert from 'node:assert/strict';
import { handleRequest, type Env } from '../worker/index.ts';

type Fetcher = Env['ASSETS'];

const htmlResponse = (body: string, status = 200, headers: HeadersInit = {}) =>
  new Response(body, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8', ...headers },
  });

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
<body><main class="not-found-main"><h1>Page not found</h1><p>${'This route is not part of BrainRush. Pick one of the seven games below or return to the index. '.repeat(6)}</p></main></body>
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

  return {
    ASSETS: assets,
    AFTERBELL: child(),
    REWIRE_CITY: child(),
    FLAPPY_FPV: child(),
    HOLOPINCH: child(),
    TRAUMA: child(),
    POCKET_SHELL: child(),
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
    ['https://brainrush.run/flappy/zh/?x=1', 'https://brainrush.run/flappy/?x=1'],
    ['https://brainrush.run/holopinch/zh?x=1', 'https://brainrush.run/holopinch/?x=1'],
    ['https://brainrush.run/rush?x=1', 'https://brainrush.run/rush/?x=1'],
    ['https://brainrush.run/afterbell?x=1', 'https://brainrush.run/afterbell/?x=1'],
    ['https://brainrush.run/trauma?x=1', 'https://brainrush.run/trauma/?x=1'],
    ['https://brainrush.run/pocket?x=1', 'https://brainrush.run/pocket/?x=1'],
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
  console.log('✓ /play responses are noindex, frameable same-origin, immutable for hashed assets, and camera-safe for HoloPinch/Trauma/Pocket Shell');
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

  const pocketChildCalls: string[] = [];
  const pocketChild: Fetcher = {
    fetch: async (input) => {
      pocketChildCalls.push(urlOf(input).pathname);
      return childResponse('<h1>wrong pocket child</h1>');
    },
  };
  const pocketCanonical = await handleRequest(new Request('https://brainrush.run/pocket/'), makeEnv({ POCKET_SHELL: pocketChild }));
  assert.equal(pocketCanonical.status, 200);
  assert.equal(await pocketCanonical.text(), '<h1>pocket canonical</h1>');
  assert.deepEqual(pocketChildCalls, []);
  assert.equal(pocketCanonical.headers.get('Permissions-Policy'), 'camera=(), microphone=()');
  console.log('✓ canonical /<slug>/ HTML is served from static ASSETS with HSTS, UTF-8 charset, and Permissions-Policy');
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

await testHttpsAndWwwCanonicalization();
await testLegacyHostRedirects();
await testGamesAndLocaleRedirects();
await testPlayServicePrefixStripping();
await testPlayHeadersAndFramePolicy();
await testPlay404AssetsNeverReceiveImmutableCache();
await testRushPlayServedFromAssets();
await testStorefrontAssetProxy();
await testCanonicalPageUsesAssetsNotChild();
await testChildRedirectRewriteUnderPlay();
await testPlaySlashRedirect();
await testReal404();

console.log('Worker router tests passed.');
