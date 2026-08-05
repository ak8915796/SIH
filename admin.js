function loadDashboard() {
  const jobs = getJobs();
  const users = getUsers();

  document.getElementById('totalJobs').textContent = jobs.length;
  document.getElementById('totalUsers').textContent = users.length;

  const jc = document.getElementById('jobs');
  jc.innerHTML = '';
  if (jobs.length === 0) {
    jc.innerHTML = '<p class="empty">No jobs available.</p>';
  } else {
    jobs.forEach(function (j) {
      jc.innerHTML += '<div class="job">' +
        '<h3>' + j.title + '</h3>' +
        '<p><b>' + j.company + '</b></p>' +
        '<p>' + j.location + ' • ' + j.salary + '</p>' +
        '<button class="delete-btn" onclick="deleteJob(\'' + j.id + '\')">Delete</button>' +
        '</div>';
    });
  }

  const uc = document.getElementById('users');
  uc.innerHTML = '';
  if (users.length === 0) {
    uc.innerHTML = '<p class="empty">No registered users.</p>';
  } else {
    users.forEach(function (u, i) {
      uc.innerHTML += '<div class="job">' +
        '<h3>' + u.name + '</h3>' +
        '<p>' + u.email + '</p>' +
        '<p>Role: ' + (u.role || 'seeker') + '</p>' +
        '<button class="delete-btn" onclick="deleteUser(' + i + ')">Remove</button>' +
        '</div>';
    });
  }
}

function deleteJob(id) {
  const jobs = getJobs().filter(function (j) { return String(j.id) !== String(id); });
  saveJobs(jobs);
  loadDashboard();
}

function deleteUser(index) {
  const users = getUsers();
  users.splice(index, 1);
  saveUsers(users);
  loadDashboard();
}

document.addEventListener('DOMContentLoaded', loadDashboard);
