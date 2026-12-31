// Text komentára a jeho nahrávky. Nahrávka je uložená pod odtlačkom textu, hlasu a modelu,
// takže zmena jednej scény stojí kredity iba za tú scénu.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Nahravka, Tema } from '../src/typy';

export const NAHRAVKY = process.env.HLAS_DIR ?? join(import.meta.dir, '../hlas');
export const NASTAVENIE = JSON.parse(readFileSync(join(import.meta.dir, '../hlas.json'), 'utf8')) as {
  model: string; hlas: { sk: string; en: string }; nastavenia: Record<string, number>;
};
/** HLAS=skusobny: ticho s odhadnutou dĺžkou, na kontrolu časovania bez kreditov. */
export const SKUSOBNY = process.env.HLAS === 'skusobny';

export type Usek = { casti: string[]; text: string; jazyk: 'sk' | 'en'; sha: string };
/** Úseky v poradí: úvod, scény, otázka, odpoveď. V texte scény oddeľuje „ / “ slová k jednotlivým prvkom. */
export function useky(t: Tema): Usek[] | null {
  if (t.sceny.some((s) => !s.hlas)) return null;
  const jazyk = t.predmet === 'A' ? 'en' : 'sk';
  return [t.hlasy?.uvod ?? t.uvod, ...t.sceny.map((s) => s.hlas!), t.hlasy?.otazka ?? t.otazka, t.hlasy?.odpoved ?? t.odpoved].map((x) => {
    const casti = x.split(' / ').map((c) => c.trim()).filter(Boolean);
    const text = casti.join(' ');
    const sha = createHash('sha1').update(JSON.stringify([SKUSOBNY ? 'skusobny' : [NASTAVENIE.model, NASTAVENIE.hlas[jazyk], NASTAVENIE.nastavenia], text])).digest('hex').slice(0, 20);
    return { casti, text, jazyk, sha };
  });
}

/** Nahrávky témy, alebo undefined, ak komentár nie je napísaný či nahraný celý. */
export function nahravky(t: Tema): Nahravka[] | undefined {
  const u = useky(t);
  if (!u) return;
  const von: Nahravka[] = [];
  for (const { casti, text, sha } of u) {
    let znaky: number[], dlzka: number;
    if (SKUSOBNY) { dlzka = 0.3 + text.length / 14.5; znaky = [...text].map((_, i) => 0.1 + i / 14.5); }
    else {
      const j = join(NAHRAVKY, `${sha}.json`);
      if (!existsSync(j) || !existsSync(join(NAHRAVKY, `${sha}.mp3`))) return;
      ({ znaky, dlzka } = JSON.parse(readFileSync(j, 'utf8')));
    }
    let i = 0;
    const casy = casti.map((c) => { const z = znaky[Math.min(i, znaky.length - 1)]; i += [...c].length + 1; return z; });
    von.push({ sha, dlzka, casy });
  }
  return von;
}
