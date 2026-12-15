// Leitnerova krabica: the maturita themes' self-test questions as index cards.
// Cards climb five compartments (I–V) when you know them and fall back to I
// when you don't; compartment n comes back after INTERVAL[n] days. Progress
// lives in this browser only (localStorage). Deck: scripts/build-vault.mjs.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import deck from '@site/src/data/leitner.json';
import styles from './karticky.module.css';

const STORE = 'schule-kb:leitner:v1';
const BOXES = [1, 2, 3, 4, 5];
const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V'];
const INTERVAL = { 1: 1, 2: 2, 3: 4, 4: 8, 5: 16 }; // days
const SIZES = [10, 20, 50];

const themeByCode = new Map(deck.themes.map((t) => [t.code, t]));
const cardsByTheme = new Map();
for (const c of deck.cards) cardsByTheme.set(c.t, [...(cardsByTheme.get(c.t) ?? []), c]);

// ------------------------------------------------------------ helpers

const plural = (n, one, few, many) => (n === 1 ? one : n >= 2 && n <= 4 ? few : many);
const karticiek = (n) => `${n} ${plural(n, 'kartička', 'kartičky', 'kartičiek')}`;
const dni = (n) => `${n} ${plural(n, 'deň', 'dni', 'dní')}`;

function dayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function addDays(key, n) {
  const [y, m, d] = key.split('-').map(Number);
  return dayKey(new Date(y, m - 1, d + n));
}
function shuffle(a) {
  const r = [...a];
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}
function intervalLabel(box) {
  return box === 1 ? 'denne' : `o ${dni(INTERVAL[box])}`;
}

function loadProgress() {
  try {
    const p = JSON.parse(localStorage.getItem(STORE));
    if (p && typeof p.cards === 'object') return { cards: p.cards, days: p.days ?? [], size: p.size ?? 20, subject: p.subject ?? 'all' };
  } catch { /* fall through */ }
  return { cards: {}, days: [], size: 20, subject: 'all' };
}

function streakOf(days, today) {
  const set = new Set(days);
  let d = set.has(today) ? today : addDays(today, -1);
  let n = 0;
  while (set.has(d)) { n++; d = addDays(d, -1); }
  return n;
}

// Due cards first (lowest compartment first, shuffled within it), then new
// ones in the order of the themes.
function buildSession(cards, progress, today, size, { all = false } = {}) {
  const due = [];
  const fresh = [];
  for (const c of cards) {
    const s = progress.cards[c.id];
    if (!s) fresh.push(c);
    else if (all || s.d <= today) due.push(c);
  }
  const byBox = BOXES.flatMap((b) => shuffle(due.filter((c) => progress.cards[c.id].b === b)));
  return [...byBox, ...fresh].slice(0, size).map((c) => ({ card: c, retry: false }));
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

// ------------------------------------------------------------ page

export default function Karticky() {
  const [progress, setProgress] = useState(null);
  const [subject, setSubject] = useState('all');
  const [session, setSession] = useState(null); // { queue, index, flipped, log, scope, leaving }
  const [bump, setBump] = useState(null);
  const today = dayKey();
  const startedFromUrl = useRef(false);

  useEffect(() => {
    const p = loadProgress();
    setProgress(p);
    setSubject(p.subject);
  }, []);

  const save = useCallback((next) => {
    setProgress(next);
    try { localStorage.setItem(STORE, JSON.stringify(next)); } catch { /* private mode */ }
  }, []);

  const scopeCards = useMemo(
    () => (subject === 'all' ? deck.cards : deck.cards.filter((c) => c.t[0] === subject)),
    [subject],
  );
  const stats = useMemo(() => progress && countBoxes(scopeCards, progress, today), [scopeCards, progress, today]);

  const start = useCallback((cards, label, opts) => {
    if (!progress) return;
    const queue = buildSession(cards, progress, today, opts?.size ?? progress.size, opts);
    if (!queue.length) return;
    setSession({ queue, index: 0, flipped: false, log: [], label, leaving: null });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [progress, today]);

  // /karticky?tema=E07 (the link under every theme's questions) starts that theme
  useEffect(() => {
    if (!progress || startedFromUrl.current) return;
    startedFromUrl.current = true;
    const code = new URLSearchParams(window.location.search).get('tema');
    const theme = code && themeByCode.get(code.toUpperCase());
    if (!theme) return;
    const cards = cardsByTheme.get(theme.code);
    const { due, fresh } = countBoxes(cards, progress, today);
    start(cards, `${theme.code} – ${theme.title}`, { size: cards.length, all: due + fresh === 0 });
  }, [progress, start, today]);

  const current = session && session.queue[session.index];

  const grade = useCallback((known) => {
    if (!session || !session.flipped || session.leaving) return;
    const { card, retry } = session.queue[session.index];
    const prev = progress.cards[card.id];
    let box = prev?.b ?? 1;
    if (!retry) {
      box = known ? Math.min(5, (prev ? prev.b : 1) + 1) : 1;
      const next = {
        ...progress,
        cards: { ...progress.cards, [card.id]: { b: box, d: addDays(today, INTERVAL[box]) } },
        days: progress.days.includes(today) ? progress.days : [...progress.days.slice(-60), today],
      };
      save(next);
      setBump(box);
    }
    // a miss comes back once more at the end of this session
    const queue = known ? session.queue : [...session.queue, { card, retry: true }];
    const log = retry ? session.log : [...session.log, { id: card.id, known, box }];
    setSession({ ...session, leaving: known ? 'up' : 'down' });
    setTimeout(() => {
      setSession((s) => s && { ...s, queue, log, index: s.index + 1, flipped: false, leaving: null });
      setBump(null);
    }, 280);
  }, [session, progress, save, today]);

  const flip = useCallback(() => {
    setSession((s) => s && !s.leaving && { ...s, flipped: !s.flipped });
  }, []);

  useEffect(() => {
    if (!session) return undefined;
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('input, select, textarea')) return;
      if (!current) { if (e.key === 'Escape' || e.key === 'Enter') setSession(null); return; }
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!session.flipped) flip(); }
      else if (session.flipped && ['ArrowLeft', '1', 'j'].includes(e.key)) grade(false);
      else if (session.flipped && ['ArrowRight', '2', 'k'].includes(e.key)) grade(true);
      else if (e.key === 'Escape') setSession(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [session, current, flip, grade]);

  const setSize = (size) => save({ ...progress, size });
  const pickSubject = (id) => { setSubject(id); save({ ...progress, subject: id }); };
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
    main = (
      <div className={styles.session}>
        <div className={styles.sessionHead}>
          <button type="button" className={styles.linkish} onClick={() => setSession(null)}>← Krabica</button>
          <span className={styles.sessionLabel}>{session.label}</span>
          <span className={styles.tally}>{Math.min(done + 1, total)} / {total}{current.retry && ' · ešte raz'}</span>
        </div>
        <div className={styles.progress}><span style={{ width: `${(done / total) * 100}%` }} /></div>

        <div className={styles.stage}>
          <button
            type="button"
            key={`${current.card.id}-${session.index}`}
            className={clsx(styles.card, session.flipped && styles.flipped, session.leaving && styles[`leave_${session.leaving}`])}
            onClick={flip}
            aria-label={session.flipped ? 'Odpoveď' : 'Otázka – otoč kartičku'}
          >
            <span className={styles.face}>
              <span className={styles.meta}>
                <span className={styles.code}>{theme.code}</span>
                <span className={styles.metaTitle}>{theme.title}</span>
                <span className={styles.boxMark}>{box ? ROMAN[box] : 'nová'}</span>
              </span>
              <span className={styles.question} dangerouslySetInnerHTML={{ __html: current.card.q }} />
              <span className={styles.hint}>medzerník alebo klik – otočiť</span>
            </span>
            <span className={clsx(styles.face, styles.back)} aria-live="polite">
              <span className={styles.meta}>
                <span className={styles.code}>{theme.code}</span>
                <span className={styles.metaTitle} dangerouslySetInnerHTML={{ __html: current.card.q }} />
              </span>
              {session.flipped && <span className={styles.answer} dangerouslySetInnerHTML={{ __html: current.card.a }} />}
            </span>
          </button>
        </div>

        <div className={clsx(styles.grade, !session.flipped && styles.gradeHidden)}>
          <button type="button" className={styles.miss} onClick={() => grade(false)} disabled={!session.flipped}>
            <span>Neviem</span>
            <small>{current.retry ? 'ešte raz' : '→ I · zajtra'}</small>
          </button>
          <Link className={styles.open} to={theme.route}>téma ↗</Link>
          <button type="button" className={styles.hit} onClick={() => grade(true)} disabled={!session.flipped}>
            <span>Viem</span>
            <small>{current.retry ? 'späť do I' : `→ ${ROMAN[up]} · ${intervalLabel(up)}`}</small>
          </button>
        </div>
        <p className={styles.keys}><kbd>←</kbd> neviem · <kbd>Medzerník</kbd> otočiť · <kbd>→</kbd> viem · <kbd>Esc</kbd> koniec</p>

        <Shelf counts={counts} total={scopeCards.length} highlight={session.flipped ? up : null} bump={bump} />
      </div>
    );
  } else if (session) {
    const known = session.log.filter((l) => l.known).length;
    const next = countBoxes(scopeCards, progress, addDays(today, 1)).due;
    const streak = streakOf(progress.days, today);
    main = (
      <div className={styles.summary}>
        <h2>Hotovo.</h2>
        <p className={styles.summaryLine}>
          {karticiek(session.log.length)} · {known} {plural(known, 'posunutá', 'posunuté', 'posunutých')} vyššie
          {streak > 1 && <> · {dni(streak)} za sebou</>}
        </p>
        <div className={styles.punch} aria-label="Priebeh opakovania">
          {session.log.map((l) => (
            <span key={l.id} className={l.known ? styles.punchHit : styles.punchMiss} title={l.known ? `→ ${ROMAN[l.box]}` : '→ I'} />
          ))}
        </div>
        <p className={styles.muted}>Zajtra čaká {karticiek(next)}.</p>
        <div className={styles.summaryActions}>
          <button type="button" className={styles.primary} onClick={() => setSession(null)}>Späť ku krabici</button>
        </div>
      </div>
    );
  } else {
    const streak = streakOf(progress.days, today);
    const todayCount = Math.min(progress.size, stats.due + stats.fresh);
    const themes = deck.themes.filter((t) => subject === 'all' || t.subject === subject);
    main = (
      <>
        <header className={styles.hero}>
          <h1>Leitnerova krabica</h1>
          <p>
            Kontrolné otázky z maturitných tém ako kartičky. Čo vieš, ide o priehradku vyššie a vráti sa
            neskôr; čo nevieš, padá späť do prvej. Pokrok sa ukladá len v tomto prehliadači.
          </p>
        </header>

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
          <button
            type="button"
            className={styles.primary}
            disabled={!todayCount}
            onClick={() => start(scopeCards, subject === 'all' ? 'Všetky predmety' : deck.subjects.find((s) => s.id === subject).label)}
          >
            {todayCount ? `Začať · ${karticiek(todayCount)}` : 'Na dnes je krabica prázdna'}
          </button>
          <label className={styles.size}>
            naraz
            <select value={progress.size} onChange={(e) => setSize(Number(e.target.value))}>
              {SIZES.map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <span className={styles.muted}>
            {stats.due} na opakovanie · {stats.fresh} nových{streak > 0 && ` · séria ${dni(streak)}`}
          </span>
        </div>

        {deck.subjects.filter((g) => subject === 'all' || g.id === subject).map((g) => (
          <section key={g.id}>
            {subject === 'all' && <h2 className={styles.group}>{g.label}</h2>}
            <ol className={styles.themes}>
              {themes.filter((t) => t.subject === g.id).map((t) => {
                const cards = cardsByTheme.get(t.code);
                const c = countBoxes(cards, progress, today);
                const ready = c.due + c.fresh;
                const mastered = c.boxes[5] === cards.length;
                return (
                  <li key={t.code}>
                    <button
                      type="button"
                      className={styles.theme}
                      onClick={() => start(cards, `${t.code} – ${t.title}`, { size: cards.length, all: !ready })}
                      title={ready ? `Precvičiť ${karticiek(ready)}` : 'Nič nečaká – zopakovať všetko'}
                    >
                      <span className={styles.code}>{t.code}</span>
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
        ))}

        <p className={styles.footer}>
          <button type="button" className={styles.linkish} onClick={reset}>Vysypať krabicu</button>
        </p>
      </>
    );
  }

  return (
    <Layout title="Kartičky" description="Leitnerova krabica z kontrolných otázok maturitných tém">
      <main className={styles.page}>{main}</main>
    </Layout>
  );
}
