// Internet uzilganda ham ishlashi uchun: avval tarmoq, bo'lmasa kesh.
const V = 'qe-2', FILES = ['./', 'index.html', 'css/style.css', 'js/app.js', 'js/data.js', 'icon.svg', 'manifest.json', 'img/hero.jpg', 'img/qor.jpg', ...Array.from({ length: 14 }, (_, i) => `img/${i}-s.jpg`)];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('qe-') && x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const k = r.clone(); caches.open(V).then(c => c.put(e.request, k)); } return r; }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || Response.error())));
});
