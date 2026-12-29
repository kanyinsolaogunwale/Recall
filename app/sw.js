// Myngian service worker. Keeps the app offline and opens notification taps.
const CACHE_NAME = 'recall-v47';
const ASSETS = [
  './',
  './index.html',
  './app.css',
  './app.js',
  './reicon-icons.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
  './icons/empty-search.png',
  './icons/empty-search-dark.png',
  './icons/onboard-1-light.png',
  './icons/onboard-1-dark.png',
  './icons/onboard-2-light.png',
  './icons/onboard-2-dark.png',
  './icons/onboard-3-light.png',
  './icons/onboard-3-dark.png'
];

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).catch(() => {})
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

// Network-first with cache fallback so fresh changes are always served immediately
self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request).then(response => {
      if (response && response.status === 200 && response.type === 'basic') {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put(e.request, copy));
      }
      return response;
    }).catch(() => caches.match(e.request))
  );
});

// When user taps the mobile notification on their phone
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const reminderId = e.notification.data ? e.notification.data.id : null;
  const targetUrl = './' + (reminderId ? ('#reminder-' + reminderId) : '');

  e.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(clientList => {
      for (const client of clientList) {
        if ('focus' in client) {
          client.postMessage({ type: 'OPEN_REMINDER', id: reminderId });
          return client.focus();
        }
      }
      if (self.clients.openWindow) {
        return self.clients.openWindow(targetUrl);
      }
    })
  );
});
