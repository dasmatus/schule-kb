// Where things are in NIVaM's past tests, so the exam room can open the
// official PDF at the right page and draw the right answer sheet. Only the
// shape of each test is recorded here (page numbers, item types, option
// letters), none of its content. The PDFs stay on NIVaM's server; for Slovak
// the texts, items and explanations are in the vault ("EČ SJL 2026" and so on,
// scripts/ec-notes.mjs).
//
// Item kinds, as on the official answer sheet:
//   choice  – boxes to cross (opts are the letters)
//   write   – a field for one or more words
//   order   – listening part 3: a number 1–6, or X for the extra sentence
//   tfpara  – reading part 2: true (A) / false (B) plus the paragraph (a)–(e)
//   number  – maths: digit cells around a printed decimal comma

// first item on each page -> page, for tests whose items run across pages
const SJL_PAGES = {
  2026: [[1, 2], [3, 3], [9, 4], [11, 5], [17, 6], [18, 7], [25, 8], [28, 9], [33, 10], [34, 11], [41, 12], [42, 13], [49, 14], [51, 15], [57, 16], [59, 17]],
  2025: [[1, 2], [3, 3], [9, 4], [12, 5], [17, 6], [19, 7], [25, 8], [27, 9], [33, 10], [36, 11], [41, 12], [43, 13], [49, 14], [51, 15], [57, 16], [60, 17]],
  2024: [[1, 2], [3, 3], [9, 4], [11, 5], [17, 6], [20, 7], [25, 8], [26, 9], [33, 10], [36, 11], [41, 12], [43, 13], [49, 15], [57, 16], [60, 17]],
};

const MAT_PAGES = {
  2026: [[1, 2], [5, 3], [9, 4], [13, 5], [19, 6], [21, 7], [24, 8], [27, 9], [29, 10]],
  2025: [[1, 2], [3, 3], [9, 4], [14, 5], [17, 6], [21, 7], [23, 8], [26, 10]],
  2024: [[1, 2], [4, 3], [10, 4], [15, 5], [19, 6], [21, 7], [23, 8], [25, 9], [26, 10]],
};

const MAT_FORMULAS_PAGE = 11;

const pageOf = (runs, n) => runs.reduce((p, [first, page]) => (n >= first ? page : p), runs[0][1]);

const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

// Slovak: eight ukážky, each on an even page with its 8 items after it:
// 5 with a choice of A–D, then 3 short answers. The text stays up for all 8.
function sjl(year) {
  const runs = SJL_PAGES[year];
  return Array.from({ length: 8 }, (_, i) => {
    const k = i + 1;
    const first = 8 * i + 1;
    return {
      id: `u${k}`,
      label: `Ukážka ${k}`,
      short: String(k),
      text: { page: 2 * k, label: `Ukážka ${k}` },
      items: [
        ...range(first, first + 4).map((n) => ({ n, kind: 'choice', opts: 'ABCD', page: pageOf(runs, n) })),
        ...range(first + 5, first + 7).map((n) => ({ n, kind: 'write', page: pageOf(runs, n) })),
      ],
    };
  });
}

// Maths: no texts; the formula sheet is the one thing worth keeping up.
function mat(year) {
  const runs = MAT_PAGES[year];
  return [
    {
      id: 'kratke',
      label: 'Úlohy 1 – 20',
      short: '1–20',
      items: range(1, 20).map((n) => ({ n, kind: 'number', page: pageOf(runs, n) })),
    },
    {
      id: 'vyber',
      label: 'Úlohy 21 – 30',
      short: '21–30',
      items: range(21, 30).map((n) => ({ n, kind: 'choice', opts: 'ABCDE', page: pageOf(runs, n) })),
    },
  ];
}

// English: the same page plan in 2024, 2025 and 2026, B1 and B2.
const LISTENING = [
  { id: 'l1', label: 'Listening 1', short: 'L1', audio: true, task: 2, items: [1, 7], kind: 'choice', opts: 'ABCD' },
  { id: 'l2', label: 'Listening 2', short: 'L2', audio: true, task: 4, items: [8, 13], kind: 'choice', opts: 'ABC' },
  { id: 'l3', label: 'Listening 3', short: 'L3', audio: true, task: 5, items: [14, 20], kind: 'order' },
];

const READING = (from) => [
  { id: 'r1', label: 'Reading 1', short: 'R1', text: 10, task: 11, items: [from, from + 6], kind: 'choice', opts: 'ABCDEFGHIJ' },
  { id: 'r2', label: 'Reading 2', short: 'R2', text: 12, task: 13, items: [from + 7, from + 12], kind: 'tfpara' },
  { id: 'r3', label: 'Reading 3', short: 'R3', text: 14, task: 15, items: [from + 13, from + 19], kind: 'write' },
];

const ANJ = {
  B1: [
    ...LISTENING,
    { id: 'g1', label: 'Language in Use 1', short: 'G1', text: 6, task: 7, items: [21, 30], kind: 'choice', opts: 'ABCD' },
    { id: 'g2', label: 'Language in Use 2', short: 'G2', task: 8, items: [31, 40], kind: 'write' },
    ...READING(41),
  ],
  B2: [
    ...LISTENING,
    { id: 'g1', label: 'Language in Use 1', short: 'G1', text: 6, task: 7, items: [21, 40], kind: 'choice', opts: 'ABCD' },
    { id: 'g2', label: 'Language in Use 2', short: 'G2', task: 8, items: [41, 50], kind: 'write' },
    { id: 'g3', label: 'Language in Use 3', short: 'G3', task: 9, items: [51, 60], kind: 'write' },
    ...READING(61),
  ],
};

function anj(level) {
  return ANJ[level].map((g) => ({
    id: g.id,
    label: g.label,
    short: g.short,
    audio: g.audio,
    text: g.text ? { page: g.text, label: `${g.label} – text` } : null,
    items: range(...g.items).map((n) => ({ n, kind: g.kind, opts: g.opts, page: g.task })),
  }));
}

// Which items go on which sheet. The languages have two sheets, told apart by
// a pictogram: one for crosses, one for writing. Maths has one.
function sheetsOf(subjectId, items) {
  if (subjectId === 'mat') return [{ id: 'mat', title: 'Odpoveďový hárok', items }];
  const crosses = items.filter((i) => i.kind === 'choice' || i.kind === 'tfpara');
  const words = items.filter((i) => i.kind !== 'choice' && i.kind !== 'tfpara');
  return [
    { id: 'h1', title: 'Odpoveďový hárok č. 1', pictogram: 'cross', note: 'úlohy s výberom odpovede', items: crosses },
    { id: 'h2', title: 'Odpoveďový hárok č. 2', pictogram: 'pen', note: 'úlohy s krátkou odpoveďou', items: words },
  ];
}

// The whole room plan for one past test: groups (what the left side shows
// together), a lookup by item number, and the sheets for the right side.
export function layoutOf(subjectId, test) {
  let groups;
  if (subjectId === 'sjl') groups = sjl(test.year);
  else if (subjectId === 'mat') groups = mat(test.year);
  else groups = anj(test.level);
  const items = groups.flatMap((g) => g.items.map((i) => ({ ...i, group: g.id })));
  const byN = new Map(items.map((i) => [i.n, i]));
  const groupOf = (n) => groups.find((g) => g.id === byN.get(n)?.group) ?? groups[0];
  return {
    groups,
    items,
    byN,
    groupOf,
    sheets: sheetsOf(subjectId, items),
    formulas: subjectId === 'mat' ? MAT_FORMULAS_PAGE : null,
  };
}
