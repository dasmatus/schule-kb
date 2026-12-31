// Spoločné stavebné prvky scén.
import { useLayoutEffect, useRef, type CSSProperties, type ReactNode } from 'react';
import { createContext, useContext } from 'react';
import { E, dojazd, mix, mixFarba, prog } from './anim';
import { FPS } from './casovanie';
import { C, PISMO } from './znacka';

/** f = snímka filmu; k = nástupy prvkov scény; farba = zvýraznenie predmetu. */
export type Hodiny = { f: number; k: number[]; farba: string };
export const HodinyKontext = createContext<Hodiny>({ f: 0, k: [], farba: C.krieda });
export const useHodiny = () => useContext(HodinyKontext);

/** Nový prvok príde vo farbe predmetu a do sekundy sa upokojí na kriedovú. */
export const cerstva = (f: number, od: number, farba: string, pokoj: string = C.krieda) =>
  mixFarba(farba, pokoj, prog(f, od + 0.5 * FPS, 0.7, E.smooth));

export const Kus = ({ od, x = 0, y = 24, style, children }: { od: number; x?: number; y?: number; style?: CSSProperties; children?: ReactNode }) => {
  const { f } = useHodiny();
  if (f < od) return null;
  const p = prog(f, od, 0.55);
  const q = dojazd(p);
  return (
    <div style={{ position: 'absolute', opacity: prog(f, od, 0.3, E.smooth), transform: `translate(${mix(x, 0, p)}px, ${mix(y, 0, q)}px)`, ...style }}>
      {children}
    </div>
  );
};

const zmerane = new Map<string, { v: number; zle: boolean }>();
type TextProps = { max: number; min?: number; vaha?: number; pismo?: string; riadkovanie?: number; style?: CSSProperties; children: ReactNode };
/**
 * Text, ktorý sa sám zmenší, aby sa zmestil do svojho rámčeka. Ak sa nezmestí ani v `min`,
 * nechá na sebe data-pretieka a kontrola rozloženia video neprepustí.
 */
export const Text = ({ max, min = 26, vaha = 400, pismo = PISMO, riadkovanie = 1.2, style, children }: TextProps) => {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = ref.current!;
    const box = el.parentElement!;
    const kluc = `${el.textContent}|${max}|${min}|${vaha}|${pismo}|${box.clientWidth}x${box.clientHeight}`;
    const mam = zmerane.get(kluc);
    if (mam) { el.style.fontSize = `${mam.v}px`; if (mam.zle) el.dataset.pretieka = '1'; return; }
    const pretieka = () => el.offsetHeight > box.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1;
    let v = max;
    el.style.fontSize = `${v}px`;
    while (v > min && pretieka()) { v = Math.max(min, v - 2); el.style.fontSize = `${v}px`; }
    if (pretieka()) {
      el.dataset.pretieka = '1';
      console.error(`PRETIEKA: ${el.textContent}`); // zachytí scripts/skontroluj.ts
    }

    zmerane.set(kluc, { v, zle: pretieka() });
  });
  return (
    <div style={{ ...style, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)' }} data-text>
      <div ref={ref} style={{ alignSelf: (style?.alignItems as string) ?? 'center', minWidth: 0, maxWidth: '100%', fontFamily: pismo, fontWeight: vaha, lineHeight: riadkovanie, overflow: 'visible', textWrap: 'balance', overflowWrap: 'normal' } as CSSProperties}>
        {children}
      </div>
    </div>
  );
};

/** Čiara, ktorá sa dokreslí; so šípkou na konci. */
export const Ciara = ({ d, od, dlzka = 0.5, farba = C.ciara, hrubka = 4, sipka, ciarkovana }: { d: string; od: number; dlzka?: number; farba?: string; hrubka?: number; sipka?: [number, number, number]; ciarkovana?: boolean }) => {
  const { f } = useHodiny();
  if (f < od) return null;
  const p = prog(f, od, dlzka, E.smooth);
  return (
    <g>
      {ciarkovana
        ? <path d={d} fill="none" stroke={farba} strokeWidth={hrubka} strokeDasharray="14 12" opacity={p} />
        : <path d={d} fill="none" stroke={farba} strokeWidth={hrubka} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} />}
      {sipka && p > 0.85 && (
        <path d="M-18,-11 L0,0 L-18,11" fill="none" stroke={farba} strokeWidth={hrubka} strokeLinecap="round" strokeLinejoin="round"
          transform={`translate(${sipka[0]},${sipka[1]}) rotate(${sipka[2]})`} opacity={(p - 0.85) / 0.15} />
      )}
    </g>
  );
};

export const Platno = ({ children }: { children: ReactNode }) => (
  <svg style={{ position: 'absolute', inset: 0, overflow: 'visible' }} width="100%" height="100%">{children}</svg>
);
