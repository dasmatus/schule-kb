// The box itself: which compartment a card moves to and when it comes back,
// kept in this browser (localStorage). The cards page and the exam room both
// put answers in it.

export const STORE = 'schule-kb:leitner:v1';
export const BOXES = [1, 2, 3, 4, 5];
export const INTERVAL = { 1: 1, 2: 2, 3: 4, 4: 8, 5: 16 }; // days

export function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function addDays(key, n) {
  const [y, m, d] = key.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n));
}

// a known card climbs one compartment (a new one lands in II), a miss goes to I
export function moved(prev, known, today) {
  const b = known ? Math.min(5, (prev ? prev.b : 1) + 1) : 1;
  return { b, d: addDays(today, INTERVAL[b]) };
}

export const withDay = (days, today) => (days.includes(today) ? days : [...days.slice(-60), today]);

// Puts a whole test's answers in the box at once: [{ id, known }]
export function fileAnswers(answers, today = dayKey()) {
  try {
    const p = JSON.parse(localStorage.getItem(STORE)) ?? {};
    const cards = { ...p.cards };
    for (const { id, known } of answers) cards[id] = moved(cards[id], known, today);
    localStorage.setItem(STORE, JSON.stringify({ ...p, cards, days: withDay(p.days ?? [], today) }));
    return true;
  } catch {
    return false; // private mode
  }
}
