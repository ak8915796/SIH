function register() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const role = (document.getElementById('role').value || 'seeker');

  if (!name || !email || !password) {
    alert('Please fill in all fields.');
    return;
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }
  if (password.length < 6) {
    alert('Password must be at least 6 characters long.');
    return;
  }

  const users = getUsers();
  if (users.some(u => u.email === email)) {
    alert('An account with this email already exists. Please login.');
    return;
  }

  const user = { name, email, password, role, created: new Date().toISOString() };
  users.push(user);
  saveUsers(users);
  alert('Registration successful! Please login.');
  location.href = 'login.html';
}

function login() {
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  if (!email || !password) {
    alert('Please fill in all fields.');
    return;
  }

  const users = getUsers();
  const user = users.find(u => u.email === email && u.password === password);
  if (user) {
    const { password: _p, ...safe } = user;
    localStorage.setItem('currentUser', JSON.stringify(safe));
    localStorage.setItem('loggedIn', 'true');
    alert('Login successful!');
    if (user.role === 'employer') location.href = 'employer-dashboard.html';
    else if (user.role === 'admin') location.href = 'admin-dashboard.html';
    else location.href = 'index.html';
  } else {
    alert('Invalid email or password.');
  }
}

