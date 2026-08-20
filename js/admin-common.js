/* =========================================================
   MathCloud Tutorial — admin session guard
   Admin uses real Firebase Authentication (per the brief),
   unlike students who authenticate purely via the Realtime DB.
   ========================================================= */
function mcRequireAdmin(onReady) {
  adminAuth.onAuthStateChanged((user) => {
    if (!user) { window.location.href = 'index.html'; return; }
    onReady(user);
  });
}

function mcWireAdminLogout() {
  document.getElementById('mcLogoutBtn')?.addEventListener('click', async () => {
    await adminAuth.signOut();
    window.location.href = 'index.html';
  });
}

function mcFmtDate(ts) { return ts ? new Date(ts).toLocaleString() : '—'; }
