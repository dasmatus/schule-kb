// Leitnerova krabica: the maturita themes' self-test questions and the lesson
// notes' questions and definitions (NetAcad's CCNA notes included) as index
// cards.
// Cards climb five compartments (I–V) when you answer them and fall back to I
// when you don't; compartment n comes back after INTERVAL[n] days. A card is
// asked either as ABCD or as a typed answer (src/components/Karticky/quiz.js),
// and once answered it shows why: the reason (reasons.json, written in the
// vault), the place in the note it comes from and, under every wrong option,
// the question that option answers. Answers pay or cost
// social credit
// (credit.js) with a jingle (sound.js). Every day one maturita theme is the
// téma dňa (daily.js): its questions as one round, worth a bonus once a day.
// Progress lives in this browser only (localStorage).
// The past external maturita tests are cards too: the text they ask about
// stands beside the card with a yellow highlighter (Marker/Passage.jsx), the
// options are the test's own, short answers are checked against NIVaM's key
// (short.js), and every option says why it is wrong.
// A typed answer is scored by key words at once and then read by OpenCode
// (grader.js), whose verdict replaces the score when it comes.
// Deck: scripts/build-vault.mjs, scripts/ec-notes.mjs.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import deck from '@site/src/data/leitner.json';
import ecTests from '@site/src/data/ecms-sjl.json';
import synonymGroups from '@site/src/data/synonyms.json';
import Confetti from '@site/src/components/Karticky/Confetti';
import {
  CREDIT, delta as creditDelta, fmtCredit, nextMaturita, rankOf,
} from '@site/src/components/Karticky/credit';
import { dailyCode, prettyDay } from '@site/src/components/Karticky/daily';
import { play } from '@site/src/components/Karticky/sound';
import {
  distractors, markAnswer, pickMode, roundRobin, scoreTyped, shuffle, spread,
} from '@site/src/components/Karticky/quiz';
import { maskOption, sharedTerms } from '@site/src/components/Karticky/mask';
import { synonymLookup } from '@site/src/components/Karticky/synonyms';
import { MAX_TYPED, askGrader, wakeGrader } from '@site/src/components/Karticky/grader';
import { markShort } from '@site/src/components/Karticky/short';
import {
  BOXES, INTERVAL, STORE, addDays, dayKey, moved, withDay,
} from '@site/src/components/Karticky/box';
import Passage from '@site/src/components/Marker/Passage';
import { useMarks } from '@site/src/components/Marker/store';
import styles from './karticky.module.css';

const sameMeaning = synonymLookup(synonymGroups);

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V'];
const SIZES = [10, 20, 50];
const MODES = [
  { id: 'mix', label: 'Zmiešane', title: 'Nové a slabšie kartičky ABCD, zvládnutejšie písaním' },
  { id: 'choice', label: 'ABCD', title: 'Vždy výber zo štyroch možností' },
  { id: 'type', label: 'Písanie', title: 'Vždy napíšeš odpoveď' },
];
const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
const READ = { correct: 'Správne!', partial: 'Čiastočne.', wrong: 'Vedľa.' };

const themeByCode = new Map(deck.themes.map((t) => [t.code, t]));
const subjectOf = new Map(deck.themes.map((t) => [t.code, t.subject]));
// a maturita theme is "E07 – Title"; a lesson note's title carries its own tag
const themeLabel = (t) => t.label ?? (t.tag === t.code ? `${t.code} – ${t.title}` : t.title);
const cardsByTheme = new Map();
for (const c of deck.cards) cardsByTheme.set(c.t, [...(cardsByTheme.get(c.t) ?? []), c]);
// a past test's text and items, by theme code and by card id
const ecTexts = new Map(ecTests.flatMap((t) => t.texts).map((t) => [t.id, t]));
const ecItems = new Map(Array.from(ecTexts.values()).flatMap((t) => t.items).map((i) => [i.id, i]));

// ------------------------------------------------------------ helpers

const plural = (n, one, few, many) => (n === 1 ? one : n >= 2 && n <= 4 ? few : many);
const karticiek = (n) => `${n} ${plural(n, 'kartička', 'kartičky', 'kartičiek')}`;
const tem = (n) => `${n} ${plural(n, 'téma', 'témy', 'tém')}`;
const dni = (n) => `${n} ${plural(n, 'deň', 'dni', 'dní')}`;

function intervalLabel(box) {
  return box === 1 ? 'denne' : `o ${dni(INTERVAL[box])}`;
}

function loadProgress() {
  const base = {
    cards: {}, days: [], size: 20, subject: 'all', mode: 'mix', selected: [], credit: 0, sound: true, grader: true, dailyDone: '',
  };
  try {
    const p = JSON.parse(localStorage.getItem(STORE));
    if (p && typeof p.cards === 'object') {
      return {
        ...base,
        ...p,
        mode: MODES.some((m) => m.id === p.mode) ? p.mode : 'mix',
        selected: Array.isArray(p.selected) ? p.selected.filter((c) => cardsByTheme.has(c)) : [],
        credit: Number.isFinite(p.credit) ? p.credit : 0,
        sound: p.sound !== false,
        grader: p.grader !== false,
        dailyDone: typeof p.dailyDone === 'string' ? p.dailyDone : '',
      };
    }
  } catch { /* fall through */ }
  return base;
}

function streakOf(days, today) {
  const set = new Set(days);
  let d = set.has(today) ? today : addDays(today, -1);
  let n = 0;
  while (set.has(d)) { n++; d = addDays(d, -1); }
  return n;
}

// Due cards first (lowest compartment first, shuffled within it), then new
// ones in the order of the themes. Each card is dealt as ABCD or typed.
// Cards from more than one subject are mixed hard instead: every subject gets
// its turn in each compartment and among the new cards, and the dealt cards
// are asked so that no two of one subject come in a row while another is left.
// A round of past tests only keeps each text's items together, in test order,
// so a text is read once.
function buildSession(cards, progress, today, size, { all = false } = {}) {
  const due = [];
  const fresh = [];
  for (const c of cards) {
    const s = progress.cards[c.id];
    if (!s) fresh.push(c);
    else if (all || s.d <= today) due.push(c);
  }
  const subjectOfCard = (c) => subjectOf.get(c.t);
  const mixed = new Set(cards.map(subjectOfCard)).size > 1;
  const order = mixed ? (list) => roundRobin(list, subjectOfCard) : shuffle;
  const byBox = BOXES.flatMap((b) => order(due.filter((c) => progress.cards[c.id].b === b)));
  const dealt = [...byBox, ...(mixed ? order(fresh) : fresh)].slice(0, size);
  const place = new Map(dealt.map((c) => c.t).reverse().map((t, i) => [t, -i])); // first turn of each text
  const asked = mixed ? spread(dealt, subjectOfCard)
    : dealt.every((c) => c.ec) ? dealt.sort((a, b) => place.get(a.t) - place.get(b.t) || ecItems.get(a.id).n - ecItems.get(b.id).n)
      : dealt;
  return asked.map((c) => ({
    card: c,
    retry: false,
    mode: pickMode(progress.mode, progress.cards[c.id]?.b ?? 0),
  }));
}

function countBoxes(cards, progress, today) {
  const boxes = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let due = 0;
  for (const c of cards) {
    const s = progress.cards[c.id];
    boxes[s ? s.b : 0]++;
    if (s && s.d <= today) due++;
  }
  return { boxes, due, fresh: boxes[0] };
}

// What is on the card right now: the question, and either four options (each
// remembers the card it came from, to say why it is wrong, and is shown with
// its question's terms hidden until answered) or a box to type in. A card with
// no three close wrong answers is typed even in ABCD mode. A card from a past
// entrance test brings the test's own options (up to six) and is never typed:
// its question makes no sense without them. They keep the test's order, so
// the letters match the key and the reasons that name them.
const option = (c, correct) => ({ html: c.a, masked: maskOption(c.a, sharedTerms(c)), correct, from: c });
function makeView(item) {
  const { card } = item;
  const ec = ecItems.get(card.id);
  if (ec?.o) {
    return { kind: 'choice', question: card.q, ec, options: shuffle(ec.o).map((o) => ({ html: o.h, masked: o.h, correct: Boolean(o.ok), why: o.why })) };
  }
  if (ec) return { kind: 'type', question: card.q, ec, accepted: ec.k };
  if (card.o) {
    return { kind: 'choice', question: card.q, options: card.o.map((o) => ({ html: o.h, masked: o.h, correct: Boolean(o.ok) })) };
  }
  if (item.mode === 'choice') {
    const wrong = distractors(card, deck.cards, subjectOf);
    if (wrong.length === 3) {
      return {
        kind: 'choice',
        question: card.q,
        options: shuffle([option(card, true), ...wrong.map((c) => option(c, false))]),
      };
    }
  }
  return { kind: 'type', question: card.q };
}

// ------------------------------------------------------------ pieces

function Shelf({ counts, total, highlight, bump }) {
  const max = Math.max(1, ...BOXES.map((b) => counts[b]), counts[0]);
  const stack = (n) => Math.min(14, Math.ceil((n / max) * 14));
  return (
    <div className={styles.shelf} aria-label="Priehradky krabice">
      <div className={clsx(styles.slot, styles.slotNew)}>
        <div className={styles.tab}>Nové</div>
        <div className={styles.well}>
          {Array.from({ length: stack(counts[0]) }, (_, i) => <span key={i} className={styles.edge} />)}
        </div>
        <div className={styles.count}>{counts[0]}</div>
        <div className={styles.caption}>v kôpke</div>
      </div>
      {BOXES.map((b) => (
        <div
          key={b}
          className={clsx(styles.slot, highlight === b && styles.slotTarget, bump === b && styles.slotBump)}
          style={{ '--fill': total ? counts[b] / total : 0 }}
        >
          <div className={styles.tab}>{ROMAN[b]}</div>
          <div className={styles.well}>
            {Array.from({ length: stack(counts[b]) }, (_, i) => <span key={i} className={styles.edge} />)}
          </div>
          <div className={styles.count}>{counts[b]}</div>
          <div className={styles.caption}>{intervalLabel(b)}</div>
        </div>
      ))}
    </div>
  );
}

function MiniBar({ counts, total }) {
  return (
    <span className={styles.mini} aria-hidden="true">
      {[0, ...BOXES].map((b) => (
        <span key={b} className={styles[`seg${b}`]} style={{ flexGrow: counts[b] / total }} />
      ))}
    </span>
  );
}

// The reasons are a quarter of a megabyte, so they load after the page does.
function useReasons() {
  const [reasons, setReasons] = useState({});
  useEffect(() => {
    let live = true;
    import('@site/src/data/reasons.json').then((m) => { if (live) setReasons(m.default); }, () => {});
    return () => { live = false; };
  }, []);
  return reasons;
}

const placeOf = (c) => `${themeByCode.get(c.t).route}${c.w?.[1] ?? ''}`;

// Why the answer is what it is, the section of the note it comes from and,
// for a wrong pick, the note that pick comes from.
function Why({ card, view, pick, reason }) {
  const theme = themeByCode.get(card.t);
  const picked = view.kind === 'choice' && pick != null && !view.options[pick].correct && view.options[pick].from;
  return (
    <div className={styles.why}>
      <span className={styles.whyLabel}>Prečo</span>
      {reason && <p className={styles.whySource} dangerouslySetInnerHTML={{ __html: reason }} />}
      <p className={styles.whySource}>
        V poznámke:{' '}
        <Link to={placeOf(card)}>
          {themeLabel(theme)}{card.w && <> › <b>{card.w[0]}</b></>} ↗
        </Link>
        {picked && <> · možnosť {LETTERS[pick]}: <Link to={placeOf(picked)}>{themeLabel(themeByCode.get(picked.t))} ↗</Link></>}
      </p>
    </div>
  );
}

// A wrong option is another card's answer: its reason is that card's question,
// with the note's name when it comes from another one.
function whyWrong(from, card) {
  return (
    <>
      Patrí k otázke: <span dangerouslySetInnerHTML={{ __html: from.q }} />
      {from.t !== card.t && ` (${themeLabel(themeByCode.get(from.t))})`}
    </>
  );
}

// The same for a past test's item: why the answer is right (each wrong option
// says why on its own line), which theme covers it, where the note has it.
function WhyEc({ ec, theme }) {
  return (
    <div className={styles.why}>
      <span className={styles.whyLabel}>Prečo</span>
      <p className={styles.whySource} dangerouslySetInnerHTML={{ __html: ec.e }} />
      <p className={styles.whySource}>
        {ec.ev.length > 0 && <>Miesto v ukážke je podčiarknuté zelenou. </>}
        {ec.th && <>Téma: <Link to={ec.th[1]}>{ec.th[0]} ↗</Link> · </>}
        <Link to={theme.route}>{themeLabel(theme)} ↗</Link>
      </p>
    </div>
  );
}

function EcPassage({ text, evidence }) {
  const [marks, setMarks] = useMarks(text.id);
  return <Passage className={styles.passage} title={`Ukážka ${text.k} – ${text.title}`} html={text.html} marks={marks} onMarks={setMarks} evidence={evidence} />;
}

// The score as a stamp: the number, the rank, and below zero the date.
function CreditBadge({ credit, today, compact = false }) {
  const doom = credit < 0 && nextMaturita(today);
  return (
    <div className={clsx(styles.creditBadge, credit < 0 && styles.creditBad, compact && styles.creditCompact)}>
      <span className={styles.creditValue}>{fmtCredit(credit)}</span>
      <span className={styles.creditLabel}>sociálny kredit · {rankOf(credit)}</span>
      {doom && !compact && (
        <span className={styles.doom} title={doom.label}>
          Dátum popravy: <b>{doom.pretty}</b> · {doom.label}
          {doom.days > 0 && ` · o ${dni(doom.days)}`}
        </span>
      )}
    </div>
  );
}

// Today's theme: what it is, how far along its cards are, its questions
// (folded), and a button that asks all of them.
function DailyTheme({ theme, cards, progress, today, onStart }) {
  const c = countBoxes(cards, progress, today);
  const done = progress.dailyDone === today;
  const subject = deck.subjects.find((s) => s.id === theme.subject);
  return (
    <section className={clsx(styles.daily, done && styles.dailyDone)} aria-labelledby="tema-dna">
      <div className={styles.dailyHead}>
        <span className={styles.dailyKicker} id="tema-dna">Téma dňa · {prettyDay(today)}</span>
        {done
          ? <span className={styles.dailyStamp}>✓ dnes hotovo</span>
          : <span className={styles.dailyBonus}>+{CREDIT.daily} kreditu</span>}
      </div>
      <h2 className={styles.dailyTitle}>
        <span className={styles.code}>{theme.code}</span> {theme.title}
      </h2>
      <p className={styles.dailyMeta}>
        {subject?.label} · {karticiek(cards.length)}
        {c.fresh > 0 && ` · ${c.fresh} ${plural(c.fresh, 'nová', 'nové', 'nových')}`}
        {c.boxes[5] === cards.length && ' · všetky v priehradke V'}
      </p>
      <MiniBar counts={c.boxes} total={cards.length} />
      <div className={styles.dailyActions}>
        <button type="button" className={styles.primary} onClick={onStart}>
          {done ? 'Zopakovať otázky' : 'Otázky z témy dňa'} · {cards.length}
        </button>
        <Link className={styles.linkish} to={theme.route}>Prečítať tému ↗</Link>
      </div>
      <details className={styles.dailyList}>
        <summary>Zobraziť otázky</summary>
        <ol>
          {cards.map((card) => <li key={card.id} dangerouslySetInnerHTML={{ __html: card.q }} />)}
        </ol>
      </details>
    </section>
  );
}

// ------------------------------------------------------------ page

export default function Karticky() {
  const [progress, setProgress] = useState(null);
  const [subject, setSubject] = useState('all');
  const [session, setSession] = useState(null);
  const [bump, setBump] = useState(null);
  const [party, setParty] = useState({ burst: 0, size: 'big' });
  const reasons = useReasons();
  const { graderEndpoint } = useDocusaurusContext().siteConfig.customFields;
  const grader = progress?.grader && graderEndpoint;
  const today = dayKey();
  const daily = useMemo(() => {
    // maturita themes only: a lesson note is not a "téma"
    const code = dailyCode(deck.themes.filter((t) => t.tag === t.code).map((t) => t.code), today);
    return code ? { theme: themeByCode.get(code), cards: cardsByTheme.get(code) } : null;
  }, [today]);
  const startedFromUrl = useRef(false);
  const answerBox = useRef(null);
  const nextButton = useRef(null);

  useEffect(() => {
    const p = loadProgress();
    setProgress(p);
    setSubject(p.subject);
  }, []);

  const save = useCallback((next) => {
    setProgress(next);
    try { localStorage.setItem(STORE, JSON.stringify(next)); } catch { /* private mode */ }
  }, []);

  const celebrate = useCallback((size) => setParty((p) => ({ burst: p.burst + 1, size })), []);

  const scopeCards = useMemo(
    () => (subject === 'all' ? deck.cards : deck.cards.filter((c) => subjectOf.get(c.t) === subject)),
    [subject],
  );
  const stats = useMemo(() => progress && countBoxes(scopeCards, progress, today), [scopeCards, progress, today]);
  const selectedCards = useMemo(() => {
    if (!progress?.selected.length) return [];
    const set = new Set(progress.selected);
    return deck.cards.filter((c) => set.has(c.t));
  }, [progress]);

  const start = useCallback((cards, label, opts) => {
    if (!progress) return;
    const queue = buildSession(cards, progress, today, opts?.size ?? progress.size, opts);
    if (!queue.length) return;
    setSession({
      queue, index: 0, view: null, phase: 'ask', pick: null, typed: '', result: null,
      log: [], label, leaving: null, streak: 0, best: 0, closed: false, committed: false, earned: 0, flash: null,
      daily: Boolean(opts?.daily), dailyBonus: false,
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [progress, today]);

  const startDaily = useCallback(() => {
    if (daily) start(daily.cards, `Téma dňa · ${themeLabel(daily.theme)}`, { size: daily.cards.length, all: true, daily: true });
  }, [daily, start]);

  // /karticky?tema=E07 (the link under every theme's questions) starts that
  // theme, /karticky?tema=dnes the téma dňa, /karticky?tema=EC26 a whole past test
  useEffect(() => {
    if (!progress || startedFromUrl.current) return;
    startedFromUrl.current = true;
    const code = new URLSearchParams(window.location.search).get('tema');
    if (code?.toLowerCase() === 'dnes') { startDaily(); return; }
    const test = code && ecTests.find((t) => t.set === code.toUpperCase());
    if (test) {
      const all = test.texts.flatMap((t) => cardsByTheme.get(t.id));
      const c = countBoxes(all, progress, today);
      start(all, `EČ zo slovenčiny ${test.year}`, { size: all.length, all: c.due + c.fresh === 0 });
      return;
    }
    const theme = code && (themeByCode.get(code) ?? themeByCode.get(code.toUpperCase()));
    if (!theme) return;
    const cards = cardsByTheme.get(theme.code);
    const { due, fresh } = countBoxes(cards, progress, today);
    start(cards, themeLabel(theme), { size: cards.length, all: due + fresh === 0 });
  }, [progress, start, startDaily, today]);

  const current = session && session.queue[session.index];

  // Deal the current card.
  useEffect(() => {
    if (!current || session.view) return;
    setSession((s) => (s && s.queue[s.index] === current && !s.view ? { ...s, view: makeView(current) } : s));
  });

  // ---------------------------------------------------------- answering

  // Put the answer in the box: move the card, pay or fine the social credit,
  // play its jingle. A miss comes back once more at the end of the session.
  const commit = useCallback((known, extra = {}) => {
    const s = session;
    if (!s?.view || s.committed || s.leaving) return;
    const { card, retry } = s.queue[s.index];
    const kind = s.view.kind;
    const prev = progress.cards[card.id];
    let box = prev?.b ?? 1;
    const nextProgress = { ...progress };
    if (!retry) {
      const next = moved(prev, known, today);
      box = next.b;
      nextProgress.cards = { ...progress.cards, [card.id]: next };
      nextProgress.days = withDay(progress.days, today);
      setBump(box);
      setTimeout(() => setBump(null), 450);
    }
    const streak = retry ? s.streak : known ? s.streak + 1 : 0;
    const bonus = !retry && known && streak % 5 === 0 ? CREDIT.streak : 0;
    const d = creditDelta(kind, known, retry) + bonus;
    nextProgress.credit = progress.credit + d;
    save(nextProgress);
    if (progress.sound) play(known ? 'up' : 'down');
    if (bonus || (known && !retry && (extra.result ?? s.result)?.full)) celebrate('small');
    setSession({
      ...s,
      ...extra,
      phase: 'checked',
      committed: true,
      known,
      queue: known ? s.queue : [...s.queue, { card, retry: true, mode: 'choice' }],
      log: retry ? s.log : [...s.log, { id: card.id, known, box, mode: kind }],
      streak,
      best: Math.max(s.best, streak),
      earned: s.earned + d,
      flash: { d, bonus, n: (s.flash?.n ?? 0) + 1 },
    });
  }, [session, progress, save, today, celebrate]);

  // Deal the next card.
  const advance = useCallback(() => {
    setSession((s) => (s && s.committed && !s.leaving ? { ...s, leaving: s.known ? 'up' : 'down' } : s));
    setTimeout(() => {
      setSession((s) => (s?.leaving ? {
        ...s, index: s.index + 1, view: null, phase: 'ask', pick: null, typed: '', result: null, leaving: null, committed: false,
      } : s));
    }, 280);
  }, []);

  const choose = useCallback((i) => {
    if (!session?.view || session.view.kind !== 'choice' || session.phase !== 'ask') return;
    const known = session.view.options[i].correct;
    commit(known, { pick: i, result: { known } });
  }, [session, commit]);

  // A typed answer is checked first; the box only takes it once you agree
  // with the verdict (or overrule it).
  const submitTyped = useCallback(() => {
    setSession((s) => {
      if (!s?.view || s.view.kind !== 'type' || s.phase !== 'ask' || s.leaving) return s;
      const typed = s.typed.trim();
      const { card } = s.queue[s.index];
      let result;
      if (!typed) result = { known: false, empty: true };
      else if (s.view.ec) {
        const r = markShort(s.view.ec, typed);
        result = { known: r.known, suggested: r.known, spelling: r.spelling, full: r.known };
      } else {
        const r = scoreTyped(typed, card.a, sameMeaning);
        result = {
          known: r.known, suggested: r.known, score: r.score, hits: r.hits, near: r.near, synonyms: r.synonyms,
          full: r.total > 0 && r.score === 1,
        };
        // every key word is there: nothing to ask about
        if (grader && r.score < 1 && typed.length <= MAX_TYPED) result.reading = { id: card.id, typed };
      }
      return { ...s, phase: 'checked', result };
    });
  }, [grader]);

  // OpenCode's verdict replaces the key-word one, unless you have moved on.
  const reading = session?.result?.reading;
  useEffect(() => {
    if (!reading) return;
    askGrader(graderEndpoint, reading.id, reading.typed).then((read) => {
      setSession((s) => {
        if (s?.result?.reading !== reading || s.committed) return s;
        const { reading: _, ...result } = s.result;
        if (!read) return { ...s, result };
        const known = read.verdict === 'correct';
        return { ...s, result: { ...result, known, suggested: known, read } };
      });
    });
  }, [reading, graderEndpoint]);

  const inSession = Boolean(session);
  useEffect(() => {
    if (inSession && grader) wakeGrader(graderEndpoint);
  }, [inSession, grader, graderEndpoint]);

  const finish = useCallback((known) => {
    commit(known);
    advance();
  }, [commit, advance]);

  // The end of a session: a clean one pays a bonus with confetti and a
  // fanfare, the first téma dňa round of the day pays its own.
  useEffect(() => {
    if (!session || current || session.closed || !session.log.length) return;
    const perfect = session.log.every((l) => l.known);
    const dailyBonus = session.daily && progress.dailyDone !== today;
    const bonus = (perfect ? CREDIT.perfect : 0) + (dailyBonus ? CREDIT.daily : 0);
    save({ ...progress, credit: progress.credit + bonus, dailyDone: dailyBonus ? today : progress.dailyDone });
    setSession((s) => ({ ...s, closed: true, dailyBonus, earned: s.earned + bonus }));
    if (perfect || dailyBonus) {
      if (progress.sound) play(perfect ? 'big' : 'up');
      celebrate(perfect ? 'big' : 'small');
    }
  }, [session, current, celebrate, progress, save, today]);

  useEffect(() => {
    if (session?.view?.kind === 'type' && session.phase === 'ask') answerBox.current?.focus();
    if (session?.phase === 'checked') nextButton.current?.focus({ preventScroll: true });
  }, [session?.view, session?.phase, session?.result?.suggested]);

  useEffect(() => {
    if (!session) return undefined;
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input, select, textarea')) return;
      if (e.target.closest?.('button, a') && (e.key === 'Enter' || e.key === ' ')) return; // the button clicks itself
      if (e.key === 'Escape') { setSession(null); return; }
      if (!current) { if (e.key === 'Enter') setSession(null); return; }
      const { view, phase } = session;
      if (!view) return;
      if (phase === 'ask' && view.kind === 'choice') {
        const i = '123456'.indexOf(e.key) >= 0 ? '123456'.indexOf(e.key) : 'abcdef'.indexOf(e.key.toLowerCase());
        if (i >= 0 && i < view.options.length && e.key.length === 1) { e.preventDefault(); choose(i); }
      } else if (phase === 'checked' && view.kind === 'choice') {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowRight') { e.preventDefault(); advance(); }
      } else if (phase === 'checked') {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); finish(session.result.known); }
        else if (e.key === 'ArrowLeft' && !session.result.empty) finish(false);
        else if (e.key === 'ArrowRight' && !session.result.empty) finish(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [session, current, choose, advance, finish]);

  const setSize = (size) => save({ ...progress, size });
  const setMode = (mode) => save({ ...progress, mode });
  const pickSubject = (id) => { setSubject(id); save({ ...progress, subject: id }); };
  const toggleTheme = (code) => {
    const set = new Set(progress.selected);
    if (set.has(code)) set.delete(code); else set.add(code);
    save({ ...progress, selected: deck.themes.map((t) => t.code).filter((c) => set.has(c)) });
  };
  const toggleGroup = (codes, on) => {
    const set = new Set(progress.selected);
    for (const c of codes) if (on) set.add(c); else set.delete(c);
    save({ ...progress, selected: deck.themes.map((t) => t.code).filter((c) => set.has(c)) });
  };
  const reset = () => {
    if (window.confirm('Naozaj vysypať krabicu? Všetky kartičky sa vrátia do kôpky nových.')) save({ ...progress, cards: {}, days: [] });
  };

  // ------------------------------------------------------------ render

  let main;
  if (!progress) {
    main = <div className={styles.loading}>Otváram krabicu…</div>;
  } else if (session && current) {
    const theme = themeByCode.get(current.card.t);
    const s = progress.cards[current.card.id];
    const box = s?.b ?? 0;
    const up = current.retry ? box : Math.min(5, Math.max(1, box) + 1);
    const done = session.log.length;
    const total = session.queue.filter((q) => !q.retry).length;
    const counts = countBoxes(scopeCards, progress, today).boxes;
    const { view, phase, result } = session;
    const checked = phase === 'checked';
    const target = checked ? (result.known ? up : 1) : null;
    const text = ecTexts.get(theme.code);
    main = (
      <div className={styles.session}>
        <div className={styles.sessionHead}>
          <button type="button" className={styles.linkish} onClick={() => setSession(null)}>← Krabica</button>
          <span className={styles.sessionLabel}>{session.label}</span>
          <span className={styles.tally}>
            <button
              type="button"
              className={styles.soundBtn}
              onClick={() => save({ ...progress, sound: !progress.sound })}
              aria-pressed={progress.sound}
              title={progress.sound ? 'Vypnúť zvuk' : 'Zapnúť zvuk'}
            >
              {progress.sound ? '🔊' : '🔇'}
            </button>
            <span className={clsx(styles.creditMini, progress.credit < 0 && styles.creditMiniBad)} title={rankOf(progress.credit)}>
              {fmtCredit(progress.credit)} kreditu
            </span>
            {session.streak >= 3 && <span className={styles.streak} title="Správne za sebou">🔥 {session.streak}</span>}
            {Math.min(done + 1, total)} / {total}{current.retry && ' · ešte raz'}
          </span>
        </div>
        <div className={styles.progress}><span style={{ width: `${(done / total) * 100}%` }} /></div>

        <div className={clsx(text && styles.split)}>
        {text && <EcPassage key={text.id} text={text} evidence={checked ? view.ec.ev : undefined} />}
        <div>
        <div className={styles.stage}>
          {session.flash && (
            <span
              key={session.flash.n}
              className={clsx(styles.flash, session.flash.d >= 0 ? styles.flashUp : styles.flashDown)}
              aria-live="polite"
            >
              {fmtCredit(session.flash.d)} sociálny kredit
              {session.flash.bonus > 0 && <small>séria +{session.flash.bonus}</small>}
            </span>
          )}
          <div
            key={`${current.card.id}-${session.index}`}
            className={clsx(styles.card, session.leaving && styles[`leave_${session.leaving}`], checked && (result.known ? styles.cardHit : styles.cardMiss))}
          >
            <div className={styles.face}>
              <div className={styles.meta}>
                <span className={styles.code}>{theme.tag}</span>
                <span className={styles.metaTitle}>{theme.title}</span>
                {view && <span className={styles.kind}>{view.kind === 'choice' ? 'ABCD' : 'písanie'}</span>}
                <span className={styles.boxMark}>{box ? ROMAN[box] : 'nová'}</span>
              </div>

              {!view ? (
                <div className={styles.thinking} />
              ) : (
                <>
                  {/* one inline box: in the flex row, bare text and <strong> would each be an item and lose the spaces between them */}
                  <div className={styles.question}><span dangerouslySetInnerHTML={{ __html: view.question }} /></div>

                  {view.kind === 'choice' && (
                    <ol className={styles.options}>
                      {view.options.map((o, i) => (
                        <li key={i}>
                          <button
                            type="button"
                            className={clsx(
                              styles.option,
                              checked && o.correct && styles.optionRight,
                              checked && session.pick === i && !o.correct && styles.optionWrong,
                              checked && !o.correct && session.pick !== i && styles.optionDim,
                            )}
                            onClick={() => choose(i)}
                            disabled={checked}
                          >
                            <span className={styles.letter}>{LETTERS[i]}</span>
                            <span className={styles.optionText} dangerouslySetInnerHTML={{ __html: checked ? o.html : o.masked }} />
                            {checked && !o.correct && o.from && <span className={styles.optionWhy}>{whyWrong(o.from, current.card)}</span>}
                            {checked && o.why && <span className={styles.optionWhy} dangerouslySetInnerHTML={{ __html: o.why }} />}
                          </button>
                        </li>
                      ))}
                    </ol>
                  )}

                  {view.kind === 'type' && (
                    <div className={styles.typeArea}>
                      <textarea
                        ref={answerBox}
                        className={styles.typed}
                        rows={view.accepted ? 1 : 3}
                        placeholder={view.accepted ? 'krátka odpoveď…' : 'napíš odpoveď vlastnými slovami…'}
                        aria-label="Tvoja odpoveď"
                        value={session.typed}
                        readOnly={checked}
                        onChange={(e) => setSession((x) => x && { ...x, typed: e.target.value })}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); submitTyped(); }
                          else if (e.key === 'Escape') e.currentTarget.blur();
                        }}
                      />
                      {!checked && (
                        <div className={styles.typeActions}>
                          <button type="button" className={styles.linkish} onClick={() => { setSession((x) => ({ ...x, typed: '' })); submitTyped(); }}>
                            neviem
                          </button>
                          <button type="button" className={styles.checkBtn} onClick={submitTyped}>Skontrolovať ↵</button>
                        </div>
                      )}
                    </div>
                  )}

                  {checked && (
                    <div className={styles.feedback} aria-live="polite">
                      <p className={clsx(styles.verdict, result.known ? styles.verdictHit : styles.verdictMiss)}>
                        {view.kind === 'choice'
                          ? (result.known ? 'Správne!' : 'Vedľa.')
                          : result.empty
                            ? 'Nevadí, tu je odpoveď.'
                            : view.ec
                              ? (result.known ? 'Správne!' : result.spelling ? 'Skoro. Tu sa počíta aj presný pravopis a tvar.' : 'Kľúč túto odpoveď neuznáva.')
                              : result.read
                                ? READ[result.read.verdict]
                            : `${result.suggested ? 'Dobré' : 'Málo'} – trafil si ${Math.round(result.score * 100)} % kľúčových slov${
                              result.synonyms ? ` (${result.synonyms} ${result.synonyms === 1 ? 'synonymom' : 'synonymami'})` : ''}.`}
                      </p>
                      {result.reading && <p className={styles.reading}>OpenCode číta tvoju odpoveď…</p>}
                      {result.read && (
                        <p className={styles.reading}>
                          {result.read.reason} <small>OpenCode, môže sa mýliť · kľúčové slová {Math.round(result.score * 100)} %</small>
                        </p>
                      )}
                      {view.kind === 'type' && (
                        <div className={styles.reference}>
                          <div
                            className={styles.answer}
                            dangerouslySetInnerHTML={{ __html: result.hits ? markAnswer(current.card.a, result.hits, result.near) : current.card.a }}
                          />
                          {view.ec?.k.length > 1 && <p className={styles.accepted}>Kľúč uznáva aj: {view.ec.k.slice(1).join(' · ')}</p>}
                        </div>
                      )}
                      {view.ec ? <WhyEc ec={view.ec} theme={theme} /> : <Why card={current.card} view={view} pick={session.pick} reason={reasons[current.card.id]} />}
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        <div className={clsx(styles.grade, !checked && styles.gradeHidden)}>
          {checked && view.kind === 'type' && !result.empty ? (
            <>
              <button
                type="button"
                className={clsx(styles.miss, !result.suggested && styles.suggest)}
                onClick={() => finish(false)}
                ref={result.suggested ? undefined : nextButton}
              >
                <span>{result.suggested ? 'Predsa neviem' : 'Neviem'}</span>
                <small>{current.retry ? 'ešte raz' : '→ I · zajtra'}</small>
              </button>
              <Link className={styles.open} to={theme.route}>téma ↗</Link>
              <button
                type="button"
                className={clsx(styles.hit, result.suggested && styles.suggest)}
                onClick={() => finish(true)}
                ref={result.suggested ? nextButton : undefined}
              >
                <span>{result.suggested ? 'Viem' : 'Mal som pravdu'}</span>
                <small>{current.retry ? 'späť do I' : `→ ${ROMAN[up]} · ${intervalLabel(up)}`}</small>
              </button>
            </>
          ) : (
            <>
              <span />
              <Link className={styles.open} to={theme.route}>téma ↗</Link>
              <button
                type="button"
                className={clsx(result?.known ? styles.hit : styles.miss, styles.suggest)}
                onClick={view?.kind === 'choice' ? advance : () => finish(false)}
                disabled={!checked}
                ref={nextButton}
              >
                <span>Ďalej</span>
                <small>
                  {!checked ? '…' : result.known ? (current.retry ? 'späť do I' : `→ ${ROMAN[up]} · ${intervalLabel(up)}`) : current.retry ? 'ešte raz' : '→ I · zajtra'}
                </small>
              </button>
            </>
          )}
        </div>
        <p className={styles.keys}>
          {view?.kind === 'choice' && phase === 'ask' && <><kbd>1</kbd>–<kbd>{view.options.length}</kbd> alebo <kbd>A</kbd>–<kbd>{LETTERS[view.options.length - 1]}</kbd> vybrať · </>}
          {view?.kind === 'type' && phase === 'ask' && <><kbd>Enter</kbd> skontrolovať · <kbd>Shift+Enter</kbd> nový riadok · </>}
          {checked && view.kind === 'type' && !result.empty && <><kbd>←</kbd> neviem · <kbd>→</kbd> viem · </>}
          {checked && <><kbd>Enter</kbd> ďalej · </>}
          <kbd>Esc</kbd> koniec
        </p>
        </div>
        </div>

        <Shelf counts={counts} total={scopeCards.length} highlight={target} bump={bump} />
      </div>
    );
  } else if (session) {
    const known = session.log.filter((l) => l.known).length;
    const perfect = session.log.length > 0 && known === session.log.length;
    const by = (mode) => {
      const l = session.log.filter((x) => x.mode === mode);
      return l.length ? `${mode === 'choice' ? 'ABCD' : 'písanie'} ${l.filter((x) => x.known).length}/${l.length}` : null;
    };
    const tomorrow = countBoxes(scopeCards, progress, addDays(today, 1)).due;
    const streak = streakOf(progress.days, today);
    main = (
      <div className={styles.summary}>
        <h2>{perfect ? 'Bez chyby!' : 'Hotovo.'}</h2>
        <p className={clsx(styles.earned, session.earned >= 0 ? styles.flashUp : styles.flashDown)}>
          {fmtCredit(session.earned)} sociálneho kreditu
          {(perfect || session.dailyBonus) && ` (z toho ${[
            perfect && `+${CREDIT.perfect} za čisté kolo`,
            session.dailyBonus && `+${CREDIT.daily} za tému dňa`,
          ].filter(Boolean).join(', ')})`}
        </p>
        <CreditBadge credit={progress.credit} today={today} />
        <p className={styles.summaryLine}>
          {karticiek(session.log.length)} · {known} {plural(known, 'posunutá', 'posunuté', 'posunutých')} vyššie
          {streak > 1 && <> · {dni(streak)} za sebou</>}
        </p>
        <p className={styles.muted}>
          {[by('choice'), by('type'), session.best >= 3 && `najdlhšia séria ${session.best}`].filter(Boolean).join(' · ')}
        </p>
        <div className={styles.punch} aria-label="Priebeh opakovania">
          {session.log.map((l) => (
            <span key={l.id} className={l.known ? styles.punchHit : styles.punchMiss} title={l.known ? `→ ${ROMAN[l.box]}` : '→ I'} />
          ))}
        </div>
        <p className={styles.muted}>Zajtra čaká {karticiek(tomorrow)}.</p>
        <div className={styles.summaryActions}>
          <button type="button" className={styles.primary} onClick={() => setSession(null)}>Späť ku krabici</button>
        </div>
      </div>
    );
  } else {
    const streak = streakOf(progress.days, today);
    const todayCount = Math.min(progress.size, stats.due + stats.fresh);
    const themes = deck.themes.filter((t) => subject === 'all' || t.subject === subject);
    const picked = new Set(progress.selected);
    const pickedReady = selectedCards.length && (() => {
      const c = countBoxes(selectedCards, progress, today);
      return c.due + c.fresh;
    })();
    main = (
      <>
        <header className={styles.hero}>
          <CreditBadge credit={progress.credit} today={today} />
          <h1>Leitnerova krabica</h1>
          <p>
            Kontrolné otázky z maturitných tém a otázky a pojmy z poznámok zo všetkých predmetov (aj NetAcad) ako
            kartičky. Odpovedáš výberom zo štyroch možností alebo napíšeš odpoveď; po odpovedi uvidíš, prečo je to
            tak a kde to stojí v poznámkach. Čo vieš, ide o priehradku vyššie a vráti sa neskôr; čo nevieš, padá späť do prvej.
            Otázky z externej maturity zo slovenčiny majú pri sebe ukážku so žltým zvýrazňovačom a vždy vlastné
            možnosti z testu. Za každú odpoveď dostaneš alebo stratíš sociálny kredit (ABCD ±10, písanie +20/−15, séria a čisté
            kolo bonus). Pokrok sa ukladá len v tomto prehliadači.
            {grader && ' Písané odpovede sa posielajú AI modelu cez OpenCode, dá sa to vypnúť nižšie.'}
          </p>
        </header>

        {daily && <DailyTheme theme={daily.theme} cards={daily.cards} progress={progress} today={today} onStart={startDaily} />}

        <div className={styles.subjects} role="tablist" aria-label="Predmet">
          {[{ id: 'all', label: 'Všetko' }, ...deck.subjects].map((s) => (
            <button
              type="button"
              role="tab"
              key={s.id}
              aria-selected={subject === s.id}
              className={clsx(styles.chip, subject === s.id && styles.chipOn)}
              onClick={() => pickSubject(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>

        <Shelf counts={stats.boxes} total={scopeCards.length} />

        <div className={styles.startRow}>
          {selectedCards.length ? (
            <button
              type="button"
              className={styles.primary}
              onClick={() => start(selectedCards, progress.selected.length === 1
                ? themeLabel(themeByCode.get(progress.selected[0]))
                : `Vybrané: ${Array.from(new Set(progress.selected.map((c) => themeByCode.get(c).tag))).join(', ')}`, { all: !pickedReady })}
            >
              Začať · {tem(progress.selected.length)} · {karticiek(Math.min(progress.size, pickedReady || selectedCards.length))}
            </button>
          ) : (
            <button
              type="button"
              className={styles.primary}
              disabled={!todayCount}
              onClick={() => start(scopeCards, subject === 'all' ? 'Všetky predmety' : deck.subjects.find((s) => s.id === subject).label)}
            >
              {todayCount ? `Začať · ${karticiek(todayCount)}` : 'Na dnes je krabica prázdna'}
            </button>
          )}
          <label className={styles.size}>
            naraz
            <select value={progress.size} onChange={(e) => setSize(Number(e.target.value))}>
              {SIZES.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <span className={styles.modes} role="radiogroup" aria-label="Ako sa pýtať">
            {MODES.map((m) => (
              <button
                type="button"
                role="radio"
                aria-checked={progress.mode === m.id}
                key={m.id}
                title={m.title}
                className={clsx(styles.mode, progress.mode === m.id && styles.modeOn)}
                onClick={() => setMode(m.id)}
              >
                {m.label}
              </button>
            ))}
          </span>
          {graderEndpoint && (
            <label title="Písanú odpoveď a číslo kartičky dostane AI model cez OpenCode. Nepíš do nej osobné údaje.">
              <input type="checkbox" checked={progress.grader} onChange={(e) => save({ ...progress, grader: e.target.checked })} />
              {' '}písané odpovede číta AI
            </label>
          )}
          <span className={styles.muted}>
            {selectedCards.length
              ? <>vybrané témy · <button type="button" className={styles.linkish} onClick={() => save({ ...progress, selected: [] })}>zrušiť výber</button></>
              : <>{stats.due} na opakovanie · {stats.fresh} nových{streak > 0 && ` · séria ${dni(streak)}`}</>}
          </span>
        </div>

        {deck.subjects.filter((g) => subject === 'all' || g.id === subject).map((g) => {
          const codes = themes.filter((t) => t.subject === g.id).map((t) => t.code);
          const all = codes.every((c) => picked.has(c));
          return (
            <section key={g.id}>
              <div className={styles.groupHead}>
                <h2 className={styles.group}>{subject === 'all' ? g.label : 'Témy'}</h2>
                <button type="button" className={styles.linkish} onClick={() => toggleGroup(codes, !all)}>
                  {all ? 'zrušiť výber' : 'vybrať všetky'}
                </button>
              </div>
              <ol className={styles.themes}>
                {themes.filter((t) => t.subject === g.id).map((t) => {
                  const cards = cardsByTheme.get(t.code);
                  const c = countBoxes(cards, progress, today);
                  const ready = c.due + c.fresh;
                  const mastered = c.boxes[5] === cards.length;
                  return (
                    <li key={t.code} className={clsx(picked.has(t.code) && styles.themePicked)}>
                      <label className={styles.pick} title="Pridať do výberu">
                        <input type="checkbox" checked={picked.has(t.code)} onChange={() => toggleTheme(t.code)} aria-label={`Vybrať ${themeLabel(t)}`} />
                      </label>
                      <button
                        type="button"
                        className={styles.theme}
                        onClick={() => start(cards, themeLabel(t), { size: cards.length, all: !ready })}
                        title={ready ? `Precvičiť ${karticiek(ready)}` : 'Nič nečaká – zopakovať všetko'}
                      >
                        <span className={styles.code}>{t.tag}</span>
                        <span className={styles.themeTitle}>{t.title}</span>
                        <MiniBar counts={c.boxes} total={cards.length} />
                        <span className={clsx(styles.themeDue, !ready && styles.muted)}>
                          {mastered ? 'V' : ready || '✓'}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}

        <p className={styles.footer}>
          <button type="button" className={styles.linkish} onClick={reset}>Vysypať krabicu</button>
        </p>
      </>
    );
  }

  return (
    <Layout title="Kartičky" description="Leitnerova krabica z kontrolných otázok maturitných tém a poznámok zo všetkých predmetov">
      <main className={clsx(styles.page, session && current?.card.ec && styles.pageWide)}>{main}</main>
      <Confetti burst={party.burst} size={party.size} />
    </Layout>
  );
}
