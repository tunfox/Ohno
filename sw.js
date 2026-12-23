// OhWeh (früher OHNO!) ist nach https://tunfox.github.io/ohweh/ umgezogen.
// Dieser Service Worker löscht die alte Offline-Kopie unter /Ohno/, meldet sich ab und lädt offene Fenster neu,
// damit sie auf die Weiterleitung kommen. Nur Caches mit Präfix ohno- – die neue Adresse nutzt ohweh-.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  const keys = await caches.keys();
  await Promise.all(keys.filter(k => k.startsWith('ohno-')).map(k => caches.delete(k)));
  await self.registration.unregister();
  const cs = await self.clients.matchAll({ type: 'window' });
  cs.forEach(c => { try { c.navigate(c.url) } catch (err) {} });
})()));
