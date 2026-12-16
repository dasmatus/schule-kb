// Social credit: the box's score. Every answer moves it, a typed answer
// more than a pick from four; a streak and a clean session pay a bonus.
// Below zero the page names the citizen's "dátum popravy": the nearest
// maturita date.

export const CREDIT = {
  choice: { hit: 10, miss: -10 },
  type: { hit: 20, miss: -15 },
  retry: { hit: 5, miss: -5 }, // a missed card coming back in the same session
  streak: 25, // every fifth right answer in a row
  perfect: 50, // a session with no miss
  daily: 30, // once a day, for going through the téma dňa
};

export function delta(kind, known, retry) {
  const t = retry ? CREDIT.retry : CREDIT[kind];
  return known ? t.hit : t.miss;
}

const RANKS = [
  [1500, 'Hrdina krabice'],
  [500, 'Vzorný občan'],
  [100, 'Svedomitý občan'],
  [0, 'Občan'],
  [-Infinity, 'Na prevýchovu'],
];
export const rankOf = (credit) => RANKS.find(([min]) => credit >= min)[1];

export const fmtCredit = (n) => `${n > 0 ? '+' : n < 0 ? '−' : ''}${Math.abs(n).toLocaleString('sk-SK')}`;

// Maturita 2027 (school year 2026/27). From schools' and portals' copies of
// the NIVaM schedule (e.g. oamt.eu, maturituj.sk); check NIVaM's own
// document and add the next year's dates when they are out.
const MATURITA = [
  { date: '2027-03-09', label: 'písomná maturita – externá časť a PFIČ (9. – 11. 3.)' },
  { date: '2027-05-17', label: 'ústna maturita – prvý možný deň (17. 5. – 4. 6.)' },
  { date: '2027-09-02', label: 'opravný termín (2. – 7. 9.)' },
];

// The first maturita date on or after `today` (a YYYY-MM-DD key), or null.
export function nextMaturita(today) {
  const m = MATURITA.find((x) => x.date >= today);
  if (!m) return null;
  const [y, mo, d] = m.date.split('-').map(Number);
  const [ty, tm, td] = today.split('-').map(Number);
  const days = Math.round((Date.UTC(y, mo - 1, d) - Date.UTC(ty, tm - 1, td)) / 86400000);
  return { ...m, pretty: `${d}. ${mo}. ${y}`, days };
}
