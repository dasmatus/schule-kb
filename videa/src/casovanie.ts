// Jediný zdroj času. Obraz, zvuk aj kontrola čítajú tento plán, takže sa nemôžu rozísť.
import { casti, type Scena, type Tema } from './typy';

export const FPS = 30;
export const BPM = 100;
export const DOBA = (60 / BPM) * FPS; // 18 snímok
const naDoby = (s: number) => Math.max(1, Math.round((s * FPS) / DOBA)) * DOBA;

/** Čas na prečítanie: rozbeh a 3,3 slova za sekundu. */
const citanie = (t: string) => 0.4 + t.split(/\s+/).filter((x) => /[\p{L}\d]/u.test(x)).length / 3.3;

/** Texty, ktoré sa v scéne postupne objavia – jeden prvok, jeden nástup. */
export function kroky(s: Scena): string[] {
  switch (s.typ) {
    case 'pojmy': return s.polozky;
    case 'tok': return s.kroky;
    case 'spravy': return s.spravy;
    case 'strom': return [s.koren, ...s.vetvy];
    case 'porovnaj': return [s.stlpce.join(' '), ...s.riadky];
    case 'os': return s.body;
    case 'vypocet': return s.riadky;
    case 'graf': return [...s.krivky.map((k) => `${k.meno} a jej tvar`), ...(s.znacky ?? []).map((z) => z.text)];
    case 'stlpce': return s.hodnoty;
    case 'kod': return [s.kod.split('\n').slice(0, 6).join(' '), ...s.vysvetli.map((v) => casti(v).slice(1).join(' '))];
    case 'citat': return [s.text, s.autor, s.vyznam];
    case 'vztahy': return [s.uzly.join(' '), ...s.hrany.map((h) => `${h} navyše`)];
    case 'vrstvy': return s.vrstvy;
    case 'veta': return [...s.slova, ...(s.pod ? [s.pod] : [])];
    case 'dej': return s.body;
  }
}

export type PlanSceny = { od: number; do: number; k: number[]; bod: number; let: number };
export type Plan = {
  otoc: number; uvod: number; prvy: number;
  sceny: PlanSceny[];
  otazka: { od: number; odpoved: number; do: number };
  zaver: { od: number; k: number[] };
  spolu: number;
};

export function naplanuj(t: Tema): Plan {
  const otoc = 2 * DOBA;
  const uvod = otoc + 2 * DOBA;
  let c = uvod + naDoby(citanie(t.nazov) * 0.6 + citanie(t.uvod));
  const prvy = c;
  const sceny = t.sceny.map((s): PlanSceny => {
    const od = c;
    let x = od + DOBA; // nadpis
    const k = kroky(s).map((text) => {
      const teraz = x;
      x += naDoby(citanie(text));
      return teraz;
    });
    const bod = x;
    const preletí = bod + naDoby(citanie(s.bod));
    c = preletí + DOBA;
    return { od, do: c, k, bod, let: preletí };
  });
  const oOd = c;
  const odpoved = oOd + naDoby(citanie(t.otazka)) + 4 * DOBA; // štyri doby na vlastnú odpoveď
  const oDo = odpoved + naDoby(citanie(t.odpoved) + 0.4);
  const zk = t.sceny.map((_, i) => oDo + 2 * DOBA + i * 2 * DOBA);
  return {
    otoc, uvod, prvy, sceny,
    otazka: { od: oOd, odpoved, do: oDo },
    zaver: { od: oDo, k: zk },
    spolu: zk[zk.length - 1] + 6 * DOBA,
  };
}
