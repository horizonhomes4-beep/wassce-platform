/* =========================================================
   MathCloud Tutorial — shared client utilities
   Device lock + greeting + student auth (Realtime DB only)
   ========================================================= */

/* ---------- Greeting from device date/time ---------- */
function mcGreeting() {
  const h = new Date().getHours();
  if (h < 5) return 'Still up?';
  if (h < 12) return 'Good morning';
  if (h < 17) return 'Good afternoon';
  if (h < 21) return 'Good evening';
  return 'Working late?';
}
function mcDateLine() {
  return new Date().toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

/* ---------- Simple password hashing (SHA-256, client-side) ----------
   Not a substitute for Firebase Auth, but avoids storing plaintext
   passwords in the Realtime Database as requested. */
async function mcHash(text) {
  const enc = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest('SHA-256', enc);
  return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
}

/* ---------- Device identity ----------
   A persistent random ID stored in localStorage, paired with a
   coarse fingerprint (for the admin's "device info" display only —
   the localStorage ID is what actually enforces the single-device lock,
   since it survives across tabs/reloads on the SAME browser/device
   but cannot be copied to a different device without copying storage. */
function mcDeviceId() {
  let id = localStorage.getItem('mc_device_id');
  if (!id) {
    id = 'dev_' + crypto.randomUUID();
    localStorage.setItem('mc_device_id', id);
  }
  return id;
}
function mcDeviceLabel() {
  const ua = navigator.userAgent;
  let os = 'Unknown device';
  if (/android/i.test(ua)) os = 'Android device';
  else if (/iphone|ipad|ipod/i.test(ua)) os = 'iOS device';
  else if (/windows/i.test(ua)) os = 'Windows PC';
  else if (/mac/i.test(ua)) os = 'Mac';
  else if (/linux/i.test(ua)) os = 'Linux PC';
  let browser = 'browser';
  if (/edg/i.test(ua)) browser = 'Edge';
  else if (/chrome/i.test(ua)) browser = 'Chrome';
  else if (/firefox/i.test(ua)) browser = 'Firefox';
  else if (/safari/i.test(ua)) browser = 'Safari';
  return `${os} · ${browser}`;
}

/* ---------- Offline guard ----------
   Redirects to offline.html when connectivity drops, and shows a
   friendly modal rather than letting requests silently fail. */
function mcWatchConnection(offlinePagePath = 'offline.html') {
  window.addEventListener('offline', () => { window.location.href = offlinePagePath; });
}

/* ---------- Student session helpers ---------- */
const MCSession = {
  KEY: 'mc_student_session',
  set(data) { sessionStorage.setItem(this.KEY, JSON.stringify(data)); },
  get() { try { return JSON.parse(sessionStorage.getItem(this.KEY)); } catch { return null; } },
  clear() { sessionStorage.removeItem(this.KEY); }
};

/**
 * Attempt a student login against /students in the Realtime Database.
 * Enforces the one-device rule: if the student record already has a
 * deviceId that differs from this browser's device id, login is blocked
 * and a modal (with MathCloud contact info) is shown.
 */
async function mcStudentLogin(email, password) {
  email = (email || '').trim().toLowerCase();
  if (!email || !password) {
    MCModal.warn('Missing details', 'Please enter both your email and password.');
    return null;
  }
  const snap = await db.ref('students').orderByChild('email').equalTo(email).once('value');
  if (!snap.exists()) {
    MCModal.error('Account not found', 'No student account matches that email. Please check with your administrator or MathCloud Tutorial.', { contact: true });
    return null;
  }
  let studentId = null, student = null;
  snap.forEach(child => { studentId = child.key; student = child.val(); });

  if (student.status === 'suspended') {
    MCModal.error('Account suspended', 'Your account has been suspended. Please contact MathCloud Tutorial for assistance.', { contact: true });
    return null;
  }

  const hashed = await mcHash(password);
  if (hashed !== student.passwordHash) {
    MCModal.error('Incorrect password', 'The password you entered is incorrect. Please try again.');
    return null;
  }

  const myDeviceId = mcDeviceId();
  const myDeviceLabel = mcDeviceLabel();

  if (student.deviceId && student.deviceId !== myDeviceId) {
    MCModal.deviceLocked(student.deviceLabel ? `${student.deviceLabel}${student.deviceLoginAt ? ' · since ' + new Date(student.deviceLoginAt).toLocaleString() : ''}` : null);
    return null;
  }

  // First login on this device (or same device returning) — bind/refresh it.
  await db.ref(`students/${studentId}`).update({
    deviceId: myDeviceId,
    deviceLabel: myDeviceLabel,
    deviceLoginAt: firebase.database.ServerValue.TIMESTAMP,
    lastLoginAt: firebase.database.ServerValue.TIMESTAMP
  });

  MCSession.set({ studentId, email: student.email, name: student.name });
  return { studentId, student };
}

async function mcStudentLogout(studentId) {
  MCSession.clear();
}

/** Live-monitor: if the admin releases/reassigns this device elsewhere mid-session, kick the student out. */
function mcGuardActiveDevice(studentId, onKicked) {
  const myDeviceId = mcDeviceId();
  db.ref(`students/${studentId}/deviceId`).on('value', (snap) => {
    const current = snap.val();
    if (current && current !== myDeviceId) {
      onKicked();
    }
  });
}

function mcRequireStudentSession(redirectTo = 'index.html') {
  const s = MCSession.get();
  if (!s) { window.location.href = redirectTo; return null; }
  return s;
}
