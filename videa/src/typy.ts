import type { Predmet } from './znacka';

// Riadky so zvislou čiarou: "názov | vysvetlenie". Čo znamená každý typ, je v README.
type Zaklad = { nadpis: string; bod: string };
export type Scena = Zaklad &
  (
    | { typ: 'pojmy'; polozky: string[] }
    | { typ: 'tok'; kroky: string[]; cyklus?: boolean }
    | { typ: 'spravy'; ucastnici: string[]; spravy: string[] }
    | { typ: 'strom'; koren: string; vetvy: string[] }
    | { typ: 'porovnaj'; stlpce: string[]; riadky: string[] }
    | { typ: 'os'; body: string[] }
    | { typ: 'vypocet'; riadky: string[] }
    | { typ: 'graf'; x: string; y: string; krivky: { meno: string; body: [number, number][]; ciarkovane?: boolean }[]; znacky?: { x: number; y: number; text: string }[] }
    | { typ: 'stlpce'; hodnoty: string[]; jednotka?: string }
    | { typ: 'kod'; kod: string; vysvetli: string[] }
    | { typ: 'citat'; text: string; autor: string; zvyrazni?: string[]; vyznam: string }
    | { typ: 'vztahy'; uzly: string[]; hrany: string[] }
    | { typ: 'vrstvy'; vrstvy: string[] }
    | { typ: 'veta'; slova: string[]; pod?: string }
    | { typ: 'dej'; body: string[] }
  );
export type TypSceny = Scena['typ'];
export type Tema = {
  kod: string; // T16
  predmet: Predmet;
  nazov: string; // z názvu poznámky
  poznamka: string; // cesta v trezore
  uvod: string; // otázka, ktorou sa video začína
  sceny: Scena[];
  otazka: string;
  odpoved: string;
};

export const dva = (r: string): [string, string] => {
  const i = r.indexOf(' | ');
  return i < 0 ? [r.trim(), ''] : [r.slice(0, i).trim(), r.slice(i + 3).trim()];
};
export const casti = (r: string) => r.split(' | ').map((x) => x.trim());
