// ============================================================
//  EduGhana — Offline E-Learning Platform
//  app.js — Full application logic
//  Storage: localStorage (works 100% offline)
// ============================================================

'use strict';

// ──────────────────────────────────────────────────────────
//  SEED DATA  (built-in lessons & quizzes)
// ──────────────────────────────────────────────────────────

const SEED_LESSONS = [
  {
    id: 'l1', subject: 'math', grade: 'B5', title: 'Introduction to Fractions',
    desc: 'Understand what fractions are and how they represent parts of a whole.',
    content: `<h1>Introduction to Fractions</h1>
<div class="lesson-meta">📐 Mathematics &nbsp;·&nbsp; Basic 5 &nbsp;·&nbsp; ~20 min read</div>
<h2>What is a Fraction?</h2>
<p>A <strong>fraction</strong> represents a part of a whole. It is written as two numbers separated by a line, for example <code>¾</code>.</p>
<ul>
  <li>The top number is called the <strong>numerator</strong> — it tells us how many parts we have.</li>
  <li>The bottom number is called the <strong>denominator</strong> — it tells us how many equal parts the whole is divided into.</li>
</ul>
<div class="highlight-box">📌 <strong>Example:</strong> If you cut a mango into 4 equal pieces and eat 1 piece, you have eaten <code>1/4</code> of the mango.</div>
<h2>Types of Fractions</h2>
<p>There are three types of fractions:</p>
<ul>
  <li><strong>Proper fractions</strong>: The numerator is less than the denominator. E.g. <code>2/5</code></li>
  <li><strong>Improper fractions</strong>: The numerator is greater than or equal to the denominator. E.g. <code>7/3</code></li>
  <li><strong>Mixed numbers</strong>: A whole number combined with a proper fraction. E.g. <code>2½</code></li>
</ul>
<h2>Equivalent Fractions</h2>
<p>Equivalent fractions are different fractions that represent the same value.</p>
<div class="highlight-box">🔢 <code>1/2 = 2/4 = 4/8</code> — all of these are equal!</div>
<p>To find equivalent fractions, multiply or divide both the numerator and denominator by the same number.</p>
<h2>Summary</h2>
<ul>
  <li>A fraction has a numerator (top) and denominator (bottom).</li>
  <li>Proper fractions are less than 1; improper fractions are greater than or equal to 1.</li>
  <li>Equivalent fractions look different but have the same value.</li>
</ul>`
  },
  {
    id: 'l2', subject: 'math', grade: 'B6', title: 'Addition & Subtraction of Fractions',
    desc: 'Learn how to add and subtract fractions with like and unlike denominators.',
    content: `<h1>Addition & Subtraction of Fractions</h1>
<div class="lesson-meta">📐 Mathematics &nbsp;·&nbsp; Basic 6 &nbsp;·&nbsp; ~25 min read</div>
<h2>Adding Fractions with the Same Denominator</h2>
<p>When the denominators are the same, simply add the numerators.</p>
<div class="highlight-box">✏️ <code>1/5 + 2/5 = 3/5</code></div>
<h2>Adding Fractions with Different Denominators</h2>
<p>Find the <strong>Lowest Common Denominator (LCD)</strong>, convert both fractions, then add.</p>
<div class="highlight-box">✏️ <code>1/3 + 1/4</code> → LCD is 12 → <code>4/12 + 3/12 = 7/12</code></div>
<h2>Subtracting Fractions</h2>
<p>The same rules apply. If denominators are different, find the LCD first, then subtract the numerators.</p>
<div class="highlight-box">✏️ <code>3/4 − 1/3</code> → LCD is 12 → <code>9/12 − 4/12 = 5/12</code></div>
<h2>Practice Tips</h2>
<ul>
  <li>Always simplify your answer to the lowest form.</li>
  <li>If the result is an improper fraction, convert it to a mixed number.</li>
</ul>`
  },
  {
    id: 'l3', subject: 'science', grade: 'B5', title: 'The Water Cycle',
    desc: 'Explore how water moves through evaporation, condensation, and precipitation.',
    content: `<h1>The Water Cycle</h1>
<div class="lesson-meta">🔬 Science &nbsp;·&nbsp; Basic 5 &nbsp;·&nbsp; ~20 min read</div>
<h2>What is the Water Cycle?</h2>
<p>The water cycle (also called the hydrological cycle) is the continuous movement of water within Earth and its atmosphere. It has no beginning or end.</p>
<h2>Main Stages</h2>
<ul>
  <li><strong>Evaporation</strong>: The sun heats water in rivers, lakes and oceans, turning it into water vapour which rises into the air.</li>
  <li><strong>Condensation</strong>: As water vapour rises and cools, it turns back into tiny water droplets, forming clouds.</li>
  <li><strong>Precipitation</strong>: When clouds become heavy with water droplets, water falls as rain, hail, sleet or snow.</li>
  <li><strong>Collection</strong>: Water collects in oceans, rivers, lakes and groundwater, and the cycle begins again.</li>
</ul>
<div class="highlight-box">🌍 <strong>Ghana fact:</strong> Ghana's rainy season (April–June and September–November) is driven by the water cycle interacting with the Inter-Tropical Convergence Zone (ITCZ).</div>
<h2>Why is the Water Cycle Important?</h2>
<p>The water cycle provides fresh water for drinking, farming, and industry. It also regulates the Earth's temperature and weather patterns.</p>`
  },
  {
    id: 'l4', subject: 'science', grade: 'B6', title: 'Photosynthesis',
    desc: 'Discover how plants use sunlight to make their own food.',
    content: `<h1>Photosynthesis</h1>
<div class="lesson-meta">🔬 Science &nbsp;·&nbsp; Basic 6 &nbsp;·&nbsp; ~20 min read</div>
<h2>What is Photosynthesis?</h2>
<p>Photosynthesis is the process by which green plants, algae and some bacteria use <strong>sunlight</strong>, <strong>water</strong> and <strong>carbon dioxide</strong> to produce <strong>glucose</strong> (food) and <strong>oxygen</strong>.</p>
<div class="highlight-box">🌿 <strong>Formula:</strong> Carbon dioxide + Water + Sunlight → Glucose + Oxygen</div>
<h2>Where Does It Happen?</h2>
<p>Photosynthesis takes place in the <strong>chloroplasts</strong> of plant cells. Chloroplasts contain a green pigment called <strong>chlorophyll</strong>, which absorbs sunlight.</p>
<h2>Why Is It Important?</h2>
<ul>
  <li>It is the base of almost all food chains on Earth.</li>
  <li>It produces the oxygen we breathe.</li>
  <li>It removes carbon dioxide from the atmosphere, helping to regulate climate.</li>
</ul>`
  },
  {
    id: 'l5', subject: 'english', grade: 'B5', title: 'Parts of Speech',
    desc: 'Learn the eight parts of speech: nouns, verbs, adjectives, and more.',
    content: `<h1>Parts of Speech</h1>
<div class="lesson-meta">📖 English &nbsp;·&nbsp; Basic 5 &nbsp;·&nbsp; ~25 min read</div>
<h2>What are Parts of Speech?</h2>
<p>Every word in a sentence has a job. The 8 parts of speech describe these jobs.</p>
<h2>The 8 Parts of Speech</h2>
<ul>
  <li><strong>Noun</strong>: A person, place, thing or idea. E.g. <em>Accra, teacher, book, love</em></li>
  <li><strong>Pronoun</strong>: Replaces a noun. E.g. <em>he, she, they, it</em></li>
  <li><strong>Verb</strong>: Shows action or state of being. E.g. <em>run, is, think</em></li>
  <li><strong>Adjective</strong>: Describes a noun. E.g. <em>tall, red, three</em></li>
  <li><strong>Adverb</strong>: Describes a verb, adjective or other adverb. E.g. <em>quickly, very, well</em></li>
  <li><strong>Preposition</strong>: Shows relationship between words. E.g. <em>in, on, under, between</em></li>
  <li><strong>Conjunction</strong>: Joins words or clauses. E.g. <em>and, but, because, or</em></li>
  <li><strong>Interjection</strong>: Expresses emotion. E.g. <em>Wow! Ouch! Hey!</em></li>
</ul>
<div class="highlight-box">✏️ <strong>Example sentence:</strong> "Kofi <em>(noun)</em> quickly <em>(adverb)</em> ran <em>(verb)</em> to <em>(preposition)</em> the tall <em>(adjective)</em> tree."</div>`
  },
  {
    id: 'l6', subject: 'english', grade: 'B6', title: 'Writing a Narrative Essay',
    desc: 'Step-by-step guide to writing a compelling story with structure and detail.',
    content: `<h1>Writing a Narrative Essay</h1>
<div class="lesson-meta">📖 English &nbsp;·&nbsp; Basic 6 &nbsp;·&nbsp; ~30 min read</div>
<h2>What is a Narrative Essay?</h2>
<p>A narrative essay tells a <strong>story</strong> from your personal experience or imagination. It uses vivid language to bring the story to life for the reader.</p>
<h2>Structure of a Narrative Essay</h2>
<ul>
  <li><strong>Introduction</strong>: Hook the reader and introduce the setting and characters.</li>
  <li><strong>Rising Action</strong>: Build up events that lead to the main problem or conflict.</li>
  <li><strong>Climax</strong>: The most exciting or important moment in the story.</li>
  <li><strong>Falling Action</strong>: Events that follow the climax as things begin to resolve.</li>
  <li><strong>Conclusion</strong>: Wrap up the story and share what you learned or felt.</li>
</ul>
<h2>Tips for Great Narrative Writing</h2>
<ul>
  <li>Use <strong>sensory details</strong> — describe what you see, hear, smell, taste and feel.</li>
  <li>Show, don't tell — instead of "I was scared," write "My hands trembled and my mouth went dry."</li>
  <li>Use dialogue to make characters feel real.</li>
  <li>Write in first person (I, we) for personal stories.</li>
</ul>`
  },
  {
    id: 'l7', subject: 'social', grade: 'B5', title: 'Ghana\'s Regions and Major Cities',
    desc: 'Explore the 16 regions of Ghana, their capitals, and key features.',
    content: `<h1>Ghana's Regions and Major Cities</h1>
<div class="lesson-meta">🌍 Social Studies &nbsp;·&nbsp; Basic 5 &nbsp;·&nbsp; ~20 min read</div>
<h2>Ghana's 16 Regions</h2>
<p>Ghana is divided into <strong>16 administrative regions</strong> since 2019. Each region has a regional capital.</p>
<ul>
  <li><strong>Greater Accra</strong> — Capital: Accra (also the national capital)</li>
  <li><strong>Ashanti</strong> — Capital: Kumasi</li>
  <li><strong>Western</strong> — Capital: Sekondi-Takoradi</li>
  <li><strong>Eastern</strong> — Capital: Koforidua</li>
  <li><strong>Central</strong> — Capital: Cape Coast</li>
  <li><strong>Volta</strong> — Capital: Ho</li>
  <li><strong>Northern</strong> — Capital: Tamale</li>
  <li><strong>Upper East</strong> — Capital: Bolgatanga</li>
  <li><strong>Upper West</strong> — Capital: Wa</li>
  <li><strong>Bono</strong> — Capital: Sunyani</li>
</ul>
<div class="highlight-box">🏙️ <strong>Did you know?</strong> Accra, the capital city, has a population of over 2 million people and is located on the Atlantic coast.</div>
<h2>Major Economic Activities by Region</h2>
<ul>
  <li>Ashanti: Gold mining, cocoa farming</li>
  <li>Western: Oil production, timber</li>
  <li>Northern: Shea butter, rice farming</li>
  <li>Greater Accra: Commerce, manufacturing, finance</li>
</ul>`
  },
  {
    id: 'l8', subject: 'social', grade: 'B6', title: 'Ghana\'s Independence',
    desc: 'The story of how Ghana became the first sub-Saharan African country to gain independence.',
    content: `<h1>Ghana's Independence</h1>
<div class="lesson-meta">🌍 Social Studies &nbsp;·&nbsp; Basic 6 &nbsp;·&nbsp; ~20 min read</div>
<h2>Background: Colonial Rule</h2>
<p>Before independence, Ghana was known as the <strong>Gold Coast</strong>, a British colony. The British arrived in the 15th century, attracted by gold and later the slave trade.</p>
<h2>The Road to Independence</h2>
<ul>
  <li><strong>1947</strong>: The United Gold Coast Convention (UGCC) was formed, calling for independence.</li>
  <li><strong>1949</strong>: Kwame Nkrumah broke away to form the <strong>Convention People's Party (CPP)</strong> with the motto "Self-Government Now."</li>
  <li><strong>1951</strong>: General elections — CPP won a landslide victory. Nkrumah became Prime Minister.</li>
  <li><strong>6 March 1957</strong>: Ghana declared independence — the first country in sub-Saharan Africa to do so.</li>
</ul>
<div class="highlight-box">🗓️ <strong>Independence Day:</strong> 6th March 1957. Kwame Nkrumah declared: "Ghana, your beloved country is free forever!"</div>
<h2>Kwame Nkrumah</h2>
<p>Nkrumah became Ghana's first Prime Minister and later first President. He championed African unity and Pan-Africanism. His image appears on the <strong>One Cedi</strong> coin.</p>`
  },
];

const SEED_QUIZZES = [
  {
    id: 'q1', subject: 'math', title: 'Fractions Quiz 1',
    questions: [
      { text: 'In the fraction 3/7, what is the denominator?', options: ['3','7','10','4'], correct: 1 },
      { text: 'Which of these is a proper fraction?', options: ['5/3','7/2','2/5','9/4'], correct: 2 },
      { text: 'What is 1/4 + 2/4?', options: ['3/8','3/4','2/4','1/2'], correct: 1 },
      { text: 'Equivalent fraction of 1/2 is:', options: ['2/6','3/4','4/8','3/5'], correct: 2 },
      { text: 'What is 5/6 − 1/6?', options: ['4/12','6/6','4/6','2/3'], correct: 2 },
    ]
  },
  {
    id: 'q2', subject: 'science', title: 'Water Cycle Quiz',
    questions: [
      { text: 'What is the process of water turning into vapour called?', options: ['Condensation','Precipitation','Evaporation','Collection'], correct: 2 },
      { text: 'Which part of the water cycle produces clouds?', options: ['Evaporation','Condensation','Precipitation','Transpiration'], correct: 1 },
      { text: 'Rain, snow and hail are all examples of:', options: ['Evaporation','Condensation','Precipitation','Transpiration'], correct: 2 },
      { text: 'What energy source drives the water cycle?', options: ['Wind','The Moon','Gravity','The Sun'], correct: 3 },
      { text: 'Water that soaks into the ground is called:', options: ['Run-off','Groundwater','Condensation','Precipitation'], correct: 1 },
    ]
  },
  {
    id: 'q3', subject: 'english', title: 'Parts of Speech Quiz',
    questions: [
      { text: '"Quickly" in "She ran quickly" is a:', options: ['Noun','Verb','Adjective','Adverb'], correct: 3 },
      { text: 'Which word is a conjunction?', options: ['Beautiful','Because','Softly','Table'], correct: 1 },
      { text: '"Accra" is an example of a:', options: ['Pronoun','Verb','Noun','Preposition'], correct: 2 },
      { text: 'Which of these is a pronoun?', options: ['Tall','Run','They','Under'], correct: 2 },
      { text: '"Wow!" is an example of a/an:', options: ['Noun','Adjective','Conjunction','Interjection'], correct: 3 },
    ]
  },
  {
    id: 'q4', subject: 'social', title: 'Ghana Independence Quiz',
    questions: [
      { text: 'On what date did Ghana gain independence?', options: ['6 March 1947','6 March 1957','1 July 1960','6 March 1966'], correct: 1 },
      { text: 'What was Ghana called before independence?', options: ['Gold Coast','Ashanti Empire','Guinea Coast','Ivory Coast'], correct: 0 },
      { text: 'Who was Ghana\'s first Prime Minister?', options: ['J.B. Danquah','Kofi Atta Anan','Kwame Nkrumah','Jerry Rawlings'], correct: 2 },
      { text: 'Which political party did Nkrumah form?', options: ['UGCC','CPP','NDC','NPP'], correct: 1 },
      { text: 'Ghana was the _____ country in sub-Saharan Africa to gain independence.', options: ['Second','Third','First','Fourth'], correct: 2 },
    ]
  },
];

// ──────────────────────────────────────────────────────────
//  STORAGE HELPERS
// ──────────────────────────────────────────────────────────

const DB = {
  get: (key, fallback = null) => {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set: (key, val) => {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch(e) { console.warn('Storage full'); }
  },
  push: (key, item, maxItems = 100) => {
    const arr = DB.get(key, []);
    arr.push(item);
    if (arr.length > maxItems) arr.splice(0, arr.length - maxItems);
    DB.set(key, arr);
  }
};

// ──────────────────────────────────────────────────────────
//  APP STATE
// ──────────────────────────────────────────────────────────

let state = {
  role: DB.get('role', 'student'),         // 'student' | 'teacher'
  currentView: 'dashboard',
  lessons: [],
  quizzes: [],
  activeLesson: null,
  activeQuiz: null,
  quizState: {
    current: 0,
    answers: [],
    answered: false
  },
  filter: 'all',
  completedLessons: DB.get('completedLessons', []),
  quizHistory: DB.get('quizHistory', []),
};

// ──────────────────────────────────────────────────────────
//  INIT
// ──────────────────────────────────────────────────────────

function init() {
  // Merge seed + teacher-created lessons/quizzes
  const teacherLessons = DB.get('teacherLessons', []);
  const teacherQuizzes = DB.get('teacherQuizzes', []);
  state.lessons = [...SEED_LESSONS, ...teacherLessons];
  state.quizzes = [...SEED_QUIZZES, ...teacherQuizzes];

  // Role
  state.role = DB.get('role', 'student');
  document.getElementById('userRole').textContent =
    state.role === 'teacher' ? '👩‍🏫 Teacher' : '🎒 Student';

  // Nav role-based
  updateNavForRole();

  // Render dashboard
  renderDashboard();

  // Offline detection
  handleOffline();

  // Nav link events
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const view = link.dataset.view;
      if (view) switchView(view);
    });
  });

  // Filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.filter = btn.dataset.subject;
      renderAllLessons();
    });
  });

  // Switch role
  document.getElementById('switchRole').addEventListener('click', switchRole);

  // Hamburger
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
  });
}

function updateNavForRole() {
  const teacherLink = document.querySelector('[data-view="teacher"]');
  if (state.role === 'teacher') {
    if (!teacherLink) {
      const nl = document.getElementById('navLinks');
      const a = document.createElement('a');
      a.href = '#'; a.className = 'nav-link'; a.dataset.view = 'teacher';
      a.textContent = 'Upload';
      a.addEventListener('click', e => { e.preventDefault(); switchView('teacher'); });
      nl.appendChild(a);
    }
  } else {
    if (teacherLink) teacherLink.remove();
  }
}

function switchRole() {
  state.role = state.role === 'student' ? 'teacher' : 'student';
  DB.set('role', state.role);
  document.getElementById('userRole').textContent =
    state.role === 'teacher' ? '👩‍🏫 Teacher' : '🎒 Student';
  updateNavForRole();
  showToast(state.role === 'teacher' ? 'Switched to Teacher mode' : 'Switched to Student mode');
}

// ──────────────────────────────────────────────────────────
//  VIEW ROUTER
// ──────────────────────────────────────────────────────────

function switchView(viewName) {
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById('view-' + viewName);
  if (target) { target.classList.add('active'); state.currentView = viewName; }

  document.querySelectorAll('.nav-link').forEach(l => {
    l.classList.toggle('active', l.dataset.view === viewName);
  });

  // Close mobile menu
  document.getElementById('navLinks').classList.remove('open');

  // Lazy render
  if (viewName === 'lessons')   renderAllLessons();
  if (viewName === 'quizzes')   renderQuizGrid();
  if (viewName === 'progress')  renderProgress();
  if (viewName === 'dashboard') renderDashboard();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ──────────────────────────────────────────────────────────
//  DASHBOARD
// ──────────────────────────────────────────────────────────

function renderDashboard() {
  // Stats
  document.getElementById('statLessons').textContent = state.lessons.length;
  document.getElementById('statQuizzes').textContent = state.quizzes.length;
  document.getElementById('statCompleted').textContent = todayCompleted();
  const best = bestScore();
  document.getElementById('statScore').textContent = best ? best + '%' : '—';

  // Recent lessons (last 4)
  const recent = state.lessons.slice(-4).reverse();
  renderLessonCards(recent, 'recentLessons');
}

function todayCompleted() {
  const today = new Date().toDateString();
  return state.quizHistory.filter(h => new Date(h.date).toDateString() === today).length;
}

function bestScore() {
  if (!state.quizHistory.length) return null;
  return Math.max(...state.quizHistory.map(h => h.pct));
}

// ──────────────────────────────────────────────────────────
//  LESSONS
// ──────────────────────────────────────────────────────────

function renderAllLessons() {
  const filtered = state.filter === 'all'
    ? state.lessons
    : state.lessons.filter(l => l.subject === state.filter);
  renderLessonCards(filtered, 'allLessons');
}

function renderLessonCards(lessons, containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (!lessons.length) {
    container.innerHTML = `<div class="empty-state"><div class="icon">📭</div><p>No lessons found.</p></div>`;
    return;
  }

  const subjectNames = { math: 'Mathematics', science: 'Science', english: 'English', social: 'Social Studies' };
  container.innerHTML = lessons.map(l => {
    const done = state.completedLessons.includes(l.id);
    return `
    <div class="lesson-card" data-subject="${l.subject}" onclick="openLesson('${l.id}')">
      <div class="card-subject">${subjectNames[l.subject] || l.subject}</div>
      <div class="card-title">${l.title}</div>
      <div class="card-meta">
        <span>📚 ${l.grade}</span>
        ${done ? '<span class="card-badge done">✓ Done</span>' : '<span class="card-badge">New</span>'}
      </div>
      <div class="card-desc">${l.desc}</div>
    </div>`;
  }).join('');
}

function openLesson(id) {
  const lesson = state.lessons.find(l => l.id === id);
  if (!lesson) return;
  state.activeLesson = lesson;

  document.getElementById('readerBreadcrumb').textContent = lesson.title;
  document.getElementById('lessonContent').innerHTML = lesson.content;

  // Prev / Next
  const idx = state.lessons.indexOf(lesson);
  const prevBtn = document.getElementById('prevLesson');
  const nextBtn = document.getElementById('nextLesson');
  prevBtn.disabled = idx === 0;
  nextBtn.disabled = idx === state.lessons.length - 1;
  prevBtn.onclick = () => openLesson(state.lessons[idx - 1]?.id);
  nextBtn.onclick = () => openLesson(state.lessons[idx + 1]?.id);

  // Mark completed
  if (!state.completedLessons.includes(id)) {
    state.completedLessons.push(id);
    DB.set('completedLessons', state.completedLessons);
  }

  switchView('reader');
}

// ──────────────────────────────────────────────────────────
//  QUIZZES
// ──────────────────────────────────────────────────────────

function renderQuizGrid() {
  const subjectNames = { math: 'Mathematics', science: 'Science', english: 'English', social: 'Social Studies' };
  const container = document.getElementById('quizGrid');
  container.innerHTML = state.quizzes.map(q => `
    <div class="quiz-card-item">
      <div class="q-subject">${subjectNames[q.subject] || q.subject}</div>
      <div class="q-title">${q.title}</div>
      <div class="q-info">
        <span>📝 ${q.questions.length} questions</span>
        ${quizBestScore(q.id) !== null ? `<span>🏆 Best: ${quizBestScore(q.id)}%</span>` : ''}
      </div>
      <button class="quiz-start-btn" onclick="startQuiz('${q.id}')">Start Quiz →</button>
    </div>
  `).join('');
}

function quizBestScore(qid) {
  const scores = state.quizHistory.filter(h => h.quizId === qid).map(h => h.pct);
  return scores.length ? Math.max(...scores) : null;
}

function startQuiz(id) {
  const quiz = state.quizzes.find(q => q.id === id);
  if (!quiz) return;
  state.activeQuiz = quiz;
  state.quizState = { current: 0, answers: [], answered: false };
  renderQuizQuestion();
  switchView('quiz-runner');
}

function renderQuizQuestion() {
  const { current, answered } = state.quizState;
  const quiz = state.activeQuiz;
  const q = quiz.questions[current];
  const total = quiz.questions.length;

  document.getElementById('quizCounter').textContent = `${current + 1} / ${total}`;
  document.getElementById('quizProgressFill').style.width = `${((current + 1) / total) * 100}%`;
  document.getElementById('questionNum').textContent = `Question ${current + 1}`;
  document.getElementById('questionText').textContent = q.text;

  const letters = ['A','B','C','D'];
  document.getElementById('optionsGrid').innerHTML = q.options.map((opt, i) => `
    <button class="option-btn" id="opt-${i}" onclick="selectAnswer(${i})" ${answered ? 'disabled' : ''}>
      <span class="option-letter">${letters[i]}</span>
      ${opt}
    </button>
  `).join('');

  document.getElementById('nextQuestion').style.display = answered ? 'block' : 'none';
}

function selectAnswer(idx) {
  if (state.quizState.answered) return;
  state.quizState.answered = true;
  state.quizState.answers.push(idx);

  const q = state.activeQuiz.questions[state.quizState.current];
  const opts = document.querySelectorAll('.option-btn');
  opts.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add('correct');
    else if (i === idx && i !== q.correct) btn.classList.add('wrong');
  });

  const nextBtn = document.getElementById('nextQuestion');
  const isLast = state.quizState.current === state.activeQuiz.questions.length - 1;
  nextBtn.textContent = isLast ? 'See Results 🏆' : 'Next →';
  nextBtn.style.display = 'block';
}

function nextQuestion() {
  const { current, answers } = state.quizState;
  const total = state.activeQuiz.questions.length;

  if (current + 1 >= total) {
    finishQuiz();
    return;
  }
  state.quizState.current++;
  state.quizState.answered = false;
  renderQuizQuestion();
}

function finishQuiz() {
  const quiz = state.activeQuiz;
  const { answers } = state.quizState;
  let correct = 0;
  quiz.questions.forEach((q, i) => { if (answers[i] === q.correct) correct++; });
  const total = quiz.questions.length;
  const pct = Math.round((correct / total) * 100);

  // Save to history
  const record = { quizId: quiz.id, title: quiz.title, score: correct, total, pct, date: new Date().toISOString() };
  state.quizHistory.push(record);
  DB.set('quizHistory', state.quizHistory);

  // Show result
  const icon = pct >= 80 ? '🏆' : pct >= 60 ? '👍' : '📚';
  const msg = pct >= 80 ? 'Excellent work! Keep it up!' : pct >= 60 ? 'Good effort! Review the lesson and try again.' : 'Keep studying! You can do better.';
  document.getElementById('resultIcon').textContent = icon;
  document.getElementById('resultTitle').textContent = pct >= 80 ? 'Well Done!' : pct >= 60 ? 'Good Job!' : 'Keep Trying!';
  document.getElementById('resultScore').textContent = `${correct} / ${total}`;
  document.getElementById('resultMsg').textContent = `${pct}% — ${msg}`;

  switchView('quiz-result');
  renderDashboard(); // update stats
}

function exitQuiz() {
  state.activeQuiz = null;
  switchView('quizzes');
}

// ──────────────────────────────────────────────────────────
//  PROGRESS
// ──────────────────────────────────────────────────────────

function renderProgress() {
  const subjects = ['math', 'science', 'english', 'social'];
  const subjectNames = { math: 'Mathematics', science: 'Science', english: 'English', social: 'Social Studies' };
  const colors = { math: '#d4a843', science: '#3aad72', english: '#5b8fd4', social: '#c2603a' };

  const grid = document.getElementById('progressGrid');
  grid.innerHTML = subjects.map(s => {
    const total = state.lessons.filter(l => l.subject === s).length;
    const done = state.completedLessons.filter(id => {
      const l = state.lessons.find(x => x.id === id);
      return l && l.subject === s;
    }).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return `
    <div class="progress-subject-card">
      <div class="subj-name" style="color:${colors[s]}">${subjectNames[s]}</div>
      <div class="progress-bar-wrap">
        <div class="progress-bar-fill" style="width:${pct}%;background:${colors[s]}"></div>
      </div>
      <div class="progress-pct">${done} / ${total} lessons completed (${pct}%)</div>
    </div>`;
  }).join('');

  // Score table
  const tbody = document.getElementById('scoreBody');
  if (!state.quizHistory.length) {
    tbody.innerHTML = `<tr><td colspan="3" style="text-align:center;color:var(--text-muted);padding:24px">No quizzes taken yet.</td></tr>`;
    return;
  }
  tbody.innerHTML = [...state.quizHistory].reverse().slice(0, 20).map(h => `
    <tr>
      <td>${h.title}</td>
      <td><strong style="color:${h.pct>=80?'var(--green-lt)':h.pct>=60?'var(--gold)':'var(--orange-lt)'}">${h.score}/${h.total} (${h.pct}%)</strong></td>
      <td style="color:var(--text-muted)">${new Date(h.date).toLocaleDateString('en-GH', {day:'numeric',month:'short'})}</td>
    </tr>
  `).join('');
}

// ──────────────────────────────────────────────────────────
//  TEACHER PANEL
// ──────────────────────────────────────────────────────────

let questionCount = 1;

function addQuestion() {
  questionCount++;
  const container = document.getElementById('quizQuestions');
  const div = document.createElement('div');
  div.className = 'question-builder';
  div.dataset.qnum = questionCount;
  div.innerHTML = `
    <strong>Q${questionCount}</strong>
    <input type="text" class="q-text" placeholder="Question text" />
    <div class="options-builder">
      <input type="text" class="q-opt" placeholder="Option A" />
      <input type="text" class="q-opt" placeholder="Option B" />
      <input type="text" class="q-opt" placeholder="Option C" />
      <input type="text" class="q-opt" placeholder="Option D" />
    </div>
    <div class="form-group">
      <label>Correct Answer</label>
      <select class="q-correct">
        <option value="0">A</option>
        <option value="1">B</option>
        <option value="2">C</option>
        <option value="3">D</option>
      </select>
    </div>`;
  container.appendChild(div);
}

function teacherUploadLesson() {
  const title   = document.getElementById('lessonTitle').value.trim();
  const subject = document.getElementById('lessonSubject').value;
  const grade   = document.getElementById('lessonGrade').value;
  const body    = document.getElementById('lessonBody').value.trim();
  const msgEl   = document.getElementById('lessonSaveMsg');

  if (!title || !body) { msgEl.style.color = 'var(--orange-lt)'; msgEl.textContent = '⚠ Please fill in all fields.'; return; }

  const id = 'tl_' + Date.now();
  const lesson = {
    id, subject, grade, title,
    desc: body.substring(0, 100) + (body.length > 100 ? '…' : ''),
    content: `<h1>${title}</h1><div class="lesson-meta">${grade}</div>${bodyToHtml(body)}`
  };

  const existing = DB.get('teacherLessons', []);
  existing.push(lesson);
  DB.set('teacherLessons', existing);
  state.lessons = [...SEED_LESSONS, ...existing];

  msgEl.style.color = 'var(--green-lt)';
  msgEl.textContent = '✓ Lesson saved successfully!';
  document.getElementById('lessonTitle').value = '';
  document.getElementById('lessonBody').value = '';
  showToast('Lesson "' + title + '" saved!');
  renderDashboard();
  setTimeout(() => msgEl.textContent = '', 3000);
}

function teacherSaveQuiz() {
  const title   = document.getElementById('quizTitle').value.trim();
  const subject = document.getElementById('quizSubject').value;
  const msgEl   = document.getElementById('quizSaveMsg');

  if (!title) { msgEl.style.color = 'var(--orange-lt)'; msgEl.textContent = '⚠ Please enter a quiz title.'; return; }

  const builders = document.querySelectorAll('.question-builder');
  const questions = [];

  for (const b of builders) {
    const text = b.querySelector('.q-text').value.trim();
    const opts = [...b.querySelectorAll('.q-opt')].map(i => i.value.trim());
    const correct = parseInt(b.querySelector('.q-correct').value);
    if (!text || opts.some(o => !o)) {
      msgEl.style.color = 'var(--orange-lt)';
      msgEl.textContent = '⚠ Fill in all question fields.';
      return;
    }
    questions.push({ text, options: opts, correct });
  }

  const id = 'tq_' + Date.now();
  const quiz = { id, subject, title, questions };
  const existing = DB.get('teacherQuizzes', []);
  existing.push(quiz);
  DB.set('teacherQuizzes', existing);
  state.quizzes = [...SEED_QUIZZES, ...existing];

  msgEl.style.color = 'var(--green-lt)';
  msgEl.textContent = `✓ Quiz "${title}" saved with ${questions.length} questions!`;
  document.getElementById('quizTitle').value = '';
  document.getElementById('quizQuestions').innerHTML = `
    <div class="question-builder" data-qnum="1">
      <strong>Q1</strong>
      <input type="text" class="q-text" placeholder="Question text" />
      <div class="options-builder">
        <input type="text" class="q-opt" placeholder="Option A" />
        <input type="text" class="q-opt" placeholder="Option B" />
        <input type="text" class="q-opt" placeholder="Option C" />
        <input type="text" class="q-opt" placeholder="Option D" />
      </div>
      <div class="form-group">
        <label>Correct Answer</label>
        <select class="q-correct">
          <option value="0">A</option>
          <option value="1">B</option>
          <option value="2">C</option>
          <option value="3">D</option>
        </select>
      </div>
    </div>`;
  questionCount = 1;
  showToast('Quiz saved!');
  renderDashboard();
  setTimeout(() => msgEl.textContent = '', 3000);
}

function bodyToHtml(text) {
  return text.split('\n\n')
    .filter(Boolean)
    .map(p => `<p>${p.replace(/\n/g, '<br/>')}</p>`)
    .join('');
}

// ──────────────────────────────────────────────────────────
//  OFFLINE DETECTION
// ──────────────────────────────────────────────────────────

function handleOffline() {
  const banner = document.getElementById('offline-banner');
  function update() {
    if (!navigator.onLine) banner.classList.remove('hidden');
    else banner.classList.add('hidden');
  }
  window.addEventListener('offline', update);
  window.addEventListener('online', update);
  update();
}

// ──────────────────────────────────────────────────────────
//  SERVICE WORKER REGISTRATION (PWA)
// ──────────────────────────────────────────────────────────

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then(() => console.log('[EduGhana] Service Worker registered ✓'))
      .catch(err => console.warn('[EduGhana] SW registration failed:', err));
  });
}

// ──────────────────────────────────────────────────────────
//  TOAST
// ──────────────────────────────────────────────────────────

let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), 3000);
}

// ──────────────────────────────────────────────────────────
//  BOOT
// ──────────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', init);
