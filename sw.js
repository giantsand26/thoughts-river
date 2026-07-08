const CACHE_NAME = 'thoughts-cache-v6';
const BASE = '/thoughts-river';
const urlsToPrecache = [
  BASE + '/',
  BASE + '/index.html'
  // manifest.json intentionally NOT cached — must always be fresh for PWA start_url
];

// Install: precache core assets one-by-one (avoid all-or-nothing failure)
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return Promise.allSettled(
        urlsToPrecache.map((url) =>
          cache.add(url).catch((err) => {
            console.warn('Failed to precache:', url, err);
          })
        )
      );
    }).then(() => self.skipWaiting())
  );
});

// Activate: clean old caches, then take control
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch: network-first for navigation, cache-first for assets
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Only handle same-origin requests
  if (url.origin !== self.location.origin) return;

  // For navigation requests, use network-first with app-shell fallback
  if (event.request.mode === 'navigate') {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response.status === 200) {
            const clone = response.clone();
            event.waitUntil(
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(event.request, clone);
              })
            );
          }
          return response;
        })
        .catch(() => {
          return caches.match(event.request).then((cached) => {
            return cached || caches.match(BASE + '/index.html');
          });
        })
    );
    return;
  }

  // For assets (JS, CSS, manifest, etc.), cache-first
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;

      return fetch(event.request).then((response) => {
        if (response.status === 200) {
          const clone = response.clone();
          event.waitUntil(
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(event.request, clone);
            })
          );
        }
        return response;
      });
    })
  );
});
