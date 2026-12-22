// Offline-Speicher der App. Bei einem Update die Versionsnummer erhöhen.
const V = 'lernzeit-v8';
const FILES = ['./', './index.html', './config.js', './manifest.webmanifest', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))));
  self.clients.claim();
});
// Erst Netz (am Browser-Cache vorbei, damit Updates sofort ankommen), ohne Netz aus dem Speicher.
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET') return;
  e.respondWith(
    fetch(e.request, { cache: 'no-cache' })
      .then(r => { const copy = r.clone(); caches.open(V).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});

// Tippen auf die Benachrichtigung bzw. ihre Knöpfe: App holen und Aktion weitergeben
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const act = e.action || '';
  e.waitUntil((async () => {
    const all = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const c = all.find(x => new URL(x.url).pathname.startsWith(new URL(self.registration.scope).pathname));
    if (c) { if (act) c.postMessage({ lzAction: act }); try { await c.focus(); } catch {} return; }
    await self.clients.openWindow('./' + (act ? '?aktion=' + act : ''));
  })());
});
