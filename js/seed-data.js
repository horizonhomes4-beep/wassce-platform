/* =========================================================
   MathCloud Tutorial — WASSCE seed data
   Loaded once by admin.html ("Seed starter content" button).
   Covers the full WASSCE subject list (so admin only needs to
   add topics/questions, never subjects), with fully worked
   sample topics + questions for Mathematics, English Language
   and Physics so the platform is usable immediately. Everything
   else the admin adds via the dashboard or the Excel importer.
   ========================================================= */

const WASSCE_SUBJECTS = [
  { id: 'mathematics', name: 'Mathematics (Core)', group: 'Core', icon: '📐' },
  { id: 'english', name: 'English Language', group: 'Core', icon: '📖' },
  { id: 'physics', name: 'Physics', group: 'Science', icon: '⚛️' },
  { id: 'chemistry', name: 'Chemistry', group: 'Science', icon: '⚗️' },
  { id: 'biology', name: 'Biology', group: 'Science', icon: '🧬' },
  { id: 'further-maths', name: 'Further Mathematics', group: 'Science', icon: '∑' },
  { id: 'agric-science', name: 'Agricultural Science', group: 'Science', icon: '🌾' },
  { id: 'geography', name: 'Geography', group: 'Arts', icon: '🌍' },
  { id: 'economics', name: 'Economics', group: 'Commercial', icon: '📈' },
  { id: 'government', name: 'Government', group: 'Arts', icon: '🏛️' },
  { id: 'literature', name: 'Literature-in-English', group: 'Arts', icon: '📚' },
  { id: 'history', name: 'History', group: 'Arts', icon: '🏺' },
  { id: 'crs', name: 'Christian Religious Studies', group: 'Arts', icon: '✝️' },
  { id: 'irs', name: 'Islamic Religious Studies', group: 'Arts', icon: '☪️' },
  { id: 'financial-accounting', name: 'Financial Accounting', group: 'Commercial', icon: '💰' },
  { id: 'commerce', name: 'Commerce', group: 'Commercial', icon: '🏬' },
  { id: 'office-practice', name: 'Office Practice', group: 'Commercial', icon: '🗂️' },
  { id: 'civic-education', name: 'Civic Education', group: 'Core', icon: '⚖️' },
  { id: 'french', name: 'French', group: 'Languages', icon: '🇫🇷' },
  { id: 'yoruba', name: 'Yoruba', group: 'Languages', icon: '🗣️' },
  { id: 'igbo', name: 'Igbo', group: 'Languages', icon: '🗣️' },
  { id: 'hausa', name: 'Hausa', group: 'Languages', icon: '🗣️' },
  { id: 'technical-drawing', name: 'Technical Drawing', group: 'Technical', icon: '📐' },
  { id: 'food-nutrition', name: 'Food and Nutrition', group: 'Technical', icon: '🍲' },
  { id: 'computer-studies', name: 'Data Processing / Computer Studies', group: 'Technical', icon: '💻' },
  { id: 'visual-art', name: 'Fine Art', group: 'Technical', icon: '🎨' }
];

/* Typical WASSCE paper pattern per subject — admin can edit durations
   and question counts per subject in the Mock Exams tab. */
const WASSCE_PAPER_DEFAULTS = {
  objective: { label: 'Paper 1 — Objective', durationMins: 60, questionCount: 50 },
  theory:    { label: 'Paper 2 — Theory (self-marked)', durationMins: 150, questionCount: 8, answerCount: 5 }
};

const SEED_TOPICS = {
  mathematics: [
    {
      id: 'indices',
      name: 'Indices and Logarithms',
      order: 1,
      notes: `<h3>Laws of Indices</h3>
        <p>An <em>index</em> (or exponent) tells us how many times a base number is multiplied by itself.</p>
        <div class="note-callout note-key"><b>Key Laws</b>
          <ul>
            <li>\\( a^m \\times a^n = a^{m+n} \\)</li>
            <li>\\( a^m \\div a^n = a^{m-n} \\)</li>
            <li>\\( (a^m)^n = a^{mn} \\)</li>
            <li>\\( a^0 = 1, \\; a \\neq 0 \\)</li>
            <li>\\( a^{-n} = \\dfrac{1}{a^n} \\)</li>
          </ul>
        </div>
        <div class="note-callout note-example"><b>Worked Example</b>
          <p>Simplify \\( \\dfrac{2^5 \\times 2^3}{2^4} \\).</p>
          <p>\\( = 2^{5+3-4} = 2^4 = 16 \\)</p>
        </div>
        <p>Logarithms are the inverse of indices: if \\( a^x = N \\) then \\( \\log_a N = x \\).</p>`,
      questions: [
        {
          text: 'Simplify \\( \\dfrac{3^6 \\times 3^2}{3^5} \\).', options: ['3', '9', '27', '81'],
          correctIndex: 2, difficulty: 'easy', paper: '1', explanation: 'Add powers in the numerator: 6+2=8, then subtract the denominator power: 8-5=3, so the answer is \\(3^3 = 27\\).'
        },
        {
          text: 'If \\( \\log_2 x = 5 \\), find the value of \\(x\\).', options: ['10', '25', '32', '64'],
          correctIndex: 2, difficulty: 'medium', paper: '1', explanation: '\\(\\log_2 x = 5\\) means \\(2^5 = x\\), so \\(x = 32\\).'
        },
        {
          text: 'Evaluate \\( 2^{-3} \\).', options: ['-8', '-6', '1/8', '8'],
          correctIndex: 2, difficulty: 'easy', paper: '1', explanation: 'A negative index means reciprocal: \\(2^{-3} = 1/2^3 = 1/8\\).'
        }
      ]
    },
    {
      id: 'quadratic-equations',
      name: 'Quadratic Equations',
      order: 2,
      notes: `<h3>Solving Quadratic Equations</h3>
        <p>A quadratic equation has the general form \\( ax^2 + bx + c = 0 \\), where \\(a \\neq 0\\).</p>
        <div class="note-callout note-key"><b>The Quadratic Formula</b>
          <p>\\[ x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a} \\]</p>
        </div>
        <div class="note-callout note-example"><b>Worked Example</b>
          <p>Solve \\( x^2 - 5x + 6 = 0 \\) by factorisation.</p>
          <p>We need two numbers that multiply to 6 and add to -5: -2 and -3.</p>
          <p>\\( (x-2)(x-3) = 0 \\Rightarrow x = 2 \\text{ or } x = 3 \\)</p>
        </div>`,
      questions: [
        {
          text: 'Solve \\( x^2 - 7x + 12 = 0 \\).', options: ['x = 3, 4', 'x = -3, -4', 'x = 2, 6', 'x = -2, -6'],
          correctIndex: 0, difficulty: 'medium', paper: '1', explanation: 'Factors of 12 that add to -7 are -3 and -4, giving \\((x-3)(x-4)=0\\), so x = 3 or 4.'
        },
        {
          text: 'The sum of the roots of \\( 2x^2 - 8x + 3 = 0 \\) is:', options: ['4', '-4', '1.5', '3'],
          correctIndex: 0, difficulty: 'hard', paper: '1', explanation: 'Sum of roots = -b/a = -(-8)/2 = 4.'
        }
      ]
    }
  ],
  english: [
    {
      id: 'lexis-structure',
      name: 'Lexis and Structure',
      order: 1,
      notes: `<h3>Synonyms, Antonyms and Word Choice</h3>
        <p>WASSCE tests your ability to choose the word or phrase that best completes a sentence in <em>standard, formal</em> English.</p>
        <div class="note-callout note-key"><b>Exam Tip</b>
          <p>Read the full sentence first, eliminate options that change the meaning, then check grammatical agreement (tense, number, preposition).</p>
        </div>`,
      questions: [
        {
          text: 'Choose the option nearest in meaning to the underlined word: The manager was <u>reluctant</u> to sign the contract.',
          options: ['eager', 'unwilling', 'quick', 'proud'], correctIndex: 1, difficulty: 'easy', paper: '1',
          explanation: '"Reluctant" means unwilling or hesitant.'
        },
        {
          text: 'Fill the gap: Neither the students nor the teacher ____ aware of the change.',
          options: ['were', 'was', 'are', 'have been'], correctIndex: 1, difficulty: 'medium', paper: '1',
          explanation: 'With "neither...nor", the verb agrees with the noun closer to it — "teacher" is singular, so "was" is correct.'
        }
      ]
    }
  ],
  physics: [
    {
      id: 'motion',
      name: 'Motion (Kinematics)',
      order: 1,
      notes: `<h3>Equations of Motion</h3>
        <p>For an object moving with uniform acceleration \\(a\\):</p>
        <div class="note-callout note-key">
          <p>\\[ v = u + at \\]</p>
          <p>\\[ s = ut + \\tfrac{1}{2}at^2 \\]</p>
          <p>\\[ v^2 = u^2 + 2as \\]</p>
          <p>where \\(u\\)=initial velocity, \\(v\\)=final velocity, \\(a\\)=acceleration, \\(t\\)=time, \\(s\\)=displacement.</p>
        </div>`,
      questions: [
        {
          text: 'A car starts from rest and accelerates at 2 m/s² for 5 s. Find its final velocity.',
          options: ['5 m/s', '8 m/s', '10 m/s', '12 m/s'], correctIndex: 2, difficulty: 'easy', paper: '1',
          explanation: 'v = u + at = 0 + (2)(5) = 10 m/s.'
        }
      ]
    }
  ]
};
