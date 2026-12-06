// sw.js
// ⚠️ IMPORTANT: Change this version number on every code update (e.g., v1 -> v2)
const CACHE_VERSION = 'harazimiyya-v2';

const ASSETS_TO_CACHE = [
  './index.html',
  './css/style.css',
  './js/auth.js',
  './js/supabase.js'
];

// Install event: cache core assets and skip waiting
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => {
      return cache.addAll(ASSETS_TO_CACHE);
    }).then(() => self.skipWaiting()) // Force new SW to activate immediately
  );
});

// Activate event: delete old caches and claim clients
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          // Delete any cache that is not the current version
          if (cacheName !== CACHE_VERSION) {
            console.log('Deleting old cache:', cacheName);
            return caches.delete(cacheName);
          }
        })
      );
    }).then(() => self.clients.claim()) // Take control of open pages immediately
  );
});

// Fetch event: serve from cache for app assets, bypass for Supabase
self.addEventListener('fetch', (event) => {
  // Never cache Supabase API requests (auth, database, etc.)
  if (event.request.url.includes('supabase.co')) return;

  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});