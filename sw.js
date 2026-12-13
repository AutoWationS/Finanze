// Cache per far funzionare l'app anche offline.
// Quando pubblichi una nuova versione, cambia il numero qui sotto.
const V = 'finanze-v4';
const CORE = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  // Pagina: prima la rete (così prendi gli aggiornamenti), se offline la copia salvata
  if (r.mode === 'navigate') {
    e.respondWith(
      fetch(r).then(res => {
        const c = res.clone();
        caches.open(V).then(x => x.put('./index.html', c));
        return res;
      }).catch(() => caches.match('./index.html'))
    );
    return;
  }
  // Tutto il resto (font, libreria Excel, icone): prima la cache
  e.respondWith(
    caches.match(r).then(hit => hit || fetch(r).then(res => {
      if (res.ok || res.type === 'opaque') {
        const c = res.clone();
        caches.open(V).then(x => x.put(r, c));
      }
      return res;
    }))
  );
});
