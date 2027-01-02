// The page itself: newest from the network, the saved copy when offline or slow. Everything else: saved copy first (names change with the content).
const C = 'dostje-8274fb0682', FILES = ["./","app.d88173ed98.js","manifest.sl.webmanifest","icon-192.png","fonts/Figtree_400Regular.ttf","fonts/Figtree_500Medium.ttf","fonts/Figtree_600SemiBold.ttf"];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(C).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('dostje-') && x !== C).map((x) => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    const net = fetch(e.request).then((r) => { if (!r.ok) throw 0; return r; });
    const saved = () => caches.match('./').then((r) => r || net);
    e.respondWith(Promise.race([net, new Promise((_, no) => setTimeout(no, 3000))]).catch(saved));
  } else e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});
