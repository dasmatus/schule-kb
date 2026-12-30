// Asks the grading service (grader/ in this repository, OpenCode behind it)
// what a typed answer is worth. It gets the card's id and the typed text. Any
// trouble gives null and the key-word verdict stands (quiz.js).

const TIMEOUT = 28_000;
export const MAX_TYPED = 600; // the service refuses more

// { verdict: 'correct' | 'partial' | 'wrong', reason } or null
export async function askGrader(endpoint, id, typed) {
  try {
    const res = await fetch(`${endpoint}/grade`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ id, typed }),
      signal: AbortSignal.timeout(TIMEOUT),
    });
    return res.ok ? await res.json() : null;
  } catch {
    return null;
  }
}

// The free host sleeps when nobody calls it; this wakes it before the first answer.
export function wakeGrader(endpoint) {
  fetch(`${endpoint}/healthz`).catch(() => {});
}
