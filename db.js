/* ============================================================
   Udyog Saarthi - Client-side Database (IndexedDB)
   ------------------------------------------------------------------
   A real persistent browser database that stores ALL app data:
     - users          : registered accounts (signup/signin info)
     - sessions       : login / logout activity log
     - profile        : user profile data
     - jobs           : job postings
     - savedJobs      : jobs saved by users
     - applications   : job applications + rejection info
     - skills         : skill cards
     - courses        : course catalog
     - enrolledCourses: user course enrollments
     - activity       : general user actions (apply, save, enroll, reject)
   ------------------------------------------------------------------
   The database automaticbacks up localStorage data on page load and
   provides an admin viewer page (database.html) to browse & export.
   ============================================================ */
(function () {
  'use strict';

const DB_NAME = 'udyog-saarthi-db';
  const DB_VERSION = 4;

  // Every localStorage key that should be mirrored into the database.
const COLLECTIONS = [
    'users',
    'profile',
    'jobs',
    'savedJobs',
    'applications',
    'applicationDrafts',
    'skills',
    'courses',
    'enrolledCourses',
    'notifications',
    'userSessions',
    'jobReports',
    'userFeedback',
    'supportTickets',
    'jobReviews',
    'chats',
'pageViews',
    'appErrors',
    'compareList',
    'recentlyViewed',
    'employerProfiles',
    'announcements',
    'faqs',
    'verifiedCertificates'
  ];

  // Activity log max entries kept (to avoid unbounded growth).
  const MAX_ACTIVITY = 500;
  const MAX_SESSIONS = 200;

  let dbPromise = null;

  /* ---------- Open / create the database ---------- */
  function open() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise(function (resolve, reject) {
      const req = indexedDB.open(DB_NAME, DB_VERSION);

      req.onupgradeneeded = function (e) {
        const db = e.target.result;

        if (!db.objectStoreNames.contains('users')) {
          const store = db.createObjectStore('users', { keyPath: 'email' });
          store.createIndex('role', 'role', { unique: false });
          store.createIndex('created', 'created', { unique: false });
        }
        if (!db.objectStoreNames.contains('profile')) {
          db.createObjectStore('profile', { keyPath: 'email' });
        }
        if (!db.objectStoreNames.contains('jobs')) {
          const store = db.createObjectStore('jobs', { keyPath: 'id' });
          store.createIndex('category', 'category', { unique: false });
        }
        if (!db.objectStoreNames.contains('savedJobs')) {
          db.createObjectStore('savedJobs', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('applications')) {
          const store = db.createObjectStore('applications', { keyPath: 'id' });
          store.createIndex('applicant', 'applicant', { unique: false });
          store.createIndex('status', 'status', { unique: false });
        }
        if (!db.objectStoreNames.contains('applicationDrafts')) {
          db.createObjectStore('applicationDrafts', { keyPath: 'id', autoIncrement: true });
        }
        if (!db.objectStoreNames.contains('skills')) {
          db.createObjectStore('skills', { keyPath: 'name' });
        }
        if (!db.objectStoreNames.contains('courses')) {
          db.createObjectStore('courses', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('enrolledCourses')) {
          db.createObjectStore('enrolledCourses', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('sessions')) {
          const store = db.createObjectStore('sessions', { keyPath: 'id', autoIncrement: true });
          store.createIndex('email', 'email', { unique: false });
          store.createIndex('time', 'time', { unique: false });
        }
        if (!db.objectStoreNames.contains('activity')) {
          const store = db.createObjectStore('activity', { keyPath: 'id', autoIncrement: true });
          store.createIndex('email', 'email', { unique: false });
          store.createIndex('time', 'time', { unique: false });
          store.createIndex('type', 'type', { unique: false });
        }
        // Generic collections (Phase 1/3) - simple auto-increment based backups
        ['notifications', 'userSessions', 'jobReports', 'userFeedback',
         'supportTickets', 'jobReviews', 'chats', 'pageViews', 'appErrors',
         'compareList', 'recentlyViewed'].forEach(function (name) {
          if (!db.objectStoreNames.contains(name)) {
            db.createObjectStore(name, { keyPath: 'id', autoIncrement: true });
          }
        });
      };

      req.onsuccess = function (e) {
        resolve(e.target.result);
      };
      req.onerror = function (e) {
        reject(e.target.error);
      };
    });
    return dbPromise;
  }

  /* ---------- Generic transaction helpers ---------- */
  function tx(storeName, mode, fn) {
    return open().then(function (db) {
      return new Promise(function (resolve, reject) {
        const t = db.transaction(storeName, mode);
        const store = t.objectStore(storeName);
        const result = fn(store);
        t.oncomplete = function () { resolve(result); };
        t.onerror = function (e) { reject(e.target.error); };
        t.onabort = function (e) { reject(e.target.error); };
      });
    });
  }

  function putAll(storeName, items) {
    return tx(storeName, 'readwrite', function (store) {
      (items || []).forEach(function (item) { store.put(item); });
    });
  }

  function getAll(storeName) {
    return tx(storeName, 'readonly', function (store) {
      return store.getAll();
    });
  }

  function clearStore(storeName) {
    return tx(storeName, 'readwrite', function (store) {
      store.clear();
    });
  }

  /* ---------- Public API (exposed on window.DB) ---------- */

  const DB = {

    /* Open the database (warm-up). */
    open: open,

    /* Sync a single localStorage key into its matching store. */
    syncCollection: function (key) {
      let value = [];
      try {
        value = JSON.parse(localStorage.getItem(key) || '[]');
      } catch (e) {
        value = [];
      }
      if (key === 'profile') {
        // profile is a single object keyed by email
        const p = JSON.parse(localStorage.getItem('profile') || 'null');
        const u = JSON.parse(localStorage.getItem('currentUser') || 'null');
        const email = (p && p.email) || (u && u.email);
        if (!email) return Promise.resolve();
        return putAll('profile', [{ ...p, email: email }]);
      }
      return putAll(key, value).catch(function () { });
    },

    /* Back up ALL data from localStorage into the database. */
    backupAll: function () {
      const promises = COLLECTIONS.map(function (key) { return DB.syncCollection(key); });
      return Promise.all(promises);
    },

    /* Read all records from a store. */
    getAll: function (storeName) {
      return getAll(storeName);
    },

    /* Count records in a store. */
    count: function (storeName) {
      return tx(storeName, 'readonly', function (store) {
        return store.count();
      });
    },

    /* Log a session (login / logout / failed login). */
    logSession: function (entry) {
      return tx('sessions', 'readwrite', function (store) {
        store.add({
          email: entry.email || 'unknown',
          name: entry.name || '',
          role: entry.role || 'seeker',
          type: entry.type || 'login',   // login | logout | failed
          time: new Date().toISOString()
        });
      }).then(function () {
        // Trim old sessions
        return tx('sessions', 'readwrite', function (store) {
          const req = store.getAll();
          req.onsuccess = function () {
            const all = req.result;
            if (all.length > MAX_SESSIONS) {
              const toRemove = all.slice(0, all.length - MAX_SESSIONS);
              toRemove.forEach(function (r) { store.delete(r.id); });
            }
          };
        });
      }).catch(function () { });
    },

    /* Log a general user activity. */
    logActivity: function (entry) {
      return tx('activity', 'readwrite', function (store) {
        store.add({
          email: entry.email || 'unknown',
          name: entry.name || '',
          type: entry.type || 'action',  // apply | save | enroll | reject | post | delete ...
          detail: entry.detail || '',
          time: new Date().toISOString()
        });
      }).then(function () {
        // Trim old activity
        return tx('activity', 'readwrite', function (store) {
          const req = store.getAll();
          req.onsuccess = function () {
            const all = req.result;
            if (all.length > MAX_ACTIVITY) {
              const toRemove = all.slice(0, all.length - MAX_ACTIVITY);
              toRemove.forEach(function (r) { store.delete(r.id); });
            }
          };
        });
      }).catch(function () { });
    },

    /* Get the current user email helper (reads from localStorage). */
    currentEmail: function () {
      const u = JSON.parse(localStorage.getItem('currentUser') || 'null');
      return u ? u.email : 'unknown';
    },

    /* Reset the whole database (admin utility). */
    reset: function () {
      return open().then(function (db) {
        const names = Array.from(db.objectStoreNames);
        return Promise.all(names.map(function (name) { return clearStore(name); }));
      });
    },

    /* Export all data as a JSON object (for admin viewer / download). */
    exportAll: function () {
      const stores = [
        'users', 'profile', 'jobs', 'savedJobs', 'applications', 'applicationDrafts',
        'skills', 'courses', 'enrolledCourses', 'sessions', 'activity'
      ];
      return Promise.all(stores.map(function (s) {
        return getAll(s).then(function (rows) { return [s, rows]; });
      })).then(function (pairs) {
        const out = {};
        pairs.forEach(function (pair) { out[pair[0]] = pair[1]; });
        out._meta = { exportedAt: new Date().toISOString(), dbName: DB_NAME };
        return out;
      });
    },

    /* Auto backup on load (best-effort, non-blocking). */
    init: function () {
      try {
        open().then(function () { return DB.backupAll(); }).catch(function () { });
      } catch (e) { /* ignore */ }
    }
  };

  window.DB = DB;
})();
