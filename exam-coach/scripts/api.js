/**
 * api.js — Groq API communication layer.
 *
 * Exports: fetchQuestions(apiKey, topic) → Promise<Question[]>
 *
 * Question shape:
 *   { question: string, options: string[4], correct: 0-3, explanation: string }
 */

const JSON_SCHEMA_PROMPT =
  '\n\nВідповідай ТІЛЬКИ валідним JSON такого формату (без тексту до або після):\n' +
  '{\n' +
  '  "questions": [\n' +
  '    {\n' +
  '      "question": "текст питання",\n' +
  '      "options": ["варіант 1", "варіант 2", "варіант 3", "варіант 4"],\n' +
  '      "correct": 0,\n' +
  '      "explanation": "пояснення чому ця відповідь правильна"\n' +
  '    }\n' +
  '  ]\n' +
  '}';

/**
 * Call the Groq API and return parsed questions array.
 *
 * @param {string} apiKey  - Groq API key
 * @param {string} topic   - User's topic or notes text
 * @returns {Promise<Object[]>}
 */
async function fetchQuestions(apiKey, topic) {
  let res;
  try {
    res = await fetch(CONFIG.API_BASE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: CONFIG.MODEL,
        temperature: 0.7,
        max_tokens: 2048,
        messages: [
          {
            role: 'system',
            content: CONFIG.SYSTEM_PROMPT,
          },
          {
            role: 'user',
            content: `Тема: ${topic}${JSON_SCHEMA_PROMPT}`,
          },
        ],
      }),
    });
  } catch (_) {
    throw new Error("Немає з'єднання з мережею. Перевір інтернет і спробуй ще раз.");
  }

  if (!res.ok) {
    const payload = await res.json().catch(() => ({}));
    const message = payload.error?.message || `HTTP ${res.status}`;
    throw new Error(message);
  }

  const data = await res.json();
  const text = data.choices?.[0]?.message?.content;

  if (!text) throw new Error('Порожня відповідь від API. Спробуй ще раз.');

  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch (_) {
    // Fallback: extract first {...} block in case model added extra text
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error('API повернув некоректний JSON. Спробуй ще раз.');
    parsed = JSON.parse(match[0]);
  }

  if (!Array.isArray(parsed.questions) || parsed.questions.length === 0) {
    throw new Error('Некоректна структура відповіді. Спробуй ще раз.');
  }

  return parsed.questions;
}
