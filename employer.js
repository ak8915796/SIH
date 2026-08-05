function addJob() {
  const title = document.getElementById('title');
  const company = document.getElementById('company');
  const location = document.getElementById('location');
  const salary = document.getElementById('salary');
  const type = document.getElementById('type');
  const description = document.getElementById('description');

  if (!title.value.trim() || !company.value.trim()) {
    alert('Please fill in the required fields (Title and Company).');
    return;
  }

  const job = {
    id: 'job-' + Date.now(),
    title: title.value.trim(),
    company: company.value.trim(),
    location: location.value.trim(),
    salary: salary.value.trim(),
    type: type.value || 'Full-time',
    description: description.value.trim()
  };

  const jobs = getJobs();
  jobs.push(job);
  saveJobs(jobs);

  [title, company, location, salary, description].forEach(function (e) { e.value = ''; });
  alert('Job posted successfully!');
  renderJobs();
}

function deleteJob(id) {
  const jobs = getJobs().filter(function (j) { return String(j.id) !== String(id); });
  saveJobs(jobs);
  renderJobs();
}

function renderJobs() {
  const list = document.getElementById('jobList');
  if (!list) return;
  const jobs = getJobs();
  if (jobs.length === 0) {
    list.innerHTML = '<p class="empty">No jobs posted yet.</p>';
    return;
  }
  list.innerHTML = jobs.map(function (j) {
    return '<div class="job">' +
      '<h3>' + j.title + '</h3>' +
      '<p><b>Company:</b> ' + j.company + '</p>' +
      '<p><b>Location:</b> ' + j.location + '</p>' +
      '<p><b>Salary:</b> ' + j.salary + '</p>' +
      '<p><b>Type:</b> ' + (j.type || 'Full-time') + '</p>' +
      '<button class="delete-btn" onclick="deleteJob(\'' + j.id + '\')">Delete</button>' +
      '</div>';
  }).join('');
}

document.addEventListener('DOMContentLoaded', renderJobs);
