// Externá maturita: the written, nationwide part of the maturita (EČ MS) for
// SJL, English and maths. The hub counts down to the three days, compares
// the tests, and says whether a result passes; each subject has its own page
// with a mock exam on the clock (src/components/Maturita/).
import React from 'react';
import clsx from 'clsx';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import { DATES, PASS_EC, PASS_PFIC, SOURCES, SUBJECTS, SUBJECT_ORDER } from '@site/src/components/Maturita/data';
import { History } from '@site/src/components/Maturita/MockExam';
import PassCalculator from '@site/src/components/Maturita/PassCalculator';
import { daysUntil, fmtPct, itemCount, prettyDate } from '@site/src/components/Maturita/score';
import { useExamStore } from '@site/src/components/Maturita/store';
import { dni } from '@site/src/components/Maturita/SubjectPage';
import styles from '@site/src/components/Maturita/styles.module.css';

function SubjectTile({ subject, last }) {
  const d = DATES.find((x) => x.id === subject.date);
  const left = daysUntil(d.date);
  const levels = Object.entries(subject.levels);
  return (
    <Link to={subject.route} className={styles.tile}>
      <span className={styles.tileDays}>
        <strong>{left > 0 ? left : '–'}</strong>
        <span>{left > 0 ? (left === 1 ? 'deň' : left <= 4 ? 'dni' : 'dní') : 'po termíne'}</span>
      </span>
      <span className={styles.tileTitle}>{subject.title}</span>
      <span className={styles.muted}>{prettyDate(d.date)} · {subject.status}</span>
      <span className={styles.tileMeta}>
        {levels.map(([name, lv]) => `${name ? `${name}: ` : ''}${lv.minutes} min, ${itemCount(lv)} úloh`).join(' · ')}
      </span>
      {last && (
        <span className={clsx(styles.tileLast, last.pct > PASS_EC ? styles.hit : styles.miss)}>
          posledný cvičný test {last.year}{last.level && ` ${last.level}`}: {fmtPct(last.pct)}
        </span>
      )}
    </Link>
  );
}

export default function ExternaMaturita() {
  const [store] = useExamStore();
  const history = store?.history ?? [];
  const lastOf = (id) => history.find((h) => h.subject === id);
  const lastBySubject = Object.fromEntries(SUBJECT_ORDER.map((id) => [id, lastOf(id)?.pct]));
  const first = DATES.find((d) => d.id === 'sjl');
  return (
    <Layout title="Externá maturita" description="Externá časť maturity 2027 zo slovenčiny, angličtiny a matematiky: termíny, formát testov, cvičné testy na čas">
      <main className={styles.page}>
        <header className={styles.hero}>
          <span className={styles.kicker}>Maturita 2027 · písomná časť</span>
          <h1>Externá maturita</h1>
          <p>
            Celoslovenské testy (EČ) zo slovenčiny, angličtiny a matematiky, ktoré zadáva a opravuje NIVaM. Do prvého
            zostáva <strong>{dni(daysUntil(first.date))}</strong>. Pri každom predmete si môžeš napísať test z minulých
            rokov na čas a opraviť si ho podľa kľúča. Zo slovenčiny sú úlohy aj v Leitnerovej krabici, s ukážkami
            a vysvetlením každej odpovede. Výsledky sa ukladajú len v tomto prehliadači.
          </p>
        </header>

        <div className={styles.tiles}>
          {SUBJECT_ORDER.map((id) => <SubjectTile key={id} subject={SUBJECTS[id]} last={lastOf(id)} />)}
        </div>

        <section>
          <h2 className={styles.group}>Termíny</h2>
          <ol className={styles.timeline}>
            {DATES.map((d) => {
              const left = daysUntil(d.date);
              return (
                <li key={d.id} className={clsx(d.minor && styles.minor, left < 0 && styles.past)}>
                  <span className={styles.when}>
                    {prettyDate(d.date)}{d.until && ` – ${prettyDate(d.until)}`}
                  </span>
                  <span>{d.label}</span>
                  <span className={styles.muted}>{left > 0 ? `o ${dni(left)}` : left === 0 ? 'dnes' : 'bolo'}</span>
                </li>
              );
            })}
          </ol>
        </section>

        <PassCalculator lastBySubject={lastBySubject} />

        <section className={styles.card}>
          <h2 className={styles.cardTitle}>Ako sa EČ hodnotí</h2>
          <ul className={styles.tips}>
            <li>Každá správna odpoveď je 1 bod, zlá alebo žiadna 0 – za chybu sa nič neodpočítava, nenechávaj prázdne políčka.</li>
            <li>EČ je úspešná pri <strong>viac ako {PASS_EC} %</strong>, PFIČ pri <strong>viac ako {PASS_PFIC} %</strong> (presne {PASS_EC} % ešte nestačí).</li>
            <li>
              Okrem percent dostaneš <strong>percentil</strong>: koľko percent maturantov malo horší výsledok ako ty. Testy sú
              rozlišovacie, priemer má vychádzať 40 – 60 %, takže v každom sú aj úlohy, ktoré vyrieši málokto.
            </li>
            <li>SJL a matematika sa dajú písať aj elektronicky (o 10 minút dlhšie, obsah rovnaký); angličtina len na papieri.</li>
            <li>Jazykový certifikát maturitu z angličtiny nenahrádza.</li>
          </ul>
        </section>

        <History entries={history} />

        <p className={styles.footer}>
          Údaje: {SOURCES.map(([label, href], i) => (
            <React.Fragment key={href}>
              {i > 0 && ' · '}
              <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
            </React.Fragment>
          ))}
          {' · '}
          <Link to="/maturita">Ústna časť a témy</Link>
        </p>
      </main>
    </Layout>
  );
}
