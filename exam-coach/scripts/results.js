/**
 * results.js — Results screen rendering.
 *
 * Exports: showResults
 */

/**
 * Ordered from highest to lowest score threshold.
 * The first level whose `min` is <= current percentage is used.
 */
const RESULT_LEVELS = [
  {
    min: 100,
    ring: 'great',
    title: 'Ідеальний результат! 🎉',
    feedback: (topic) =>
      `Ідеальний результат! Ти відмінно знаєш тему «${topic}». ` +
      `Спробуй поглибити знання або перейди до складнішої суміжної теми.`,
  },
  {
    min: 80,
    ring: 'great',
    title: 'Чудова робота! 🌟',
    feedback: (topic) =>
      `Відмінне знання теми «${topic}»! Є невеликі прогалини — ` +
      `перечитай пояснення до питань де помилився і ти готовий до іспиту.`,
  },
  {
    min: 60,
    ring: 'good',
    title: 'Непогано! 👍',
    feedback: (topic) =>
      `Непоганий рівень знань з «${topic}», але є над чим попрацювати. ` +
      `Зверни увагу на питання де помилився і повтори відповідний матеріал.`,
  },
  {
    min: 40,
    ring: 'warn',
    title: 'Є над чим попрацювати 💪',
    feedback: (topic) =>
      `Тема «${topic}» засвоєна частково. ` + `Рекомендую ще раз переглянути конспект і спробувати тест повторно.`,
  },
  {
    min: 0,
    ring: 'low',
    title: 'Не здавайся! 🔥',
    feedback: (topic) =>
      `Тема «${topic}» ще не засвоєна — і це нормально! ` +
      `Поверни підручник, вивчи базові поняття і спробуй ще раз. Ти впораєшся!`,
  },
];

/** Render the results screen from current state and switch to it. */
function showResults() {
  const total = state.questions.length;
  const pct = Math.round((state.correctCount / total) * 100);
  const level = RESULT_LEVELS.find((l) => pct >= l.min);

  // Score ring
  document.getElementById('scoreRing').className = `score-ring ${level.ring}`;
  document.getElementById('scoreVal').textContent = `${state.correctCount}/${total}`;
  document.getElementById('resPercent').textContent = `${pct}% правильних відповідей`;
  document.getElementById('resTitle').textContent = level.title;
  document.getElementById('aiFeedback').textContent = level.feedback(state.topic);

  // Fill progress bar to 100 %
  document.getElementById('progressFill').style.width = '100%';

  showScreen('results');
}
