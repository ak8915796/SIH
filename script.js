function display(list) {
  const c = document.getElementById('jobContainer');
  if (!c) return;
  c.innerHTML = '';
  if (list.length === 0) {
    c.innerHTML = '<p class="empty">No jobs found. Try a different search.</p>';
    return;
  }
  list.forEach(function (j) {
    const cat = (window.i18n && window.i18n.translateCategory) ? window.i18n.translateCategory(j.category || 'General') : (j.category || 'General');
    c.innerHTML += '<div class="job">' +
      '<h3>' + j.title + '</h3>' +
      '<p><b>' + j.company + '</b></p>' +
      '<p>' + j.location + ' • ' + j.salary + '</p>' +
      '<span class="cat-badge">' + cat + '</span>' +
      '<button onclick="location.href=\'job-details.html?job=' + j.id + '\'">View Details</button>' +
      '</div>';
  });
}

function searchJob() {
  const q = document.getElementById('searchBox').value.toLowerCase();
  const filtered = getJobs().filter(function (j) {
    return j.title.toLowerCase().includes(q) ||
           j.company.toLowerCase().includes(q) ||
           j.location.toLowerCase().includes(q) ||
           (j.category || '').toLowerCase().includes(q);
  });
  display(filtered);
}

function renderSkills() {
  const c = document.getElementById('skillsContainer');
  if (!c) return;
  const skills = getSkills();
  c.innerHTML = '';
  skills.forEach(function (s) {
    c.innerHTML += '<div class="skill-card">' +
      '<span class="skill-icon">' + s.icon + '</span>' +
      '<h4>' + s.name + '</h4>' +
      '<span class="skill-level">' + s.level + '</span>' +
      '<p>' + s.category + '</p>' +
      '</div>';
  });
}

document.addEventListener('DOMContentLoaded', function () {
  display(getJobs().slice(0, 6));
  renderSkills();
});

/* ============================================================
   Home page split - slider / pagination logic
   ============================================================ */
function goHomePage(idx) {
  var pages = document.querySelectorAll('.home-page');
  if (!pages || pages.length === 0) return;
  var index = Math.max(0, Math.min(idx, pages.length - 1));
  for (var i = 0; i < pages.length; i++) {
    pages[i].classList.toggle('active', i === index);
  }
  // Update all slider buttons and arrows
  var btns = document.querySelectorAll('#pageSlider .slider-btn, #pageSliderBottom .slider-btn');
  btns.forEach(function (b) {
    b.classList.toggle('active', parseInt(b.getAttribute('data-page'), 10) === index + 1);
  });
  var prevs = document.querySelectorAll('#prevPage, #prevPageBottom');
  var nexts = document.querySelectorAll('#nextPage, #nextPageBottom');
  prevs.forEach(function (p) { p.disabled = (index === 0); });
  nexts.forEach(function (n) { n.disabled = (index === pages.length - 1); });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
