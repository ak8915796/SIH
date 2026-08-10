let currentField = 'All';

function getEnrolled() {
  try { return JSON.parse(localStorage.getItem('enrolledCourses') || '[]'); } catch (e) { return []; }
}

function saveEnrolled(list) {
  localStorage.setItem('enrolledCourses', JSON.stringify(list));
  if (window.DB) window.DB.syncCollection('enrolledCourses');
}

function renderCourses(list, containerId) {
  const c = document.getElementById(containerId || 'courseContainer');
  if (!c) return;
  c.innerHTML = '';
  if (list.length === 0) {
    c.innerHTML = '<p class="empty">No courses found. Try a different search.</p>';
    return;
  }
  const enrolled = getEnrolled();
  list.forEach(function (co) {
    const card = document.createElement('div');
    card.className = 'course-card';
    let modules = '';
    co.modules.forEach(function (m) {
      modules += '<li>' + m + '</li>';
    });
    let skills = '';
    co.skillsGain.forEach(function (s) {
      skills += '<span class="skill-tag">' + s + '</span>';
    });
    const isEnrolled = enrolled.some(function (e) { return String(e.id) === String(co.id); });
    card.innerHTML =
      '<div class="course-head">' +
      '<span class="course-type">' + co.type + '</span>' +
      '<span class="course-level">' + co.level + '</span>' +
      '</div>' +
      '<h3>' + co.title + '</h3>' +
      '<p class="course-field">' + co.field + ' • ' + co.duration + '</p>' +
      '<p class="course-desc">' + co.desc + '</p>' +
      '<div class="course-stats-row">' +
      '<span class="course-stat">📘 ' + co.modules.length + ' Modules</span>' +
      '<span class="course-stat">✅ ' + co.skillsGain.length + ' Skills</span>' +
      '</div>' +
      '<h4>Modules</h4>' +
      '<ul class="module-list">' + modules + '</ul>' +
      '<h4>Skills You Gain</h4>' +
      '<div class="skills-row">' + skills + '</div>' +
      '<button class="apply-btn" id="enroll-' + co.id + '" onclick="enrollCourse(\'' + co.id + '\')">' +
      (isEnrolled ? '✓ Enrolled' : 'Enroll Now') + '</button>';
    c.appendChild(card);
  });
}

function filterLearn(field) {
  currentField = field;
  const buttons = document.querySelectorAll('.learn-filter .filter-btn');
  buttons.forEach(function (b) {
    b.classList.toggle('active', b.id === 'btn-' + field);
  });
  applyFilterAndSearch();
}

function applyFilterAndSearch() {
  const q = (document.getElementById('learnSearchBox') ? document.getElementById('learnSearchBox').value : '').toLowerCase();
  let list = getCourses();
  if (currentField !== 'All') {
    list = list.filter(function (co) { return co.field === currentField; });
  }
  if (q) {
    list = list.filter(function (co) {
      return (co.title + ' ' + co.field + ' ' + co.desc + ' ' + co.skillsGain.join(' ')).toLowerCase().includes(q);
    });
  }
  renderCourses(list);
  updateCount(list.length);
}

function searchCourses() {
  applyFilterAndSearch();
}

function updateCount(n) {
  const el = document.getElementById('courseCount');
  if (el) el.textContent = n + ' course' + (n === 1 ? '' : 's') + ' found';
}

function enrollCourse(id) {
  if (!isLoggedIn()) {
    alert('Please login to enroll in courses.');
    location.href = 'login.html';
    return;
  }
  const course = getCourses().find(function (co) { return String(co.id) === String(id); });
  if (!course) return;
  const enrolled = getEnrolled();
const user = getCurrentUser();
  if (enrolled.some(function (e) { return String(e.id) === String(id); })) {
    enrolled.splice(enrolled.findIndex(function (e) { return String(e.id) === String(id); }), 1);
    saveEnrolled(enrolled);
    if (window.DB) window.DB.logActivity({ email: user ? user.email : 'unknown', type: 'unenroll', detail: 'Un-enrolled from: ' + course.title });
    alert('You have been un-enrolled from "' + course.title + '".');
  } else {
    enrolled.push({ id: course.id, title: course.title, date: new Date().toLocaleDateString() });
    saveEnrolled(enrolled);
    if (window.DB) window.DB.logActivity({ email: user ? user.email : 'unknown', type: 'enroll', detail: 'Enrolled in: ' + course.title });
    alert('Congratulations! You have enrolled in "' + course.title + '".');
  }
  renderCourses(getCourses());
  renderEnrolledCourses();
}

function renderEnrolledCourses() {
  const section = document.getElementById('enrolledSection');
  const c = document.getElementById('enrolledContainer');
  if (!section || !c) return;
  const enrolled = getEnrolled();
  if (!isLoggedIn() || enrolled.length === 0) {
    section.style.display = 'none';
    return;
  }
  section.style.display = 'block';
  const courses = enrolled.map(function (e) {
    return getCourses().find(function (co) { return String(co.id) === String(e.id); });
  }).filter(Boolean);
  renderCourses(courses, 'enrolledContainer');
}

function scrollToCourses() {
  const el = document.getElementById('coursesSection');
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function toggleFaq(btn) {
  const item = btn.parentElement;
  const wasOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(function (i) {
    i.classList.remove('open');
    i.querySelector('.faq-q span').textContent = '+';
  });
  if (!wasOpen) {
    item.classList.add('open');
    btn.querySelector('span').textContent = '−';
  }
}

function renderHeroStats() {
  const courses = getCourses();
  const totalModules = courses.reduce(function (sum, co) { return sum + co.modules.length; }, 0);
  const elC = document.getElementById('statCourses');
  const elM = document.getElementById('statModules');
  if (elC) elC.textContent = courses.length;
  if (elM) elM.textContent = totalModules;
}

document.addEventListener('DOMContentLoaded', function () {
  renderHeroStats();
  updateCount(getCourses().length);
  renderCourses(getCourses());
  renderEnrolledCourses();
});
