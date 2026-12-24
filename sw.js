// Saves the whole game on the device so it opens without internet.
// Change VERSION whenever any file changes, so devices fetch the new copy.
const VERSION = 'westchess-019b9bc6fc';
const FILES = ["./", "icon-180.png", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest"];
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('westchess-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const page = e.request.mode === 'navigate';
  e.respondWith(caches.open(VERSION).then(c => c.match(page ? './' : e.request)).then(r => r || fetch(e.request)));
});
