// One subject's page of the Externá maturita section: the date, a mock exam
// on the clock, the test's format, how people did in 2026, and where the
// vault covers what the test asks.
import React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import routes from '@site/src/data/routes.json';
import { DATES, PASS_EC, SOURCES } from './data';
import MockExam, { EcLinks } from './MockExam';
import { daysUntil, fmtPct, prettyDate } from './score';
import styles from './styles.module.css';

const plural = (n, one, few, many) => (n === 1 ? one : n >= 2 && n <= 4 ? few : many);
export const dni = (n) => `${n} ${plural(n, 'deň', 'dni', 'dní')}`;

export function Countdown({ dateId }) {
  const d = DATES.find((x) => x.id === dateId);
  const left = daysUntil(d.date);
  return (
    <span className={styles.countdown}>
      <strong>{prettyDate(d.date)} 2027</strong>
      {' · '}
      {left > 0 ? `o ${dni(left)}` : left === 0 ? 'dnes' : 'už bolo'}
    </span>
  );
}

export function NoteLink({ title }) {
  const route = routes[title];
  return route ? <Link to={route}>{title}</Link> : <span className={styles.muted}>{title}</span>;
}

function Facts({ title, rows }) {
  return (
    <section className={styles.card}>
      <h2 className={styles.cardTitle}>{title}</h2>
      <dl className={styles.facts}>
        {rows.map(([k, v]) => (
          <React.Fragment key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </React.Fragment>
        ))}
      </dl>
    </section>
  );
}

export function Averages({ rows, note }) {
  return (
    <div className={styles.bars}>
      {rows.map(([label, pct]) => (
        <div key={label} className={styles.barRow}>
          <span className={styles.barLabel}>{label}</span>
          <span className={styles.barTrack}>
            <span className={styles.barFill} style={{ width: `${pct}%` }} />
            <span className={styles.barPass} style={{ left: `${PASS_EC}%` }} title={`hranica ${PASS_EC} %`} />
          </span>
          <span className={styles.barValue}>{fmtPct(pct)}</span>
        </div>
      ))}
      <p className={styles.muted}>
        Priemerná úspešnosť v riadnom termíne 2026. Čiarka je hranica {PASS_EC} %.{note ? ` ${note}.` : ''}
      </p>
    </div>
  );
}

function Blocks({ blocks }) {
  const total = blocks.reduce((s, [, n]) => s + n, 0);
  return (
    <section>
      <h2 className={styles.group}>Z čoho je 30 úloh</h2>
      <div className={styles.blocks}>
        {blocks.map(([label, n], i) => (
          <div key={label} className={styles.block} style={{ flexGrow: n, '--hue': i }} title={`${label}: ${n} úloh`}>
            <strong>{n}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <p className={styles.muted}>{total} úloh podľa špecifikácie testu 2026/2027.</p>
    </section>
  );
}

// ec: the past tests with texts and explanations, where the vault has them
export default function SubjectPage({ subject, ec }) {
  return (
    <Layout title={`Externá maturita – ${subject.title}`} description={subject.blurb}>
      <main className={styles.page}>
        <p className={styles.crumb}><Link to="/externa-maturita">← Externá maturita</Link></p>
        <header className={styles.hero}>
          <span className={styles.kicker}>{subject.status}</span>
          <h1>{subject.title}</h1>
          <p>{subject.blurb}</p>
          <Countdown dateId={subject.date} />
        </header>

        <MockExam subject={subject} ec={ec} />

        <div className={styles.columns}>
          <Facts title="Externá časť (test)" rows={subject.facts} />
          {subject.pfic && <Facts title="PFIČ (sloh)" rows={subject.pfic} />}
        </div>

        {subject.blocks && <Blocks blocks={subject.blocks} />}

        <section>
          <h2 className={styles.group}>Ako dopadli maturanti v roku 2026</h2>
          <Averages rows={subject.averages} note={subject.averagesNote} />
        </section>

        <section>
          <h2 className={styles.group}>Rady</h2>
          <ul className={styles.tips}>
            {subject.tips.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </section>

        <section>
          <h2 className={styles.group}>Kde to máš v trezore</h2>
          <dl className={clsx(styles.facts, styles.topics)}>
            {subject.topics.map(([area, titles]) => (
              <React.Fragment key={area}>
                <dt>{area}</dt>
                <dd>
                  {titles.map((t, i) => (
                    <React.Fragment key={t}>
                      {i > 0 && ' · '}
                      <NoteLink title={t} />
                    </React.Fragment>
                  ))}
                </dd>
              </React.Fragment>
            ))}
          </dl>
          {subject.topicsNote && <p className={styles.muted}>{subject.topicsNote}</p>}
        </section>

        <section>
          <h2 className={styles.group}>Testy z minulých rokov</h2>
          <ol className={styles.tests}>
            {subject.tests.map((t) => (
              <li key={`${t.year}${t.level ?? ''}`}>
                <span className={styles.testYear}>{t.year}{t.level && ` ${t.level}`}</span>
                <span className={styles.testLinks}>
                  <a href={t.test} target="_blank" rel="noopener noreferrer">test</a>
                  {t.audio && <a href={t.audio} target="_blank" rel="noopener noreferrer">nahrávka</a>}
                  <a href={t.key} target="_blank" rel="noopener noreferrer">kľúč</a>
                  <EcLinks ec={ec} year={t.year} />
                </span>
              </li>
            ))}
          </ol>
          <ul className={styles.extras}>
            {subject.extras.map(([label, href]) => (
              <li key={href}><a href={href} target="_blank" rel="noopener noreferrer">{label}</a></li>
            ))}
            <li><a href={SOURCES[2][1]} target="_blank" rel="noopener noreferrer">Staršie ročníky v archíve NIVaM</a></li>
          </ul>
        </section>

        <p className={styles.footer}>
          Údaje: {SOURCES.slice(0, 2).map(([label, href], i) => (
            <React.Fragment key={href}>
              {i > 0 && ' · '}
              <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
            </React.Fragment>
          ))}
        </p>
      </main>
    </Layout>
  );
}
