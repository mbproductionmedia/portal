// MBPro Content Portal service worker.
// Pages: network first (updates show at once), cached copy when offline.
// Static files: cache first. Supabase calls are never cached here.
// Bump CACHE_NAME to make every device drop its old cache.
var CACHE_NAME = 'portal-v4';
var ASSETS = ['./', 'index.html', 'config.js', 'manifest.json', 'icon-192.png', 'icon-512.png',
  'MadaniArabic-Regular.woff2', 'MadaniArabic-Bold.woff2', 'InterVariable.woff2'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE_NAME).then(function (c) {
    return Promise.all(ASSETS.map(function (a) { return c.add(new Request(a, { cache: 'reload' })).catch(function () {}); }));
  }));
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); }));
  }));
  self.clients.claim();
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  var isPage = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('.html') || url.pathname.endsWith('config.js');
  if (isPage) {
    e.respondWith(fetch(req).then(function (res) {
      if (!res.ok) return res;   // never keep an error page
      var copy = res.clone(); caches.open(CACHE_NAME).then(function (c) { c.put(req, copy); });
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) { return hit || caches.match('index.html'); });
    }));
    return;
  }
  e.respondWith(caches.match(req).then(function (hit) {
    var net = fetch(req).then(function (res) {
      if (!res.ok) return res;
      var copy = res.clone(); caches.open(CACHE_NAME).then(function (c) { c.put(req, copy); });
      return res;
    }).catch(function () { return hit; });
    return hit || net;
  }));
});
