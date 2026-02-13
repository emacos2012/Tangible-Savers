const CACHE = 'ts-cache-v1';
const ASSETS = [
  '/', '/index.html', '/manifest.json', '/css/style.css', '/js/main.js', '/js/packages.js',
  '/assets/tangiblesavers-logo.svg', '/assets/tangiblesavers-badge.svg', '/assets/icon-192.svg', '/assets/icon-512.svg'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  // network-first for API requests, cache-first for others
  if(event.request.url.includes('/api/')){
    event.respondWith(fetch(event.request).catch(()=>caches.match(event.request)));
    return;
  }
  event.respondWith(caches.match(event.request).then(resp => resp || fetch(event.request).then(r=>{
    return caches.open(CACHE).then(cache=>{cache.put(event.request, r.clone()); return r;});
  })).catch(()=>caches.match('/index.html')));
});
