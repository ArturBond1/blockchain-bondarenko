/**
 * app.js — Entry point. Wires up event listeners and orchestrates
 *           landing-screen logic (validation, API call, session storage).
 *
 * Loaded last so all dependencies (config, state, api, ui, quiz, results)
 * are already in scope.
 */

/* ── Landing: generate button ─────────────────────────── */

async function handleGenerate() {
  const topicVal = document.getElementById('topicInput').value.trim();

  setError('');

  if (!topicVal) {
    setError('Будь ласка, введіть тему або текст конспекту.');
    return;
  }

  state.apiKey = CONFIG.API_KEY;
  state.topic = topicVal;

  setLoading(true);
  try {
    state.questions = await fetchQuestions(CONFIG.API_KEY, topicVal);
    startQuiz();
  } catch (err) {
    setError('Помилка: ' + err.message);
  } finally {
    setLoading(false);
  }
}

/* ── Results screen buttons ───────────────────────────── */

function handleRetry() {
  startQuiz();
}
function handleNewTopic() {
  showScreen('landing');
}

/* ── Event listeners ──────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  // Landing
  document.getElementById('generateBtn').addEventListener('click', handleGenerate);

  document.getElementById('topicInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleGenerate();
  });

  // Quiz
  document.getElementById('btnNext').addEventListener('click', nextQuestion);

  // Results
  document.getElementById('btnRetry').addEventListener('click', handleRetry);
  document.getElementById('btnNewTopic').addEventListener('click', handleNewTopic);
});
