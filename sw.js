// OHNO! – Offline-Speicher (© 2026 tunfox, CC BY 4.0)
// Spielseite: online immer frisch. Übrige Dateien: sofort aus dem Speicher, Aktualisierung im Hintergrund.
// Bei Änderungen an der Spielversion VERSION hochzählen.
const VERSION = 'ohno-v35';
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
  // Besuchszähler (GoatCounter) nie aus dem Speicher bedienen, sonst gehen Zählungen verloren
  const host = new URL(e.request.url).hostname;
  if (/(^|\.)goatcounter\.com$|(^|\.)zgo\.at$/.test(host)) return;
  // Die Spielseite selbst: online immer frisch vom Server, offline aus dem Speicher.
  // So kommt eine neue Version beim ersten Öffnen an, nicht erst beim zweiten.
  if (e.request.mode === 'navigate') {
    // Nur die Spielseite selbst als Spiel speichern; Unterseiten (Anleitung, Vergleich) unter ihrer eigenen Adresse
    const scope = new URL(self.registration.scope).pathname, path = new URL(e.request.url).pathname;
    const isApp = path === scope || path === scope + 'index.html';
    e.respondWith(fetch(e.request).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(isApp ? './index.html' : e.request, copy)); }
      return res;
    }).catch(() => caches.match(isApp ? './index.html' : e.request).then(r => r || caches.match('./index.html'))));
    return;
  }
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
