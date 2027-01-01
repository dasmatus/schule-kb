import { useMemo, type ReactNode } from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import { E, mix, prog } from './anim';
import { DOBA, FPS, naplanuj, type Plan } from './casovanie';
import { FontGate } from './FontGate';
import { Kus, HodinyKontext, Text, useHodiny } from './prvky';
import { Graf, Stlpce, Vypocet } from './sceny/cisla';
import { Dej, Os, Spravy, Strom, Tok, Vztahy } from './sceny/schemy';
import { Citat, Kod, Pojmy, Porovnaj, Veta, Vrstvy } from './sceny/zoznamy';
import type { Scena, Tema } from './typy';
import { C, H, PISMO, PLOCHA, PREDMET, W, poAnglicky } from './znacka';

const scena = (s: Scena): ReactNode => {
  switch (s.typ) {
    case 'pojmy': return <Pojmy {...s} />;
    case 'tok': return <Tok {...s} />;
    case 'spravy': return <Spravy {...s} />;
    case 'strom': return <Strom {...s} />;
    case 'porovnaj': return <Porovnaj {...s} />;
    case 'os': return <Os {...s} />;
    case 'vypocet': return <Vypocet {...s} />;
    case 'graf': return <Graf {...s} />;
    case 'stlpce': return <Stlpce {...s} />;
    case 'kod': return <Kod {...s} />;
    case 'citat': return <Citat {...s} />;
    case 'vztahy': return <Vztahy {...s} />;
    case 'vrstvy': return <Vrstvy {...s} />;
    case 'veta': return <Veta {...s} />;
    case 'dej': return <Dej {...s} />;
  }
};

const UVOD = { x: 330, y: 190, w: 1260, h: 420, s: 330, c: 130 };
const MALY = { x: 96, y: 52, w: 276, h: 144, s: 164, c: 68 };
const ZAVER = { x: 130, y: 90, w: 1660, h: 900, s: 330, c: 130 };
const mixBox = (a: typeof UVOD, b: typeof UVOD, t: number) =>
  Object.fromEntries(Object.keys(a).map((k) => [k, mix(a[k as 'x'], b[k as 'x'], t)])) as typeof UVOD;

/** Lístok s číslom témy. Vytiahne sa, zmenší do rohu, zbiera body a na konci je z neho osnova odpovede. */
const Listok = ({ tema, plan }: { tema: Tema; plan: Plan }) => {
  const { f, farba } = useHodiny();
  const nahor = prog(f, 0.3 * DOBA, 0.8, E.rest);
  const zmensi = prog(f, plan.prvy - 8, 0.8, E.rest);
  const zvacsi = prog(f, plan.zaver.od, 0.9, E.rest);
  const b = zvacsi > 0 ? mixBox(MALY, ZAVER, zvacsi) : mixBox(UVOD, MALY, zmensi);
  const o = prog(f, plan.otoc - 6, 0.45, E.smooth); // otočenie
  const sirka = Math.abs(Math.cos(Math.PI * o));
  const lic = o > 0.5;
  const n = tema.sceny.length;
  const ziskane = plan.sceny.filter((s) => f >= s.let + 12).length;
  const nazov = prog(f, plan.otoc + 4, 0.4, E.smooth) * (1 - prog(f, plan.prvy - 8, 0.25, E.smooth));
  const riadok = (ZAVER.h - 190) / Math.max(5, n);
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: b.w, height: b.h, transform: `translate(${b.x}px, ${b.y + mix(760, 0, nahor)}px) scaleX(${Math.max(0.02, sirka)})`, background: lic ? C.papier : farba }}>
      {!lic && <div style={{ position: 'absolute', inset: 22, border: `4px solid ${C.atrament}`, opacity: 0.55 }} />}
      {lic && (
        <>
          <div style={{ position: 'absolute', left: 0, top: 0, width: b.s, height: '100%', background: farba }} />
          <div style={{ position: 'absolute', left: b.s - 4, top: 0, width: 8, height: '100%', background: `repeating-linear-gradient(180deg, ${C.tabula} 0 8px, transparent 8px 18px)` }} />
          <div style={{ position: 'absolute', left: 0, top: 0, width: b.s, height: '100%', display: 'grid', placeItems: 'center', fontWeight: 650, fontSize: b.c, color: C.atrament, letterSpacing: '-0.02em' }}>{tema.kod}</div>
          {nazov > 0 && (
            <Text max={76} min={40} vaha={650} riadkovanie={1.08} style={{ position: 'absolute', left: UVOD.s + 50, top: 30, width: UVOD.w - UVOD.s - 100, height: UVOD.h - 60, color: C.atrament, opacity: nazov }}>{tema.nazov}</Text>
          )}
          {zmensi > 0.9 && zvacsi < 0.05 && tema.sceny.map((_, i) => (
            <div key={i} style={{ position: 'absolute', left: MALY.s + 20, top: 22 + (i * 104) / Math.max(5, n), width: 74, height: 8, background: i < ziskane ? C.atrament : C.linajka }} />
          ))}
          {zvacsi > 0 && (
            <div style={{ position: 'absolute', left: ZAVER.s, top: 0, width: ZAVER.w - ZAVER.s, height: ZAVER.h, opacity: prog(f, plan.zaver.od + 14, 0.4, E.smooth) }}>
              <Text max={56} min={34} vaha={650} riadkovanie={1.08} style={{ position: 'absolute', left: 60, top: 24, width: ZAVER.w - ZAVER.s - 120, height: 120, color: C.atrament }}>{tema.nazov}</Text>
              {tema.sceny.map((s, i) => (
                <div key={i}>
                  <div style={{ position: 'absolute', left: 60, top: 156 + riadok * i, height: 3, width: (ZAVER.w - ZAVER.s - 120) * prog(f, plan.zaver.k[i] - 8, 0.5, E.smooth), background: C.linajka }} />
                  <Kus od={plan.zaver.k[i]} x={-24} y={0} style={{ left: 60, top: 160 + riadok * i }}>
                    <div style={{ position: 'absolute', left: 0, top: riadok / 2 - 26, width: 52, height: 52, background: farba, color: C.atrament, fontSize: 32, fontWeight: 650, lineHeight: '52px', textAlign: 'center' }}>{i + 1}</div>
                    <Text max={42} min={28} style={{ marginLeft: 80, width: ZAVER.w - ZAVER.s - 200, height: riadok - 6, color: C.atrament }}>{s.bod}</Text>
                  </Kus>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

/** Lístky, ktoré na stole ostanú ležať. */
const Vejar = ({ plan }: { plan: Plan }) => {
  const { f, farba } = useHodiny();
  const prec = prog(f, plan.otoc, 0.6, E.exit);
  if (prec >= 1) return null;
  return (
    <>
      {[-2, -1, 0, 1, 2].map((i) => (
        <div key={i} style={{ position: 'absolute', left: 710, top: 0, width: 500, height: 330, background: farba, boxShadow: '0 20px 60px rgba(0,0,0,.18)', transformOrigin: '50% 900px', transform: `translateY(${mix(640, 1120, prec)}px) rotate(${i * mix(9, 15, prog(f, -6, 1.1))}deg)` }}>
          <div style={{ position: 'absolute', inset: 16, border: `3px solid ${C.atrament}`, opacity: 0.55 }} />
        </div>
      ))}
    </>
  );
};

const Nadpis = ({ text, od, do: do_ }: { text: string; od: number; do: number }) => {
  const { f } = useHodiny();
  return (
    <Kus od={od + 4} x={36} y={0} style={{ left: 420, top: 52 }}>
      <Text max={64} min={40} vaha={650} riadkovanie={1.08} style={{ width: W - 420 - 96, height: 144, color: C.krieda, opacity: 1 - prog(f, do_ - 7, 0.22, E.exit) }}>{text}</Text>
    </Kus>
  );
};

const Bod = ({ text, od, let: l }: { text: string; od: number; let: number }) => {
  const { f, farba } = useHodiny();
  if (f < od || f > l + DOBA) return null;
  const p = prog(f, od, 0.5);
  const q = prog(f, l, 0.5, E.rest);
  const sc = mix(1, 0.05, q);
  return (
    <div style={{ position: 'absolute', left: 0, top: 0, width: 1728, height: 100, transformOrigin: '0 0', background: C.papier, opacity: prog(f, od, 0.2, E.smooth) * (1 - prog(f, l + 11, 0.12, E.smooth)), transform: `translate(${mix(96, MALY.x + MALY.s + 14, q)}px, ${mix(mix(964, 916, Math.min(1, p / 0.94)), MALY.y + 60, q)}px) scale(${sc})` }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 24, height: 100, background: farba }} />
      <Text max={46} min={30} vaha={650} style={{ marginLeft: 60, width: 1728 - 100, height: 100, color: C.atrament }}>{text}</Text>
    </div>
  );
};

/**
 * Film s mapou snímok: pri rendere sa kreslia len snímky, na ktorých sa niečo zmenilo,
 * a mapa hovorí, ktorá snímka filmu to je (scripts/render.ts).
 */
export const Film = ({ tema, snimky }: { tema: Tema; snimky?: number[] }) => {
  const i = useCurrentFrame();
  return <FontGate><Obraz tema={tema} f={snimky ? snimky[i] : i} /></FontGate>;
};

/** Čistá funkcia snímky: rovnaké f, rovnaký obraz. */
export const Obraz = ({ tema, f }: { tema: Tema; f: number }) => {
  const plan = useMemo(() => naplanuj(tema), [tema]);
  const farba = PREDMET[tema.predmet].farba;
  const h = (k: number[]) => ({ f, k, farba });
  const { otazka: o } = plan;
  const i = plan.sceny.findIndex((s) => f >= s.od && f < s.do);
  const en = poAnglicky(tema.predmet);
  return (
    <AbsoluteFill style={{ background: C.tabula, fontFamily: PISMO, fontVariantNumeric: 'tabular-nums', overflow: 'hidden' }}>
        <HodinyKontext.Provider value={h([])}>
          <Vejar plan={plan} />
          {f < plan.prvy && (
            <Kus od={plan.uvod} style={{ left: 230, top: 680 }}>
              <Text max={62} min={40} style={{ width: 1460, height: 240, textAlign: 'center', color: C.krieda, opacity: 1 - prog(f, plan.prvy - 7, 0.22, E.exit) }}>{tema.uvod}</Text>
            </Kus>
          )}
          {i >= 0 && <Nadpis key={i} text={tema.sceny[i].nadpis} od={plan.sceny[i].od} do={plan.sceny[i].do} />}
          {f >= o.od && f < o.do && <Nadpis text={en ? 'The examiner asks' : 'Skúšajúci sa spýta'} od={o.od} do={o.do} />}
          <Listok tema={tema} plan={plan} />
          {tema.nahravky && f >= plan.zaver.od && ( // licencia modelu žiada priznať, že hlas nie je ľudský
            <div style={{ position: 'absolute', left: ZAVER.x, top: ZAVER.y + ZAVER.h + 24, width: ZAVER.w, fontSize: 28, textAlign: 'right', color: C.tlmena, opacity: prog(f, plan.zaver.od + 14, 0.4, E.smooth) }}>
              {en ? 'Narration: computer-generated voice, Supertonic 3' : 'Komentár číta počítačový hlas Supertonic 3'}
            </div>
          )}
          {i >= 0 && <Bod text={tema.sceny[i].bod} od={plan.sceny[i].bod} let={plan.sceny[i].let} />}
          {f >= o.od && f < o.do && (
            <div style={{ position: 'absolute', left: PLOCHA.x, top: PLOCHA.y, width: PLOCHA.w, height: H - PLOCHA.y - 70, opacity: 1 - prog(f, o.do - 7, 0.22, E.exit) }}>
              <Kus od={o.od + 10} style={{ left: 0, top: 20 }}>
                <Text max={72} min={44} vaha={650} riadkovanie={1.12} style={{ width: PLOCHA.w, height: 270, color: C.krieda }}>{tema.otazka}</Text>
              </Kus>
              {[0, 1, 2, 3].map((j) => {
                const zhasni = o.odpoved - (3 - j) * DOBA;
                return <div key={j} style={{ position: 'absolute', left: j * 110, top: 320, width: 94, height: 12, background: farba, opacity: prog(f, o.odpoved - 4 * DOBA - 4, 0.3, E.smooth), transformOrigin: '0 0', transform: `scaleX(${1 - prog(f, zhasni - DOBA, DOBA / FPS, E.smooth)})` }} />;
              })}
              <Kus od={o.odpoved} style={{ left: 0, top: 380, width: PLOCHA.w, height: 370, background: C.papier }}>
                <div style={{ position: 'absolute', left: 0, top: 0, width: 24, height: 370, background: farba }} />
                <Text max={54} min={34} riadkovanie={1.25} style={{ marginLeft: 74, width: PLOCHA.w - 130, height: 370, color: C.atrament }}>{tema.odpoved}</Text>
              </Kus>
            </div>
          )}
        </HodinyKontext.Provider>
        {i >= 0 && (
          <HodinyKontext.Provider value={h(plan.sceny[i].k)}>
            <div key={i} data-scena={i} style={{ position: 'absolute', left: PLOCHA.x, top: PLOCHA.y, width: PLOCHA.w, height: PLOCHA.h, opacity: 1 - prog(f, plan.sceny[i].do - 7, 0.22, E.exit) }}>
              {scena(tema.sceny[i])}
            </div>
          </HodinyKontext.Provider>
        )}
    </AbsoluteFill>
  );
};
