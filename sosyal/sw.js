// Sosyal Kasa /sosyal-kasa/ adresine taşındı: eski service worker kendini kaldırır. Kayıtlara (IndexedDB) ve ortak önbelleğe dokunmaz.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.registration.unregister()));
