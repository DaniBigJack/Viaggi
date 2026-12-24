// Service worker: tiene l'app sul telefono per usarla anche senza rete.
// Il numero di versione cambia a ogni pubblicazione: il telefono scarica la nuova versione
// e l'app mostra "Nuova versione disponibile".
const VERSION = '08c3ca0a21';
const CACHE = 'viaggi-' + VERSION;
const FILES = [
  "./",
  "./animali.css",
  "./animali.js",
  "./app.css",
  "./app.js",
  "./art.js",
  "./config.js",
  "./esperimenti.css",
  "./esperimenti.js",
  "./fonts/OFL-dela-gothic-one.txt",
  "./fonts/OFL-im-fell-english.txt",
  "./fonts/dela-gothic-one-latin-400-normal.woff2",
  "./fonts/im-fell-english-latin-400-italic.woff2",
  "./fonts/im-fell-english-latin-400-normal.woff2",
  "./globo-dati.js",
  "./hub-sfondo.js",
  "./hub.js",
  "./icons/apple-touch-icon.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/maskable-192.png",
  "./icons/maskable-512.png",
  "./index.html",
  "./loader.js",
  "./logo.png",
  "./manifest.webmanifest",
  "./pwa.js",
  "./siti.js",
  "./store.js",
  "./trips/albania-2027/mapdata.js",
  "./trips/albania-2027/trip.js",
  "./trips/croazia-2027/mapdata.js",
  "./trips/croazia-2027/trip.js",
  "./trips/islanda-agosto-2027/mapdata.js",
  "./trips/islanda-agosto-2027/trip.js",
  "./trips/islanda-settembre-2027/mapdata.js",
  "./trips/islanda-settembre-2027/trip.js",
  "./trips/norvegia-2027/mapdata.js",
  "./trips/norvegia-2027/trip.js",
  "./trips/norvegia-settembre-2027/mapdata.js",
  "./trips/norvegia-settembre-2027/trip.js",
  "./vendor/firebase.js",
  "./viaggi.js"
];

self.addEventListener('install', e => {
  // cache: 'reload' = sempre dal server, mai dalla cache del browser (altrimenti un aggiornamento può salvare file vecchi)
  // Un file mancante non deve bloccare l'aggiornamento: si fallisce solo se manca un file indispensabile
  const CORE = ['./', './index.html', './app.js', './app.css', './loader.js', './store.js', './viaggi.js'];
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(FILES.map(u => c.add(new Request(u, { cache: 'reload' })).then(() => null, () => u))))
    .then(miss => { const bad = miss.filter(u => u && CORE.includes(u)); if (bad.length) throw new Error('mancano ' + bad.join(', ')); }));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('viaggi-') && k !== CACHE && !k.startsWith('viaggi-font') && !['viaggi-img', 'viaggi-map', 'viaggi-lib'].includes(k)).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => {
  if (e.data === 'aggiorna') self.skipWaiting();
  // L'app chiede quale versione è installata (per "Controlla aggiornamenti")
  if (e.data === 'versione' && e.ports && e.ports[0]) e.ports[0].postMessage(VERSION);
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Musica del trailer: va diretta in rete (i browser la chiedono a pezzi, la cache la romperebbe)
  if (url.pathname.includes('/audio/')) return;
  // Caratteri di Google Fonts: si tengono in cache dopo il primo caricamento
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open('viaggi-font').then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  // Mappa interattiva: le zone già viste e i rilievi restano sul telefono (le più vecchie si buttano oltre i 3000 pezzi)
  if (url.hostname === 'tiles.openfreemap.org' || (url.hostname === 's3.amazonaws.com' && url.pathname.startsWith('/elevation-tiles-prod/'))) {
    e.respondWith(caches.open('viaggi-map').then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { if (r.ok) { c.put(req, r.clone()); if (Math.random() < 0.02) trimMap(c); } return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== location.origin) return;           // Firebase e il resto passano diretti
  // Motore della mappa: si scarica la prima volta che si apre la mappa
  if (/\/vendor\/maplibre-/.test(url.pathname)) {
    e.respondWith(caches.open('viaggi-lib').then(async c => (await c.match(req)) || fetch(req).then(r => { if (r.ok) c.put(req, r.clone()); return r; })));
    return;
  }
  // Foto dei viaggi: si salvano la prima volta che si vedono e restano anche senza rete
  if (/\/trips\/[^/]+\/img\//.test(url.pathname) || url.pathname.includes('/sfondi/')) {
    e.respondWith(caches.open('viaggi-img').then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const r = await fetch(req); if (r.ok) c.put(req, r.clone()); return r;
    }));
    return;
  }
  if (req.mode === 'navigate') {
    // La pagina: dalla cache della versione installata (veloce e senza rete)
    e.respondWith(caches.match('./index.html', { cacheName: CACHE }).then(r => r || fetch(req)));
    return;
  }
  e.respondWith(caches.match(req, { cacheName: CACHE, ignoreSearch: true }).then(r => r || fetch(req)));
});

// ——— Notifiche ———
// Arrivano dal servizio dell'organizzatore (Firebase Cloud Messaging) come dati: le mostra il telefono
// anche ad app chiusa. Toccandole si apre l'app sulla pagina giusta.
self.addEventListener('push', e => {
  let p = {};
  try { p = e.data ? e.data.json() : {}; } catch (_) { p = { data: { body: e.data && e.data.text() } }; }
  const d = p.data || {}, n = p.notification || {};
  const title = d.title || n.title || 'Viaggi', body = d.body || n.body || '';
  e.waitUntil(self.registration.showNotification(title, {
    body, tag: d.tag || 'avviso', renotify: true,
    icon: 'icons/icon-192.png', badge: 'icons/icon-192.png',
    data: { url: d.url || './' }
  }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    const c = cs.find(x => x.url.startsWith(self.registration.scope));
    if (c) { c.postMessage({ apri: url }); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});

async function trimMap(c) {
  const keys = await c.keys();
  for (const k of keys.slice(0, Math.max(0, keys.length - 3000))) await c.delete(k);
}
