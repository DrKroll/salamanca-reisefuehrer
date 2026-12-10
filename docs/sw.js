/* Leichtgewichtiger Service Worker (eigener Code, MIT).
 * - Offline-taugliche App-Shell für den Base-Path dieses Scopes (z. B. /salamanca-reisefuehrer/).
 * - Fremde Origins (u. a. OpenStreetMap-Kacheln) werden NICHT abgefangen – sie laufen unverändert übers Netz.
 */
const VERSION = 'v2';
const CACHE = `salamanca-shell-${VERSION}`;
const BASE = new URL(self.registration.scope).pathname; // endet auf "/"
const SHELL = [BASE, `${BASE}index.html`, `${BASE}manifest.webmanifest`, `${BASE}icon.svg`, `${BASE}icon-192.png`];

/** Liest die in index.html referenzierten gehashten Vite-Bundles (./assets/*.js|css) aus. */
function assetUrlsFromHtml(html) {
  const urls = new Set();
  const re = /(?:src|href)\s*=\s*["']([^"']*assets\/[^"']+\.(?:js|css))(?:\?[^"']*)?["']/gi;
  let m;
  while ((m = re.exec(html))) {
    const url = new URL(m[1], self.registration.scope);
    if (url.origin === self.location.origin && url.pathname.startsWith(BASE)) urls.add(url.pathname);
  }
  return [...urls];
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE);
      await cache.addAll(SHELL);
      // App-Shell offline direkt nach dem Erstbesuch: auch JS/CSS-Bundles vorab cachen.
      const res = await cache.match(`${BASE}index.html`);
      const html = res ? await res.text() : '';
      const assets = assetUrlsFromHtml(html);
      if (assets.length) await cache.addAll(assets);
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('salamanca-shell-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Nur eigene Origin und eigener Base-Path – OSM-Tiles & alles Fremde bleiben unberührt.
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return;

  if (req.mode === 'navigate') {
    // Network-first, offline Fallback auf die gecachte App-Shell.
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          if (res.ok) caches.open(CACHE).then((c) => c.put(`${BASE}index.html`, copy));
          return res;
        })
        .catch(() => caches.match(`${BASE}index.html`).then((r) => r || caches.match(BASE))),
    );
    return;
  }

  // Statische Assets: Cache-first mit Nachladen (gehashte Dateinamen unter /assets/).
  event.respondWith(
    // ignoreVary: Vorab gecachte Bundles (ohne Origin-Header) sollen auch crossorigin-Requests bedienen.
    caches.match(req, { ignoreVary: true }).then(
      (cached) =>
        cached ||
        fetch(req).then((res) => {
          if (res.ok && res.type === 'basic') {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        }),
    ),
  );
});
