function loadProfile() {
  const user = getCurrentUser();
  if (!user) {
    location.href = 'login.html';
    return;
  }
  const profile = JSON.parse(localStorage.getItem('profile') || '{}');
  const source = Object.keys(profile).length ? profile : user;

  setVal('name', source.name || '');
  setVal('email', source.email || '');
  setVal('mobile', source.mobile || '');
  setVal('state', source.state || '');
  setVal('country', source.country || 'India');
  setVal('city', source.city || '');
  setVal('dob', source.dob || '');
  setVal('gender', source.gender || 'male');
  setVal('aadhaar', source.aadhaar || '');
  setVal('skills', profile.skills || '');

  // Education
  const edu = profile.education || {};
  setVal('eduQualification', edu.qualification || '');
  setVal('eduCollege', edu.college || '');
  setVal('eduYear', edu.graduationYear || '');
  setVal('eduMajor', edu.major || '');

  // Work
  const work = profile.work || {};
  setVal('workCompany', work.company || '');
  setVal('workRole', work.role || '');
  setVal('workDuration', work.duration || '');
  setVal('workResponsibilities', work.responsibilities || '');

  // Photo & resume
  if (source.photo) showAvatar(source.photo);
  if (source.resume) setVal('resume', source.resume);

  renderCompleteness();
  renderVerifyBadges(user, profile);
  renderSavedJobs();
  renderApplications();
}

function setVal(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = val || '';
}

function getVal(id) {
  const el = document.getElementById(id);
  return el ? el.value : '';
}

function showAvatar(dataUrl) {
  const c = document.getElementById('avatarPreview');
  if (!c) return;
  c.innerHTML = '<img src="' + dataUrl + '" alt="Profile photo">';
}

function previewPhoto(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function (e) { showAvatar(e.target.result); };
  reader.readAsDataURL(file);
}

/* ---- Profile completion ---- */
function renderCompleteness() {
  const p = getUserProfile();
  const checks = [
    !!p.name, !!p.email, !!p.mobile, !!p.city, !!p.state,
    !!p.skills, !!p.resume,
    !!(p.education && p.education.qualification),
    !!(p.work && p.work.company)
  ];
  const done = checks.filter(function (c) { return c; }).length;
  const pct = Math.round((done / checks.length) * 100);
  const bar = document.getElementById('completionBar');
  const label = document.getElementById('completionLabel');
  const hint = document.getElementById('completionHint');
  if (bar) bar.style.width = pct + '%';
  if (label) label.textContent = 'Profile is ' + pct + '% complete';
  if (hint) {
    const missing = [];
    if (!p.name) missing.push('Name');
    if (!p.mobile) missing.push('Mobile');
    if (!p.city) missing.push('City');
    if (!p.skills) missing.push('Skills');
    if (!p.resume) missing.push('Resume');
    if (!(p.education && p.education.qualification)) missing.push('Education');
    if (!(p.work && p.work.company)) missing.push('Work experience');
    hint.textContent = missing.length ? 'Missing: ' + missing.join(', ') : '✅ Great! Your profile is complete.';
  }
}

/* ---- Verify badges ---- */
function renderVerifyBadges(user, profile) {
  const emailBadge = document.getElementById('emailVerifyBadge');
  const displayName = document.getElementById('displayName');
  const displayEmail = document.getElementById('displayEmail');
  if (displayName) displayName.textContent = user.name || 'User';
  if (displayEmail) displayEmail.textContent = user.email || '';
  if (emailBadge) {
    if (user.verified) {
      emailBadge.textContent = '✅ Verified email';
      emailBadge.className = 'verify-badge verified';
    } else {
      emailBadge.innerHTML = '⚠️ Unverified email — <a href="verify-email.html">Verify now</a>';
      emailBadge.className = 'verify-badge pending';
    }
  }

  // Aadhaar status
  const aadhaarStatus = document.getElementById('aadhaarStatus');
  if (aadhaarStatus) {
    const verified = profile.aadhaarVerified || (user.aadhaar && user.aadhaarVerified);
    if (verified) {
      aadhaarStatus.textContent = '✅ Aadhaar verified';
      aadhaarStatus.className = 'aadhaar-status green';
    } else if (profile.aadhaar) {
      aadhaarStatus.textContent = '⏳ Aadhaar not yet verified. Click "Verify ID".';
      aadhaarStatus.className = 'aadhaar-status';
    } else {
      aadhaarStatus.textContent = 'Add your 12-digit Aadhaar to verify identity.';
      aadhaarStatus.className = 'aadhaar-status';
    }
  }
}

/* ---- Aadhaar verification (simulated) ---- */
function verifyAadhaar() {
  const aadhaar = getVal('aadhaar').trim();
  if (!/^\d{12}$/.test(aadhaar)) {
    alert('Aadhaar number must be exactly 12 digits.');
    return;
  }
  const user = getCurrentUser();
  if (!user) { alert('Please login first.'); return; }
  const profile = JSON.parse(localStorage.getItem('profile') || '{}');
  profile.aadhaar = aadhaar;
  profile.aadhaarVerified = true;
  localStorage.setItem('profile', JSON.stringify(profile));
  // update user record
  const users = getUsers();
  const u = users.find(function (x) { return String(x.email).toLowerCase() === String(user.email).toLowerCase(); });
  if (u) { u.aadhaarVerified = true; u.aadhaar = aadhaar; saveUsers(users); }
  addNotification(user.email, 'Identity Verified', 'Your Aadhaar has been verified successfully.', 'success');
  if (window.DB) window.DB.logActivity({ email: user.email, type: 'security', detail: 'Aadhaar verified' });
  renderVerifyBadges(user, profile);
  alert('Aadhaar verified successfully!');
}

/* ---- Change mobile with verification (simulated) ---- */
function verifyMobileChange() {
  const mobile = getVal('mobile').trim();
  if (!/^[6-9]\d{9}$/.test(mobile)) { alert('Enter a valid 10-digit Indian mobile number.'); return; }
  const user = getCurrentUser();
  if (!user) { alert('Please login first.'); return; }
  const otp = sendOTP('+91' + mobile, 'mobile');
  showSimConsole('📱 Demo: SMS OTP to +91' + mobile + ' is <b>' + otp + '</b>');
  const entered = prompt('Simulated SMS OTP sent to +91' + mobile + '. Enter the OTP (shown in console):');
  if (entered === null) return;
  const v = verifyOTP('+91' + mobile, entered.trim(), 'mobile');
  if (!v.ok) { alert(v.msg); return; }
  const profile = JSON.parse(localStorage.getItem('profile') || '{}');
  profile.mobile = mobile;
  localStorage.setItem('profile', JSON.stringify(profile));
  const users = getUsers();
  const u = users.find(function (x) { return String(x.email).toLowerCase() === String(user.email).toLowerCase(); });
  if (u) { u.mobile = mobile; saveUsers(users); }
  addNotification(user.email, 'Mobile Updated', 'Your mobile number was updated to +91' + mobile + '.', 'success');
  const st = document.getElementById('mobileStatus');
  if (st) { st.textContent = '✅ Mobile updated & verified'; st.className = 'aadhaar-status green'; }
  renderCompleteness();
  alert('Mobile number updated and verified!');
}

/* ---- Change email with verification (simulated) ---- */
function verifyEmailChange() {
  const email = getVal('email').trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { alert('Enter a valid email address.'); return; }
  const user = getCurrentUser();
  if (!user) { alert('Please login first.'); return; }
  const otp = sendOTP(email, 'emailchange');
  showSimConsole('📧 Demo: OTP to ' + email + ' is <b>' + otp + '</b>');
  const entered = prompt('Simulated OTP sent to ' + email + '. Enter the OTP (shown in console):');
  if (entered === null) return;
  const v = verifyOTP(email, entered.trim(), 'emailchange');
  if (!v.ok) { alert(v.msg); return; }
  const profile = JSON.parse(localStorage.getItem('profile') || '{}');
  profile.email = email;
  profile.verified = true;
  localStorage.setItem('profile', JSON.stringify(profile));
  const users = getUsers();
  const u = users.find(function (x) { return String(x.email).toLowerCase() === String(user.email).toLowerCase(); });
  if (u) { u.email = email; u.verified = true; saveUsers(users); }
  // update current session
  const n = getCurrentUser();
  n.email = email; n.verified = true;
  localStorage.setItem('currentUser', JSON.stringify(n));
  addNotification(email, 'Email Verified', 'Your email ' + email + ' has been verified.', 'success');
  const st = document.getElementById('emailStatus');
  if (st) { st.textContent = '✅ Email updated & verified'; st.className = 'aadhaar-status green'; }
  renderVerifyBadges(n, profile);
  alert('Email updated and verified successfully!');
}

/* ---- Save profile ---- */
function saveProfile() {
  const user = getCurrentUser();
  if (!user) { alert('Please login first.'); return; }
  const existing = JSON.parse(localStorage.getItem('profile') || '{}');
  const profile = {
    name: getVal('name'),
    email: getVal('email'),
    mobile: getVal('mobile'),
    state: getVal('state'),
    country: getVal('country') || 'India',
    city: getVal('city'),
    dob: getVal('dob'),
    gender: getVal('gender'),
    aadhaar: getVal('aadhaar'),
    skills: getVal('skills'),
    aadhaarVerified: existing.aadhaarVerified || false,
    education: {
      qualification: getVal('eduQualification'),
      college: getVal('eduCollege'),
      graduationYear: getVal('eduYear'),
      major: getVal('eduMajor')
    },
    work: {
      company: getVal('workCompany'),
      role: getVal('workRole'),
      duration: getVal('workDuration'),
      responsibilities: getVal('workResponsibilities')
    }
  };

  // Photo & resume from file inputs
  const photoInput = document.getElementById('photo');
  const resumeInput = document.getElementById('resume');
  const photoPromise = (photoInput && photoInput.files && photoInput.files[0])
    ? readFileAsDataURL(photoInput.files[0]) : Promise.resolve(existing.photo || '');
  const resumePromise = (resumeInput && resumeInput.files && resumeInput.files[0])
    ? readFileAsDataURL(resumeInput.files[0]) : Promise.resolve(existing.resume || '');

  Promise.all([photoPromise, resumePromise]).then(function (results) {
    profile.photo = results[0];
    profile.resume = results[1];
    localStorage.setItem('profile', JSON.stringify(profile));

    // Sync basic info into user record
    const users = getUsers();
    const u = users.find(function (x) { return String(x.email).toLowerCase() === String(user.email).toLowerCase(); });
    if (u) {
      u.name = profile.name; u.mobile = profile.mobile; u.city = profile.city;
      u.state = profile.state; u.photo = profile.photo; u.resume = profile.resume;
      saveUsers(users);
    }
    const cur = getCurrentUser();
    if (cur) { cur.name = profile.name; cur.city = profile.city; localStorage.setItem('currentUser', JSON.stringify(cur)); }

    if (window.DB) {
      window.DB.syncCollection('profile');
      window.DB.syncCollection('users');
      window.DB.logActivity({ email: profile.email || user.email, type: 'profile', detail: 'Profile updated' });
    }
    renderCompleteness();
    renderVerifyBadges(getCurrentUser() || user, profile);
    alert('Profile saved successfully!');
  });
}

function readFileAsDataURL(file) {
  return new Promise(function (resolve, reject) {
    const reader = new FileReader();
    reader.onload = function () { resolve(reader.result); };
    reader.onerror = function () { reject(reader.error); };
    reader.readAsDataURL(file);
  });
}

function showSimConsole(msg) {
  const el = document.getElementById('simConsole');
  if (!el) return;
  el.style.display = 'block';
  el.innerHTML += '<div>' + new Date().toLocaleTimeString() + ' — ' + msg + '</div>';
}

function logout() {
  logoutNav();
}

function renderSavedJobs() {
  const c = document.getElementById('savedJobs');
  if (!c) return;
  const jobs = getSavedJobs();
  if (jobs.length === 0) {
    c.innerHTML = '<p class="empty">No saved jobs yet. Browse <a href="jobs.html">jobs</a> and tap the "Save" button.</p>';
    return;
  }
  c.innerHTML = jobs.map(function (j) {
    return '<div class="job">' +
      '<h3>' + j.title + '</h3>' +
      '<p><b>' + j.company + '</b></p>' +
      '<p>' + j.location + ' • ' + j.salary + '</p>' +
      '<button onclick="removeSavedJob(\'' + j.id + '\')">Remove</button>' +
      '</div>';
  }).join('');
}

function removeSavedJob(id) {
  const jobs = getSavedJobs().filter(function (j) { return String(j.id) !== String(id); });
  saveSavedJobs(jobs);
  renderSavedJobs();
}

function tr(key) {
  return (window.i18n && window.i18n.t) ? window.i18n.t(key) : key;
}

function renderApplications() {
  const c = document.getElementById('applications');
  if (!c) return;
  const apps = getApplications();
  if (apps.length === 0) {
    c.innerHTML = '<p class="empty">No applications yet. Apply to a job to track it here.</p>';
    return;
  }
  c.innerHTML = apps.map(function (a) {
    var rejectionHtml = '';
    if (a.status === 'Rejected' && a.rejection) {
      rejectionHtml =
        '<div class="rejection-box">' +
          '<p class="rejection-title">📧 ' + tr('reject.notification') + '</p>' +
          '<p><b>' + tr('reject.reasonLabel') + ':</b> ' + a.rejection.reason + '</p>' +
          (a.rejection.missing ? '<p><b>' + tr('reject.whatMissing') + ':</b> ' + a.rejection.missing + '</p>' : '') +
          (a.rejection.suggestions ? '<p><b>' + tr('reject.howImprove') + ':</b> ' + a.rejection.suggestions + '</p>' : '') +
          '<p class="rejection-meta">' + tr('reject.status') + ' by ' + (a.rejection.by || tr('reject.title')) + ' on ' +
            (a.rejection.date ? new Date(a.rejection.date).toLocaleDateString() : 'Recently') + '</p>' +
        '</div>';
    }
    var appIdHtml = a.applicationId ? '<p>App ID: <span class="status">' + a.applicationId + '</span></p>' : '';
    return '<div class="job' + (a.status === 'Rejected' ? ' rejected-job' : '') + '">' +
      '<h3>' + a.title + '</h3>' +
      '<p><b>' + a.company + '</b></p>' +
      appIdHtml +
      '<p>Applied on: ' + (a.date || 'Recently') + '</p>' +
      '<p>Status: <span class="status' + (a.status === 'Rejected' ? ' status-rejected' : '') + '">' + (a.status === 'Rejected' ? tr('reject.status') : (a.status || 'Applied')) + '</span></p>' +
      rejectionHtml +
      '</div>';
  }).join('');
}

/* ============================================================
   In-app rejection notification popup
   ============================================================ */
function showRejectionNotification() {
  var unseen = getUnseenRejections();
  if (unseen.length === 0) return;
  var app = unseen[0];
  var container = document.getElementById('rejectionToast');
  if (!container) return;
  var rejection = app.rejection || {};
  container.innerHTML =
    '<div class="rejection-toast">' +
      '<div class="rejection-toast-head">' +
        '<span>📧 ' + tr('reject.notification') + '</span>' +
        '<button class="modal-close" onclick="dismissRejectionNotification()" aria-label="' + tr('reject.dismiss') + '">&times;</button>' +
      '</div>' +
      '<p class="rejection-toast-title">' + app.title + ' — ' + app.company + '</p>' +
      '<p><b>' + tr('reject.reasonLabel') + ':</b> ' + rejection.reason + '</p>' +
      (rejection.missing ? '<p><b>' + tr('reject.whatMissing') + ':</b> ' + rejection.missing + '</p>' : '') +
      (rejection.suggestions ? '<p><b>' + tr('reject.howImprove') + ':</b> ' + rejection.suggestions + '</p>' : '') +
      '<button class="btn-secondary" onclick="dismissRejectionNotification()">' + tr('reject.dismiss') + '</button>' +
    '</div>';
  container.style.display = 'block';
}

function dismissRejectionNotification() {
  var container = document.getElementById('rejectionToast');
  if (container) container.style.display = 'none';
  var unseen = getUnseenRejections();
  unseen.forEach(function (a) { markRejectionSeen(a.id); });
}

document.addEventListener('DOMContentLoaded', function () {
  loadProfile();
  showRejectionNotification();
});
