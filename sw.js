const CACHE = 'udyog-saarthi-v1';
const FILES = [
  './',
  'index.html',
  'jobs.html',
  'job-details.html',
  'login.html',
  'register.html',
  'profile.html',
  'saved-jobs.html',
  'application.html',
  'employer-dashboard.html',
  'admin-dashboard.html',
  'about.html',
  'contact.html',
  'style.css',
  'darkmode.css',
  'dashboard.css',
  'responsive.css',
  'script.js',
  'jobs.js',
  'auth.js',
  'profile.js',
  'employer.js',
  'admin.js',
  'data.js',
  'nav.js',
  'theme.js',
  'sw-register.js',
  'manifest.json'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE)
      .then(function (c) { return c.addAll(FILES); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(
          keys.filter(function (k) { return k !== CACHE; })
              .map(function (k) { return caches.delete(k); })
        );
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(function (r) {
      return r || fetch(e.request).then(function (res) {
        const copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        return res;
      }).catch(function () {
        return caches.match('./');
      });
    })
  );
});
