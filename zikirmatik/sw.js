// Zikirmatik service worker: ilk ziyaretten sonra çevrimdışı çalışır.
// Sayfa değişince VERSION'u artırın ki telefonlar yeni hâli alsın.
const VERSION = 'zikirmatik-v1';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  // Yalnızca Zikirmatik'in eski önbelleklerini sil; Satzheft'inkine dokunma.
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith('zikirmatik-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // Sayfa: önce ağ (güncel kalsın), çevrimdışıysa kayıtlı kopya.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req.url, { cache: 'no-cache' }).then(res => { if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); } return res; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  // Simgeler ve Google yazı tipleri: önce önbellek, yoksa ağ (ve kopyasını sakla).
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => {
    if (res.ok || res.type === 'opaque') { const copy = res.clone(); caches.open(VERSION).then(c => c.put(req, copy)); }
    return res;
  })));
});
