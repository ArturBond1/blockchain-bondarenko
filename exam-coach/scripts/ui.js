/**
 * ui.js — DOM helpers shared across modules.
 *
 * Exports: showScreen, setError, setLoading
 */

const SCREEN_IDS = ['landing', 'quiz', 'results'];

/**
 * Switch the visible screen.
 * @param {'landing'|'quiz'|'results'} id
 */
function showScreen(id) {
  SCREEN_IDS.forEach((screenId) => {
    document.getElementById(screenId).classList.toggle('active', screenId === id);
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/**
 * Show or hide the error message box on the landing screen.
 * @param {string} msg  - Pass '' to hide.
 */
function setError(msg) {
  const box = document.getElementById('errorBox');
  box.textContent = msg;
  box.style.display = msg ? 'block' : 'none';
}

/**
 * Toggle loading state on the "Generate" button.
 * @param {boolean} isLoading
 */
function setLoading(isLoading) {
  const btn = document.getElementById('generateBtn');
  btn.disabled = isLoading;
  btn.innerHTML = isLoading ? '<div class="dots"><span></span><span></span><span></span></div>' : 'Згенерувати тест ✨';
}
