// Paperbag Party persistent asset cache (2c4a5a1486)
const CACHE_NAME = 'paperbag-party-2c4a5a1486';
const PRECACHE_URLS = ["./","./apple-touch-icon.png","./assets/arenaScene-CgqZpHus.js","./assets/fredoka-latin-DqUBuUFH.woff2","./assets/index-BPSp-3mw.js","./assets/index-BeupRH08.css","./assets/physicsPort-DVpuaJIl.js","./assets/rapier-CFrFS5tr.js","./assets/rapier_wasm3d_bg-C72kQGu2.wasm","./assets/three-B7lEf5lG.js","./favicon-32.png","./favicon.svg","./icon-192.png","./icon-512.png","./manifest.webmanifest"];

function isExpectedAssetType(pathname, res) {
  if (!res || res.status !== 200 || res.redirected || res.type !== 'basic') return false;
  const ct = (res.headers.get('content-type') || '').toLowerCase();
  if (pathname.endsWith('.wasm')) return ct.includes('application/wasm') || ct.includes('octet-stream');
  if (pathname.endsWith('.js') || pathname.endsWith('.mjs')) return ct.includes('javascript');
  if (pathname.endsWith('.css')) return ct.includes('text/css');
  if (pathname.endsWith('.woff2')) return ct.includes('font/woff2') || ct.includes('octet-stream');
  if (pathname.endsWith('.png')) return ct.includes('image/png');
  if (pathname.endsWith('.svg')) return ct.includes('image/svg');
  if (pathname.endsWith('.webmanifest')) return ct.includes('json') || ct.includes('manifest');
  return ct.includes('text/html') || ct.includes('application/json');
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE_URLS)).then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    self.clients.matchAll({ type: 'window' }).then(async (wins) => {
      // Only purge older cache generations when <= 1 tab is active so sibling tabs keep lazy chunks intact
      if (wins.length <= 1) {
        const keys = await caches.keys();
        await Promise.all(
          keys.filter((k) => k.startsWith('paperbag-party-') && k !== CACHE_NAME).map((k) => caches.delete(k)),
        );
      }
      await self.clients.claim();
    }),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const scopePath = new URL(self.registration.scope).pathname;
  if (!url.pathname.startsWith(scopePath)) return;

  // Canonicalize cache key (drop arbitrary query params so shared origin CacheStorage cannot bloat)
  const cacheKey = url.origin + url.pathname;

  // Immutable content-hashed assets (WASM, JS, CSS, font): strict Cache-First (0-byte repeat visits)
  if (url.pathname.startsWith(scopePath + 'assets/')) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const hit = await cache.match(cacheKey);
        if (hit) return hit;
        try {
          const fresh = await fetch(req);
          if (isExpectedAssetType(url.pathname, fresh)) {
            await cache.put(cacheKey, fresh.clone());
          }
          return fresh;
        } catch {
          return new Response('Offline asset unavailable', { status: 503 });
        }
      }),
    );
    return;
  }

  // Shell & HTML: Stale-While-Revalidate with safe offline fallback
  event.respondWith(
    caches.open(CACHE_NAME).then(async (cache) => {
      const hit = await cache.match(cacheKey);
      const netPromise = fetch(req)
        .then(async (fresh) => {
          if (isExpectedAssetType(url.pathname, fresh)) {
            await cache.put(cacheKey, fresh.clone());
          }
          return fresh;
        })
        .catch(() => hit || new Response('Offline', { status: 503 }));
      return hit || netPromise;
    }),
  );
});
