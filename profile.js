function loadProfile() {
  const user = getCurrentUser();
  if (!user) {
    location.href = 'login.html';
    return;
  }
  const nameEl = document.getElementById('name');
  const emailEl = document.getElementById('email');
  const skillsEl = document.getElementById('skills');
  if (nameEl) nameEl.value = user.name || '';
  if (emailEl) emailEl.value = user.email || '';

  const profile = JSON.parse(localStorage.getItem('profile') || '{}');
  if (skillsEl) skillsEl.value = profile.skills || '';
  renderSavedJobs();
  renderApplications();
}

function saveProfile() {
  const nameEl = document.getElementById('name');
  const emailEl = document.getElementById('email');
  const skillsEl = document.getElementById('skills');
  const profile = {
    name: nameEl ? nameEl.value : '',
    email: emailEl ? emailEl.value : '',
    skills: skillsEl ? skillsEl.value : ''
  };
  localStorage.setItem('profile', JSON.stringify(profile));
  alert('Profile saved successfully!');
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

function renderApplications() {
  const c = document.getElementById('applications');
  if (!c) return;
  const apps = getApplications();
  if (apps.length === 0) {
    c.innerHTML = '<p class="empty">No applications yet. Apply to a job to track it here.</p>';
    return;
  }
  c.innerHTML = apps.map(function (a) {
    return '<div class="job">' +
      '<h3>' + a.title + '</h3>' +
      '<p><b>' + a.company + '</b></p>' +
      '<p>Applied on: ' + (a.date || 'Recently') + '</p>' +
      '<p>Status: <span class="status">' + (a.status || 'Applied') + '</span></p>' +
      '</div>';
  }).join('');
}

document.addEventListener('DOMContentLoaded', loadProfile);

