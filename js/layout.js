/* =========================================================
   MathCloud Tutorial — shared app shell (sidebar + topbar)
   Call mcRenderShell({role, active, title, subtitle}) once per page.
   ========================================================= */
const STUDENT_NAV = [
  { key: 'home', label: 'My Subjects', icon: '🏠', href: 'student-dashboard.html' },
  { key: 'diagnostic', label: 'Diagnostic Check', icon: '🩺', href: 'diagnostic.html' },
  { key: 'mock', label: 'Mock Exams', icon: '📝', href: 'mock-exams.html' },
  { key: 'results', label: 'My Results', icon: '📊', href: 'results-history.html' },
  { key: 'help', label: 'Help & Contact', icon: '💬', href: '#', action: 'contact' }
];
const ADMIN_NAV = [
  { key: 'overview', label: 'Overview', icon: '📊', href: 'admin-dashboard.html' },
  { key: 'students', label: 'Students', icon: '🎓', href: 'admin-students.html' },
  { key: 'content', label: 'Subjects & Notes', icon: '📚', href: 'admin-content.html' },
  { key: 'questions', label: 'Question Bank', icon: '❓', href: 'admin-questions.html' },
  { key: 'mock', label: 'Mock Exam Papers', icon: '📝', href: 'admin-mock.html' },
  { key: 'devices', label: 'Devices', icon: '📱', href: 'admin-devices.html' }
];

function mcRenderShell({ role = 'student', active = '', title = '', subtitle = '', userName = '' }) {
  const nav = role === 'admin' ? ADMIN_NAV : STUDENT_NAV;
  const homeHref = role === 'admin' ? 'admin-dashboard.html' : 'student-dashboard.html';
  const initials = (userName || (role === 'admin' ? 'A' : 'S')).trim().split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();

  const navHtml = nav.map(n => `
    <a class="nav-item ${n.key === active ? 'active' : ''}" href="${n.href}" ${n.action ? `data-action="${n.action}"` : ''}>
      <span class="n-ico">${n.icon}</span>${n.label}
    </a>`).join('');

  document.body.insertAdjacentHTML('afterbegin', `
    <div class="app-shell">
      <aside class="sidebar" id="mcSidebar">
        <a href="${homeHref}" class="brand" style="text-decoration:none;color:inherit;">
          <img src="assets/logo.png" alt="MathCloud logo" onerror="this.style.display='none'">
          <div class="brand-name">MathCloud <small>${role === 'admin' ? 'Admin Console' : 'WASSCE Prep'}</small></div>
        </a>
        <nav class="nav-group">${navHtml}</nav>
        <div class="sidebar-foot">
          <div class="sidebar-user">
            <span class="avatar">${initials}</span>
            <span id="mcUserLabel">${userName || ''}</span>
          </div>
          <button class="nav-item" id="mcLogoutBtn"><span class="n-ico">↩</span>Log out</button>
        </div>
      </aside>
      <div class="main-area">
        <header class="topbar">
          <div class="flex items-center gap-12">
            <button class="menu-toggle" id="mcMenuToggle">☰</button>
            <div>
              <h1>${title}</h1>
              ${subtitle ? `<div class="topbar-sub">${subtitle}</div>` : ''}
            </div>
          </div>
          <div class="flex items-center gap-12" id="mcTopbarExtra"></div>
        </header>
        <main class="page-pad" id="mcPageContent"></main>
      </div>
    </div>
  `);

  document.getElementById('mcMenuToggle')?.addEventListener('click', () => {
    document.getElementById('mcSidebar').classList.toggle('open');
  });

  document.querySelectorAll('[data-action="contact"]').forEach(elx => {
    elx.addEventListener('click', (e) => {
      e.preventDefault();
      MCModal.show({
        type: 'info', title: 'Contact MathCloud Tutorial',
        message: 'Need help with your account, a locked device, or anything else? Reach us any time:',
        contact: true
      });
    });
  });
}
