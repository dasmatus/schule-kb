// A past EČ test on the clock: pick a year and it opens in the exam room
// (ExamRoom.jsx) with the real time limit running, the official test on the
// left and an answer sheet on the right; then it is checked against NIVaM's
// key. The sheet scores like the real test (languages weigh their three parts
// equally) and the result goes into this browser's history.
import React, { useMemo, useState } from 'react';
import clsx from 'clsx';
import ExamRoom from './ExamRoom';
import { PASS_EC, SUBJECTS } from './data';
import { layoutOf } from './layouts';
import { fmtPct } from './score';
import { useExamStore } from './store';
import styles from './styles.module.css';

function Setup({ subject, level, setLevel, onStart }) {
  const levels = Object.keys(subject.levels);
  const tests = subject.tests.filter((t) => (t.level ?? '') === level);
  const lv = subject.levels[level];
  return (
    <div className={styles.sheet}>
      <div className={styles.sheetHead}>
        <span className={styles.kicker}>Cvičná maturita na čas</span>
        {levels.length > 1 && (
          <span className={styles.modes} role="radiogroup" aria-label="Úroveň">
            {levels.map((l) => (
              <button
                type="button"
                role="radio"
                aria-checked={level === l}
                key={l}
                className={clsx(styles.mode, level === l && styles.modeOn)}
                onClick={() => setLevel(l)}
              >
                {l}
              </button>
            ))}
          </span>
        )}
      </div>
      <p className={styles.sheetText}>
        Test z minulého roka sa otvorí cez celé okno: vľavo oficiálne zadanie (ukážka ostáva hore, kým
        nepríde ďalšia), vpravo odpoveďový hárok ako na maturite. Hodiny bežia {lv.minutes} minút
        {lv.eMinutes ? `(elektronicky ${lv.eMinutes})` : ''}. Po odovzdaní si hárok opravíš podľa kľúča
        a výsledok sa spočíta ako na skutočnej maturite.
      </p>
      <ol className={styles.tests}>
        {tests.map((t) => (
          <li key={`${t.year}${t.level ?? ''}`}>
            <span className={styles.testYear}>{t.year}</span>
            <span className={styles.testLinks}>
              <a href={t.test} target="_blank" rel="noopener noreferrer">test</a>
              {t.audio && <a href={t.audio} target="_blank" rel="noopener noreferrer">nahrávka</a>}
              <a href={t.key} target="_blank" rel="noopener noreferrer">kľúč</a>
            </span>
            <button type="button" className={styles.primarySmall} onClick={() => onStart(t)}>
              Spustiť na čas
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function History({ entries, subject }) {
  if (!entries.length) return null;
  return (
    <section>
      <h2 className={styles.group}>Tvoje cvičné testy</h2>
      <ol className={styles.history}>
        {entries.map((h, i) => (
          <li key={`${h.day}-${h.subject}-${h.year}-${i}`}>
            <span className={styles.code}>{SUBJECTS[h.subject].short} {h.level}</span>
            <span>test {h.year}</span>
            <span className={styles.muted}>{h.day.split('-').reverse().join('. ').replace(/^0/, '')} · {h.minutes} min</span>
            <span className={clsx(styles.histPct, h.pct > PASS_EC ? styles.hit : styles.miss)}>{fmtPct(h.pct)}</span>
          </li>
        ))}
      </ol>
      {subject && <p className={styles.muted}>Uložené len v tomto prehliadači.</p>}
    </section>
  );
}

function Room({ subject, run, update }) {
  const test = subject.tests.find((t) => t.year === run.year && (t.level ?? '') === run.level);
  const layout = useMemo(() => test && layoutOf(subject.id, test), [subject.id, test]);
  if (!test) return null;
  return <ExamRoom subject={subject} run={run} test={test} layout={layout} update={update} />;
}

export default function MockExam({ subject }) {
  const [store, update] = useExamStore();
  const [level, setLevel] = useState(Object.keys(subject.levels)[0]);
  if (!store) return <div className={styles.sheet}><p className={styles.muted}>Načítavam…</p></div>;
  const run = store.runs[subject.id];
  const start = (t) => update((s) => ({
    ...s,
    runs: {
      ...s.runs,
      [subject.id]: { level: t.level ?? '', year: t.year, startedAt: Date.now(), pausedMs: 0, phase: 'writing', right: [], sheet: {}, draft: {}, cur: 1 },
    },
  }));
  const history = store.history.filter((h) => h.subject === subject.id);
  return (
    <>
      <Setup subject={subject} level={run ? run.level : level} setLevel={setLevel} onStart={start} />
      {run && <Room subject={subject} run={run} update={update} />}
      <History entries={history} subject={subject} />
    </>
  );
}

