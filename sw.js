const CACHE = 'udyog-saarthi-v4';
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
  'chat.html',
  'ai-tools.html',
  'government.html',
  'employer-dashboard.html',
  'admin-dashboard.html',
  'database.html',
  'about.html',
  'contact.html',
  'learn.html',
  'apply.html',
  'forgot-password.html',
  'verify-email.html',
  'account-security.html',
  'notifications.html',
  'compare.html',
  'job-features.html',
  'style.css',
  'darkmode.css',
  'dashboard.css',
  'responsive.css',
  'script.js',
  'jobs.js',
  'auth.js',
  'security.js',
  'firebase-auth.js',
  'profile.js',
  'employer.js',
  'admin.js',
  'data.js',
  'nav.js',
  'theme.js',
  'db.js',
'database.js',
  'apply.js',
  'applications.js',
  'learn.js',
  'accessibility.js',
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
