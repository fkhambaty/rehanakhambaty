// Quiz Engine
(function(){
  const params = new URLSearchParams(location.search);
  const course = params.get('course') || 'abacus';
  const level = parseInt(params.get('level') || '1', 10);

  const studentInfoSection = document.getElementById('studentInfoSection');
  const quizSection = document.getElementById('quizSection');
  const resultsSection = document.getElementById('resultsSection');

  const quizTitleEl = document.getElementById('quizTitle');
  const questionCounterEl = document.getElementById('questionCounter');
  const progressFillEl = document.getElementById('progressFill');
  const timerDisplayEl = document.getElementById('timerDisplay');
  const questionTextEl = document.getElementById('questionText');
  const optionsContainerEl = document.getElementById('optionsContainer');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const submitBtn = document.getElementById('submitBtn');
  const questionDotsEl = document.getElementById('questionDots');

  const studentInfoForm = document.getElementById('studentInfoForm');

  const emailForm = document.getElementById('resultsEmailForm');
  const emailSubject = document.getElementById('emailSubject');
  const emailStudentName = document.getElementById('emailStudentName');
  const emailStudentAge = document.getElementById('emailStudentAge');
  const emailQuizName = document.getElementById('emailQuizName');
  const emailDateTime = document.getElementById('emailDateTime');
  const emailCorrect = document.getElementById('emailCorrect');
  const emailWrong = document.getElementById('emailWrong');
  const emailScore = document.getElementById('emailScore');
  const emailDetails = document.getElementById('emailDetails');

  // Results elements
  const studentNameDisplay = document.getElementById('studentNameDisplay');
  const correctCountEl = document.getElementById('correctCount');
  const wrongCountEl = document.getElementById('wrongCount');
  const scorePercentageEl = document.getElementById('scorePercentage');

  // Init title
  const quizTitle = window.getQuizTitle ? window.getQuizTitle(course, level) : `Quiz`;
  if (quizTitleEl) quizTitleEl.textContent = quizTitle;

  let quizQuestions = [];
  let answers = []; // stores selected option index for each question (0-3) or null
  let current = 0;
  let timerStart = Date.now();
  let timerInterval = null;

  function startTimer() {
    timerStart = Date.now();
    timerInterval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - timerStart) / 1000);
      const mm = String(Math.floor(elapsed / 60)).padStart(2, '0');
      const ss = String(elapsed % 60).padStart(2, '0');
      timerDisplayEl.textContent = `${mm}:${ss}`;
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) clearInterval(timerInterval);
  }

  function loadQuestions() {
    quizQuestions = window.generateQuizQuestions ? window.generateQuizQuestions(course, level) : [];
    answers = new Array(quizQuestions.length).fill(null);
    buildDots();
    renderQuestion(0);
  }

  function buildDots() {
    questionDotsEl.innerHTML = '';
    quizQuestions.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.className = 'q-dot';
      dot.textContent = String(idx + 1);
      dot.addEventListener('click', () => gotoQuestion(idx));
      questionDotsEl.appendChild(dot);
    });
  }

  function updateDots() {
    Array.from(questionDotsEl.children).forEach((dot, idx) => {
      dot.classList.toggle('current', idx === current);
      dot.classList.toggle('answered', answers[idx] !== null);
    });
  }

  function renderQuestion(index) {
    current = index;
    const q = quizQuestions[current];
    if (!q) return;

    // header
    if (questionCounterEl) questionCounterEl.textContent = `Question ${current + 1} of ${quizQuestions.length}`;
    const progress = Math.round(((current) / quizQuestions.length) * 100);
    if (progressFillEl) progressFillEl.style.width = `${progress}%`;

    // body
    questionTextEl.textContent = q.text;
    optionsContainerEl.innerHTML = '';
    q.options.forEach((opt, i) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'option-btn' + (answers[current] === i ? ' selected' : '');
      btn.innerHTML = `<span class="option-letter">${String.fromCharCode(65 + i)}</span><span class="option-text">${opt}</span>`;
      btn.addEventListener('click', () => selectOption(i));
      optionsContainerEl.appendChild(btn);
    });

    prevBtn.disabled = current === 0;
    nextBtn.style.display = current < quizQuestions.length - 1 ? 'inline-flex' : 'none';
    submitBtn.style.display = current === quizQuestions.length - 1 ? 'inline-flex' : 'none';

    updateDots();
  }

  function selectOption(i) {
    answers[current] = i;
    renderQuestion(current);
  }

  function gotoQuestion(i) {
    renderQuestion(i);
  }

  function nextQuestion() {
    if (current < quizQuestions.length - 1) renderQuestion(current + 1);
  }

  function prevQuestion() {
    if (current > 0) renderQuestion(current - 1);
  }

  function computeResults() {
    let correct = 0;
    const details = [];
    quizQuestions.forEach((q, idx) => {
      const sel = answers[idx];
      const isCorrect = sel === q.correctIndex;
      if (isCorrect) correct++;
      details.push({
        q: q.text,
        selected: sel != null ? q.options[sel] : null,
        correct: q.options[q.correctIndex],
        ok: isCorrect
      });
    });
    const wrong = quizQuestions.length - correct;
    const percent = Math.round((correct / quizQuestions.length) * 100);
    return { correct, wrong, percent, details };
  }

  function showResults() {
    stopTimer();
    const res = computeResults();
    correctCountEl.textContent = String(res.correct);
    wrongCountEl.textContent = String(res.wrong);
    scorePercentageEl.textContent = `${res.percent}%`;

    // Email prep
    const dt = new Date();
    const dtStr = `${dt.toLocaleDateString()} ${dt.toLocaleTimeString()}`;
    emailSubject.value = `${quizTitle} - ${res.percent}%`;
    emailStudentName.value = document.getElementById('studentName').value;
    emailStudentAge.value = document.getElementById('studentAge').value;
    emailQuizName.value = quizTitle;
    emailDateTime.value = dtStr;
    emailCorrect.value = String(res.correct);
    emailWrong.value = String(res.wrong);
    emailScore.value = `${res.percent}%`;
    emailDetails.value = JSON.stringify(res.details);

    // Show name on results
    studentNameDisplay.textContent = `${emailStudentName.value} • Age ${emailStudentAge.value} • ${quizTitle}`;

    // Swap sections
    studentInfoSection.style.display = 'none';
    quizSection.style.display = 'none';
    resultsSection.style.display = '';

    // Auto-submit results email
    setTimeout(() => {
      emailForm.submit();
    }, 300);
  }

  // Handlers
  prevBtn.addEventListener('click', prevQuestion);
  nextBtn.addEventListener('click', nextQuestion);
  submitBtn.addEventListener('click', showResults);

  studentInfoForm.addEventListener('submit', function(e){
    e.preventDefault();
    // Validate basic
    const name = document.getElementById('studentName').value.trim();
    const age = document.getElementById('studentAge').value.trim();
    if (!name || !age) return;

    // Start quiz
    studentInfoSection.style.display = 'none';
    quizSection.style.display = '';
    startTimer();
    loadQuestions();
  });

  // Init page title on header if present
  const pageHeader = document.getElementById('quizTitleHeader');
  if (pageHeader) pageHeader.textContent = quizTitle;
})();

