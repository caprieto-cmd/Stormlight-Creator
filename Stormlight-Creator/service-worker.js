/* Stormlight Creator v3.0.8 PWA. Scope-isolated, versioned app-shell cache. */
const PREFIX = 'stormlight-creator:' + self.registration.scope + ':';
const CACHE = PREFIX + '3.0.8-pwa-iconfix-v3';
const FILES = ["./index.html", "./manifest.webmanifest", "./pwa.js", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/icon-maskable-512.png", "./icons/apple-touch-icon.png", "./apple-touch-icon.png", "./apple-touch-icon-v3.png", "./apple-touch-icon-167-v3.png", "./apple-touch-icon-152-v3.png"];
const URLS = FILES.map(path => new URL(path, self.registration.scope).href);
const INDEX = URLS[0];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(URLS.map(url => new Request(url, {cache:'reload'})));
  })());
  // Keep the previous worker active until its windows close; no mid-edit reload.
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (!url.href.startsWith(self.registration.scope)) return;
  const isEntry = req.mode === 'navigate' && (url.pathname === new URL(self.registration.scope).pathname || url.pathname === new URL(INDEX).pathname);
  if (!isEntry && !URLS.includes(url.href)) return;
  const key = isEntry ? INDEX : url.href;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const stored = await cache.match(key);
    return stored || fetch(req);
  })());
});
