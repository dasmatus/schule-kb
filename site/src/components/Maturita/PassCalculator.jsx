// "Zmaturujem?": the pass rules of § 17 as a calculator. SJL and English
// combine the oral grade with EČ and PFIČ; maths at an SPŠ is a voluntary
// EČ alone.
import React, { useState } from 'react';
import clsx from 'clsx';
import { PASS_EC, PASS_PFIC, SUBJECTS } from './data';
import { fmtPct, verdict } from './score';
import styles from './styles.module.css';

const KINDS = [
  { id: 'sjl', kind: 'full' },
  { id: 'anj', kind: 'full' },
  { id: 'mat', kind: 'voluntary' },
];

function Slider({ label, value, onChange, pass, last }) {
  return (
    <label className={styles.slider}>
      <span className={styles.sliderHead}>
        <span>{label}</span>
        <strong className={value > pass ? styles.hit : styles.miss}>{fmtPct(value)}</strong>
      </span>
      <input type="range" min="0" max="100" step="1" value={value} onChange={(e) => onChange(Number(e.target.value))} />
      <span className={styles.sliderFoot}>
        <span>hranica viac ako {pass} %</span>
        {last != null && (
          <button type="button" className={styles.linkish} onClick={() => onChange(Math.round(last))}>
            posledný cvičný test: {fmtPct(last)}
          </button>
        )}
      </span>
    </label>
  );
}

export default function PassCalculator({ lastBySubject }) {
  const [subjectId, setSubjectId] = useState('sjl');
  const [grade, setGrade] = useState(3);
  const [ec, setEc] = useState(50);
  const [pfic, setPfic] = useState(50);
  const { kind } = KINDS.find((k) => k.id === subjectId);
  const v = verdict({ kind, grade, ec, pfic });
  return (
    <section className={styles.sheet}>
      <div className={styles.sheetHead}>
        <span className={styles.kicker}>Zmaturujem?</span>
        <span className={styles.modes} role="radiogroup" aria-label="Predmet">
          {KINDS.map((k) => (
            <button
              type="button"
              role="radio"
              aria-checked={subjectId === k.id}
              key={k.id}
              className={clsx(styles.mode, subjectId === k.id && styles.modeOn)}
              onClick={() => setSubjectId(k.id)}
            >
              {SUBJECTS[k.id].short}
            </button>
          ))}
        </span>
      </div>
      {kind === 'full' && (
        <div className={styles.gradeRow}>
          <span>Známka z ústnej časti</span>
          <span className={styles.modes} role="radiogroup" aria-label="Známka z ústnej časti">
            {[1, 2, 3, 4, 5].map((g) => (
              <button
                type="button"
                role="radio"
                aria-checked={grade === g}
                key={g}
                className={clsx(styles.mode, grade === g && styles.modeOn)}
                onClick={() => setGrade(g)}
              >
                {g}
              </button>
            ))}
          </span>
        </div>
      )}
      <div className={styles.sliders}>
        <Slider label="EČ – test" value={ec} onChange={setEc} pass={PASS_EC} last={lastBySubject[subjectId]} />
        {kind === 'full' && <Slider label="PFIČ – sloh" value={pfic} onChange={setPfic} pass={PASS_PFIC} />}
      </div>
      <p className={clsx(styles.verdict, v.ok ? styles.verdictOk : styles.verdictNo)}>
        <strong>{v.ok ? 'Áno.' : 'Nie.'}</strong> {v.why}
      </p>
      <p className={styles.muted}>
        {kind === 'full'
          ? 'Známka 1 – 3 z ústnej: stačí PFIČ nad 25 % alebo EČ nad 33 %. Známka 4: treba oboje. Známka 5: neprejdeš.'
          : 'Na SPŠ je matematika len dobrovoľný predmet: dobrovoľná EČ je úspešná pri viac ako 33 %.'}
      </p>
    </section>
  );
}
