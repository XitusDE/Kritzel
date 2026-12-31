// Bei jeder Änderung an der App die Nummer erhöhen, dann holt sich das Gerät die neue Fassung.
const CACHE = 'abpausen-5';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'fredoka-500.woff2', 'fredoka-600.woff2', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
// Eigene Aufnahmen, mp3 oder m4a. Fehlende werden übersprungen.
const TON = Array.from({ length: 32 }, (_, n) => String(n + 1).padStart(2, '0'));
const ton = (c, n) => c.add(n + '.mp3').catch(() => c.add(n + '.m4a')).catch(() => {});
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES).then(() => Promise.all(TON.map(n => ton(c, n))))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('abpausen-') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
});
