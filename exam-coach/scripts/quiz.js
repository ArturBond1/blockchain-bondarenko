/**
 * quiz.js — Quiz screen rendering and interaction logic.
 *
 * Exports: startQuiz, nextQuestion
 * Internal: renderQuestion, selectAnswer, updateStats
 */

const LETTERS = ['A', 'B', 'C', 'D'];

/** Kick off a fresh quiz (resets state, shows quiz screen). */
function startQuiz() {
  state.resetQuiz();
  showScreen('quiz');
  renderQuestion();
}

/** Render the question at state.currentIndex. */
function renderQuestion() {
  const q = state.questions[state.currentIndex];
  const total = state.questions.length;

  // ── Header ────────────────────────────────────
  document.getElementById('qCounter').textContent = `Питання ${state.currentIndex + 1} з ${total}`;
  document.getElementById('qBadge').textContent = state.currentIndex + 1;
  document.getElementById('progressFill').style.width = `${(state.currentIndex / total) * 100}%`;
  updateStats();

  // ── Question text ──────────────────────────────
  document.getElementById('qText').textContent = q.question;

  // ── Options ───────────────────────────────────
  const grid = document.getElementById('optionsGrid');
  grid.innerHTML = '';

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'opt-btn';

    // Strip any "A. " / "A) " prefix the model may have added
    const text = opt.replace(/^[A-Da-d][.)]\s*/u, '');

    btn.innerHTML = `<span class="opt-letter">${LETTERS[i]}</span>` + `<span class="opt-text">${text}</span>`;

    btn.addEventListener('click', () => selectAnswer(i));
    grid.appendChild(btn);
  });

  // ── Reset explanation + next button ───────────
  document.getElementById('explanationBlock').classList.remove('show');

  const btnNext = document.getElementById('btnNext');
  btnNext.classList.remove('show');
  btnNext.textContent = state.currentIndex === total - 1 ? 'Показати результати 🏆' : 'Наступне питання →';
}

/**
 * Handle option selection.
 * @param {number} chosen  - Index of the option the user clicked.
 */
function selectAnswer(chosen) {
  const q = state.questions[state.currentIndex];
  const correct = q.correct;
  const btns = document.querySelectorAll('.opt-btn');

  // Disable all options immediately
  btns.forEach((b) => (b.disabled = true));

  // Highlight correct answer
  btns[correct].classList.add('correct');

  if (chosen !== correct) {
    btns[chosen].classList.add('wrong');
    state.wrongCount++;
  } else {
    state.correctCount++;
  }

  updateStats();

  // Show explanation
  document.getElementById('explanationText').textContent = q.explanation;
  document.getElementById('explanationBlock').classList.add('show');
  document.getElementById('btnNext').classList.add('show');
}

/** Advance to the next question, or show results if quiz is done. */
function nextQuestion() {
  state.currentIndex++;

  if (state.currentIndex >= state.questions.length) {
    showResults();
  } else {
    renderQuestion();
  }
}

/** Sync stat chips with current state. */
function updateStats() {
  const remaining = state.questions.length - state.currentIndex;
  document.getElementById('cntOk').textContent = state.correctCount;
  document.getElementById('cntErr').textContent = state.wrongCount;
  document.getElementById('cntRem').textContent = remaining;
}
