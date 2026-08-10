/* ============================================================
   Udyog Saarthi - Employer Dashboard (Phase 5)
   Company profile, verification, bulk posting, applicant
   management (shortlist / interview / offer / reject), analytics
   ============================================================ */
function tr(key) {
  return (window.i18n && window.i18n.t) ? window.i18n.t(key) : key;
}

/* ============================================================
   Analytics
   ============================================================ */
function renderAnalytics() {
  var jobs = getJobs();
  var apps = getApplications();
  var s = jobs.filter(function (j) { return String(j.status) === 'shortlisted'; }).length;
  // applicant statuses
  var shortlisted = apps.filter(function (a) { return a.status === 'Review' || a.status === 'Shortlisted'; }).length;
  var interviews = apps.filter(function (a) { return a.status === 'Interview' && a.interview; }).length;
  var offers = apps.filter(function (a) { return a.status === 'Offer' && a.offer; }).length;
  var set = function (id, v) { var el = document.getElementById(id); if (el) el.textContent = v; };
  set('eTotalJobs', jobs.length);
  set('eTotalApps', apps.length);
  set('eShortlisted', shortlisted);
  set('eInterviews', interviews);
  set('eOffers', offers);
}

/* ============================================================
   Company Profile & Verification
   ============================================================ */
function getCurrentEmployerEmail() {
  var u = getCurrentUser();
  return u ? u.email : '';
}

function loadCompanyProfile() {
  var e = getCurrentEmployerEmail();
  var p = getEmployerProfile(e);
  var set = function (id, v) { var el = document.getElementById(id); if (el) el.value = v || ''; };
  if (p) {
    set('coName', p.name);
    set('coIndustry', p.industry);
    set('coSize', p.size);
    set('coLocation', p.location);
    set('coWebsite', p.website);
    set('coAbout', p.about);
  } else {
    // autofill from user name if present
    var u = getCurrentUser();
    if (u) set('coName', u.name);
  }
}

function saveCompanyProfile() {
  var e = getCurrentEmployerEmail();
  var data = {
    name: document.getElementById('coName').value.trim(),
    industry: document.getElementById('coIndustry').value.trim(),
    size: document.getElementById('coSize').value,
    location: document.getElementById('coLocation').value.trim(),
    website: document.getElementById('coWebsite').value.trim(),
    about: document.getElementById('coAbout').value.trim()
  };
  if (!data.name) { alert('Please enter your company name.'); return; }
  saveEmployerProfile(e, data);
  var status = document.getElementById('coStatus');
  if (status) { status.textContent = '✓ Saved'; setTimeout(function () { status.textContent = ''; }, 2000); }
  if (window.DB) window.DB.logActivity({ email: e, type: 'profile', detail: 'Updated company profile' });
}

function verifyEmployerAccount() {
  var e = getCurrentEmployerEmail();
  verifyEmployer(e);
  var banner = document.getElementById('verifyBanner');
  if (banner) banner.style.display = 'none';
  addNotification(e, 'Employer Verified 🎉', 'Your employer account is now verified. You can post jobs with the verified badge.', 'success');
  alert('Your employer account has been verified (simulated).');
}

function renderVerifyBanner() {
  var e = getCurrentEmployerEmail();
  var p = getEmployerProfile(e);
  var banner = document.getElementById('verifyBanner');
  if (!banner) return;
  if (!p || !p.verified) banner.style.display = 'block';
  else banner.style.display = 'none';
}

/* ============================================================
   Job posting (single + bulk)
   ============================================================ */
function addJob() {
  var title = document.getElementById('title');
  var company = document.getElementById('company');
  var location = document.getElementById('location');
  var salary = document.getElementById('salary');
  var type = document.getElementById('type');
  var category = document.getElementById('category');
  var description = document.getElementById('description');

  if (!title.value.trim() || !company.value.trim()) {
    alert('Please fill in the required fields (Title and Company).');
    return;
  }

  var job = {
    id: 'job-' + Date.now(),
    title: title.value.trim(),
    company: company.value.trim(),
    location: location.value.trim(),
    salary: salary.value.trim(),
    type: type.value || 'Full-time',
    category: category.value || 'General',
    description: description.value.trim(),
    status: 'approved',
    postedBy: getCurrentEmployerEmail(),
    postedAt: new Date().toISOString()
  };

  var jobs = getJobs();
  jobs.push(job);
  saveJobs(jobs);
  if (window.DB) window.DB.logActivity({ email: getCurrentEmployerEmail(), type: 'post', detail: 'Posted job: ' + job.title + ' at ' + job.company });

  [title, company, location, salary, description].forEach(function (e) { e.value = ''; });
  alert('Job posted successfully!');
  renderJobs();
  renderAnalytics();
}

function deleteJob(id) {
  if (!confirm('Delete this job?')) return;
  var jobs = getJobs().filter(function (j) { return String(j.id) !== String(id); });
  saveJobs(jobs);
  renderJobs();
  renderAnalytics();
}

function bulkPostJobs() {
  var text = document.getElementById('bulkText').value.trim();
  if (!text) { alert('Please paste the jobs to bulk post.'); return; }
  var lines = text.split('\n').map(function (l) { return l.trim(); }).filter(Boolean);
  var items = lines.map(function (l) {
    var parts = l.split('|').map(function (p) { return p.trim(); });
    return {
      title: parts[0], company: parts[1], location: parts[2], salary: parts[3],
      type: parts[4], category: parts[5]
    };
  });
  var added = bulkAddJobs(items);
  var status = document.getElementById('bulkStatus');
  if (status) status.textContent = '✓ Added ' + added.length + ' jobs';
  document.getElementById('bulkText').value = '';
  renderJobs();
  renderAnalytics();
  if (window.DB) window.DB.logActivity({ email: getCurrentEmployerEmail(), type: 'bulkPost', detail: 'Bulk posted ' + added.length + ' jobs' });
}

/* ============================================================
   Posted jobs list
   ============================================================ */
function renderJobs() {
  var list = document.getElementById('jobList');
  if (!list) return;
  var jobs = getJobs();
  if (jobs.length === 0) {
    list.innerHTML = '<p class="empty">No jobs posted yet.</p>';
    return;
  }
  list.innerHTML = jobs.map(function (j) {
    var statusHtml = j.status === 'pending' ? '<span class="status" style="background:#fff3cd;color:#856404;">Pending Approval</span>' :
      j.status === 'rejected' ? '<span class="status status-rejected">Rejected</span>' :
      '<span class="status">Approved</span>';
    return '<div class="job">' +
      '<h3>' + j.title + ' ' + statusHtml + '</h3>' +
      '<p><b>Company:</b> ' + j.company + '</p>' +
      '<p><b>Location:</b> ' + j.location + '</p>' +
      '<p><b>Salary:</b> ' + j.salary + '</p>' +
      '<p><b>Type:</b> ' + (j.type || 'Full-time') + '</p>' +
      '<p><b>Category:</b> ' + (j.category || 'General') + '</p>' +
      '<button class="delete-btn" onclick="deleteJob(\'' + j.id + '\')">Delete</button>' +
      '</div>';
  }).join('');
}

/* ============================================================
   Application review & management (shortlist / interview / offer)
   ============================================================ */
function renderEmployerApplications() {
  var list = document.getElementById('appList');
  if (!list) return;
  var apps = getApplications();
  if (apps.length === 0) {
    list.innerHTML = '<p class="empty">No applications received yet.</p>';
    return;
  }
  list.innerHTML = apps.map(function (a) {
    var statusClass = a.status === 'Rejected' ? 'status-rejected' :
      a.status === 'Offer' ? 'status-offer' :
      a.status === 'Interview' ? 'status-interview' : '';
    var statusText = a.status || 'Submitted';
    if (a.status === 'Offer' && a.offer) statusText = 'Offer Sent';
    if (a.status === 'Interview' && a.interview) statusText = 'Interview Scheduled';
    var statusHtml = '<span class="status ' + statusClass + '">' + statusText + '</span>';

    var actions = '';
    actions += '<button class="view-btn" onclick="openAppDetails(\'' + a.id + '\')">View</button>';
    actions += ' <button class="btn-secondary" onclick="chatWithApplicant(\'' + a.id + '\')">💬 Chat</button>';
    if (a.status !== 'Rejected' && a.status !== 'Offer' && a.status !== 'Withdrawn' && a.status !== 'Interview') {
      actions += ' <button class="apply-btn" onclick="shortlistApp(\'' + a.id + '\')">Shortlist</button>';
    }
    if (a.status !== 'Rejected' && a.status !== 'Offer' && a.status !== 'Withdrawn' && a.status !== 'Interview') {
      actions += ' <button class="view-btn" onclick="openInterviewModal(\'' + a.id + '\')">🗓️ Interview</button>';
    }
    if (a.status === 'Interview' && a.status !== 'Offer' && a.status !== 'Rejected' && a.status !== 'Withdrawn') {
      actions += ' <button class="apply-btn" onclick="openOfferModal(\'' + a.id + '\')">🎉 Send Offer</button>';
    }
    if (a.status !== 'Rejected' && a.status !== 'Offer' && a.status !== 'Withdrawn') {
      actions += ' <button class="delete-btn" onclick="openRejectModal(\'' + a.id + '\')">Reject</button>';
    }

    var offerInfo = '';
    if (a.offer) {
      offerInfo = '<p>💼 Offer: ' + (a.offer.salary ? '₹' + a.offer.salary + ' LPA' : '') +
        (a.offer.joining ? ' • Joining ' + new Date(a.offer.joining).toLocaleDateString() : '') + '</p>';
    }
    if (a.interview) {
      offerInfo += '<p>🗓️ Interview: ' + new Date(a.interview.datetime).toLocaleString() +
        ' • ' + (a.interview.mode || '') + (a.interview.link ? ' • ' + a.interview.link : '') + '</p>';
    }
    var rejectionInfo = '';
    if (a.status === 'Rejected' && a.rejection) {
      rejectionInfo = '<p class="text-danger" style="color:#dc3545;"><b>Rejected:</b> ' + (a.rejection.reason || '') + '</p>';
    }

    return '<div class="job">' +
      '<h3>' + a.title + '</h3>' +
      '<p><b>' + a.company + '</b></p>' +
      '<p>Applicant: ' + a.applicant + '</p>' +
      (a.personal ? '<p>📞 ' + (a.personal.mobile || '—') + ' • ✉️ ' + (a.personal.email || '—') + '</p>' : '') +
      '<p>Status: ' + statusHtml + '</p>' +
      rejectionInfo + offerInfo +
      '<div class="btn-group">' + actions + '</div>' +
      '</div>';
  }).join('');
}

function chatWithApplicant(appId) {
  location.href = 'chat.html?app=' + appId;
}

function shortlistApp(id) {
  var ok = shortlistApplication(id);
  if (ok) {
    if (window.DB) window.DB.logActivity({ email: getCurrentEmployerEmail(), type: 'shortlist', detail: 'Shortlisted application ' + id });
    alert('Application shortlisted.');
  } else {
    alert('Could not shortlist this application.');
  }
  renderEmployerApplications();
  renderAnalytics();
}

/* ----- Interview scheduling ----- */
function openInterviewModal(id) {
  window._interviewAppId = id;
  var modal = document.getElementById('interviewModal');
  if (modal) modal.classList.add('open');
}

function closeInterviewModal() {
  var modal = document.getElementById('interviewModal');
  if (modal) modal.classList.remove('open');
}

function confirmInterview() {
  var id = window._interviewAppId;
  var datetime = document.getElementById('intDate').value;
  var mode = document.getElementById('intMode').value;
  var link = document.getElementById('intLink').value.trim();
  var notes = document.getElementById('intNotes').value.trim();
  if (!datetime || !mode) { alert('Please provide interview date and mode.'); return; }
  var interview = { datetime: datetime, mode: mode, link: link, notes: notes, scheduledBy: getCurrentEmployerEmail(), scheduledAt: new Date().toISOString() };
  var app = getApplications().find(function (a) { return String(a.id) === String(id); });
  var ok = updateApplicationStatus(id, 'Interview', { interview: interview, note: 'Interview scheduled', by: 'Employer' });
  if (ok && app) addNotification(app.personal && app.personal.email || (app.applicantEmail || ''), 'Interview Scheduled 🗓️', 'You have an interview for ' + app.title + ' at ' + app.company + ' on ' + new Date(datetime).toLocaleString(), 'interview');
  closeInterviewModal();
  document.getElementById('intDate').value = '';
  document.getElementById('intMode').value = '';
  document.getElementById('intLink').value = '';
  document.getElementById('intNotes').value = '';
  renderEmployerApplications();
  renderAnalytics();
}

/* ----- Offer letter ----- */
function openOfferModal(id) {
  window._offerAppId = id;
  var modal = document.getElementById('offerModal');
  if (modal) modal.classList.add('open');
}

function closeOfferModal() {
  var modal = document.getElementById('offerModal');
  if (modal) modal.classList.remove('open');
}

function confirmOffer() {
  var id = window._offerAppId;
  var salary = document.getElementById('offSalary').value.trim();
  var joining = document.getElementById('offJoining').value;
  var message = document.getElementById('offMessage').value.trim();
  if (!salary || !joining) { alert('Please provide salary and joining date.'); return; }
  var offer = { salary: salary, joining: joining, message: message || 'Congratulations! We are pleased to offer you this position.' };
  var app = getApplications().find(function (a) { return String(a.id) === String(id); });
  var ok = updateApplicationStatus(id, 'Offer', { offer: offer, note: 'Offer letter sent', by: 'Employer' });
  if (ok && app) addNotification(app.personal && app.personal.email || (app.applicantEmail || ''), 'Offer Letter 🎉', 'Congratulations! You have received an offer from ' + app.company + ' for ' + app.title, 'success');
  closeOfferModal();
  document.getElementById('offSalary').value = '';
  document.getElementById('offJoining').value = '';
  document.getElementById('offMessage').value = '';
  renderEmployerApplications();
  renderAnalytics();
}

/* ============================================================
   Application details modal (rich data)
   ============================================================ */
function openAppDetails(id) {
  var app = getApplications().find(function (a) { return String(a.id) === String(id); });
  if (!app) return;
  var c = document.getElementById('appDetailBody');
  if (!c) return;

  var html = '';
  if (app.personal) {
    html += '<h4>' + tr('apply.personal') + '</h4><div class="detail-grid">' +
      '<div><label>' + tr('apply.name') + '</label><p>' + (app.personal.name || '—') + '</p></div>' +
      '<div><label>' + tr('apply.mobile') + '</label><p>' + (app.personal.mobile || '—') + '</p></div>' +
      '<div><label>' + tr('apply.email') + '</label><p>' + (app.personal.email || '—') + '</p></div>' +
      '<div><label>' + tr('apply.location') + '</label><p>' + (app.personal.location || '—') + '</p></div>' +
      '</div>';
  }
  if (app.jobSpecific) {
    html += '<h4>' + tr('apply.jobSpecific') + '</h4><div class="detail-grid">' +
      '<div class="full"><label>' + tr('apply.interest') + '</label><p>' + (app.jobSpecific.interest || '—') + '</p></div>' +
      '<div><label>' + tr('apply.relevantSkills') + '</label><p>' + (app.jobSpecific.skills || '—') + '</p></div>' +
      '<div><label>' + tr('apply.experience') + '</label><p>' + (app.jobSpecific.experience || '—') + '</p></div>' +
      '<div><label>' + tr('apply.notice') + '</label><p>' + (app.jobSpecific.notice || '—') + '</p></div>' +
      '<div><label>' + tr('apply.expectedSalary') + '</label><p>' + (app.jobSpecific.expectedSalary || '—') + '</p></div>' +
      '<div><label>' + tr('apply.interviewLang') + '</label><p>' + (app.jobSpecific.interviewLang || '—') + '</p></div>' +
      '</div>';
  }
  if (app.education && (app.education.qualification || app.education.college)) {
    html += '<h4>' + tr('apply.education') + '</h4><div class="detail-grid">' +
      '<div><label>' + tr('apply.qualification') + '</label><p>' + (app.education.qualification || '—') + '</p></div>' +
      '<div><label>' + tr('apply.college') + '</label><p>' + (app.education.college || '—') + '</p></div>' +
      '<div><label>' + tr('apply.gradYear') + '</label><p>' + (app.education.graduationYear || '—') + '</p></div>' +
      '</div>';
  }
  if (app.work && (app.work.company || app.work.role)) {
    html += '<h4>' + tr('apply.work') + '</h4><div class="detail-grid">' +
      '<div><label>' + tr('apply.workCompany') + '</label><p>' + (app.work.company || '—') + '</p></div>' +
      '<div><label>' + tr('apply.workRole') + '</label><p>' + (app.work.role || '—') + '</p></div>' +
      '<div><label>' + tr('apply.workDuration') + '</label><p>' + (app.work.duration || '—') + '</p></div>' +
      '<div class="full"><label>' + tr('apply.workResp') + '</label><p>' + (app.work.responsibilities || '—') + '</p></div>' +
      '</div>';
  }
  if (app.documents && app.documents.portfolio) {
    html += '<h4>' + tr('apply.resume') + '</h4><div class="detail-grid">' +
      '<div class="full"><label>' + tr('apply.portfolio') + '</label><p><a href="' + app.documents.portfolio + '" target="_blank" rel="noopener">' + app.documents.portfolio + '</a></p></div>' +
      '</div>';
  }
  if (app.eligibility) {
    html += '<h4>' + tr('apply.eligibility') + '</h4><div class="detail-grid">' +
      '<div><label>' + tr('apply.legal') + '</label><p>' + (app.eligibility.legallyEligible || '—') + '</p></div>' +
      '<div><label>' + tr('apply.relocate') + '</label><p>' + (app.eligibility.relocate || '—') + '</p></div>' +
      '<div><label>' + tr('apply.reqExp') + '</label><p>' + (app.eligibility.requiredExperience || '—') + '</p></div>' +
      '<div><label>' + tr('apply.shift') + '</label><p>' + (app.eligibility.shiftWork || '—') + '</p></div>' +
      '<div><label>' + tr('apply.certNeed') + '</label><p>' + (app.eligibility.certifications || '—') + '</p></div>' +
      '</div>';
  }
  if (app.documents && app.documents.coverLetter) {
    html += '<h4>' + tr('apply.coverLetter') + '</h4><p class="detail-paragraph">' + app.documents.coverLetter + '</p>';
  }
  if (app.interview) {
    html += '<h4>🗓️ Interview</h4><div class="detail-grid">' +
      '<div><label>Date/Time</label><p>' + new Date(app.interview.datetime).toLocaleString() + '</p></div>' +
      '<div><label>Mode</label><p>' + (app.interview.mode || '—') + '</p></div>' +
      '<div class="full"><label>Location/Link</label><p>' + (app.interview.link || '—') + '</p></div>' +
      (app.interview.notes ? '<div class="full"><label>Notes</label><p>' + app.interview.notes + '</p></div>' : '') +
      '</div>';
  }
  if (app.offer) {
    html += '<h4>🎉 Offer Letter</h4><div class="detail-grid">' +
      '<div><label>Salary</label><p>₹' + (app.offer.salary || '—') + ' LPA</p></div>' +
      '<div><label>Joining</label><p>' + (app.offer.joining ? new Date(app.offer.joining).toLocaleDateString() : '—') + '</p></div>' +
      '<div class="full"><label>Message</label><p>' + (app.offer.message || '—') + '</p></div>' +
      '</div>';
  }

  c.innerHTML = html || '<p class="empty">' + tr('apply.noDetails') + '</p>';
  var modal = document.getElementById('appDetailModal');
  if (modal) modal.classList.add('open');
}

function closeAppDetails() {
  var modal = document.getElementById('appDetailModal');
  if (modal) modal.classList.remove('open');
}

/* ----- Reject modal ----- */
function openRejectModal(id) {
  var app = getApplications().find(function (a) { return String(a.id) === String(id); });
  if (!app) return;
  window._rejectAppId = id;
  var reasonSel = document.getElementById('rejectReason');
  if (reasonSel) {
    reasonSel.innerHTML = REJECTION_REASONS.map(function (r) {
      return '<option value="' + r.id + '">' + r.label + '</option>';
    }).join('');
    reasonSel.value = 'missing-degree';
  }
  updateRejectPreview();
  var modal = document.getElementById('rejectModal');
  if (modal) modal.classList.add('open');
}

function closeRejectModal() {
  var modal = document.getElementById('rejectModal');
  if (modal) modal.classList.remove('open');
}

function confirmReject() {
  var id = window._rejectAppId;
  var reason = document.getElementById('rejReason').value.trim();
  var suggestions = document.getElementById('rejSuggestions').value.trim();
  var missing = document.getElementById('rejMissing').value.trim();
  if (!reason) { alert(tr('reject.reasonReq')); return; }
  var by = (getCurrentUser() && getCurrentUser().name) || 'Employer';
  var ok = rejectApplication(id, { reason: reason, suggestions: suggestions, missing: missing, by: by });
  var app = getApplications().find(function (a) { return String(a.id) === String(id); });
  if (ok && app) addNotification(app.personal && app.personal.email || (app.applicantEmail || ''), 'Application Rejected', reason, 'error');
  alert(ok ? tr('reject.notify') : tr('reject.applied.notfound'));
  closeRejectModal();
  renderEmployerApplications();
  renderAnalytics();
}

/* ============================================================
   Guards & init
   ============================================================ */
function requireEmployer() {
  var user = getCurrentUser();
  if (!isLoggedIn() || !user) {
    alert('Please login as an employer.');
    location.href = 'login.html';
    return false;
  }
  if (user.role !== 'employer') {
    alert('This dashboard is for employers only.');
    location.href = 'index.html';
    return false;
  }
  return true;
}

document.addEventListener('DOMContentLoaded', function () {
  if (!requireEmployer()) return;
  loadCompanyProfile();
  renderVerifyBanner();
  renderAnalytics();
  renderJobs();
  renderEmployerApplications();
  var reasonSel = document.getElementById('rejectReason');
  if (reasonSel) reasonSel.addEventListener('change', updateRejectPreview);
});
