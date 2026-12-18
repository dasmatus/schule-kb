// The answer sheet, drawn after NIVaM's: numbered rows, a box per letter
// to cross, fields to write in, and for maths digit cells around a printed
// decimal comma. While writing it follows the official rules for changing an
// answer (see marks.js); while checking it shows what the scanner would read
// and takes a tick for every answer the key accepts; once evaluated it is
// only shown.
import React, { useEffect, useRef } from 'react';
import clsx from 'clsx';
import { answerText, cleanNumber, clickBox, isSpent, numberCells, numberWarning } from './marks';
import styles from './exam.module.css';

const nn = (n) => String(n).padStart(2, '0');

function Boxes({ opts, boxes = {}, onClick, readOnly, label }) {
  return (
    <span className={styles.boxes} role="group" aria-label={label}>
      {opts.split('').map((l) => {
        const mark = boxes[l];
        return (
          <span key={l} className={styles.boxCol}>
            <span className={styles.boxLetter} aria-hidden>{l}</span>
            <button
              type="button"
              className={clsx(styles.box, mark && styles[`box_${mark}`])}
              aria-label={`${l}${mark === 'x' ? ', krížik' : mark === 'fill' ? ', zaplnené' : mark === 'circle' ? ', v krúžku' : ''}`}
              disabled={readOnly}
              onClick={() => onClick(l)}
            />
          </span>
        );
      })}
    </span>
  );
}

function NumberCells({ value, onChange, readOnly, n }) {
  const cells = numberCells(value);
  const warn = numberWarning(value);
  return (
    <span className={styles.numWrap}>
      <label className={styles.numCells}>
        {cells.int.map((c, i) => <span key={`i${i}`} className={styles.cell} aria-hidden>{c}</span>)}
        <span className={styles.comma} aria-hidden>,</span>
        {cells.dec.map((c, i) => <span key={`d${i}`} className={styles.cell} aria-hidden>{c}</span>)}
        {readOnly && <span className={styles.srOnly}>{value || 'prázdne'}</span>}
        {!readOnly && (
          <input
            className={styles.numInput}
            aria-label={`Výsledok úlohy ${n}`}
            inputMode="decimal"
            autoComplete="off"
            value={value ?? ''}
            onChange={(e) => onChange(cleanNumber(e.target.value))}
          />
        )}
      </label>
      {warn && !readOnly && <span className={styles.warn}>{warn}</span>}
    </span>
  );
}

function Row({ item, value, mode, onChange, current, onFocus, right, onRight }) {
  const ref = useRef(null);
  useEffect(() => {
    if (current) ref.current?.scrollIntoView({ block: 'nearest' });
  }, [current]);
  const readOnly = mode !== 'write';
  const shown = answerText(item, value);
  const spent = item.kind === 'choice' ? isSpent(value) : item.kind === 'tfpara' && (isSpent(value?.tf) || isSpent(value?.para));

  let field;
  if (item.kind === 'choice') {
    field = (
      <Boxes
        opts={item.opts}
        boxes={value}
        readOnly={readOnly}
        label={`Úloha ${item.n}`}
        onClick={(l) => {
          const next = clickBox(value, l, item.opts);
          if (next) onChange(next);
        }}
      />
    );
  } else if (item.kind === 'tfpara') {
    field = (
      <span className={styles.tfpara}>
        <Boxes opts="AB" boxes={value?.tf} readOnly={readOnly} label={`Úloha ${item.n}: true / false`}
          onClick={(l) => { const tf = clickBox(value?.tf, l, 'AB'); if (tf) onChange({ ...value, tf }); }} />
        <Boxes opts="abcde" boxes={value?.para} readOnly={readOnly} label={`Úloha ${item.n}: odsek`}
          onClick={(l) => { const para = clickBox(value?.para, l, 'abcde'); if (para) onChange({ ...value, para }); }} />
      </span>
    );
  } else if (item.kind === 'number') {
    field = <NumberCells n={item.n} value={value} readOnly={readOnly} onChange={onChange} />;
  } else {
    field = (
      <input
        className={clsx(styles.write, item.kind === 'order' && styles.writeShort)}
        aria-label={`Odpoveď na úlohu ${item.n}`}
        value={value ?? ''}
        readOnly={readOnly}
        maxLength={item.kind === 'order' ? 1 : 60}
        spellCheck={false}
        autoComplete="off"
        onChange={(e) => onChange(item.kind === 'order' ? e.target.value.toUpperCase().replace(/[^1-6X]/g, '') : e.target.value)}
      />
    );
  }

  return (
    <div
      ref={ref}
      className={clsx(styles.row, styles[`row_${item.kind}`], current && styles.rowCurrent, readOnly && right && styles.rowRight)}
      onFocusCapture={onFocus}
      onPointerDown={onFocus}
    >
      <span className={styles.num}>{nn(item.n)}</span>
      {field}
      {mode === 'write' && spent && <span className={styles.spent} title="Na skutočnom hárku sa tento riadok už nedá opraviť.">opravené</span>}
      {readOnly && (
        <span className={styles.checkCell}>
          <span className={clsx(styles.read, !shown && styles.readEmpty, shown === '?' && styles.readBad)}>
            {shown === '?' ? 'neplatné' : shown ?? 'prázdne'}
          </span>
          <button
            type="button"
            className={clsx(styles.tick, right && styles.tickOn)}
            aria-pressed={!!right}
            aria-label={`Úloha ${item.n} je správne`}
            disabled={mode === 'result'}
            onClick={onRight}
          >
            ✓
          </button>
        </span>
      )}
    </div>
  );
}

// Rows of the same shape share a grid; each run is cut in blocks of five,
// as on the printed sheet.
const shapeOf = (i) => `${i.kind}:${i.opts ?? ''}`;

function runsOf(items) {
  const runs = [];
  for (const it of items) {
    const last = runs[runs.length - 1];
    if (last && shapeOf(last[0]) === shapeOf(it)) last.push(it);
    else runs.push([it]);
  }
  return runs;
}

const fives = (items) => items.reduce((acc, it, i) => {
  if (i % 5 === 0) acc.push([]);
  acc[acc.length - 1].push(it);
  return acc;
}, []);

// narrowest column a run's rows fit in, in rem
function columnWidth(item, mode) {
  const check = mode === 'write' ? 0 : 6;
  if (item.kind === 'choice') return 2.6 + 1.75 * item.opts.length + check + 1;
  if (item.kind === 'tfpara') return 2.6 + 1.75 * 7 + 1.2 + check + 1;
  if (item.kind === 'order') return 2.6 + 3 + check + 1;
  return 100; // write and number rows take the whole width
}

export default function AnswerSheet({ layout, code, subjectTitle, values, mode, onChange, cur, setCur, right, onRight }) {
  return (
    <div className={styles.sheets}>
      {layout.sheets.map((sheet) => {
        const filled = sheet.items.filter((i) => answerText(i, values[i.n])).length;
        return (
          <section key={sheet.id} className={styles.paper} aria-label={sheet.title}>
            <header className={styles.paperHead}>
              <span className={styles.pictogram} aria-hidden>{sheet.pictogram === 'pen' ? '✎' : sheet.pictogram === 'cross' ? '☒' : '∑'}</span>
              <span className={styles.paperTitle}>
                <strong>{sheet.title}</strong>
                <span>{subjectTitle}{sheet.note ? ` · ${sheet.note}` : ''}</span>
              </span>
              <span className={styles.codeBox}>
                <span>Kód testu</span>
                <span className={styles.codeCells}>
                  {code.replace(/\s/g, '').split('').map((c, i) => <span key={i}>{c}</span>)}
                </span>
              </span>
            </header>
            <p className={styles.paperCount}>{filled} / {sheet.items.length} vyplnených</p>
            {runsOf(sheet.items).map((run) => (
            <div
              key={run[0].n}
              className={styles.rows}
              style={{ gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${columnWidth(run[0], mode)}rem), 1fr))` }}
            >
              {fives(run).map((block) => (
                <div key={block[0].n} className={styles.block}>
                  {block.map((item) => (
                    <Row
                      key={item.n}
                      item={item}
                      value={values[item.n]}
                      mode={mode}
                      current={cur === item.n}
                      onFocus={() => cur !== item.n && setCur(item.n)}
                      onChange={(v) => onChange(item.n, v)}
                      right={right?.has(item.n)}
                      onRight={() => onRight?.(item.n)}
                    />
                  ))}
                </div>
              ))}
            </div>
            ))}
          </section>
        );
      })}
    </div>
  );
}

