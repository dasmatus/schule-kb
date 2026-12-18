// Scoring and the pass rules of the maturita (vyhláška 224/2022 Z. z., § 17,
// as NIVaM's "Maturita 2027 – Základné informácie" restates them).
import { PASS_EC, PASS_PFIC } from './data';

const round1 = (x) => Math.round(x * 10) / 10;

export const fmtPct = (x) => `${round1(x).toLocaleString('sk-SK')} %`;

// layout of one level: parts -> texts -> item numbers, numbered on in order
export function sheetOf(level) {
  let n = 0;
  return level.parts.map((p) => ({
    ...p,
    texts: p.texts.map((count) => Array.from({ length: count }, () => ++n)),
  }));
}

export const itemCount = (level) => level.parts.reduce((s, p) => s + p.texts.reduce((a, b) => a + b, 0), 0);

// right: Set of item numbers. Languages weigh their three parts equally;
// everything else counts items.
export function scoreSheet(level, right) {
  const sheet = sheetOf(level);
  const parts = sheet.map((p) => {
    const items = p.texts.flat();
    const got = items.filter((i) => right.has(i)).length;
    return { label: p.label, got, of: items.length, pct: (100 * got) / items.length };
  });
  const got = parts.reduce((s, p) => s + p.got, 0);
  const of = parts.reduce((s, p) => s + p.of, 0);
  const pct = level.weighting === 'parts'
    ? parts.reduce((s, p) => s + p.pct, 0) / parts.length
    : (100 * got) / of;
  return { got, of, pct, parts, passed: pct > PASS_EC };
}

// grade: ÚFIČ 1–5 or null (voluntary EČ only); ec, pfic: percent or null
// Returns { ok, why } with why in Slovak.
export function verdict({ kind, grade, ec, pfic }) {
  const ecOk = ec != null && ec > PASS_EC;
  const pficOk = pfic != null && pfic > PASS_PFIC;
  if (kind === 'voluntary') {
    return ecOk
      ? { ok: true, why: `Dobrovoľnú EČ zvládneš: máš viac ako ${PASS_EC} %.` }
      : { ok: false, why: `Dobrovoľná EČ potrebuje viac ako ${PASS_EC} %.` };
  }
  if (grade === 5) return { ok: false, why: 'S päťkou z ústnej časti sa predmet nedá zvládnuť.' };
  if (grade <= 3) {
    return ecOk || pficOk
      ? { ok: true, why: `S ${grade === 1 ? 'jednotkou' : grade === 2 ? 'dvojkou' : 'trojkou'} z ústnej stačí uspieť v jednej písomnej časti: ${pficOk ? 'v PFIČ' : 'v EČ'} máš dosť.` }
      : { ok: false, why: `Treba aspoň jedno: PFIČ nad ${PASS_PFIC} % alebo EČ nad ${PASS_EC} %.` };
  }
  return ecOk && pficOk
    ? { ok: true, why: 'So štvorkou z ústnej treba uspieť v oboch písomných častiach – a to máš.' }
    : { ok: false, why: `So štvorkou z ústnej treba oboje naraz: PFIČ nad ${PASS_PFIC} % a EČ nad ${PASS_EC} %.` };
}

// whole days from today to a [y, m, d] date (local time)
export function daysUntil([y, m, d], now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((new Date(y, m, d) - today) / 86400000);
}

export const prettyDate = ([y, m, d]) => new Date(y, m, d).toLocaleDateString('sk-SK', { weekday: 'short', day: 'numeric', month: 'long' });

export function clock(sec) {
  const s = Math.max(0, Math.round(sec));
  const h = Math.floor(s / 3600);
  const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}
