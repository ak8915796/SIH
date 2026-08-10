/* ============================================================
   Udyog Saarthi - Admin Dashboard (Phase 6)
   Overview/analytics, job approvals, users & employers,
   reports, feedback, content management (announcements, FAQs)
   ============================================================ */
function tr(key) {
  return (window.i18n && window.i18n.t) ? window.i18n.t(key) : key;
}
function esc(s) {
  return String(s === undefined || s === null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '<').replace(/>/g, '>')
    .replace(/"/g, '"').replace(/'/g, '&#39;');
}

/* ============================================================
   Tabs
   ============================================================ */
function showAdminTab(name) {
  document.querySelectorAll('.admin-tab').forEach(function (b) {
    b.classList.toggle('active', b.getAttribute('onclick').indexOf("'" + name + "'") !== -1);
  });
  ['overview', 'jobs', 'users', 'reports', 'feedback', 'content'].forEach(function (t) {
    var el = document.getElementById('tab-' + t);
    if (el) el.style.display = (t === name) ? 'block' : 'none';
  });
}

/* ============================================================
   Overview & Analytics
   ============================================================ */
function loadOverview() {
  var jobs = getJobs();
  var users = getUsers();
  var apps = getApplications();
  var reports = getReports();
  var analytics = getAnalytics();
  var employers = users.filter(function (u) { return u.role === 'employer'; });

  var set = function (id, v) { var el = document.getElementById(id); if (el) el.textContent = v; };
  set('totalJobs', jobs.length);
  set('totalUsers', users.length);
  set('totalEmployers', employers.length);
  set('totalApplications', apps.length);
  set('totalViews', analytics.totalViews);
  set('totalReports', reports.filter(function (r) { return (r.status || 'Open') === 'Open'; }).length);

  var top = document.getElementById('topPages');
  if (top) {
    top.innerHTML = analytics.topPages.length === 0
      ? '<p class="empty">No page views yet.</p>'
      : analytics.topPages.map(function (p) {
        return '<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #eee;">' +
          '<span>' + esc(p.key) + '</span><b>' + p.count + '</b></div>';
      }).join('');
  }

  var st = document.getElementById('appsByStatus');
  if (st) {
    var map = analytics.appsByStatus;
    var keys = Object.keys(map);
    st.innerHTML = keys.length === 0
      ? '<p class="empty">No applications yet.</p>'
      : keys.map(function (k) {
        return '<div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #eee;">' +
          '<span>' + esc(k) + '</span><b>' + map[k] + '</b></div>';
      }).join('');
  }
}

/* ============================================================
   Job Approvals
   ============================================================ */
function renderJobs() {
  var jc = document.getElementById('jobs');
  if (!jc) return;
  var jobs = getJobs();
  if (jobs.length === 0) {
    jc.innerHTML = '<p class="empty">No jobs available.</p>';
    return;
  }
  jc.innerHTML = jobs.map(function (j) {
    var status = j.status || 'approved';
    var statusHtml = status === 'pending'
      ? '<span class="status" style="background:#fff3cd;color:#856404;">Pending</span>'
      : status === 'rejected'
        ? '<span class="status status-rejected">Rejected</span>'
        : '<span class="status">Approved</span>';
    var approveBtn = status !== 'approved'
      ? '<button class="btn-approve" onclick="approveJob(\'' + j.id + '\')">✓ Approve</button> ' : '';
    var rejectBtn = status !== 'rejected'
      ? '<button class="btn-reject" onclick="rejectJob(\'' + j.id + '\')">✕ Reject</button> ' : '';
    return '<div class="job">' +
      '<h3>' + esc(j.title) + ' ' + statusHtml + '</h3>' +
      '<p><b>' + esc(j.company) + '</b></p>' +
      '<p>' + esc(j.location) + ' • ' + esc(j.salary) + ' • ' + esc(j.category || 'General') + '</p>' +
      '<p>' + esc(j.description) + '</p>' +
      '<div class="manage-row">' + approveBtn + rejectBtn +
      '<button class="delete-btn" onclick="deleteJobAdmin(\'' + j.id + '\')">Delete</button></div>' +
      '</div>';
  }).join('');
}

function approveJob(id) {
  var jobs = getJobs();
  var j = jobs.find(function (x) { return String(x.id) === String(id); });
  if (j) {
    j.status = 'approved';
    saveJobs(jobs);
    if (window.DB) window.DB.logActivity({ email: (getCurrentUser() || {}).email, type: 'approveJob', detail: 'Approved job: ' + j.title });
    alert('Job approved.');
  }
  renderJobs();
}
function rejectJob(id) {
  var jobs = getJobs();
  var j = jobs.find(function (x) { return String(x.id) === String(id); });
  if (j) {
    j.status = 'rejected';
    saveJobs(jobs);
    if (window.DB) window.DB.logActivity({ email: (getCurrentUser() || {}).email, type: 'rejectJob', detail: 'Rejected job: ' + j.title });
    alert('Job rejected.');
  }
  renderJobs();
}
function deleteJobAdmin(id) {
  if (!confirm('Delete this job?')) return;
  saveJobs(getJobs().filter(function (j) { return String(j.id) !== String(id); }));
  renderJobs();
  loadOverview();
}

/* ============================================================
   Users & Employers
   ============================================================ */
function renderUsers() {
  var uc = document.getElementById('users');
  if (!uc) return;
  var seekers = getUsers().filter(function (u) { return u.role !== 'employer'; });
  if (seekers.length === 0) { uc.innerHTML = '<p class="empty">No regular users.</p>'; return; }
  uc.innerHTML = seekers.map(function (u, i) {
    return '<div class="job">' +
      '<h3>' + esc(u.name) + '</h3>' +
      '<p>' + esc(u.email) + '</p>' +
      '<p>Role: ' + esc(u.role || 'seeker') + '</p>' +
      '<div class="manage-row">' +
      '<button class="view-btn" onclick="viewUserData(\'' + esc(u.email).replace(/'/g, "\\'") + '\')">View</button>' +
      '<button class="delete-btn" onclick="deleteUserByEmail(\'' + esc(u.email).replace(/'/g, "\\'") + '\')">Remove</button>' +
      '</div></div>';
  }).join('');
}

function renderEmployers() {
  var ec = document.getElementById('employers');
  if (!ec) return;
  var employers = getUsers().filter(function (u) { return u.role === 'employer'; });
  if (employers.length === 0) { ec.innerHTML = '<p class="empty">No employers registered.</p>'; return; }
  ec.innerHTML = employers.map(function (u) {
    var profile = getEmployerProfile(u.email);
    var verified = profile && profile.verified;
    return '<div class="job">' +
      '<h3>' + esc(profile && profile.name || u.name) + ' ' +
      (verified ? '<span class="status">✓ Verified</span>' : '<span class="status" style="background:#f0f0f0;color:#666;">Unverified</span>') + '</h3>' +
      '<p>' + esc(u.email) + ' • ' + esc(profile && profile.industry || '—') + '</p>' +
      (profile && profile.location ? '<p>📍 ' + esc(profile.location) + '</p>' : '') +
      '<div class="manage-row">' +
      '<button class="view-btn" onclick="viewUserData(\'' + esc(u.email).replace(/'/g, "\\'") + '\')">View</button>' +
      (verified ? '' : '<button class="btn-approve" onclick="forceVerifyEmployer(\'' + esc(u.email).replace(/'/g, "\\'") + '\')">Verify</button>') +
      '<button class="delete-btn" onclick="deleteUserByEmail(\'' + esc(u.email).replace(/'/g, "\\'") + '\')">Remove</button>' +
      '</div></div>';
  }).join('');
}

function forceVerifyEmployer(email) {
  verifyEmployer(email);
  alert('Employer verified.');
  renderEmployers();
}

function deleteUserByEmail(email) {
  if (!confirm('Remove this user?')) return;
  saveUsers(getUsers().filter(function (u) { return String(u.email) !== String(email); }));
  renderUsers();
  renderEmployers();
  loadOverview();
}

/* ============================================================
   Reports
   ============================================================ */
function renderReports() {
  var c = document.getElementById('reportsList');
  if (!c) return;
  var reports = getReports();
  if (reports.length === 0) { c.innerHTML = '<p class="empty">No job reports.</p>'; return; }
  c.innerHTML = reports.map(function (r) {
    return '<div class="job">' +
      '<h3>🚩 ' + esc(r.jobTitle || r.jobId) + '</h3>' +
      '<p><b>' + esc(r.company) + '</b></p>' +
      '<p>Reason: ' + esc(r.reason) + (r.detail ? ' — ' + esc(r.detail) : '') + '</p>' +
      '<p>Reported by: ' + esc(r.by) + '</p>' +
      '<p>Status: <span class="status">' + esc(r.status || 'Open') + '</span></p>' +
      '<div class="manage-row">' +
      (r.status !== 'Resolved' ? '<button class="btn-approve" onclick="resolveReport(\'' + r.id + '\')">Mark Resolved</button>' : '') +
      '<button class="delete-btn" onclick="deleteReport(\'' + r.id + '\')">Dismiss</button></div>' +
      '</div>';
  }).join('');
}

function resolveReport(id) {
  var reports = getReports();
  var r = reports.find(function (x) { return String(x.id) === String(id); });
  if (r) { r.status = 'Resolved'; saveReports(reports); alert('Report marked as resolved.'); }
  renderReports();
  loadOverview();
}
function deleteReport(id) {
  saveReports(getReports().filter(function (r) { return String(r.id) !== String(id); }));
  renderReports();
  loadOverview();
}

/* ============================================================
   Feedback
   ============================================================ */
function renderFeedback() {
  var c = document.getElementById('feedbackList');
  if (!c) return;
  var fb = getFeedback();
  if (fb.length === 0) { c.innerHTML = '<p class="empty">No feedback yet.</p>'; return; }
  c.innerHTML = fb.map(function (f) {
    var stars = (f.rating && f.rating > 0) ? '★'.repeat(f.rating) + '☆'.repeat(5 - f.rating) : '';
    return '<div class="job">' +
      '<h3>💬 ' + esc(f.subject || f.type) + ' ' + stars + '</h3>' +
      '<p>' + esc(f.message || '') + '</p>' +
      '<p>Type: ' + esc(f.type) + ' • By: ' + esc(f.by) + '</p>' +
      '<p>Status: <span class="status">' + esc(f.status || 'Open') + '</span></p>' +
      '<div class="manage-row">' +
      (f.status !== 'Resolved' ? '<button class="btn-approve" onclick="resolveFeedback(\'' + f.id + '\')">Mark Resolved</button>' : '') +
      '<button class="delete-btn" onclick="deleteFeedback(\'' + f.id + '\')">Delete</button></div>' +
      '</div>';
  }).join('');
}

function resolveFeedback(id) {
  var fb = getFeedback();
  var f = fb.find(function (x) { return String(x.id) === String(id); });
  if (f) { f.status = 'Resolved'; saveFeedback(fb); alert('Feedback marked as resolved.'); }
  renderFeedback();
}
function deleteFeedback(id) {
  saveFeedback(getFeedback().filter(function (f) { return String(f.id) !== String(id); }));
  renderFeedback();
}

/* ============================================================
   Content Management (Announcements & FAQs) — Auto-Save
   Two-layer single-admin autosave:
     Layer 1 (local):  localStorage draft — instant crash recovery
     Layer 2 (server): debounced persist via data layer (~1.5s)
   ============================================================ */
var CONTENT_DRAFT_ANN = 'admin_announcement_draft';
var CONTENT_DRAFT_FAQ = 'admin_faq_draft';
var contentDebounceTimer = null;
var contentUnsaved = false;

/* Update the visual save-status indicator. */
function updateContentSaveStatus(msg, cls) {
  var el = document.getElementById('content-save-status');
  if (!el) return;
  el.textContent = msg;
  el.className = 'autosave-status' + (cls ? ' ' + cls : '');
}

/* Read the current announcement form values as a draft object. */
function readAnnouncementForm() {
  return {
    title: document.getElementById('annTitle').value,
    body: document.getElementById('annBody').value
  };
}
function readFAQForm() {
  return {
    q: document.getElementById('faqQ').value,
    a: document.getElementById('faqA').value
  };
}

/* Layer 2: debounced "server" save. Persists via the data layer
   (which writes to localStorage and syncs to IndexedDB). */
function saveAnnouncementDraftToServer() {
  var draft = readAnnouncementForm();
  var hasContent = draft.title.trim() || draft.body.trim();
  if (!hasContent) { updateContentSaveStatus('All changes saved'); contentUnsaved = false; return; }
  try {
    // Persist draft into the announcements store so it survives reload,
    // mirroring the "server" push for a single admin.
    var list = getAnnouncements();
    var existing = list.find(function (a) { return String(a.id) === 'draft-announcement'; });
    if (existing) {
      existing.title = draft.title;
      existing.body = draft.body;
    } else {
      list.push({ id: 'draft-announcement', title: draft.title, body: draft.body, time: new Date().toISOString(), draft: true });
    }
    saveAnnouncements(list);
    updateContentSaveStatus('All changes saved to server ✓');
    contentUnsaved = false;
  } catch (e) {
    updateContentSaveStatus('Offline. Saved locally.', 'offline');
  }
}

function saveFAQDraftToServer() {
  var draft = readFAQForm();
  var hasContent = draft.q.trim() || draft.a.trim();
  if (!hasContent) { updateContentSaveStatus('All changes saved'); contentUnsaved = false; return; }
  try {
    var list = getFAQs();
    var existing = list.find(function (f) { return String(f.id) === 'draft-faq'; });
    if (existing) {
      existing.q = draft.q;
      existing.a = draft.a;
    } else {
      list.push({ id: 'draft-faq', q: draft.q, a: draft.a, draft: true });
    }
    saveFAQs(list);
    updateContentSaveStatus('All changes saved to server ✓');
    contentUnsaved = false;
  } catch (e) {
    updateContentSaveStatus('Offline. Saved locally.', 'offline');
  }
}

/* Wire up autosave on the content form inputs. */
function initContentAutosave() {
  var ann = [document.getElementById('annTitle'), document.getElementById('annBody')];
  var faq = [document.getElementById('faqQ'), document.getElementById('faqA')];

  function onInput() {
    contentUnsaved = true;
    updateContentSaveStatus('Saving draft…', 'saving');
    // Layer 1: save to localStorage instantly.
    localStorage.setItem(CONTENT_DRAFT_ANN, JSON.stringify(readAnnouncementForm()));
    localStorage.setItem(CONTENT_DRAFT_FAQ, JSON.stringify(readFAQForm()));
    // Layer 2: debounce the server push.
    clearTimeout(contentDebounceTimer);
    contentDebounceTimer = setTimeout(function () {
      saveAnnouncementDraftToServer();
      saveFAQDraftToServer();
    }, 1500);
  }

  (ann.concat(faq)).forEach(function (el) {
    if (el) el.addEventListener('input', onInput);
  });
}

/* Load any unsaved local drafts into the form on page load. */
function loadContentDrafts() {
  var loaded = false;
  try {
    var annDraft = JSON.parse(localStorage.getItem(CONTENT_DRAFT_ANN) || 'null');
    if (annDraft) {
      document.getElementById('annTitle').value = annDraft.title || '';
      document.getElementById('annBody').value = annDraft.body || '';
      loaded = true;
    }
    var faqDraft = JSON.parse(localStorage.getItem(CONTENT_DRAFT_FAQ) || 'null');
    if (faqDraft) {
      document.getElementById('faqQ').value = faqDraft.q || '';
      document.getElementById('faqA').value = faqDraft.a || '';
      loaded = true;
    }
  } catch (e) { /* ignore */ }
  if (loaded) {
    updateContentSaveStatus('Loaded unsaved draft from local storage', 'loaded');
  }
}

/* Publish reset: clear the local draft after a successful publish. */
function clearAnnouncementDraft() {
  localStorage.removeItem(CONTENT_DRAFT_ANN);
  // Remove the draft placeholder from the store.
  saveAnnouncements(getAnnouncements().filter(function (a) { return String(a.id) !== 'draft-announcement'; }));
}
function clearFAQDraft() {
  localStorage.removeItem(CONTENT_DRAFT_FAQ);
  saveFAQs(getFAQs().filter(function (f) { return String(f.id) !== 'draft-faq'; }));
}

function addAnnouncementAdmin() {
  var t = document.getElementById('annTitle').value.trim();
  var b = document.getElementById('annBody').value.trim();
  if (!t || !b) { alert('Please fill both title and body.'); return; }
  addAnnouncement(t, b);
  clearAnnouncementDraft();
  document.getElementById('annTitle').value = '';
  document.getElementById('annBody').value = '';
  contentUnsaved = false;
  updateContentSaveStatus('Announcement published ✓');
  renderAnnouncements();
  alert('Announcement published.');
}
function renderAnnouncements() {
  var c = document.getElementById('announcements');
  if (!c) return;
  var list = getAnnouncements().filter(function (a) { return !a.draft; });
  if (list.length === 0) { c.innerHTML = '<p class="empty">No announcements.</p>'; return; }
  c.innerHTML = list.map(function (a) {
    return '<div class="job"><h3>📣 ' + esc(a.title) + '</h3>' +
      '<p>' + esc(a.body) + '</p>' +
      '<p style="color:#888;font-size:.8rem;">' + new Date(a.time).toLocaleString() + '</p>' +
      '<button class="delete-btn" onclick="deleteAnnouncement(\'' + a.id + '\')">Delete</button></div>';
  }).join('');
}
function deleteAnnouncement(id) {
  saveAnnouncements(getAnnouncements().filter(function (a) { return String(a.id) !== String(id); }));
  renderAnnouncements();
}

function addFAQAdmin() {
  var q = document.getElementById('faqQ').value.trim();
  var a = document.getElementById('faqA').value.trim();
  if (!q || !a) { alert('Please fill both question and answer.'); return; }
  addFAQ(q, a);
  clearFAQDraft();
  document.getElementById('faqQ').value = '';
  document.getElementById('faqA').value = '';
  contentUnsaved = false;
  updateContentSaveStatus('FAQ published ✓');
  renderFAQs();
  alert('FAQ published.');
}
function renderFAQs() {
  var c = document.getElementById('faqs');
  if (!c) return;
  var list = getFAQs().filter(function (f) { return !f.draft; });
  if (list.length === 0) { c.innerHTML = '<p class="empty">No FAQs.</p>'; return; }
  c.innerHTML = list.map(function (f) {
    return '<div class="job"><h3>❓ ' + esc(f.q) + '</h3>' +
      '<p>' + esc(f.a) + '</p>' +
      '<button class="delete-btn" onclick="deleteFAQ(\'' + f.id + '\')">Delete</button></div>';
  }).join('');
}
function deleteFAQ(id) {
  saveFAQs(getFAQs().filter(function (f) { return String(f.id) !== String(id); }));
  renderFAQs();
}

/* ============================================================
   View user data modal
   ============================================================ */
function getProfileFor(email) {
  try {
    var p = JSON.parse(localStorage.getItem('profile') || 'null');
    return p && p.email === email ? p : null;
  } catch (e) { return null; }
}

function viewUserData(email) {
  var u = getUsers().find(function (x) { return String(x.email) === String(email); });
  if (!u) { alert('User not found.'); return; }
  var profile = getProfileFor(u.email);
  var apps = getApplications().filter(function (a) {
    return String(a.applicantEmail || a.applicant || '').toLowerCase() === String(u.email).toLowerCase();
  });
  var saved = getSavedJobs().filter(function (j) {
    return String(j.userEmail || j.savedBy || '').toLowerCase() === String(u.email).toLowerCase();
  });
  var html = '<div class="user-section"><h4>Account</h4><table class="user-info-table">' +
    '<tr><td>Name</td><td>' + esc(u.name) + '</td></tr>' +
    '<tr><td>Email</td><td>' + esc(u.email) + '</td></tr>' +
    '<tr><td>Role</td><td>' + esc(u.role || 'seeker') + '</td></tr>' +
    '<tr><td>Created</td><td>' + (u.created ? new Date(u.created).toLocaleString() : '—') + '</td></tr>' +
    '</table></div>';
  html += '<div class="user-section"><h4>Profile / Skills</h4>' +
    (profile ? '<table class="user-info-table"><tr><td>Skills</td><td>' + esc(profile.skills || 'Not provided') + '</td></tr></table>' : '<p class="empty">No profile details.</p>') + '</div>';
  html += '<div class="user-section"><h4>Applications (' + apps.length + ')</h4>' +
    (apps.length === 0 ? '<p class="empty">No applications.</p>' : '<ul class="user-list">' + apps.map(function (a) {
      return '<li><b>' + esc(a.title) + '</b> — ' + esc(a.company) + ' <span class="status">' + esc(a.status || 'Applied') + '</span></li>';
    }).join('') + '</ul>') + '</div>';
  html += '<div class="user-section"><h4>Saved Jobs (' + saved.length + ')</h4>' +
    (saved.length === 0 ? '<p class="empty">No saved jobs.</p>' : '<ul class="user-list">' + saved.map(function (j) {
      return '<li><b>' + esc(j.title) + '</b> — ' + esc(j.company) + '</li>';
    }).join('') + '</ul>') + '</div>';
  document.getElementById('userModalBody').innerHTML = html;
  var modal = document.getElementById('userModal');
  if (modal) modal.classList.add('open');
}
function closeUserModal() {
  var modal = document.getElementById('userModal');
  if (modal) modal.classList.remove('open');
}

/* ============================================================
   BeforeUnload — warn if there are unsaved pending drafts.
   ============================================================ */
window.addEventListener('beforeunload', function (e) {
  if (contentUnsaved) {
    // Ensure the latest keystrokes are captured locally before leaving.
    try {
      localStorage.setItem(CONTENT_DRAFT_ANN, JSON.stringify(readAnnouncementForm()));
      localStorage.setItem(CONTENT_DRAFT_FAQ, JSON.stringify(readFAQForm()));
    } catch (err) { /* ignore */ }
    e.preventDefault();
    e.returnValue = '';
  }
});

/* ============================================================
   Guards & init
   ============================================================ */
function requireAdmin() {
  var user = getCurrentUser();
  if (!isLoggedIn() || !user) { alert('Please login as admin.'); location.href = 'login.html'; return false; }
  if (user.role !== 'admin') { alert('Admin access only.'); location.href = 'index.html'; return false; }
  return true;
}

document.addEventListener('DOMContentLoaded', function () {
  if (!requireAdmin()) return;
  loadOverview();
  renderJobs();
  renderUsers();
  renderEmployers();
  renderReports();
  renderFeedback();
  renderAnnouncements();
  renderFAQs();
  // Auto-save wiring for the Content Management forms.
  loadContentDrafts();
  initContentAutosave();
});
