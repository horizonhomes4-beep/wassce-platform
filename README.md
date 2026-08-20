# MathCloud Tutorial — WASSCE Diagnostic & Prep Platform

A UCAT-style, WASSCE-curriculum test-prep platform: diagnostic checks, topical
practice, full WASSCE-structured mock exams (Paper 1 Objective + Paper 2
Theory), rich illustrated notes, single-device student logins, an admin
console, and bulk question upload via Excel. Built on **Firebase Realtime
Database only** — no Firebase Auth for students (per your request, to avoid
Auth-service downtime affecting logins). Admin login uses Firebase
Authentication, as you asked, since it's a small, security-sensitive group.

---
## 1. Firebase setup

1. In the [Firebase Console](https://console.firebase.google.com), open your
   project **set-3-6e04d** (already wired into `js/firebase-config.js`).
2. **Realtime Database → Create database** if you haven't already (pick a
   region close to Nigeria, e.g. `europe-west1`).
3. **Authentication → Sign-in method → Email/Password → Enable.** This is
   used *only* for admin logins.
4. **Authentication → Users → Add user** — create your own admin login
   (e.g. `marshall12340@gmail.com` + a strong password). This is the account
   you'll sign in with on the **Admin** tab of the login page.
5. Paste the **Security rules** below into **Realtime Database → Rules**.

### Recommended security rules

```json
{
  "rules": {
    "subjects": {
      ".read": true,
      ".write": "auth != null"
    },
    "questions": {
      ".read": true,
      ".write": "auth != null"
    },
    "students": {
      ".read": true,
      ".write": true
    },
    "attempts": {
      ".read": true,
      ".write": true
    }
  }
}
```

**Important, please read:** because students sign in through the database
(not Firebase Auth), the Realtime Database rules **cannot cryptographically
verify which student is which** — there is no `auth.uid` to check against.
The rules above keep `subjects`/`questions` writes admin-only, but the
`students` and `attempts` nodes must stay open for students to log in and
save results without Auth. This is the direct trade-off of the "no student
Auth" requirement. It's a reasonable MVP posture (the database URL and API
key aren't secret-proof anyway), but if this ever handles sensitive data at
scale, the safer long-term fix is a small Cloud Function or App Check layer
in front of the `students`/`attempts` writes. Happy to add that later if
useful.

---
## 2. Hosting

This is a static site — every page is plain HTML/CSS/JS with no build step.
Options:
- **Firebase Hosting**: `firebase init hosting` → point it at this folder →
  `firebase deploy`.
- Or any static host (Netlify, Vercel, GitHub Pages, cPanel).

Replace `assets/logo.png` and `assets/marshall.png` with your real files —
placeholders are included so the site works out of the box.

---
## 3. First-time admin walkthrough

1. Open `index.html` → **Admin** tab → sign in with the Firebase Auth user
   you created above.
2. On the **Overview** page, click **🌱 Load starter content** — this seeds
   the full WASSCE subject list plus fully worked topics/notes/questions for
   **Mathematics, English Language and Physics** so the platform is usable
   immediately.
3. Go to **Students → + Add student**, set a name/email/temporary password,
   and tick the subjects/topics to assign.
4. Go to **Subjects & Notes** to add topics and rich notes (paste text and
   images directly, or type — Quill's toolbar handles headings, lists,
   quotes, links and images).
5. Go to **Question Bank** to add questions manually, or **download the
   sample Excel template**, fill it in, and drag it onto the upload box.
6. Go to **Mock Exam Papers** to set each subject's Paper 1/Paper 2 duration
   and question count (defaults follow the typical WASSCE pattern: ~60 min /
   50 objective questions for Paper 1; a longer, self-marked Paper 2).
7. Give the student their email + temporary password. They sign in on the
   **Student** tab — their browser/device is bound automatically on first
   login.

---
## 4. How the single-device lock works

- On login, the browser generates a random ID stored in `localStorage`
  (survives reloads, cleared if the student clears site data).
- The student record in `/students/{id}` stores that `deviceId`. A second
  login attempt from a *different* browser/device is blocked with a modal
  that shows MathCloud's contact details.
- Admin → **Devices** shows every student's bound device and a
  **Release device** button, which clears the binding so the student can
  log in fresh elsewhere.
- If an admin releases a device (or reassigns it) while the student's tab is
  open, the student is live-kicked to the login page with the same modal.

---
## 5. Data model (Realtime Database)

```
subjects/{subjectId}
  name, group, icon
  papers: { objective: {label,durationMins,questionCount}, theory: {...} }
  topics/{topicId}: { name, order, notes (rich HTML) }

questions/{subjectId}/{topicId}/{questionId}
  text, options[], correctIndex, explanation, difficulty, paper ('1'|'2')

students/{studentId}
  name, email, passwordHash (SHA-256, client-side — see note below), status,
  assignedSubjects: { subjectId: { topics: { topicId: true } } },
  deviceId, deviceLabel, deviceLoginAt, lastLoginAt, createdAt

attempts/{studentId}/{attemptId}
  mode ('diagnostic'|'practice'|'mock'), title, scorePct, correct, total,
  essayCount, startedAt, endedAt, timeUp, questions: [ ...full snapshot... ]
```

**Password note:** student passwords are hashed client-side with SHA-256
before being written to the database, so they're never stored in plain
text — but this is *not* equivalent to Firebase Auth's protections (no
salting, no rate-limiting, no server-side verification). It's a reasonable
compromise given the "RTDB-only, no Auth-downtime-risk" requirement, but
worth knowing.

---
## 6. What's fully built vs. what's scaffolded

**Fully working:** login + single-device lock, admin console (students,
content, questions, mock papers, devices), diagnostic check, topical
practice with instant feedback, WASSCE-structured mock exams (objective
auto-scored, theory self-marked with a reveal-able guide), results with
per-topic breakdown, notes with MathJax + rich formatting + read-aloud,
Excel bulk upload with a matching downloadable template, offline page, and
a modal system used for every alert (nothing relies on screen-size-cramped
native `alert()`/`confirm()`).

**Seeded but intentionally light:** only Mathematics, English Language and
Physics have starter topics/notes/questions — every other WASSCE subject
(Chemistry, Biology, Economics, Government, etc.) is in the subject list
ready to go, but topics/questions are empty until you add them via the
admin console or the Excel importer, as you asked for.

**Known scope limits, worth knowing about:**
- Theory (Paper 2) answers are self-marked against a model-answer/marking
  guide, not auto-graded — full free-text WASSCE essay marking isn't
  something a client-side app can do reliably.
- Read-aloud uses the browser's built-in Web Speech API voices (it picks
  the most natural one available per OS/browser) — voice quality varies by
  device since there's no paid neural TTS service wired in.
- Images pasted into notes are stored as base64 inside the Realtime
  Database (per your "RTDB for everything" instruction) — there's a 700KB
  per-image guard in the editor to avoid bloating records; for a lot of
  heavy image use, Firebase Storage would scale better later.
