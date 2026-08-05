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
      '<button class="view-btn" onclick="openJob(\'' + j.id + '\')">View Details</button>' +
      '<button class="save-btn" onclick="saveJob(\'' + j.id + '\')">Save</button>' +
      '</div>';
    c.appendChild(card);
  });
}

document.addEventListener('langChanged', function () {
  renderFilters();
  applyFilterAndSearch();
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
});
