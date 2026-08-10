(function () {
  const pages = [
    { href: 'index.html', label: 'nav.home' },
    { href: 'jobs.html', label: 'nav.jobs' },
    { href: 'learn.html', label: 'nav.learn' },
    { href: 'ai-tools.html', label: 'nav.ai' },
    { href: 'government.html', label: 'nav.government' },
    { href: 'about.html', label: 'nav.about' },
    { href: 'contact.html', label: 'nav.contact' }
  ];

  let user = null;
try { user = JSON.parse(localStorage.getItem('currentUser') || 'null'); } catch (e) { }
  const loggedIn = localStorage.getItem('loggedIn') === 'true';
  const currentPage = location.pathname.split('/').pop() || 'index.html';

  function tr(key) {
    return (window.i18n && window.i18n.t) ? window.i18n.t(key) : key;
  }

  function buildLinks() {
    let links = '';
    pages.forEach(function (p) {
      const active = currentPage === p.href ? ' class="active"' : '';
      links += '<a href="' + p.href + '"' + active + '>' + tr(p.label) + '</a>';
    });

    if (loggedIn && user) {
if (user.role === 'employer') {
        links += '<a href="employer-dashboard.html">' + tr('nav.dashboard') + '</a>';
      } else if (user.role === 'admin') {
        links += '<a href="admin-dashboard.html">' + tr('nav.dashboard') + '</a>';
        links += '<a href="database.html">🗄️ Database</a>';
      } else {
        links += '<a href="profile.html">' + tr('nav.profile') + '</a>';
        links += '<a href="saved-jobs.html">' + tr('nav.saved') + '</a>';
        links += '<a href="application.html">' + tr('nav.applications') + '</a>';
        links += '<a href="account-security.html">🔐 ' + tr('nav.security') + '</a>';
      }
      links += notificationBell(user);
      links += '<a href="#" onclick="logoutNav();return false;">' + tr('nav.logout') + '</a>';
    } else {
      links += '<a href="login.html">' + tr('nav.login') + '</a>';
      links += '<a href="register.html">' + tr('nav.register') + '</a>';
    }
    return links;
  }

  function render() {
    const header = document.createElement('header');
    const h2 = document.createElement('h2');
    h2.textContent = 'Udyog Saarthi';
    h2.addEventListener('click', function () { location.href = 'index.html'; });
    const nav = document.createElement('nav');
    nav.innerHTML = buildLinks();
    header.appendChild(h2);

if (window.i18n && window.i18n.buildLanguageDropdown) {
      header.appendChild(window.i18n.buildLanguageDropdown());
    }
    header.appendChild(nav);

    const placeholder = document.getElementById('navbar');
    if (placeholder) {
      placeholder.appendChild(header);
    } else {
      document.body.insertBefore(header, document.body.firstChild);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }

document.addEventListener('langChanged', function () {
    const nav = document.querySelector('header nav');
    if (nav) nav.innerHTML = buildLinks();
  });
})();

function notificationBell(user) {
  var count = 0;
  try { count = getUnreadNotifications(user.email).length; } catch (e) {}
  var badge = count > 0 ? '<span class="notif-badge">' + count + '</span>' : '';
  return '<a href="notifications.html" class="notif-bell" title="Notifications">🔔' + badge + '</a>';
}

function logoutNav() {
  if (window.DB) {
    const u = JSON.parse(localStorage.getItem('currentUser') || 'null');
    if (u) {
      window.DB.logSession({ email: u.email, name: u.name, role: u.role, type: 'logout' });
      window.DB.logActivity({ email: u.email, name: u.name, role: u.role, type: 'logout', detail: 'User logged out' });
    }
  }
  localStorage.removeItem('loggedIn');
  localStorage.removeItem('currentUser');
  location.href = 'index.html';
}
