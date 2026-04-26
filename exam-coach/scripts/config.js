/**
 * config.js — App-wide constants
 */

const CONFIG = Object.freeze({
  /** Groq API key — load from scripts/env.js (gitignored) */
  API_KEY: window.GROQ_API_KEY || '',

  /** Groq model to use */
  MODEL: 'llama-3.3-70b-versatile',

  /** Groq chat completions endpoint */
  API_BASE: 'https://api.groq.com/openai/v1/chat/completions',

  /** Number of questions per quiz */
  QUESTIONS_COUNT: 5,

  /** System instruction sent to the model */
  SYSTEM_PROMPT:
    'Ти репетитор. Генеруй рівно 5 тестових питань за темою користувача. ' +
    'Питання мають бути різного рівня складності — від базового до поглибленого. ' +
    'Для кожного питання надай рівно 4 варіанти відповіді. ' +
    'Вкажи індекс правильного варіанту (0–3). ' +
    'Додай коротке, але змістовне пояснення чому відповідь правильна. ' +
    'Відповідай ТІЛЬКИ валідним JSON без жодного тексту до або після.',
});
