// The exam room: the whole window, like the desk on the day. Left, the
// official test from NIVaM's server, opened at the right page: the text a
// task works with stays pinned on top until the next text begins, the tasks
// sit under it, and a strip under them takes answers marked "in the test"
// first, as with a pencil in the booklet. Right, the answer sheet, which is
// all that counts. After handing in, the key takes the left side and every
// answer on the sheet gets a tick or not. As on the real maturita, no score
// shows until the very end: only "Vyhodnotiť" reveals it, and then the
// checking is closed.
// For Slovak the vault has the texts, the key and an explanation per item
// (src/data/ecms-sjl.json, passed as ec): the text gets a yellow highlighter,
// the key is applied on handing in, the checking shows why each answer is
// right, and evaluating puts all 64 answers in the Leitner box.
import React, { useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { fileAnswers } from '../Karticky/box';
import { markShort } from '../Karticky/short';
import Passage from '../Marker/Passage';
import AnswerSheet from './AnswerSheet';
import { answerText, draftText, transfer } from './marks';
import { PASS_EC } from './data';
import { clock, fmtPct, scoreSheet } from './score';
import { elapsedSec, todayKey } from './store';
import styles from './exam.module.css';

function useTick(on) {
  const [, setTick] = useState(0);
  useEffect(() => {
    if (!on) return undefined;
    const id = setInterval(() => setTick((t) => t + 1), 500);
    return () => clearInterval(id);
  }, [on]);
}

// Phones and some tablets cannot show a PDF inside a page: link it instead.
function usePdfInline() {
  const [ok, setOk] = useState(true);
  useEffect(() => {
    if (typeof navigator !== 'undefined' && navigator.pdfViewerEnabled === false) setOk(false);
  }, []);
  return ok;
}

const at = (url, page) => `${url}#page=${page}&view=FitH&navpanes=0`;

function PdfPane({ url, page, title, inline, className, tools, children }) {
  return (
    <section className={clsx(styles.pane, className)} aria-label={title}>
      <header className={styles.paneHead}>
        <span className={styles.paneTitle}>{title}</span>
        {page && <span className={styles.paneMeta}>strana {page}</span>}
        <a className={styles.paneOpen} href={at(url, page ?? 1)} target="_blank" rel="noopener noreferrer">otvoriť ↗</a>
        {tools}
      </header>
      {children}
      {inline ? (
        <iframe key={`${url}#${page}`} className={styles.pdf} src={at(url, page ?? 1)} title={title} />
      ) : (
        <div className={styles.noPdf}>
          <p>Tento prehliadač nevie ukázať PDF priamo v stránke.</p>
          <a className={styles.btn} href={at(url, page ?? 1)} target="_blank" rel="noopener noreferrer">
            Otvoriť {title.toLowerCase()} (strana {page ?? 1})
          </a>
        </div>
      )}
    </section>
  );
}

const CHIPS = { tf: 'AB', para: 'abcde' };

function DraftItem({ item, draft, sheetValue, onDraft, current, onPick }) {
  const onSheet = answerText(item, sheetValue);
  const inTest = draftText(item, draft);
  const pending = inTest && inTest !== onSheet;
  const chip = (letter, on, pick) => (
    <button key={letter} type="button" className={clsx(styles.chip, on && styles.chipOn)} aria-pressed={on} onClick={pick}>
      {letter}
    </button>
  );
  let field;
  if (item.kind === 'choice') {
    field = item.opts.split('').map((l) => chip(l, draft === l, () => onDraft(draft === l ? null : l)));
  } else if (item.kind === 'tfpara') {
    field = Object.entries(CHIPS).map(([key, letters]) => (
      <span key={key} className={styles.chipGroup}>
        {letters.split('').map((l) => chip(l, draft?.[key] === l, () => onDraft({ ...draft, [key]: draft?.[key] === l ? undefined : l })))}
      </span>
    ));
  } else {
    field = (
      <input
        className={styles.draftInput}
        value={draft ?? ''}
        placeholder="…"
        aria-label={`Predbežná odpoveď na úlohu ${item.n}`}
        spellCheck={false}
        autoComplete="off"
        inputMode={item.kind === 'number' ? 'decimal' : undefined}
        maxLength={item.kind === 'order' ? 1 : 60}
        onChange={(e) => onDraft(e.target.value)}
      />
    );
  }
  return (
    <div className={clsx(styles.draft, current && styles.draftCurrent)}>
      <button type="button" className={styles.draftNum} onClick={onPick} title="Ukázať na hárku">{item.n}</button>
      <span className={styles.draftField}>{field}</span>
      <span
        className={clsx(styles.draftState, pending && styles.draftPending)}
        title={pending ? `Na hárku ${onSheet ? `je ${onSheet}` : 'nie je nič'}` : onSheet ? 'Na hárku' : ''}
      >
        {pending ? '→' : onSheet && inTest ? '✓' : ''}
      </span>
    </div>
  );
}

function DraftStrip({ group, run, set, cur, setCur }) {
  const drafts = run.draft ?? {};
  const sheet = run.sheet ?? {};
  const pending = group.items.filter((i) => {
    const d = draftText(i, drafts[i.n]);
    return d && d !== answerText(i, sheet[i.n]);
  });
  const [refused, setRefused] = useState([]);
  useEffect(() => setRefused([]), [group.id]);
  const copy = () => {
    const no = [];
    const changed = {};
    for (const i of pending) {
      const v = transfer(i, sheet[i.n], drafts[i.n]);
      if (v == null) no.push(i.n);
      else changed[i.n] = v;
    }
    set((r) => ({ ...r, sheet: { ...(r.sheet ?? {}), ...changed } }));
    setRefused(no);
  };
  return (
    <section className={styles.strip} aria-label="Predbežné odpovede v teste">
      <header className={styles.stripHead}>
        <span>
          <strong>V teste</strong>
          <span className={styles.paneMeta}> · predbežne, ako ceruzkou v zadaní; počíta sa len hárok</span>
        </span>
        <button type="button" className={styles.btnSmall} disabled={!pending.length} onClick={copy}>
          Prepísať do hárka{pending.length ? ` (${pending.length})` : ''}
        </button>
      </header>
      {refused.length > 0 && (
        <p className={styles.warn}>
          Úlohy {refused.join(', ')}: riadok na hárku už bol raz vrátený, ďalšia oprava by na skutočnom hárku neplatila.
        </p>
      )}
      <div className={styles.drafts}>
        {group.items.map((i) => (
          <DraftItem
            key={i.n}
            item={i}
            draft={drafts[i.n]}
            sheetValue={sheet[i.n]}
            current={cur === i.n}
            onPick={() => setCur(i.n)}
            onDraft={(v) => set((r) => ({ ...r, draft: { ...(r.draft ?? {}), [i.n]: v } }))}
          />
        ))}
      </div>
    </section>
  );
}

function GroupNav({ layout, cur, setCur, values, label }) {
  const active = layout.groupOf(cur).id;
  return (
    <nav className={styles.nav} aria-label={label}>
      {layout.groups.map((g) => {
        const done = g.items.filter((i) => answerText(i, values[i.n])).length;
        return (
          <button
            type="button"
            key={g.id}
            className={clsx(styles.navItem, g.id === active && styles.navOn)}
            aria-current={g.id === active ? 'step' : undefined}
            title={g.label}
            onClick={() => setCur(g.items[0].n)}
          >
            <span>{g.short}</span>
            <span className={clsx(styles.navCount, done === g.items.length && styles.navDone)}>{done}/{g.items.length}</span>
          </button>
        );
      })}
    </nav>
  );
}

// does the key accept what stands on the sheet?
function keyAccepts(item, value) {
  const text = answerText(item.o ? { kind: 'choice' } : { kind: 'write' }, value);
  if (!text) return false;
  return item.o ? Boolean(item.o['ABCD'.indexOf(text)]?.ok) : markShort(item, text).known;
}

function TextPane({ text, run, set, evidence, className, children }) {
  return (
    <Passage
      className={className}
      title={`Ukážka ${text.k} – ${text.title}`}
      html={text.html}
      marks={run.marks?.[text.id]}
      onMarks={(ranges) => set((r) => ({ ...r, marks: { ...(r.marks ?? {}), [text.id]: ranges } }))}
      evidence={evidence}
    >
      {children}
    </Passage>
  );
}

// One text's items in words: while writing (where the PDF cannot be shown)
// just the questions, while checking also the answers and why.
function Items({ text, run, cur, setCur, right, reveal }) {
  const here = useRef(null);
  useEffect(() => { here.current?.scrollIntoView({ block: 'nearest' }); }, [cur]);
  return (
    <section className={clsx(styles.pane, styles.paneTask)} aria-label={reveal ? 'Vysvetlenia' : 'Úlohy'}>
      <header className={styles.paneHead}>
        <span className={styles.paneTitle}>{reveal ? 'Prečo je to tak' : 'Úlohy'}</span>
        {reveal && <span className={styles.paneMeta}>klikni na úlohu a v ukážke sa zelenou podčiarkne, odkiaľ odpoveď je</span>}
      </header>
      <ol className={styles.items}>
        {text.items.map((i) => {
          const mine = answerText(i.o ? { kind: 'choice' } : { kind: 'write' }, run.sheet?.[i.n]);
          const ok = right?.has(i.n);
          return (
            <li key={i.n} ref={cur === i.n ? here : undefined} className={clsx(styles.item, cur === i.n && styles.itemCurrent)}>
              <button type="button" className={styles.itemHead} aria-expanded={cur === i.n} onClick={() => setCur(i.n)}>
                <span className={styles.num}>{i.n}</span>
                <span dangerouslySetInnerHTML={{ __html: i.q }} />
                {reveal && <span className={ok ? styles.hit : styles.miss} aria-label={ok ? 'správne' : 'nesprávne'}>{ok ? '✓' : '✗'}</span>}
              </button>
              {i.o && (
                <ul className={styles.itemOptions}>
                  {i.o.map((o, k) => {
                    const letter = 'ABCD'[k];
                    return (
                      <li key={letter} className={clsx(reveal && o.ok && styles.itemRight, reveal && mine === letter && !o.ok && styles.itemWrong)}>
                        <b>{letter}</b> <span dangerouslySetInnerHTML={{ __html: o.h }} />
                        {reveal && mine === letter && <em> (tvoja odpoveď)</em>}
                        {reveal && o.why && <small dangerouslySetInnerHTML={{ __html: o.why }} />}
                      </li>
                    );
                  })}
                </ul>
              )}
              {reveal && !i.o && (
                <p className={styles.itemText}>
                  Kľúč: <b>{i.k[0]}</b>{i.k.length > 1 && <> (uznáva aj: {i.k.slice(1).join(' · ')})</>}
                  <br />Ty: {mine ?? 'nič'}
                </p>
              )}
              {reveal && (
                <p className={styles.itemText}>
                  <b>Prečo:</b> <span dangerouslySetInnerHTML={{ __html: i.e }} />
                  {i.th && <> <Link to={i.th[1]} target="_blank">{i.th[0]} ↗</Link></>}
                </p>
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function LeftChecking({ test, layout, run, set, right, ec }) {
  const cur = run.cur ?? 1;
  const setCur = (n) => set((r) => ({ ...r, cur: n }));
  const text = ec.texts[layout.groups.indexOf(layout.groupOf(cur))];
  const evidence = text.items.find((i) => i.n === cur)?.ev;
  return (
    <div className={styles.left}>
      <div className={styles.leftBar}>
        <GroupNav layout={layout} cur={cur} setCur={setCur} values={run.sheet ?? {}} label="Ukážky" />
        <a className={styles.paneOpen} href={test.key} target="_blank" rel="noopener noreferrer">kľúč NIVaM ↗</a>
      </div>
      <TextPane className={styles.paneTop} text={text} run={run} set={set} evidence={evidence} />
      <Items text={text} run={run} cur={cur} setCur={setCur} right={right} reveal />
      <p className={styles.paneMeta}>
        Hárok vpravo je opravený podľa kľúča. Ak si myslíš, že by hodnotiteľ odpoveď uznal (alebo neuznal), prepni pri nej ✓.
        Vysvetlenia sú naše, nie od NIVaM.
      </p>
    </div>
  );
}

function LeftWriting({ subject, test, layout, run, set, inline, ec }) {
  const cur = run.cur ?? 1;
  const setCur = (n) => set((r) => ({ ...r, cur: n }));
  const group = layout.groupOf(cur);
  const item = layout.byN.get(cur);
  const showFormulas = layout.formulas && run.formulas;
  const top = group.text
    ? { page: group.text.page, title: group.text.label }
    : showFormulas ? { page: layout.formulas, title: 'Prehľad vzťahov' } : null;
  const text = ec?.texts[layout.groups.indexOf(group)];
  const swap = text && inline && (
    <button type="button" className={styles.btnSmall} onClick={() => set((r) => ({ ...r, pdf: !r.pdf }))}>
      {run.pdf ? 'Text so zvýrazňovačom' : 'PDF'}
    </button>
  );
  return (
    <div className={styles.left}>
      <div className={styles.leftBar}>
        <GroupNav layout={layout} cur={cur} setCur={setCur} values={run.sheet ?? {}} label={subject.id === 'sjl' ? 'Ukážky' : 'Časti testu'} />
        {layout.formulas && (
          <button type="button" className={clsx(styles.btnSmall, run.formulas && styles.btnOn)} aria-pressed={!!run.formulas}
            onClick={() => set((r) => ({ ...r, formulas: !r.formulas }))}>
            Prehľad vzťahov
          </button>
        )}
      </div>
      {text && !(run.pdf && inline)
        ? <TextPane className={styles.paneTop} text={text} run={run} set={set}>{swap}</TextPane>
        : top && <PdfPane className={styles.paneTop} url={test.test} page={top.page} title={top.title} inline={inline} tools={swap} />}
      {text && !inline ? <Items text={text} run={run} cur={cur} setCur={setCur} /> : <PdfPane
        className={styles.paneTask}
        url={test.test}
        page={item.page}
        title={group.audio ? `${group.label} – úlohy` : `${group.text ? 'Úlohy' : group.label} – úloha ${cur}`}
        inline={inline}
      />}
      <DraftStrip group={group} run={run} set={set} cur={cur} setCur={setCur} />
    </div>
  );
}

// the end of it all: the score, part by part where the parts weigh alike
function Result({ subject, run, result, spent, ec }) {
  const lv = subject.levels[run.level];
  return (
    <section className={clsx(styles.left, styles.result)} aria-label="Výsledok">
      <p className={styles.resultKicker}>Výsledok cvičného testu</p>
      <p className={clsx(styles.resultPct, result.passed ? styles.hit : styles.miss)}>{fmtPct(result.pct)}</p>
      <p className={styles.resultVerdict}>
        {result.passed
          ? `Viac ako ${PASS_EC} %: externá časť by bola úspešná.`
          : `Na úspech v externej časti treba viac ako ${PASS_EC} %.`}
      </p>
      <dl className={styles.resultFacts}>
        <dt>Body</dt>
        <dd>{result.got} z {result.of}</dd>
        {result.parts && lv.parts.map((p, i) => (
          <React.Fragment key={p.label}>
            <dt>{p.label}</dt>
            <dd>{fmtPct(result.parts[i])}</dd>
          </React.Fragment>
        ))}
        <dt>Čas písania</dt>
        <dd>{Math.round(spent / 60)} z {lv.minutes} minút</dd>
      </dl>
      {result.parts && <p className={styles.paneMeta}>Každá časť váži tretinou, preto sa percentá nerátajú z bodov.</p>}
      <p className={styles.paneMeta}>
        Vpravo ostáva tvoj hárok s opravou. Výsledok je uložený v histórii tohto prehliadača.
      </p>
      {ec && run.boxed && (
        <p className={styles.paneMeta}>
          Všetkých {ec.texts.length * 8} úloh je v Leitnerovej krabici: čo si vedel(a), je o priehradku vyššie, chyby čakajú zajtra
          v prvej. <Link to="/karticky">Otvoriť krabicu ↗</Link>
        </p>
      )}
    </section>
  );
}

function confirmHandIn(layout, run) {
  const sheet = run.sheet ?? {};
  const empty = layout.items.filter((i) => !answerText(i, sheet[i.n])).length;
  const stranded = layout.items.filter((i) => {
    const d = draftText(i, run.draft?.[i.n]);
    return d && d !== answerText(i, sheet[i.n]);
  }).length;
  if (!empty && !stranded) return true;
  const lines = ['Odovzdať test?'];
  if (stranded) lines.push(`${stranded} odpovedí máš len v teste, nie na hárku. Na maturite by sa nerátali.`);
  if (empty) lines.push(`${empty} políčok na hárku je prázdnych.`);
  return window.confirm(lines.join('\n\n'));
}

export default function ExamRoom({ subject, run, test, layout, update, ec }) {
  const inline = usePdfInline();
  const lv = subject.levels[run.level];
  const writing = run.phase === 'writing';
  const done = run.phase === 'result';
  const paused = run.pausedAt != null;
  useTick(writing && !paused);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = prev; };
  }, []);

  const set = (fn) => update((s) => ({ ...s, runs: { ...s.runs, [subject.id]: fn(s.runs[subject.id]) } }));
  const drop = () => update((s) => {
    const runs = { ...s.runs };
    delete runs[subject.id];
    return { ...s, runs };
  });

  const spent = elapsedSec(run);
  const left = lv.minutes * 60 - spent;
  const over = left <= 0;
  const values = run.sheet ?? {};
  const filled = layout.items.filter((i) => answerText(i, values[i.n])).length;
  const right = useMemo(() => new Set(run.right ?? []), [run.right]);
  const score = scoreSheet(lv, right);
  const title = `${subject.short}${run.level ? ` ${run.level}` : ''} · test ${run.year}`;

  const pause = () => set((r) => ({ ...r, pausedAt: Date.now() }));
  const resume = () => set((r) => ({ ...r, pausedMs: (r.pausedMs ?? 0) + Date.now() - r.pausedAt, pausedAt: null }));
  const handIn = () => {
    if (!confirmHandIn(layout, run)) return;
    const byKey = (r) => ec.texts.flatMap((t) => t.items).filter((i) => keyAccepts(i, r.sheet?.[i.n])).map((i) => i.n);
    set((r) => ({
      ...r, phase: 'checking', stoppedAt: r.pausedAt ?? Date.now(), pausedAt: null, cur: 1, ...(ec && { right: byKey(r), auto: true }),
    }));
  };
  const quit = () => {
    if (window.confirm(writing ? 'Zrušiť test? Odpovede z hárka sa zahodia.' : 'Zahodiť opravu? Výsledok sa neuloží.')) drop();
  };
  const toggleRight = (n) => set((r) => {
    const next = new Set(r.right ?? []);
    if (next.has(n)) next.delete(n); else next.add(n);
    return { ...r, right: Array.from(next).sort((a, b) => a - b) };
  });
  // seal the checking, keep the score and show it for the first time
  const evaluate = () => {
    if (!window.confirm('Vyhodnotiť? Potom sa oprava už nedá meniť.')) return;
    const result = {
      pct: score.pct, got: score.got, of: score.of, passed: score.passed,
      parts: score.parts.length > 1 ? score.parts.map((p) => p.pct) : undefined,
    };
    const boxed = Boolean(ec) && fileAnswers(layout.items.map((i) => ({ id: `${ec.set}-${i.n}`, known: right.has(i.n) })));
    update((s) => {
      const r = s.runs[subject.id];
      const entry = {
        subject: subject.id, level: r.level, year: r.year, day: todayKey(),
        pct: result.pct, got: result.got, of: result.of, parts: result.parts,
        minutes: Math.round(elapsedSec(r) / 60),
      };
      return {
        ...s,
        runs: { ...s.runs, [subject.id]: { ...r, phase: 'result', result, boxed } },
        history: [entry, ...s.history].slice(0, 100),
      };
    });
  };
  const checked = right.size;

  return (
    <div className={styles.room} role="dialog" aria-modal="true" aria-label={`Cvičná maturita ${title}`}>
      <header className={styles.top}>
        <span className={styles.topTitle}>
          <strong>{title}</strong>
          <span>{writing ? 'píšeš' : done ? 'vyhodnotené' : 'oprava podľa kľúča'}</span>
        </span>
        {writing ? (
          <>
            <span className={clsx(styles.topClock, over && styles.over, paused && styles.dim)} role="timer" aria-live="off">
              {over ? `+${clock(-left)}` : clock(left)}
            </span>
            <span className={styles.topBar} aria-hidden><span style={{ width: `${Math.min(100, (100 * spent) / (lv.minutes * 60))}%` }} /></span>
            <span className={styles.topMeta}>na hárku {filled}/{layout.items.length}</span>
            {test.audio && (
              <audio className={styles.audio} controls preload="none" src={test.audio}>
                <a href={test.audio}>nahrávka</a>
              </audio>
            )}
            <span className={styles.topActions}>
              {paused
                ? <button type="button" className={styles.btn} onClick={resume}>Pokračovať</button>
                : <button type="button" className={styles.btn} onClick={pause}>Pauza</button>}
              <button type="button" className={styles.btnPrimary} onClick={handIn}>Odovzdať</button>
              <button type="button" className={styles.btnGhost} onClick={quit} aria-label="Zrušiť test">✕</button>
            </span>
          </>
        ) : done ? (
          <span className={styles.topActions}>
            <button type="button" className={styles.btnPrimary} onClick={drop}>Zavrieť</button>
          </span>
        ) : (
          <>
            <span className={styles.topMeta}>
              {run.auto ? 'opravené podľa kľúča' : `odklikaných ${checked} z ${layout.items.length}`} · výsledok uvidíš až po vyhodnotení
            </span>
            <span className={styles.topActions}>
              <button type="button" className={styles.btnPrimary} onClick={evaluate}>Vyhodnotiť</button>
              <button type="button" className={styles.btnGhost} onClick={quit} aria-label="Zahodiť opravu">✕</button>
            </span>
          </>
        )}
      </header>

      <div className={clsx(styles.main, paused && styles.blurred)}>
        {writing && <LeftWriting subject={subject} test={test} layout={layout} run={run} set={set} inline={inline} ec={ec} />}
        {done && <Result subject={subject} run={run} result={run.result} spent={spent} ec={ec} />}
        {!writing && !done && ec && <LeftChecking test={test} layout={layout} run={run} set={set} right={right} ec={ec} />}
        {!writing && !done && !ec && (
          <div className={styles.left}>
            <PdfPane className={styles.paneTask} url={test.key} page={1} title="Kľúč správnych odpovedí" inline={inline}>
              <p className={styles.paneNote}>
                Kľúč býva pre viac verzií testu: hľadaj stĺpec s kódom <strong>{test.code}</strong>. Prejdi hárok riadok
                po riadku a odklikni ✓ každú odpoveď, ktorú kľúč uznáva. Prázdne a neplatné riadky sú 0 bodov.
              </p>
            </PdfPane>
          </div>
        )}
        <div className={styles.right}>
          <AnswerSheet
            layout={layout}
            code={test.code}
            subjectTitle={`${subject.title}${run.level ? ` ${run.level}` : ''}`}
            values={values}
            mode={writing ? 'write' : done ? 'result' : 'check'}
            cur={run.cur ?? 1}
            setCur={(n) => set((r) => ({ ...r, cur: n }))}
            onChange={(n, v) => set((r) => ({ ...r, sheet: { ...(r.sheet ?? {}), [n]: v } }))}
            right={right}
            onRight={toggleRight}
          />
        </div>
      </div>

      {paused && (
        <div className={styles.pauseCover}>
          <p>Pozastavené. Na maturite hodiny nestoja.</p>
          <button type="button" className={styles.btnPrimary} onClick={resume}>Pokračovať</button>
        </div>
      )}
    </div>
  );
}
