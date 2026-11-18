const CACHE_NAME = 'casa-del-bunuelo-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './assets/images/logo.jpg',
  './assets/images/bunuelo-tradicional.jpg',
  './assets/images/bunuelo-pareja.jpg',
  './assets/images/caja-familiar.jpg',
  './assets/images/caja-novenera.jpg',
  './assets/images/bunuelo-arequipe.jpg',
  './assets/images/bunuelo-bocadillo.jpg',
  './assets/images/bunuelo-nutella.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});
