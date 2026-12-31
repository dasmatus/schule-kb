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
  hlas: number[]; // kde sa začína každá nahrávka
  spolu: number;
};

const hore = (f: number) => Math.ceil(f / DOBA) * DOBA;

/** Bez nahrávok určuje tempo čas na čítanie, s nahrávkami rozprávač. Obraz sa nikdy neponáhľa pred hlasom. */
export function naplanuj(t: Tema): Plan {
  const n = t.nahravky;
  const otoc = 2 * DOBA;
  const uvod = otoc + 2 * DOBA;
  const hlas = [uvod];
  let c = n ? hore(uvod + n[0].dlzka * FPS + 0.5 * DOBA) : uvod + naDoby(citanie(t.nazov) * 0.6 + citanie(t.uvod));
  const prvy = c;
  const sceny = t.sceny.map((s, i): PlanSceny => {
    const od = c;
    const prvky = kroky(s);
    let k: number[], bod: number, preletí: number;
    if (n) {
      const { casy, dlzka } = n[i + 1];
      const z = od + 0.75 * DOBA;
      hlas.push(z);
      // Ak je častí o jednu viac než prvkov, prvá je úvodná veta. Ak počty nesedia, prvky sa rozložia podľa dĺžky textu.
      const posun = casy.length - prvky.length;
      let ciele: number[];
      if (posun === 0 || posun === 1) ciele = casy.slice(posun);
      else {
        const v = prvky.map(citanie), sucet = v.reduce((a, b) => a + b, 0);
        let x = 0;
        ciele = v.map((d) => { const y = (x / sucet) * dlzka; x += d; return y; });
      }
      let pred = od + 0.5 * DOBA;
      k = ciele.map((x) => (pred = Math.max(Math.round(z + x * FPS) - 4, pred + 9)));
      bod = hore(Math.max(z + dlzka * FPS - 0.5 * DOBA, k[k.length - 1] + 2 * DOBA));
      preletí = bod + 3 * DOBA;
    } else {
      let x = od + DOBA; // nadpis
      k = prvky.map((text) => {
        const teraz = x;
        x += naDoby(citanie(text));
        return teraz;
      });
      bod = x;
      preletí = bod + naDoby(citanie(s.bod));
    }
    c = preletí + DOBA;
    return { od, do: c, k, bod, let: preletí };
  });
  const oOd = c;
  const m = t.sceny.length + 1;
  if (n) hlas.push(oOd + 0.5 * DOBA);
  const odpoved = (n ? hore(oOd + 0.5 * DOBA + n[m].dlzka * FPS) : oOd + naDoby(citanie(t.otazka))) + 4 * DOBA; // štyri doby na vlastnú odpoveď
  if (n) hlas.push(odpoved + 0.25 * DOBA);
  const oDo = n ? hore(odpoved + n[m + 1].dlzka * FPS + DOBA) : odpoved + naDoby(citanie(t.odpoved) + 0.4);
  const zk = t.sceny.map((_, i) => oDo + 2 * DOBA + i * 2 * DOBA);
  return {
    otoc, uvod, prvy, sceny,
    otazka: { od: oOd, odpoved, do: oDo },
    zaver: { od: oDo, k: zk },
    hlas: n ? hlas : [],
    spolu: zk[zk.length - 1] + 6 * DOBA,
  };
}
