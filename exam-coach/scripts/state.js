/**
 * state.js — Single source of truth for the app's runtime data.
 *
 * All modules read from and write to this object — no module-local state.
 */

const state = {
  /** Gemini API key entered by the user */
  apiKey: '',

  /** Topic or notes text entered by the user */
  topic: '',

  /** Array of question objects returned by the API */
  questions: [],

  /** Index of the currently displayed question */
  currentIndex: 0,

  /** Running count of correct answers */
  correctCount: 0,

  /** Running count of wrong answers */
  wrongCount: 0,

  /** Reset quiz-specific state for a new run (keeps apiKey, topic & questions) */
  resetQuiz() {
    this.currentIndex = 0;
    this.correctCount = 0;
    this.wrongCount = 0;
  },
};
