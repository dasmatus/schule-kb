// The official answer sheet's rules ("Pokyny na vyplňovanie odpoveďových
// hárkov", NIVaM 2026), as data. A row of boxes is { letter: mark } with
//   'x'      – a cross: the answer
//   'fill'   – a box filled in: a cross taken back
//   'circle' – a filled box in a circle: the old answer brought back
// Taking an answer back fills its box and needs a new cross; bringing a
// filled one back means a cross in every other box and a circle round it.
// After that the row is spent: the scanner allows nothing more.

export const isSpent = (boxes = {}) => Object.values(boxes).includes('circle');

// what the scanner reads: a letter, '?' for more than one cross, or null
export function answerOf(boxes = {}) {
  const circled = Object.keys(boxes).find((l) => boxes[l] === 'circle');
  if (circled) return circled;
  const crosses = Object.keys(boxes).filter((l) => boxes[l] === 'x');
  if (crosses.length > 1) return '?';
  return crosses[0] ?? null;
}

// one click on a box, as a pen on paper would do it; null when not allowed
export function clickBox(boxes = {}, letter, opts) {
  if (isSpent(boxes)) return null;
  const mark = boxes[letter];
  if (!mark) {
    const next = {};
    for (const [l, m] of Object.entries(boxes)) next[l] = m === 'x' ? 'fill' : m;
    next[letter] = 'x';
    return next;
  }
  if (mark === 'x') return { ...boxes, [letter]: 'fill' };
  // mark === 'fill': bring it back
  const next = {};
  for (const l of opts.split('')) next[l] = boxes[l] === 'fill' ? 'fill' : 'x';
  next[letter] = 'circle';
  return next;
}

// set the answer to letter the way the rules allow; null when the row is spent
export function chooseBox(boxes = {}, letter, opts) {
  if (answerOf(boxes) === letter) return boxes;
  // an empty box takes the cross (the old one gets filled); a filled one is
  // brought back with crosses everywhere else and a circle
  return clickBox(boxes, letter, opts);
}

// Maths: what can go into the cells. One digit or "–" per cell, the comma is
// printed: 8 cells before it, 4 after.
export const INT_CELLS = 8;
export const DEC_CELLS = 4;

export function cleanNumber(raw) {
  let s = String(raw ?? '').replace(/[−–]/g, '-').replace(/\./g, ',').replace(/[^0-9,-]/g, '');
  const neg = s.startsWith('-');
  s = s.replace(/-/g, '');
  let [int = '', dec] = s.split(',');
  if (s.includes(',') && dec == null) dec = '';
  int = int.slice(0, INT_CELLS - (neg ? 1 : 0));
  const out = (neg ? '-' : '') + int + (dec != null ? `,${dec.replace(/,/g, '').slice(0, DEC_CELLS)}` : '');
  return out;
}

// cells as the sheet's example writes them: whole part against the comma
export function numberCells(value) {
  const [int = '', dec = ''] = String(value ?? '').split(',');
  const intChars = int.split('').map((c) => (c === '-' ? '–' : c));
  return {
    int: [...Array(INT_CELLS - intChars.length).fill(''), ...intChars].slice(-INT_CELLS),
    dec: [...dec.split(''), ...Array(DEC_CELLS).fill('')].slice(0, DEC_CELLS),
  };
}

export const numberWarning = (value) => {
  const dec = String(value ?? '').split(',')[1] ?? '';
  if (dec.length > 2) return 'viac ako dve desatinné miesta: zaokrúhli na dve';
  if (/^-?,|^,/.test(value ?? '')) return 'pred čiarkou chýba číslica';
  return null;
};

// one readable answer per item, for the check and the "v teste" hints
export function answerText(item, value) {
  if (value == null) return null;
  if (item.kind === 'choice') return answerOf(value);
  if (item.kind === 'tfpara') {
    const tf = answerOf(value.tf);
    const para = answerOf(value.para);
    return tf || para ? `${tf ?? '–'} (${para ?? '–'})` : null;
  }
  const s = String(value).trim();
  return s === '' || s === '-' ? null : s;
}

// a draft written "in the test" is a plain answer: a letter, {tf, para} or text
export function draftText(item, draft) {
  if (draft == null) return null;
  if (item.kind === 'tfpara') return draft.tf || draft.para ? `${draft.tf ?? '–'} (${draft.para ?? '–'})` : null;
  const s = String(draft).trim();
  return s === '' ? null : s;
}

// copy a draft onto the sheet; returns the new sheet value or null if the
// rules no longer let that row change
export function transfer(item, sheetValue, draft) {
  if (item.kind === 'choice') return chooseBox(sheetValue, draft, item.opts);
  if (item.kind === 'tfpara') {
    let tf = sheetValue?.tf ?? {};
    let para = sheetValue?.para ?? {};
    if (draft.tf) tf = chooseBox(tf, draft.tf, 'AB');
    if (draft.para) para = chooseBox(para, draft.para, 'abcde');
    return tf && para ? { tf, para } : null;
  }
  if (item.kind === 'number') return cleanNumber(draft);
  return draft;
}
