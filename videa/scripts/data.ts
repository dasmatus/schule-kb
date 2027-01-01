// Načíta temy/*.yml, priradí poznámky z trezoru a zapíše src/temy.gen.json pre Remotion.
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, join } from 'node:path';
import type { Tema } from '../src/typy';
import type { Predmet } from '../src/znacka';
import { nahravky } from './komentar';

export const VIDEA = join(import.meta.dir, '..');
export const TREZOR = join(VIDEA, '..');
const PRIECINKY: Record<Predmet, string> = {
  L: '02 Maturita/Slovenský jazyk a literatúra/Vypracované témy/Literatúra',
  J: '02 Maturita/Slovenský jazyk a literatúra/Vypracované témy/Jazyk',
  E: '02 Maturita/Ekonomika/Vypracované témy',
  T: '02 Maturita/TČOZ',
  A: '02 Maturita/Anglický jazyk/Vypracované témy',
};

/** Všetky vypracované témy v trezore: kód → cesta k poznámke. */
export function poznamky(): Map<string, { predmet: Predmet; nazov: string; cesta: string }> {
  const m = new Map();
  for (const [predmet, dir] of Object.entries(PRIECINKY) as [Predmet, string][]) {
    for (const s of readdirSync(join(TREZOR, dir)).sort()) {
      const z = basename(s, '.md').normalize('NFC').match(/^([LJETA]\d\d) – (.+)$/);
      if (z) m.set(z[1], { predmet, nazov: z[2], cesta: `${dir}/${s}` });
    }
  }
  return m;
}

/** Číslo sa nesmie odtrhnúť od jednotky ani tisíce od stoviek. Komentár a kód ostávajú bez zmeny. */
function pevneMedzery<T>(x: T, kluc = ''): T {
  if (['hlas', 'hlasy', 'kod', 'nahravky', 'poznamka'].includes(kluc)) return x;
  if (typeof x === 'string') return x.replace(/(\d) (?=\d{3}(?!\d)|[%€])/g, '$1\u00a0')
    .replace(/(?<![\p{L}\d'’])([vszkouaiVSZKOUAI]) (?=[\p{L}\d„])/gu, '$1\u00a0') as T;
  if (Array.isArray(x)) return x.map((v) => pevneMedzery(v)) as T;
  if (x && typeof x === 'object') return Object.fromEntries(Object.entries(x).map(([k, v]) => [k, pevneMedzery(v, k)])) as T;
  return x;
}

export function nacitajTemy(): Tema[] {
  const p = poznamky();
  return readdirSync(join(VIDEA, 'temy')).filter((s) => s.endsWith('.yml')).sort().map((s) => {
    const kod = basename(s, '.yml');
    const n = p.get(kod);
    if (!n) throw new Error(`${s}: v trezore nie je téma ${kod}`);
    let d: any;
    try { d = Bun.YAML.parse(readFileSync(join(VIDEA, 'temy', s), 'utf8')); }
    catch (e) { throw new Error(`${s}: ${(e as Error).message}`); }
    const t: Tema = { ...d, kod, predmet: n.predmet, nazov: d.nazov ?? n.nazov, poznamka: n.cesta };
    if (t.sceny && t.uvod && t.otazka && t.odpoved) t.nahravky = nahravky(t);
    return pevneMedzery(t);
  });
}

if (import.meta.main) {
  const t = nacitajTemy();
  writeFileSync(join(VIDEA, 'src/temy.gen.json'), JSON.stringify(t));
  console.log(`${t.length} tém → src/temy.gen.json`);
}
