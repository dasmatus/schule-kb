// Turning a Leitner card into a question you answer: ABCD built from the
// other cards' answers (their question's terms hidden by mask.js), and a
// typed answer checked against the card's key words. Pure functions, no React.

const STOP = new Set([
  'alebo', 'ako', 'aj', 'ale', 'ani', 'ak', 'ktory', 'ktora', 'ktore', 'ktori', 'ktoreho', 'ktorom', 'ktorym',
  'podla', 'moze', 'mozu', 'tiez', 'teda', 'preto', 'lebo', 'pretoze', 'ktorych', 'jeho', 'jej', 'ich', 'tento',
  'tato', 'toto', 'tieto', 'tych', 'tymto', 'iba', 'len', 'este', 'potom', 'kedze', 'resp', 'napr',
  'napriklad', 'medzi', 'pred', 'pod', 'nad', 'cez', 'bez', 'pri', 'pre', 'pomocou', 'vsetky', 'vsetko', 'vsetci',
  'kazdy', 'kazda', 'kazde', 'iny', 'ina', 'ine', 'ini', 'sama', 'samo', 'sami', 'byva', 'bola', 'bolo', 'boli',
  'bude', 'budu', 'nieco', 'niekto', 'nema', 'maju', 'mame', 'svoj', 'svoje', 'svoju', 'svojho', 'jedna', 'jeden',
  'jedno', 'nimi', 'nami', 'vami', 'nich', 'dalsi', 'dalsie', 'velmi', 'viac', 'menej', 'casto', 'najma', 'hlavne', 'vacsinou', 'zvycajne',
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
  for (const w of text.normalize('NFC').match(WORD) ?? []) if (isKeyword(w)) out.add(stem(fold(w)));
  return out;
}

// One edit apart: a letter added, dropped or changed, or two neighbours swapped.
export function within1(a, b) {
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
    else if (a[i] === b[j + 1] && a[i + 1] === b[j]) { i += 2; j += 2; }
    else { i++; j++; }
  }
  return edits + (a.length - i) + (b.length - j) <= 1;
}

// Slovak case endings (folded), longest first. A typed word counts when its
// root, the word without one of these, is the answer word's root: "vodičov"
// is "Vodiče" (vodic), but "protokol" is not "protón", though both start "proto".
const ENDINGS = [
  'iach', 'ovia', 'ami', 'ach', 'ich', 'ych', 'imi', 'ymi', 'ovi', 'eho', 'emu', 'ieho', 'iemu',
  'ou', 'om', 'ov', 'mi', 'ej', 'ia', 'ie', 'iu', 'ii', 'im', 'ym', 'a', 'e', 'i', 'y', 'o', 'u',
].sort((x, y) => y.length - x.length);
export function root(folded) {
  if (/\d/.test(folded)) return folded;
  const end = ENDINGS.find((e) => folded.endsWith(e) && folded.length - e.length >= 3);
  return end ? folded.slice(0, -end.length) : folded;
}

// A typo (one edit, see within1) is forgiven only on a root of six letters or
// more: on five, one letter is often another word, "vodic" and "vodiv"
// (vodiče, vodivé). Numbers get none: a typo in one is another number.
function rootsMatch(typedRoot, answerRoot) {
  if (typedRoot === answerRoot) return true;
  if (/\d/.test(answerRoot) || answerRoot.length < 6 || typedRoot.length < 5) return false;
  return within1(typedRoot, answerRoot);
}

// Each key word's stem with the roots of the words it came from: the stem
// names the word (marking, ABCD), the roots decide what typed text hits it.
export function keywordRoots(text) {
  const out = new Map();
  for (const w of text.normalize('NFC').match(WORD) ?? []) {
    if (!isKeyword(w)) continue;
    const f = fold(w);
    const k = stem(f);
    if (!out.has(k)) out.set(k, new Set());
    out.get(k).add(root(f));
  }
  return out;
}

// Text in parentheses only gives examples, "Vodiče (kovy, sklo)", so its
// words are not asked for: typed, they still turn green; left out, they cost
// nothing. Brackets that never close keep the rest of the text inside.
function dropAsides(text) {
  let depth = 0;
  let out = '';
  for (const ch of text) {
    if (ch === '(') depth++;
    else if (ch === ')') depth = Math.max(0, depth - 1);
    else if (!depth) out += ch;
  }
  return out;
}

// How much of the card's answer the typed text covers: the share of the
// answer's key words (outside parentheses) that turn up in it. A typo per word
// (see rootsMatch) is forgiven, and so are missing diacritics: both sides are folded.
// sameMeaning(typedRoot, answerRoot), from synonyms.js, also lets a word of
// the same meaning count; those key words are in near as well as in hits.
export function scoreTyped(typed, answerHtml, sameMeaning = () => false) {
  const plain = plainText(answerHtml);
  const all = keywordRoots(plain);
  const asked = keywords(dropAsides(plain));
  const want = asked.size ? asked : new Set(all.keys());
  // fold before splitting: a dead key can leave a loose accent that would cut the word.
  // Array.from, not a spread: the site's Babel compiles [...set] loosely to [].concat(set).
  const typedRoots = Array.from(new Set((fold(typed).match(WORD) ?? []).map(root)));
  const hits = new Set();
  const near = new Set();
  for (const [k, roots] of all) {
    const rs = Array.from(roots);
    if (rs.some((r) => typedRoots.some((t) => rootsMatch(t, r)))) hits.add(k);
    else if (rs.some((r) => typedRoots.some((t) => sameMeaning(t, r)))) {
      hits.add(k);
      near.add(k);
    }
  }
  const got = Array.from(want).filter((k) => hits.has(k)).length;
  const score = want.size ? got / want.size : 0;
  const synonyms = Array.from(want).filter((k) => near.has(k)).length;
  return { score, hits, near, synonyms, total: want.size, known: score >= 0.5 };
}

// Rewrites the words in an HTML string's text, leaving tags and entities alone.
export function mapWords(html, fn) {
  return html.replace(/(<[^>]+>)|([^<]+)/g, (m, tag, text) => tag ?? text.replace(TOKEN, (w) => (w.startsWith('&') ? w : fn(w))));
}

// The stem a word is compared by, or null for a word that is not a key word.
export const termOf = (w) => (isKeyword(w) ? stem(fold(w)) : null);

// The answer with the key words you typed marked green (dashed when you
// typed a synonym, see near in scoreTyped) and the ones you missed
// underlined; a missed word in parentheses is left plain (see dropAsides).
const MARKED = new RegExp(`&[#\\w]+;|[()]|[${L}]+`, 'g');
export function markAnswer(html, hits, near = new Set()) {
  let depth = 0;
  return html.replace(/(<[^>]+>)|([^<]+)/g, (m, tag, text) => tag ?? text.replace(MARKED, (w) => {
    if (w === '(') depth++;
    else if (w === ')') depth = Math.max(0, depth - 1);
    const k = w.startsWith('&') ? null : termOf(w);
    if (!k) return w;
    if (near.has(k)) return `<span class="kw-hit kw-near" title="synonymum">${w}</span>`;
    if (hits.has(k)) return `<span class="kw-hit">${w}</span>`;
    return depth ? w : `<span class="kw-miss">${w}</span>`;
  }));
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
// What a card is about: the key words of its answer and its question.
const topicCache = new Map();
const cardTopic = (c) => {
  // Array.from, not spreads: see scoreTyped.
  if (!topicCache.has(c.id)) topicCache.set(c.id, new Set(Array.from(cardKeywords(c)).concat(Array.from(keywords(plainText(c.q))))));
  return topicCache.get(c.id);
};

// How telling a key word is in a subject: log(cards / cards using it). A word
// on every other card ("hodnota", "dlhodobý") says little; one on three cards
// ("forfaiting") says a lot. Five-letter stems also join unrelated words
// ("faktory", "faktoring"), and the weight keeps such a pair from counting much.
const weightCache = new WeakMap();
function subjectWeights(allCards, subjectOf, subject) {
  if (!weightCache.has(allCards)) weightCache.set(allCards, new Map());
  const bySubject = weightCache.get(allCards);
  if (!bySubject.has(subject)) {
    const cards = allCards.filter((c) => subjectOf.get(c.t) === subject);
    const df = new Map();
    for (const c of cards) for (const k of cardTopic(c)) df.set(k, (df.get(k) ?? 0) + 1);
    bySubject.set(subject, new Map(Array.from(df, ([k, n]) => [k, Math.log(cards.length / n)])));
  }
  return bySubject.get(subject);
}

// Below this a card has no three answers close enough to pass for its own:
// the others are about something else and the right one stands out, so the
// card is asked typed instead. 0.05 sends about a sixth of the deck to typing.
export const MIN_SIMILARITY = 0.05;
const SAME_THEME = 0.03;

// Three wrong answers for a card: other cards' answers from the same subject,
// ranked by the weighted share of key words they have in common with the
// card's question and answer (same theme counts extra), picked at random from
// the closest eight so a card is not always asked with the same three. None
// when fewer than three reach MIN_SIMILARITY.
export function distractors(card, allCards, subjectOf) {
  const subject = subjectOf.get(card.t);
  const weight = subjectWeights(allCards, subjectOf, subject);
  const mine = cardTopic(card);
  let mineTotal = 0;
  for (const k of mine) mineTotal += weight.get(k);
  const seen = new Set([plainText(card.a)]);
  const ranked = [];
  for (const c of allCards) {
    if (c.id === card.id || subjectOf.get(c.t) !== subject) continue;
    const text = plainText(c.a);
    if (seen.has(text)) continue;
    seen.add(text);
    let shared = 0;
    let union = mineTotal;
    for (const k of cardKeywords(c)) {
      if (mine.has(k)) shared += weight.get(k);
      else union += weight.get(k);
    }
    const sim = union ? shared / union : 0;
    if (sim >= MIN_SIMILARITY) ranked.push({ c, rank: sim + (c.t === card.t ? SAME_THEME : 0) });
  }
  if (ranked.length < 3) return [];
  ranked.sort((a, b) => b.rank - a.rank);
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

// Cards from several subjects are dealt mixed, not one subject after another.
// The share each subject gets: one card from each in turn (in a random order of
// subjects, a random card each time), so a small subject is not drowned by
// NetAcad's two thousand.
export function roundRobin(items, keyOf) {
  const groups = new Map();
  for (const it of shuffle(items)) {
    const k = keyOf(it);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(it);
  }
  const lists = shuffle(Array.from(groups.values()));
  const out = [];
  for (let i = 0; out.length < items.length; i++) {
    for (const g of lists) if (i < g.length) out.push(g[i]);
  }
  return out;
}

// The order they are asked in: random, but never two cards of one subject in a
// row while another subject still has cards left. Each step draws a subject
// with odds by how many cards it has left; one holding more than half of what
// is left goes now, or it would end up in a clump at the end.
export function spread(items, keyOf) {
  const groups = new Map();
  for (const it of shuffle(items)) {
    const k = keyOf(it);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(it);
  }
  const out = [];
  let last;
  for (let left = items.length; left > 0; left--) {
    const live = Array.from(groups).filter(([, g]) => g.length);
    const open = live.filter(([k]) => k !== last);
    const pool = open.length ? open : live;
    let pick = pool.find(([, g]) => g.length * 2 > left);
    if (!pick) {
      let r = Math.random() * pool.reduce((n, [, g]) => n + g.length, 0);
      pick = pool.find(([, g]) => (r -= g.length) < 0) ?? pool[pool.length - 1];
    }
    last = pick[0];
    out.push(pick[1].pop());
  }
  return out;
}
