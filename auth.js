function register() {
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const mobile = document.getElementById('mobile').value.trim();
  const state = document.getElementById('state').value.trim();
  const country = document.getElementById('country').value.trim() || 'India';
  const city = document.getElementById('city').value.trim();
  const dob = document.getElementById('dob').value;
  const gender = (document.getElementById('gender').value || 'male');
  const aadhaar = document.getElementById('aadhaar').value.trim();
  const password = document.getElementById('password').value;
  const confirm = document.getElementById('confirm').value;
  let role = (document.getElementById('role').value || 'seeker');
  // Admin role is reserved for the fixed administrator account only and
  // cannot be self-registered through the public interface.
  if (role === 'admin') role = 'seeker';
  const photoFile = document.getElementById('photo').files[0];
  const resumeFile = document.getElementById('resume').files[0];

  if (!name || !email || !mobile || !state || !city || !dob || !aadhaar || !password || !confirm) {
    alert('Please fill in all required fields.');
    return;
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    alert('Please enter a valid email address.');
    return;
  }
  if (!/^[6-9]\d{9}$/.test(mobile)) {
    alert('Please enter a valid 10-digit Indian mobile number.');
    return;
  }
  if (!/^\d{12}$/.test(aadhaar)) {
    alert('Aadhaar number must be exactly 12 digits.');
    return;
  }
  if (!dob) {
    alert('Please select your date of birth.');
    return;
  }
  const dobDate = new Date(dob);
  if (dobDate >= new Date() || isNaN(dobDate.getTime())) {
    alert('Date of birth cannot be in the future.');
    return;
  }
  const passwordError = validatePassword(password);
  if (passwordError) {
    alert(passwordError);
    return;
  }
  if (password !== confirm) {
    alert('Passwords do not match.');
    return;
  }

  const users = getUsers();
  if (users.some(u => u.email === email)) {
    alert('An account with this email already exists. Please login.');
    return;
  }
  if (users.some(u => u.mobile === mobile)) {
    alert('An account with this mobile number already exists. Please login.');
    return;
  }

  const user = {
    name, email, mobile, state, country, city, dob, gender, aadhaar, password, role,
    verified: false,
    created: new Date().toISOString()
  };

  // Read optional files as base64 (photo required, resume optional)
  const photoPromise = photoFile
    ? readFileAsDataURL(photoFile)
    : Promise.resolve('');
  const resumePromise = resumeFile
    ? readFileAsDataURL(resumeFile)
    : Promise.resolve('');

  Promise.all([photoPromise, resumePromise]).then(function (results) {
    user.photo = results[0];
    user.resume = results[1];

    users.push(user);
    saveUsers(users);

    // Also store a profile record for the user
    const profile = {
      email: email,
      name: name,
      mobile: mobile,
      state: state,
      country: country,
      city: city,
      dob: dob,
      gender: gender,
      aadhaar: aadhaar,
      photo: user.photo,
      resume: user.resume,
      skills: ''
    };
    localStorage.setItem('profile', JSON.stringify(profile));
    if (window.DB) {
      window.DB.syncCollection('profile');
      window.DB.syncCollection('users');
      window.DB.logActivity({ email: email, name: name, role: role, type: 'register', detail: 'New account created' });
    }
    alert('Registration successful! Please login.');
    location.href = 'login.html';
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

function validatePassword(pwd) {
  if (pwd.length < 8) {
    return 'Password must be at least 8 characters long.';
  }
  if (!/[a-z]/.test(pwd)) return 'Password must include at least one lowercase letter.';
  if (!/[A-Z]/.test(pwd)) return 'Password must include at least one uppercase letter.';
  if (!/[0-9]/.test(pwd)) return 'Password must include at least one number.';
  if (!/[^A-Za-z0-9]/.test(pwd)) return 'Password must include at least one special character.';

  const weakList = ['12345678', 'abcdefgh', 'qwertyui', 'password', 'password1', 'iloveyou', 'qwerty123', 'abcd1234', 'admin123', 'letmein'];
  const lower = pwd.toLowerCase();
  if (weakList.some(function (w) { return lower.indexOf(w) !== -1; })) {
    return 'Password is too common. Please choose a stronger password.';
  }

  // Reject sequences (ascending, descending, repeated)
  for (var i = 0; i < pwd.length - 2; i++) {
    var c0 = pwd.charCodeAt(i);
    var c1 = pwd.charCodeAt(i + 1);
    var c2 = pwd.charCodeAt(i + 2);
    if (c1 === c0 + 1 && c2 === c0 + 2) {
      return 'Password cannot contain simple sequences (e.g. abc, 123).';
    }
    if (c1 === c0 - 1 && c2 === c0 - 2) {
      return 'Password cannot contain simple sequences (e.g. cba, 321).';
    }
    if (c0 === c1 && c1 === c2) {
      return 'Password cannot contain repeated characters (e.g. aaa, 111).';
    }
  }
  return '';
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
    // Admin access is restricted to the fixed administrator account only.
    // Any other account whose stored role is 'admin' cannot open the admin panel.
    if (user.role === 'admin' && String(user.email).toLowerCase() !== 'admin@udyog.com') {
      alert('Admin access is restricted to the designated administrator account.');
      return;
    }
    const { password: _p, ...safe } = user;
    localStorage.setItem('currentUser', JSON.stringify(safe));
    localStorage.setItem('loggedIn', 'true');
    // Record a new device session token
    try { addSession(user.email, navigator.userAgent.substring(0, 60)); } catch (e) {}
    if (window.DB) {
      window.DB.logSession({ email: user.email, name: user.name, role: user.role, type: 'login' });
      window.DB.logActivity({ email: user.email, name: user.name, role: user.role, type: 'login', detail: 'User logged in' });
    }
    alert('Login successful!');
    if (user.role === 'employer') location.href = 'employer-dashboard.html';
    else if (user.role === 'admin') location.href = 'admin-dashboard.html';
    else location.href = 'index.html';
  } else {
    if (window.DB) {
      window.DB.logSession({ email: email, type: 'failed', detail: 'Invalid credentials' });
    }
    alert('Invalid email or password.');
  }
}

