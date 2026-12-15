// Turning a Leitner card into a question you answer: ABCD built from the
// other cards' answers, and a typed answer checked against the card's key
// words. Pure functions, no React; the page and the Claude client share them.

const STOP = new Set([
  'alebo', 'ako', 'aj', 'ale', 'ani', 'ak', 'ktory', 'ktora', 'ktore', 'ktori', 'ktoreho', 'ktorom', 'ktorym',
  'podla', 'moze', 'mozu', 'tiez', 'teda', 'preto', 'lebo', 'pretoze', 'ktorych', 'jeho', 'jej', 'ich', 'tento',
  'tato', 'toto', 'tieto', 'tych', 'tymto', 'iba', 'len', 'este', 'potom', 'kedze', 'resp', 'napr',
  'napriklad', 'medzi', 'pred', 'pod', 'nad', 'cez', 'bez', 'pri', 'pre', 'pomocou', 'vsetky', 'vsetko', 'vsetci',
  'kazdy', 'kazda', 'kazde', 'iny', 'ina', 'ine', 'ini', 'sama', 'samo', 'sami', 'byva', 'bola', 'bolo', 'boli',
  'bude', 'budu', 'nieco', 'niekto', 'nema', 'maju', 'mame', 'svoj', 'svoje', 'svoju', 'svojho', 'jedna', 'jeden',
  'jedno', 'dalsi', 'dalsie', 'velmi', 'viac', 'menej', 'casto', 'najma', 'hlavne', 'vacsinou', 'zvycajne',
  'their', 'with', 'from', 'that', 'this', 'which', 'have', 'into',
]);

export function fold(s) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}

// The text is only compared (key words, duplicate answers), never shown, so
// &lt; and &gt; become look-alikes: the result can hold no tag at all.
const ENTITIES = { amp: '&', lt: '‹', gt: '›', quot: '"', '#39': "'", nbsp: ' ' };
export function plainText(html) {
  return html
    .replace(/<\/(p|li)>/g, ' ')
    .replace(/<[^>]*>?/g, '')
    .replace(/&(amp|lt|gt|quot|#39|nbsp);/g, (_, e) => ENTITIES[e])
    .replace(/\s+/g, ' ')
    .trim();
}

export function escHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => `&${{ '&': 'amp', '<': 'lt', '>': 'gt', '"': 'quot', "'": '#39' }[c]};`);
}

// Letters spelled out: Latin-1 and Latin Extended-A/B hold every Slovak and
// German letter, with no reliance on how Babel rewrites \p{L}.
const L = '0-9A-Za-z\\u00c0-\\u00d6\\u00d8-\\u00f6\\u00f8-\\u024f';
const WORD = new RegExp(`[${L}]+`, 'g');
const NONWORD = new RegExp(`[^${L}]+`, 'g');
const TOKEN = new RegExp(`&[#\\w]+;|[${L}]+`, 'g');
// Slovak bends word endings, so a word is compared by its first five letters.
const stem = (w) => (/\d/.test(w) ? w : w.slice(0, 5));

function isKeyword(raw) {
  const w = fold(raw);
  if (/\d/.test(w)) return true;
  if (raw.length >= 2 && raw === raw.toUpperCase() && raw !== raw.toLowerCase()) return true; // RIP, OSPF, DPH
  return w.length >= 4 && !STOP.has(w);
}

export function keywords(text) {
  const out = new Set();
  for (const w of text.match(WORD) ?? []) if (isKeyword(w)) out.add(stem(fold(w)));
  return out;
}

function within1(a, b) {
  if (a === b) return true;
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  let j = 0;
  let edits = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { i++; j++; continue; }
    if (++edits > 1) return false;
    if (a.length > b.length) i++;
    else if (b.length > a.length) j++;
    else { i++; j++; }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

export function editDistance(a, b) {
  const row = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    let prev = row[0];
    row[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const tmp = row[j];
      row[j] = Math.min(row[j] + 1, row[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1));
      prev = tmp;
    }
  }
  return row[b.length];
}

// How much of the card's answer the typed text covers: the share of the
// answer's key words that turn up in it (a typo per word is forgiven).
export function scoreTyped(typed, answerHtml) {
  const want = keywords(plainText(answerHtml));
  // Array.from, not a spread: the site's Babel compiles [...set] loosely to [].concat(set).
  const have = Array.from(new Set((typed.match(WORD) ?? []).map((w) => stem(fold(w)))));
  const hits = new Set();
  for (const k of want) {
    if (have.some((t) => t === k || (k.length >= 5 && t.length >= 4 && within1(t, k)))) hits.add(k);
  }
  const score = want.size ? hits.size / want.size : 0;
  return { score, hits, total: want.size, known: score >= 0.5 };
}

// The answer with the key words you typed marked green and the ones you
// missed underlined.
export function markAnswer(html, hits) {
  return html.replace(/(<[^>]+>)|([^<]+)/g, (m, tag, text) => {
    if (tag) return tag;
    return text.replace(TOKEN, (w) => {
      if (w.startsWith('&') || !isKeyword(w)) return w;
      return hits.has(stem(fold(w))) ? `<span class="kw-hit">${w}</span>` : `<span class="kw-miss">${w}</span>`;
    });
  });
}

// A short typed answer against the accepted ones Claude listed.
export function matchShort(typed, accepted) {
  const t = fold(typed).replace(NONWORD, ' ').trim();
  if (!t) return false;
  return accepted.some((a) => {
    const w = fold(a).replace(NONWORD, ' ').trim();
    if (!w) return false;
    if (t === w || ` ${t} `.includes(` ${w} `)) return true;
    return editDistance(t, w) <= Math.max(1, Math.floor(w.length / 6));
  });
}

export function shuffle(a) {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

const kwCache = new Map();
const cardKeywords = (c) => {
  if (!kwCache.has(c.id)) kwCache.set(c.id, keywords(plainText(c.a)));
  return kwCache.get(c.id);
};

// Three wrong answers for a card: other cards' answers from the same subject,
// the ones sharing most words with the right answer first (same theme counts
// extra), picked at random from the closest eight so a card is not always
// asked with the same three.
export function distractors(card, allCards) {
  const mine = cardKeywords(card);
  const seen = new Set([plainText(card.a)]);
  const ranked = [];
  for (const c of allCards) {
    if (c.id === card.id || c.t[0] !== card.t[0]) continue;
    const text = plainText(c.a);
    if (seen.has(text)) continue;
    seen.add(text);
    const theirs = cardKeywords(c);
    let shared = 0;
    for (const k of theirs) if (mine.has(k)) shared++;
    const sim = shared / Math.max(1, mine.size + theirs.size - shared) + (c.t === card.t ? 0.15 : 0);
    ranked.push({ c, sim });
  }
  ranked.sort((a, b) => b.sim - a.sim);
  return shuffle(ranked.slice(0, 8)).slice(0, 3).map((r) => r.c);
}

// Which way a card is asked. Mixed: new cards and compartment I are picked
// from four (recognition), II is a coin toss, III and up are typed (recall).
export function pickMode(pref, box) {
  if (pref === 'choice' || pref === 'type') return pref;
  if (box <= 1) return 'choice';
  if (box === 2) return Math.random() < 0.5 ? 'choice' : 'type';
  return 'type';
}
