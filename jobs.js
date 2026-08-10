let currentCategory = 'All';

const CATEGORIES = [
  'All',
  'IT & Engineering',
  'Government Jobs',
  'Finance & Commerce',
  'Management',
  'Media & Journalism',
  'Event Management',
  'Healthcare',
  'Education & Teaching',
  'Retail & Sales',
  'Hospitality & Food',
  'Transport & Driving',
  'Skilled Workers',
  'Security',
  'Beauty & Wellness',
  'Agriculture',
  'Legal',
  'Science & Research',
  'Sports & Fitness'
];

function trCat(cat) {
  return (window.i18n && window.i18n.translateCategory) ? window.i18n.translateCategory(cat) : cat;
}

function renderFilters() {
  const f = document.getElementById('filters');
  if (!f) return;
  f.innerHTML = '';
  CATEGORIES.forEach(function (cat) {
    const btn = document.createElement('button');
    btn.className = 'filter-btn' + (cat === currentCategory ? ' active' : '');
    btn.textContent = trCat(cat);
    btn.onclick = function () {
      currentCategory = cat;
      renderFilters();
      applyFilterAndSearch();
    };
    f.appendChild(btn);
  });
}

function render(list) {
  const c = document.getElementById('jobsContainer');
  if (!c) return;
  c.innerHTML = '';
  if (list.length === 0) {
    c.innerHTML = '<p class="empty">No jobs found. Try a different search.</p>';
    return;
  }
  list.forEach(function (j) {
    const card = document.createElement('div');
    card.className = 'job';
    card.innerHTML =
      '<h3>' + j.title + '</h3>' +
      '<p><b>' + j.company + '</b></p>' +
      '<p>' + j.location + ' • ' + j.salary + '</p>' +
      '<span class="cat-badge">' + trCat(j.category || 'General') + '</span>' +
      '<p class="type">' + (j.type || 'Full-time') + '</p>' +
      '<div class="btn-group">' +
      '<button class="view-btn" onclick="openJob(\'' + j.id + '\')">View</button>' +
      '<button class="save-btn" onclick="saveJob(\'' + j.id + '\')">Save</button>' +
      '<button class="view-btn btn-secondary" onclick="addToCompareUI(\'' + j.id + '\')">⚖️</button>' +
      '</div>';
    c.appendChild(card);
  });
}

function addToCompareUI(id) {
  const res = addToCompare(id);
  if (res === 'already') { alert('Job already in compare list.'); return; }
  if (res === 'max') { alert('Compare list is full (max 4).'); return; }
  updateCompareCount();
  alert('Added to compare list.');
}

function updateCompareCount() {
  const el = document.getElementById('compareCount');
  if (el) el.textContent = getCompareList().length;
}

/* ---- Advanced filters ---- */
function toggleAdvancedFilters() {
  const el = document.getElementById('advancedFilters');
  if (el) el.style.display = el.style.display === 'none' ? 'block' : 'none';
}

function applyAdvancedFilters() {
  const fields = {
    location: getVal('afLocation'),
    minSalary: getVal('afMinSalary'),
    maxSalary: getVal('afMaxSalary'),
    skills: getVal('afSkills'),
    workMode: getVal('afWorkMode'),
    jobType: getVal('afJobType')
  };
  const filtered = buildAdvancedFilterQuery(fields);
  render(filtered);
}

function clearAdvancedFilters() {
  ['afLocation','afMinSalary','afMaxSalary','afSkills','afWorkMode','afJobType'].forEach(function (id) {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  applyFilterAndSearch();
}

function getVal(id) {
  const el = document.getElementById(id);
  return el ? el.value : '';
}

/* ---- AI recommendations on jobs page ---- */
function renderAIRecommendations() {
  const c = document.getElementById('recsContainer');
  if (!c) return;
  const recs = getAIRecommendations(3);
  if (recs.length === 0) { c.innerHTML = ''; return; }
  c.innerHTML =
    '<h2 style="color:#0d6efd;text-align:center;margin:20px 0 6px;">✨ Recommended for You</h2>' +
    '<p style="text-align:center;color:#6b7280;font-size:.9rem;margin-bottom:14px;">Based on your profile skills, education & location</p>' +
    '<div class="jobs">' + recs.map(function (j) {
      return '<div class="job">' +
        '<h3>' + j.title + '</h3>' +
        '<p><b>' + j.company + '</b></p>' +
        '<p>' + j.location + ' • ' + j.salary + '</p>' +
        '<span class="cat-badge">' + trCat(j.category || 'General') + '</span>' +
        '<div class="btn-group">' +
          '<button class="view-btn" onclick="openJob(\'' + j.id + '\')">View</button>' +
          '<button class="apply-btn" onclick="applyFromList(\'' + j.id + '\')">Apply</button>' +
        '</div>' +
        '</div>';
    }).join('') + '</div>';
}

function applyFromList(id) {
  if (!isLoggedIn()) { alert('Please login to apply.'); location.href = 'login.html'; return; }
  location.href = 'apply.html?job=' + id;
}

document.addEventListener('langChanged', function () {
  renderFilters();
  applyFilterAndSearch();
  renderAIRecommendations();
  updateCompareCount();
});

function openJob(id) {
  location.href = 'job-details.html?job=' + id;
}

function saveJob(id) {
  const job = getJobs().find(function (j) { return String(j.id) === String(id); });
  if (!job) return;
  const saved = getSavedJobs();
  if (saved.some(function (s) { return String(s.id) === String(id); })) {
    alert('Job already saved.');
    return;
  }
  saved.push(job);
  saveSavedJobs(saved);
  alert('Job saved successfully!');
}

function applyFilterAndSearch() {
  const q = (document.getElementById('searchInput').value || '').toLowerCase();
  const all = getJobs().filter(function (j) {
    const catMatch = currentCategory === 'All' || (j.category || '') === currentCategory;
    const qMatch = !q ||
      j.title.toLowerCase().includes(q) ||
      j.company.toLowerCase().includes(q) ||
      j.location.toLowerCase().includes(q) ||
      (j.category || '').toLowerCase().includes(q);
    return catMatch && qMatch;
  });
  render(all);
}

function searchJobs() {
  applyFilterAndSearch();
}

document.addEventListener('DOMContentLoaded', function () {
  const params = new URLSearchParams(location.search);
  const cat = params.get('cat');
  if (cat) {
    const full = CATEGORIES.find(function (c) {
      return c.toLowerCase().includes(cat.toLowerCase());
    });
    if (full) currentCategory = full;
  }
renderFilters();
  applyFilterAndSearch();
  renderAIRecommendations();
  updateCompareCount();
});
