/* ============================================================
   Udyog Saarthi - Application Tracking (Phase 4)
   Progress tracker, withdraw, receipt download, offer letter,
   application history, interview schedule.
   ============================================================ */
(function () {
  'use strict';

  var currentFilter = 'All';

  function tr(key) {
    return (window.i18n && window.i18n.t) ? window.i18n.t(key) : key;
  }

  function getMyApps() {
    return getMyApplications();
  }

  function renderTabs() {
    var tabs = document.getElementById('appTabs');
    if (!tabs) return;
    var counts = { All: getMyApps().length };
    ['Submitted', 'Review', 'Interview', 'Offer', 'Rejected', 'Withdrawn'].forEach(function (s) {
      counts[s] = getMyApps().filter(function (a) { return a.status === s; }).length;
    });
    var labels = { All: 'All', Submitted: 'Submitted', Review: 'Review', Interview: 'Interview', Offer: 'Offer', Rejected: 'Rejected', Withdrawn: 'Withdrawn' };
    tabs.innerHTML = Object.keys(counts).map(function (k) {
      return '<button class="tab' + (currentFilter === k ? ' active' : '') + '" onclick="setAppFilter(\'' + k + '\')">' +
        labels[k] + ' (' + counts[k] + ')</button>';
    }).join('');
  }

  window.setAppFilter = function (f) {
    currentFilter = f;
    renderTabs();
    renderStats();
    renderApps();
  };

  function renderStats() {
    var c = document.getElementById('appStats');
    if (!c) return;
    var a = getMyApps();
    var stats = [
      { label: 'Total', value: a.length },
      { label: 'Active', value: a.filter(function (x) { return ['Submitted', 'Review', 'Interview'].indexOf(x.status) !== -1; }).length },
      { label: 'Offers', value: a.filter(function (x) { return x.status === 'Offer'; }).length },
      { label: 'Interviews', value: a.filter(function (x) { return x.status === 'Interview'; }).length }
    ];
    c.innerHTML = stats.map(function (s) {
      return '<div class="stat-card"><h3>' + s.label + '</h3><p>' + s.value + '</p></div>';
    }).join('');
  }

  function stepIndex(status) {
    var flow = ['Submitted', 'Review', 'Interview', 'Offer'];
    var idx = flow.indexOf(status);
    if (status === 'Rejected') return 3;
    if (status === 'Withdrawn') return 0;
    return idx === -1 ? 0 : idx;
  }

  function renderSteps(app) {
    var flow = ['Submitted', 'Review', 'Interview', 'Offer'];
    var current = stepIndex(app.status);
    var html = '<div class="steps">';
    flow.forEach(function (s, i) {
      var cls = 'step-dot';
      if (app.status === 'Rejected') {
        cls += i === 3 ? ' fail' : (i < current ? ' done' : '');
      } else if (app.status === 'Withdrawn') {
        cls += i === 0 ? ' current' : '';
      } else {
        if (i < current) cls += ' done';
        else if (i === current) cls += ' current';
      }
      html += '<div class="step-item"><span class="' + cls + '">' + (i + 1) + '</span><span>' + s + '</span></div>';
      if (i < flow.length - 1) html += '<span class="step-line' + (i < current && app.status !== 'Rejected' ? ' done' : '') + '"></span>';
    });
    html += '</div>';
    return html;
  }

  function renderInterview(app) {
    if (app.status !== 'Interview' || !app.interview) return '';
    var iv = app.interview;
    return '<div class="interview-box"><h4>🗓️ Interview Scheduled</h4>' +
      '<div class="summary-row">' +
      '<span>📅 ' + (iv.date || 'TBD') + '</span>' +
      '<span>🕐 ' + (iv.time || 'TBD') + '</span>' +
      '<span>📍 ' + (iv.mode || 'Online') + '</span>' +
      '</div>' +
      (iv.note ? '<p style="margin-top:8px;">' + iv.note + '</p>' : '') +
      '</div>';
  }

  function renderOffer(app) {
    if (app.status !== 'Offer' || !app.offer) return '';
    var o = app.offer;
    return '<div class="offer-box"><h4>🎉 Offer Letter</h4>' +
      '<div class="summary-row">' +
      '<span>💰 ' + (o.salary || '—') + '</span>' +
      '<span>📅 ' + (o.joinDate || 'TBD') + '</span>' +
      '<span>📍 ' + (o.location || app.company) + '</span>' +
      '</div>' +
      (o.message ? '<p style="margin-top:8px;">' + o.message + '</p>' : '') +
      '<div class="app-actions">' +
      '<button class="btn-offer" onclick="downloadOfferLetter(\'' + app.id + '\')">⬇ Download Offer</button>' +
      '</div></div>';
  }

  function renderHistory(app) {
    if (!app.history || app.history.length === 0) return '';
    var items = app.history.slice().reverse().map(function (h) {
      return '<div class="history-item"><span><b>' + h.status + '</b>' + (h.note ? ' — ' + h.note : '') + '</span>' +
        '<span style="color:#888;">' + (h.time ? new Date(h.time).toLocaleString() : '') + '</span></div>';
    }).join('');
    return '<div class="history-box"><h4>📜 Application History</h4>' + items + '</div>';
  }

  function renderReceipt(app) {
    return '<div class="app-actions">' +
      '<button class="btn-download" onclick="downloadReceipt(\'' + app.id + '\')">⬇ Download Receipt</button>' +
      (['Submitted', 'Review'].indexOf(app.status) !== -1 ?
        '<button class="btn-withdraw" onclick="withdrawApp(\'' + app.id + '\')">↩ Withdraw</button>' : '') +
      '<a class="btn-chat" href="chat.html?app=' + app.id + '">💬 Chat</a>' +
      '</div>';
  }

  window.renderApps = function () {
    var c = document.getElementById('applications');
    if (!c) return;
    var apps = getMyApps();
    if (currentFilter !== 'All') apps = apps.filter(function (a) { return a.status === currentFilter; });
    if (apps.length === 0) {
      c.innerHTML = '<div class="empty-state">' +
        '<p style="font-size:3rem;">📝</p>' +
        '<h3>No applications here yet</h3>' +
        '<p>Browse jobs and apply to start tracking your applications.</p>' +
        '<p style="margin-top:14px;"><a class="cta-btn cta-primary" href="jobs.html" style="text-decoration:none;">Browse Jobs</a></p>' +
        '</div>';
      return;
    }
    c.innerHTML = apps.map(function (a) {
      var cls = 'app-card';
      if (a.status === 'Offer') cls += ' offer';
      else if (a.status === 'Rejected') cls += ' rejected';
      else if (a.status === 'Withdrawn') cls += ' withdrawn';
      else if (a.status === 'Submitted') cls += ' head';
      var rejectionHtml = '';
      if (a.status === 'Rejected' && a.rejection) {
        rejectionHtml = '<div class="offer-box" style="background:#fee2e2;border-color:#fca5a5;">' +
          '<h4 style="color:#991b1b;">📧 Application Rejected</h4>' +
          '<p><b>Reason:</b> ' + a.rejection.reason + '</p>' +
          (a.rejection.missing ? '<p><b>What was missing:</b> ' + a.rejection.missing + '</p>' : '') +
          (a.rejection.suggestions ? '<p><b>How to improve:</b> ' + a.rejection.suggestions + '</p>' : '') +
          '<p style="color:#888;font-size:.8rem;margin-top:6px;">' + (a.rejection.by || 'Employer') + ' • ' +
          (a.rejection.date ? new Date(a.rejection.date).toLocaleDateString() : 'Recently') + '</p></div>';
      }
      return '<div class="' + cls + '">' +
        '<div class="summary-row"><h3>' + a.title + '</h3>' +
        '<span class="status-pill status-' + a.status + '">' + a.status + '</span></div>' +
        '<p class="company"><b>' + a.company + '</b></p>' +
        '<p class="app-meta">App ID: <b>' + (a.applicationId || a.id) + '</b> • Applied: ' + (a.date || 'Recently') + '</p>' +
        renderSteps(a) +
        renderInterview(a) +
        renderOffer(a) +
        rejectionHtml +
        renderReceipt(a) +
        renderHistory(a) +
        '</div>';
    }).join('');
  };

  window.withdrawApp = function (id) {
    if (!confirm('Withdraw this application? This cannot be undone.')) return;
    var ok = withdrawApplication(id);
    if (ok) {
      addNotification((getCurrentUser() || {}).email, 'Application Withdrawn', 'Your application has been withdrawn.', 'warning');
      alert('Application withdrawn.');
      renderTabs(); renderStats(); renderApps();
    } else {
      alert('This application cannot be withdrawn at its current stage.');
    }
  };

  window.downloadReceipt = function (id) {
    var app = getApplicationById(id);
    if (!app) return;
    var text = 'UDYOG SAARTHI\nApplication Receipt\n' +
      '==============================\n' +
      'Application ID: ' + (app.applicationId || app.id) + '\n' +
      'Job: ' + app.title + '\n' +
      'Company: ' + app.company + '\n' +
      'Applicant: ' + app.applicant + '\n' +
      'Applied On: ' + (app.date || '') + '\n' +
      'Status: ' + app.status + '\n' +
      '==============================\n' +
      'Thank you for applying through Udyog Saarthi.\n';
    downloadTextFile(text, (app.applicationId || app.id) + '-receipt.txt');
    addNotification((getCurrentUser() || {}).email, 'Receipt Downloaded', 'Receipt for ' + app.title + ' downloaded.', 'info');
  };

  window.downloadOfferLetter = function (id) {
    var app = getApplicationById(id);
    if (!app || !app.offer) return;
    var o = app.offer;
    var text = 'UDYOG SAARTHI\nOffer Letter\n' +
      '==============================\n' +
      'Dear ' + (app.applicant || 'Candidate') + ',\n\n' +
      'Congratulations! We are pleased to offer you the position of ' + app.title +
      ' at ' + app.company + '.\n\n' +
      'Offer Details:\n' +
      '  Compensation: ' + (o.salary || 'To be discussed') + '\n' +
      '  Expected Joining: ' + (o.joinDate || 'TBD') + '\n' +
      '  Location: ' + (o.location || app.company) + '\n\n' +
      (o.message ? o.message + '\n\n' : '') +
      'Issued On: ' + (o.issuedOn ? new Date(o.issuedOn).toLocaleDateString() : new Date().toLocaleDateString()) + '\n' +
      '==============================\n' +
      'Udyog Saarthi Employment Platform\n';
    downloadTextFile(text, (app.applicationId || app.id) + '-offer-letter.txt');
  };

  function downloadTextFile(text, filename) {
    var blob = new Blob([text], { type: 'text/plain' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!isLoggedIn() || !getCurrentUser()) {
      var c = document.getElementById('applications');
      if (c) c.innerHTML = '<div class="empty-state"><h3>Please login to view applications</h3><p><a href="login.html">Login</a></p></div>';
      return;
    }
    renderTabs();
    renderStats();
    renderApps();
  });
})();
