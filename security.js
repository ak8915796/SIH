/* ============================================================
   Udyog Saarthi - Security & Account Management (client-side)
   Covers: Forgot Password, Email Verification, OTP, Change
   Password, 2FA, Session Management.
   ============================================================ */

/* ---------- Forgot Password: send OTP ---------- */
function findUserByEmail(email) {
  const users = getUsers();
  const target = String(email || '').trim().toLowerCase();
  return users.find(function (u) {
    return String(u.email || '').trim().toLowerCase() === target;
  });
}

function sendResetOTP() {
  const email = (document.getElementById('email') ? document.getElementById('email').value : '').trim();
  if (!email) { alert('Please enter your email.'); return; }
  const user = findUserByEmail(email);
  if (!user) { alert('No account found with this email.'); return; }

  resetOtpPurpose = 'reset';
  const otp = sendOTP(email, 'reset');

  document.getElementById('step1').style.display = 'none';
  document.getElementById('step2').style.display = 'block';
  // Show OTP in the simulation console so the demo is usable.
  showSimConsole('📧 Demo: OTP for ' + email + ' is <b>' + otp + '</b>');

  // store the reset email
  window._resetEmail = user.email;
}

let resetOtpPurpose = 'reset';

function resendResetOTP() {
  const email = window._resetEmail;
  if (!email) { alert('Please request an OTP first.'); return; }
  resetOtpPurpose = 'reset';
  const otp = sendOTP(email, 'reset');
  showSimConsole('📧 Demo: New OTP for ' + email + ' is <b>' + otp + '</b>');
}

function resetPassword() {
  const email = window._resetEmail;
  const otp = (document.getElementById('otp') ? document.getElementById('otp').value : '').trim();
  const pass = document.getElementById('password') ? document.getElementById('password').value : '';
  const confirm = document.getElementById('confirm') ? document.getElementById('confirm').value : '';

  if (!email) { alert('Please request an OTP first.'); return; }
  if (!otp) { alert('Please enter the OTP.'); return; }

  const v = verifyOTP(email, otp, 'reset');
  if (!v.ok) { alert(v.msg); return; }

  const pwdErr = validatePassword(pass);
  if (pwdErr) { alert(pwdErr); return; }
  if (pass !== confirm) { alert('Passwords do not match.'); return; }

  const users = getUsers();
  const idx = users.findIndex(function (u) {
    return String(u.email).trim().toLowerCase() === String(email).trim().toLowerCase();
  });
  if (idx === -1) { alert('Account not found.'); return; }
  users[idx].password = pass;
  users[idx].passwordChanged = new Date().toISOString();
  saveUsers(users);

  if (window.DB) window.DB.logActivity({ email: email, type: 'security', detail: 'Password reset via OTP' });
  alert('Password reset successfully! Please login.');
  location.href = 'login.html';
}

/* ---------- Email verification ---------- */
function sendVerificationOTP() {
  const user = getCurrentUser();
  if (!user) { alert('Please login first.'); location.href = 'login.html'; return; }
  const otp = sendOTP(user.email, 'verify');
  showSimConsole('📧 Demo: Verification OTP for ' + user.email + ' is <b>' + otp + '</b>');
  alert('Verification OTP sent! (Demo OTP shown in console below)');
}

function verifyEmailOTP() {
  const user = getCurrentUser();
  if (!user) { alert('Please login first.'); return; }
  const otp = (document.getElementById('otp') ? document.getElementById('otp').value : '').trim();
  if (!otp) { alert('Please enter the OTP.'); return; }

  const v = verifyOTP(user.email, otp, 'verify');
  if (!v.ok) { alert(v.msg); return; }

  const users = getUsers();
  const u = users.find(function (x) { return String(x.email).toLowerCase() === String(user.email).toLowerCase(); });
  if (u) { u.verified = true; u.verifiedAt = new Date().toISOString(); saveUsers(users); }

  // update current session
  const cur = getCurrentUser();
  cur.verified = true; cur.verifiedAt = new Date().toISOString();
  localStorage.setItem('currentUser', JSON.stringify(cur));
  addNotification(user.email, 'Email Verified', 'Your email ' + user.email + ' has been successfully verified.', 'success');
  if (window.DB) window.DB.logActivity({ email: user.email, type: 'security', detail: 'Email verified' });
  alert('Email verified successfully!');
  if (document.getElementById('verifyMsg')) document.getElementById('verifyMsg').textContent = '✅ Email verified.';
}

/* ---------- 2FA (simulated) ---------- */
function toggle2FA() {
  const user = getCurrentUser();
  if (!user) { alert('Please login first.'); return; }
  const box = document.getElementById('enable2fa');
  if (!box) return;

  if (box.checked) {
    const otp = sendOTP(user.email, '2fa');
    showSimConsole('📧 Demo: 2FA OTP for ' + user.email + ' is <b>' + otp + '</b>');
    document.getElementById('twofaStep').style.display = 'block';
    document.getElementById('twofaStep').dataset.pending = '1';
  } else {
    document.getElementById('twofaStep').style.display = 'none';
    save2FAStatus(false);
    addNotification(user.email, '2FA Disabled', 'Two-factor authentication has been turned off.', 'warning');
  }
}

function save2FAStatus(enabled) {
  const user = getCurrentUser();
  if (!user) return;
  const users = getUsers();
  const u = users.find(function (x) { return String(x.email).toLowerCase() === String(user.email).toLowerCase(); });
  if (u) { u.twofa = !!enabled; saveUsers(users); }
  const cur = getCurrentUser();
  cur.twofa = !!enabled;
  localStorage.setItem('currentUser', JSON.stringify(cur));
}

function confirm2FA() {
  const user = getCurrentUser();
  if (!user) return;
  const otp = document.getElementById('twofaOtp') ? document.getElementById('twofaOtp').value.trim() : '';
  if (!otp) { alert('Please enter the OTP.'); return; }
  const v = verifyOTP(user.email, otp, '2fa');
  if (!v.ok) { alert(v.msg); return; }
  save2FAStatus(true);
  document.getElementById('twofaStep').style.display = 'none';
  addNotification(user.email, '2FA Enabled', 'Two-factor authentication is now active.', 'success');
  if (window.DB) window.DB.logActivity({ email: user.email, type: 'security', detail: '2FA enabled' });
  alert('2FA enabled successfully!');
}

/* ---------- Change password ---------- */
function changePassword() {
  const user = getCurrentUser();
  if (!user) { alert('Please login first.'); return; }
  const oldPass = document.getElementById('oldPassword') ? document.getElementById('oldPassword').value : '';
  const newPass = document.getElementById('newPassword') ? document.getElementById('newPassword').value : '';
  const confirm = document.getElementById('confirmNew') ? document.getElementById('confirmNew').value : '';

  const users = getUsers();
  const u = users.find(function (x) { return String(x.email).toLowerCase() === String(user.email).toLowerCase(); });

  // OAuth users may not have a password
  if (u && u.password && u.password !== oldPass) {
    alert('Current password is incorrect.');
    return;
  }
  const pwdErr = validatePassword(newPass);
  if (pwdErr) { alert(pwdErr); return; }
  if (newPass !== confirm) { alert('New passwords do not match.'); return; }

  if (u) {
    u.password = newPass;
    u.passwordChanged = new Date().toISOString();
    saveUsers(users);
  }
  addNotification(user.email, 'Password Changed', 'Your password was updated successfully.', 'success');
  if (window.DB) window.DB.logActivity({ email: user.email, type: 'security', detail: 'Password changed' });
  alert('Password changed successfully!');
  document.querySelectorAll('#changePassForm input').forEach(function (i) { i.value = ''; });
}

/* ---------- Session management ---------- */
function renderSessions() {
  const user = getCurrentUser();
  const c = document.getElementById('sessionsList');
  if (!c) return;
  if (!user) { c.innerHTML = '<p class="empty">Login to manage sessions.</p>'; return; }
  const sessions = getSessions(user.email);
  if (sessions.length === 0) {
    c.innerHTML = '<p class="empty">No active sessions recorded.</p>';
    return;
  }
  c.innerHTML = sessions.map(function (s) {
    return '<div class="job">' +
      '<p><b>' + s.device + '</b></p>' +
      '<p>Added: ' + new Date(s.added).toLocaleString() + '</p>' +
      '<p class="app-id">' + s.token + '</p>' +
      '</div>';
  }).join('');
}

function logoutAllDevices() {
  const user = getCurrentUser();
  if (!user) { alert('Not logged in.'); return; }
  if (!confirm('Log out of all devices? This includes this one.')) return;
  logoutAllSessions(user.email);
  addNotification(user.email, 'Logged Out Everywhere', 'All sessions have been logged out.', 'warning');
  localStorage.removeItem('loggedIn');
  localStorage.removeItem('currentUser');
  if (window.DB) {
    window.DB.logSession({ email: user.email, name: user.name, role: user.role, type: 'logout' });
    window.DB.logActivity({ email: user.email, type: 'logout', detail: 'Logged out of all devices' });
  }
  alert('Logged out of all devices.');
  location.href = 'login.html';
}

/* ---------- Simulated message console ---------- */
function showSimConsole(msg) {
  const el = document.getElementById('simConsole');
  if (!el) return;
  el.style.display = 'block';
  el.innerHTML += '<div>' + new Date().toLocaleTimeString() + ' — ' + msg + '</div>';
}

