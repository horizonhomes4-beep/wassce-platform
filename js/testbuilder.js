/* =========================================================
   MathCloud Tutorial — test/attempt builders
   Every entry point (practice, diagnostic, mock) funnels through
   here so test-player.html only ever needs one code path.
   ========================================================= */
function mcShuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

async function mcFetchTopicQuestions(subjectId, topicId, subjectName, topicName) {
  const snap = await db.ref(`questions/${subjectId}/${topicId}`).once('value');
  const obj = snap.val() || {};
  return Object.entries(obj).map(([id, q]) => ({ id, subjectId, subjectName, topicId, topicName, ...q }));
}

async function mcFetchSubjectQuestions(subjectId, subjectName, topicFilterIds = null) {
  const topicsSnap = await db.ref(`subjects/${subjectId}/topics`).once('value');
  const topics = topicsSnap.val() || {};
  let all = [];
  for (const [topicId, t] of Object.entries(topics)) {
    if (topicFilterIds && !topicFilterIds.includes(topicId)) continue;
    const qs = await mcFetchTopicQuestions(subjectId, topicId, subjectName, t.name);
    all = all.concat(qs);
  }
  return all;
}

function mcLaunchTest(config) {
  sessionStorage.setItem('mc_active_test', JSON.stringify(config));
  window.location.href = 'test-player.html';
}

/** Practice: one topic, objective only, immediate feedback, untimed, random order, capped at 20. */
async function mcStartPractice(subjectId, topicId, subjectName, topicName) {
  const pool = (await mcFetchTopicQuestions(subjectId, topicId, subjectName, topicName)).filter(q => q.paper !== '2');
  if (!pool.length) { MCModal.warn('No questions yet', 'Your administrator hasn\u2019t uploaded practice questions for this topic yet. Try the notes in the meantime.'); return; }
  const questions = mcShuffle(pool).slice(0, 20);
  mcLaunchTest({
    mode: 'practice', modeLabel: 'Practice · Instant feedback', title: `${subjectName} · ${topicName}`,
    timedSeconds: null, showExplanationImmediately: true, questions
  });
}

/** Diagnostic: spread across every assigned subject/topic, no immediate feedback, generous timer. */
async function mcStartDiagnostic(studentId, assignedSubjects, subjectsMeta) {
  let questions = [];
  for (const [subjectId, entry] of Object.entries(assignedSubjects)) {
    const subjectName = subjectsMeta[subjectId]?.name || subjectId;
    const topicIds = Object.keys(entry.topics || {});
    if (!topicIds.length) continue;
    for (const topicId of topicIds) {
      const topicName = subjectsMeta[subjectId]?.topics?.[topicId]?.name || '';
      const pool = (await mcFetchTopicQuestions(subjectId, topicId, subjectName, topicName)).filter(q => q.paper !== '2');
      questions = questions.concat(mcShuffle(pool).slice(0, 3)); // sample a few per topic
    }
  }
  if (!questions.length) { MCModal.warn('Nothing to diagnose yet', 'No practice questions are available for your assigned subjects yet.'); return; }
  questions = mcShuffle(questions).slice(0, 60);
  mcLaunchTest({
    mode: 'diagnostic', modeLabel: 'Diagnostic Check', title: 'WASSCE Diagnostic Check',
    timedSeconds: Math.max(900, questions.length * 60), showExplanationImmediately: false, questions
  });
}

/** Mock exam: one subject, one paper (objective or theory), matches WASSCE timing/question count. */
async function mcStartMock(subjectId, subjectName, paperType, paperDef) {
  const pool = (await mcFetchSubjectQuestions(subjectId, subjectName)).filter(q => (q.paper || '1') === (paperType === 'theory' ? '2' : '1'));
  if (!pool.length) { MCModal.warn('No mock questions yet', `Your administrator hasn\u2019t uploaded ${paperType} questions for ${subjectName} yet.`); return; }
  const count = paperType === 'theory' ? (paperDef.questionCount || 8) : (paperDef.questionCount || 50);
  const questions = mcShuffle(pool).slice(0, Math.min(count, pool.length));
  mcLaunchTest({
    mode: 'mock', modeLabel: `Mock Exam · ${paperDef.label}`, title: `${subjectName} — ${paperDef.label}`,
    timedSeconds: (paperDef.durationMins || 60) * 60, showExplanationImmediately: false, questions
  });
}
