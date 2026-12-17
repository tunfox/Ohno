// OHNO! – Offline-Speicher (© 2026 tunfox, CC BY 4.0)
// Liefert sofort aus dem Speicher und holt im Hintergrund die neueste Version.
// Bei Änderungen an der Spielversion VERSION hochzählen.
const VERSION = 'ohno-v11';
const CORE = ['./', './index.html', './manifest.webmanifest',
  './icon/ohno-icon-180.png', './icon/ohno-icon-192.png', './icon/ohno-icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))));
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(cached => {
    const net = fetch(e.request).then(res => {
      // Auch Schriften von Google (opaque) mitspeichern, damit es offline gleich aussieht
      if (res && (res.ok || res.type === 'opaque')) {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => cached);
    return cached || net;
  }));
});
