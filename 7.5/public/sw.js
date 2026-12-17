// The production build supplies the cache version and page and asset URLs.
const PREFIX = 'aaditya-portfolio-';
const CACHE = PREFIX + '__VERSION__';
const FILES = [/* __FILES__ */];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(FILES.map(path => new Request(path, { cache: 'reload' })))
  ));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin || request.headers.has('range')) return;

  const navigation = request.mode === 'navigate';
  if (!navigation && !FILES.includes(url.pathname) && request.destination !== 'image') return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(request, { ignoreSearch: navigation });
    if (hit && url.pathname.startsWith('/_astro/')) return hit;
    try {
      const response = await fetch(request);
      if (response.ok && !url.search && !response.redirected && response.status === 200) {
        await cache.put(request, response.clone()).catch(() => {});
      }
      return response;
    } catch {
      return hit || (navigation && await cache.match('/offline/')) || Response.error();
    }
  })());
});
