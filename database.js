/* ============================================================
   Udyog Saarthi - Database Viewer (database.html)
   Browse, export and reset the IndexedDB data store.
   ============================================================ */
(function () {
  'use strict';

  const STORES = [
    { key: 'users', label: '👤 Users (Signup info)' },
    { key: 'profile', label: '📇 Profiles' },
    { key: 'jobs', label: '💼 Jobs' },
    { key: 'savedJobs', label: '⭐ Saved Jobs' },
    { key: 'applications', label: '📝 Applications' },
    { key: 'skills', label: '🛠️ Skills' },
    { key: 'courses', label: '🎓 Courses' },
    { key: 'enrolledCourses', label: '📚 Enrolled Courses' },
    { key: 'sessions', label: '🔐 Login/Logout Sessions' },
    { key: 'activity', label: '📊 Activity Log' }
  ];

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }

  function renderStats() {
    const wrap = document.getElementById('dbStats');
    if (!wrap) return;
    wrap.innerHTML = '';
    const counts = {};
    const promises = STORES.map(function (s) {
      if (!window.DB) return Promise.resolve();
      return window.DB.count(s.key).then(function (n) { counts[s.key] = n; }).catch(function () { counts[s.key] = 0; });
    });
    Promise.all(promises).then(function () {
      STORES.forEach(function (s) {
        const card = el('div', 'stat-card');
        card.appendChild(el('h3', '', s.label));
        card.appendChild(el('p', '', String(counts[s.key] || 0)));
        wrap.appendChild(card);
      });
    });
  }

  function renderTable(store, rows) {
    const section = el('section', 'section-block');
    const storeDef = STORES.find(function (s) { return s.key === store; });
    const title = el('h3', 'page-title', (storeDef ? storeDef.label : store) + ' (' + rows.length + ' records)');
    section.appendChild(title);

    if (!rows || rows.length === 0) {
      section.appendChild(el('p', 'empty', 'No records in this store.'));
      document.getElementById('dbContent').appendChild(section);
      return;
    }

    // Collect all keys across rows
    const keys = [];
    rows.forEach(function (r) {
      Object.keys(r).forEach(function (k) {
        if (keys.indexOf(k) === -1) keys.push(k);
      });
    });

    const table = el('table', 'db-table');
    table.setAttribute('border', '1');
    table.setAttribute('cellpadding', '6');
    table.setAttribute('cellspacing', '0');

    const thead = el('thead');
    const headRow = el('tr');
    keys.forEach(function (k) { headRow.appendChild(el('th', '', k)); });
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = el('tbody');
    rows.forEach(function (r) {
      const tr = el('tr');
      keys.forEach(function (k) {
        let v = r[k];
        if (typeof v === 'object') v = JSON.stringify(v);
        const td = el('td', '', v === undefined || v === null ? '' : String(v));
        tr.appendChild(td);
      });
      tbody.appendChild(tr);
    });
    table.appendChild(tbody);
    section.appendChild(table);
    document.getElementById('dbContent').appendChild(section);
  }

  function loadAllData() {
    const content = document.getElementById('dbContent');
    if (!content) return;
    content.innerHTML = '<p class="empty">Loading database…</p>';
    renderStats();

    if (!window.DB) {
      content.innerHTML = '<p class="empty">IndexedDB not available.</p>';
      return;
    }

    const promises = STORES.map(function (s) {
      return window.DB.getAll(s.key).then(function (rows) { return { store: s.key, rows: rows }; }).catch(function () { return { store: s.key, rows: [] }; });
    });

    Promise.all(promises).then(function (results) {
      content.innerHTML = '';
      results.forEach(function (res) { renderTable(res.store, res.rows); });
    });
  }

  function exportAllData() {
    if (!window.DB) return;
    window.DB.exportAll().then(function (data) {
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'udyog-saarthi-database.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }

  function resetDatabase() {
    if (!window.DB) return;
    if (!confirm('Are you sure you want to reset the entire database? This clears all stored data.')) return;
    window.DB.reset().then(function () {
      alert('Database reset. Refresh to see empty stores.');
      loadAllData();
    });
  }

  window.loadAllData = loadAllData;
  window.exportAllData = exportAllData;
  window.resetDatabase = resetDatabase;

  document.addEventListener('DOMContentLoaded', loadAllData);
})();
