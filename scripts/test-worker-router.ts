import assert from 'node:assert/strict';
import { handleRequest, type Env } from '../worker/index.ts';

type Fetcher = Env['ASSETS'];

const htmlResponse = (body: string, status = 200) =>
  new Response(body, {
    status,
    headers: { 'Content-Type': 'text/html; charset=utf-8' },
  });

const urlOf = (input: Request | string) => new URL(typeof input === 'string' ? input : input.url);
const methodOf = (input: Request | string, init?: RequestInit) => (typeof input === 'string' ? init?.method ?? 'GET' : input.method);
const headerOf = (input: Request | string, name: string, init?: RequestInit) => {
  if (typeof input !== 'string') return input.headers.get(name);
  return new Headers(init?.headers).get(name);
};

function makeEnv(overrides: Partial<Env> = {}): Env {
  const assets: Fetcher = {
    fetch: async (input) => {
      const url = urlOf(input);
      if (url.pathname === '/') return htmlResponse('<h1>hub</h1>');
      if (url.pathname === '/404.html') return htmlResponse('<h1>404 page</h1>');
      if (url.pathname === '/rush/index.html') return htmlResponse('<h1>rush</h1>');
      return new Response('asset missing', { status: 404 });
    },
  };
  const child = (): Fetcher => ({ fetch: async () => new Response('child ok') });

  return {
    ASSETS: assets,
    AFTERBELL: child(),
    REWIRE_CITY: child(),
    FLAPPY_FPV: child(),
    HOLOPINCH: child(),
    ...overrides,
  };
}

async function testWwwRedirect() {
  const response = await handleRequest(
    new Request('https://www.brainrush.run/games/rush/?subject=math&mode=60'),
    makeEnv(),
  );
  assert.equal(response.status, 301);
  assert.equal(response.headers.get('Location'), 'https://brainrush.run/games/rush/?subject=math&mode=60');
  console.log('✓ www redirects to apex with path and query preserved');
}

async function testLegacyHostRedirects() {
  const cases = [
    ['https://pep-words.brainrush.run/lesson/3?utm=legacy', 'https://pep-words.lizliz.xyz/lesson/3?utm=legacy'],
    ['https://afterbell.brainrush.run/wing/physics?x=1', 'https://brainrush.run/afterbell/wing/physics?x=1'],
    ['https://rewire.brainrush.run/interchange?x=1', 'https://brainrush.run/rewire/interchange?x=1'],
    ['https://flappybird.lizliz.xyz/zh/?x=1', 'https://brainrush.run/flappy/zh/?x=1'],
    ['https://holopinch.lizliz.xyz/zh/?x=1', 'https://brainrush.run/holopinch/zh/?x=1'],
  ] as const;

  for (const [input, expected] of cases) {
    const response = await handleRequest(new Request(input), makeEnv());
    assert.equal(response.status, 301, input);
    assert.equal(response.headers.get('Location'), expected, input);
  }

  const root = await handleRequest(new Request('https://afterbell.brainrush.run/'), makeEnv());
  assert.equal(root.headers.get('Location'), 'https://brainrush.run/afterbell/');
  console.log('✓ legacy game and PEP Words hosts redirect with paths and query strings preserved');
}

async function testTrailingSlashRedirects() {
  const cases = [
    ['/afterbell?x=1', 'https://brainrush.run/afterbell/?x=1'],
    ['/rewire?x=1', 'https://brainrush.run/rewire/?x=1'],
    ['/flappy?x=1', 'https://brainrush.run/flappy/?x=1'],
    ['/holopinch?x=1', 'https://brainrush.run/holopinch/?x=1'],
    ['/rush?x=1', 'https://brainrush.run/rush/?x=1'],
    ['/games/rush?x=1', 'https://brainrush.run/games/rush/?x=1'],
  ] as const;

  for (const [path, expected] of cases) {
    const response = await handleRequest(new Request(`https://brainrush.run${path}`), makeEnv());
    assert.equal(response.status, 301, path);
    assert.equal(response.headers.get('Location'), expected, path);
  }
  console.log('✓ missing trailing slashes redirect with query strings preserved');
}

async function testChildServicePrefixStripping() {
  const cases = [
    ['/afterbell', 'AFTERBELL'],
    ['/rewire', 'REWIRE_CITY'],
    ['/flappy', 'FLAPPY_FPV'],
    ['/holopinch', 'HOLOPINCH'],
  ] as const;

  for (const [prefix, binding] of cases) {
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
        return new Response('ok');
      },
    };
    const env = makeEnv({ [binding]: service } as Partial<Env>);
    const request = new Request(`https://brainrush.run${prefix}/deep/path?x=1&y=2`, {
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
        return new Response('ok');
      },
    };
    const bodyRequest = new Request(`https://brainrush.run${prefix}/submit`, {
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
      return new Response('ok');
    },
  };
  await handleRequest(new Request('https://brainrush.run/afterbell/?x=1'), makeEnv({ AFTERBELL: rootService }));
  assert.deepEqual(rootSeen, ['/']);
  console.log('✓ all four child service bindings receive stripped paths, methods, headers, and queries');
}

async function testChildRedirectRewrite() {
  const service: Fetcher = {
    fetch: async () => new Response(null, {
      status: 302,
      headers: { Location: '/next?from=child' },
    }),
  };
  const response = await handleRequest(new Request('https://brainrush.run/afterbell/start'), makeEnv({ AFTERBELL: service }));
  assert.equal(response.status, 302);
  assert.equal(response.headers.get('Location'), 'https://brainrush.run/afterbell/next?from=child');

  const externalService: Fetcher = {
    fetch: async () => new Response(null, {
      status: 302,
      headers: { Location: 'https://example.com/outside' },
    }),
  };
  const external = await handleRequest(new Request('https://brainrush.run/afterbell/start'), makeEnv({ AFTERBELL: externalService }));
  assert.equal(external.headers.get('Location'), 'https://example.com/outside');

  const legacyAbsoluteService: Fetcher = {
    fetch: async () => new Response(null, {
      status: 301,
      headers: { Location: 'https://afterbell.brainrush.run/next?absolute=1' },
    }),
  };
  const legacyAbsolute = await handleRequest(new Request('https://brainrush.run/afterbell/start'), makeEnv({ AFTERBELL: legacyAbsoluteService }));
  assert.equal(legacyAbsolute.headers.get('Location'), 'https://brainrush.run/afterbell/next?absolute=1');
  console.log('✓ child redirects stay under the public subpath unless external');
}

async function testAssetPassthroughAndReal404() {
  const requested: string[] = [];
  const assets: Fetcher = {
    fetch: async (input) => {
      const url = urlOf(input);
      requested.push(url.pathname);
      if (url.pathname === '/') return htmlResponse('<h1>hub</h1>');
      if (url.pathname === '/404.html') return htmlResponse('<h1>real 404</h1>');
      return new Response('asset missing', { status: 404 });
    },
  };
  const env = makeEnv({ ASSETS: assets });

  const home = await handleRequest(new Request('https://brainrush.run/'), env);
  assert.equal(home.status, 200);
  assert.equal(await home.text(), '<h1>hub</h1>');

  const missing = await handleRequest(new Request('https://brainrush.run/not-a-page?x=1'), env);
  assert.equal(missing.status, 404);
  assert.equal(await missing.text(), '<h1>real 404</h1>');
  assert.deepEqual(requested, ['/', '/not-a-page', '/404.html']);
  console.log('✓ assets pass through and unknown non-/rush paths return a real 404 page');
}

await testWwwRedirect();
await testLegacyHostRedirects();
await testTrailingSlashRedirects();
await testChildServicePrefixStripping();
await testChildRedirectRewrite();
await testAssetPassthroughAndReal404();

console.log('Worker router tests passed.');
