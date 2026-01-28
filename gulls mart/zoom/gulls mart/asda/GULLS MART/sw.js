const CACHE_NAME = 'gulls-mart-cache-v1';
const OFFLINE_URL = 'offline.html';

const ASSETS_TO_CACHE = [
  'index.html',
  'shop.html',
  'cart.html',
  'checkout.html',
  'product.html',
  'about.html',
  'contact.html',
  'orders.html',
  OFFLINE_URL,
  'css/style.css',
  'js/main.js',
  'js/cart.js',
  'js/products.js',
  'js/shop.js',
  'js/checkout.js',
  'js/product-detail.js',
  'js/contact.js',
  'js/orders.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.map(key => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') {
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cachedResponse => {
      if (cachedResponse) {
        return cachedResponse;
      }
      return fetch(event.request).catch(() => caches.match(OFFLINE_URL));
    })
  );
});

