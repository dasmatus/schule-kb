// Text komentára a jeho nahrávky. Nahrávka je uložená pod odtlačkom textu, hlasu a modelu,
// takže po zmene jednej scény sa nahráva znova iba tá scéna.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Nahravka, Tema } from '../src/typy';

export const NAHRAVKY = process.env.HLAS_DIR ?? join(import.meta.dir, '../hlas');
export const NASTAVENIE = JSON.parse(readFileSync(join(import.meta.dir, '../hlas.json'), 'utf8')) as {
  model: string; hlas: { sk: string; en: string }; nastavenia: Record<string, number>;
};
/** HLAS=skusobny: ticho s odhadnutou dĺžkou, na kontrolu časovania bez nahrávania. */
export const SKUSOBNY = process.env.HLAS === 'skusobny';

export type Usek = { casti: string[]; text: string; jazyk: 'sk' | 'en'; sha: string };
/** Úseky v poradí: úvod, scény, otázka, odpoveď. V texte scény oddeľuje „ / “ slová k jednotlivým prvkom. */
export function useky(t: Tema): Usek[] | null {
  if (t.sceny.some((s) => !s.hlas)) return null;
  const jazyk = t.predmet === 'A' ? 'en' : 'sk';
  return [t.hlasy?.uvod ?? t.uvod, ...t.sceny.map((s) => s.hlas!), t.hlasy?.otazka ?? t.otazka, t.hlasy?.odpoved ?? t.odpoved].map((x) => {
    const casti = x.replaceAll('\u00a0', ' ').split(' / ').map((c) => c.trim()).filter(Boolean);
    const text = casti.join(' ');
    const sha = createHash('sha1').update(JSON.stringify([SKUSOBNY ? 'skusobny' : [NASTAVENIE.model, NASTAVENIE.hlas[jazyk], NASTAVENIE.nastavenia], casti])).digest('hex').slice(0, 20);
    return { casti, text, jazyk, sha };
  });
}

export const hotova = (sha: string) => ['json', 'flac'].every((x) => existsSync(join(NAHRAVKY, `${sha}.${x}`)));

/** Nahrávky témy, alebo undefined, ak komentár nie je napísaný či nahraný celý. */
export function nahravky(t: Tema): Nahravka[] | undefined {
  const u = useky(t);
  if (!u) return;
  const von: Nahravka[] = [];
  for (const { casti, text, sha } of u) {
    if (SKUSOBNY) {
      let i = 0;
      const casy = casti.map((c) => { const z = 0.1 + i / 14.5; i += c.length + 1; return z; });
      von.push({ sha, dlzka: 0.3 + text.length / 14.5, casy });
    } else {
      if (!hotova(sha)) return;
      const { dlzka, casy } = JSON.parse(readFileSync(join(NAHRAVKY, `${sha}.json`), 'utf8'));
      von.push({ sha, dlzka, casy });
    }
  }
  return von;
}
