/* Pirana Plus — service worker. Network first, cache only as an offline fallback,
   so a new build (and a price change read at boot) reaches every visitor on the next load. */
const C = 'pirana-mxbe6fy1-fallback';
const ASSETS = ['./', './index.html', './assets/app.css', './assets/core.js', './assets/db.js', './assets/views.js', './assets/views-dash.js', './assets/app.js', './assets/favicon.svg', './manifest.webmanifest'];
self.addEventListener('install', e => { e.waitUntil(caches.open(C).then(c => c.addAll(ASSETS)).catch(() => { })); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (u.pathname.endsWith('sw.js')) return;
  e.respondWith(fetch(e.request).then(res => {
    const cp = res.clone();
    caches.open(C).then(c => c.put(e.request, cp)).catch(() => { });
    return res;
  }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html'))));
});
