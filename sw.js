const AD = 'savas-dc3df6c56d', DOSYA = ['./', './oyun.webmanifest', './simge-180.png', './simge-192.png', './simge-512.png', './simge-genis-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(AD).then((c) => c.addAll(DOSYA.map((d) => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith('savas-') && k !== AD).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request)));
});
