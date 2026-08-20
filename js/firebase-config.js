/* =========================================================
   MathCloud Tutorial — Firebase configuration
   -----------------------------------------------------------
   1. Go to https://console.firebase.google.com → your project
      → Project settings → General → "Your apps" → Web app.
   2. Enable "Realtime Database" (NOT Firestore) in the console
      and set its rules (see /README.md in this project).
   3. Paste your config values below. Nothing else in this file
      needs to change.
   4. For the admin login, enable "Authentication → Sign-in
      method → Email/Password" — this is the ONLY place Firebase
      Auth is used, exactly as requested (students authenticate
      purely through the Realtime Database, so a Firebase Auth
      outage never blocks student logins).
   ========================================================= */
const firebaseConfig = {
  apiKey: "AIzaSyB78-XIa4cPsOAQMWefhzGYkMGAlwNtJx8",
  authDomain: "set-3-6e04d.firebaseapp.com",
  databaseURL: "https://set-3-6e04d-default-rtdb.firebaseio.com",
  projectId: "set-3-6e04d",
  storageBucket: "set-3-6e04d.firebasestorage.app",
  messagingSenderId: "906900598918",
  appId: "1:906900598918:web:bf83e8df4f13147fe02107"
};

firebase.initializeApp(firebaseConfig);
const db = firebase.database();          // used everywhere (students, subjects, questions, attempts, devices)
const adminAuth = firebase.auth ? firebase.auth() : null; // used ONLY by admin.html

// Simple connection-state banner hook other pages can read
const MCConn = { online: navigator.onLine };
db.ref('.info/connected').on('value', (snap) => { MCConn.online = snap.val() === true; });
