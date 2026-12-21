// Preisblitz: Offline-Speicher für die App-Dateien
const CACHE = 'preisblitz-v3';
const FILES = [
  './', './index.html', './manifest.json',
  './vendor/jspdf.umd.min.js',
  './fonts/instrument-sans-latin-400-normal.woff2', './fonts/instrument-sans-latin-600-normal.woff2',
  './fonts/sofia-sans-condensed-latin-700-normal.woff2', './fonts/sofia-sans-condensed-latin-800-normal.woff2',
  './bilder/hero.jpg', './bilder/scan.jpg', './bilder/angebot.jpg', './bilder/verifiziert.png',
  './icons/icon-192.png', './icons/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// Erst Netz (damit Updates sofort ankommen), bei fehlendem Internet aus dem Speicher
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      const copy = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')))
  );
});
