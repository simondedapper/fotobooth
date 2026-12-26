// eerst het internet, zodat een nieuwe versie meteen zichtbaar is; anders de laatst bewaarde pagina
self.addEventListener('install', e => e.waitUntil(caches.open('fotobooth').then(c => c.add('./')).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => {
    if (r.ok) { const k = r.clone(); e.waitUntil(caches.open('fotobooth').then(c => c.put('./', k))); }
    return r;
  }).catch(() => caches.match('./')));
});
