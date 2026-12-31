// bun run skontroluj [T16 …]      skontroluje temy/*.yml proti poznámkam a rozloženie obrazu
// 1. tvar dát   2. čísla a slová, ktoré v poznámke nie sú   3. text, ktorý sa nezmestí
// Náhľady všetkých scén uloží do out/nahlady/<téma>.jpg.
import { bundle } from '@remotion/bundler';
import { openBrowser, renderFrames, selectComposition } from '@remotion/renderer';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { $ } from 'bun';
import { kroky, naplanuj } from '../src/casovanie';
import { casti, dva, type Scena, type Tema } from '../src/typy';
import { nacitajTemy, poznamky, TREZOR, VIDEA } from './data';
import { prehliadac } from './prehliadac';

const chcem = process.argv.slice(2).filter((a) => !a.startsWith('-'));
const vsetky = nacitajTemy();
const temy = chcem.length ? vsetky.filter((t) => chcem.includes(t.kod)) : vsetky;
let chyby = 0;
const chyba = (t: Tema, s: string) => { chyby++; console.log(`CHYBA ${t.kod}: ${s}`); };
const ROZSAH: Record<Scena['typ'], [number, number]> = {
  pojmy: [2, 6], tok: [2, 8], spravy: [2, 6], strom: [3, 6], porovnaj: [3, 7], os: [2, 7], vypocet: [2, 7], graf: [2, 7],
  stlpce: [2, 6], kod: [2, 6], citat: [3, 3], vztahy: [2, 7], vrstvy: [2, 7], veta: [2, 11], dej: [3, 5],
};

for (const t of temy) {
  if (!t.uvod || !t.otazka || !t.odpoved || !t.sceny?.length) { chyba(t, 'chýba uvod, sceny, otazka alebo odpoved'); continue; }
  if (t.sceny.length < 4 || t.sceny.length > 7) chyba(t, `${t.sceny.length} scén (má byť 4 – 7)`);
  t.sceny.forEach((s, i) => {
    const kde = `scéna ${i + 1} (${s.typ})`;
    if (!ROZSAH[s.typ]) return chyba(t, `${kde}: neznámy typ`);
    if (!s.nadpis || !s.bod) chyba(t, `${kde}: chýba nadpis alebo bod`);
    const k = kroky(s);
    if (k.some((x) => typeof x !== 'string')) return chyba(t, `${kde}: položka nie je text (daj ju do úvodzoviek)`);
    const [a, b] = ROZSAH[s.typ];
    if (k.length < a || k.length > b) chyba(t, `${kde}: ${k.length} prvkov, má byť ${a} – ${b}`);
    if (s.typ === 'spravy') for (const r of s.spravy) for (const u of casti(r)[0].split('>')) if (!s.ucastnici.includes(u.trim())) chyba(t, `${kde}: neznámy účastník „${u.trim()}“`);
    if (s.typ === 'vztahy') for (const r of s.hrany) for (const u of dva(r)[0].split('>')) if (!s.uzly.some((z) => dva(z)[0] === u.trim())) chyba(t, `${kde}: neznámy uzol „${u.trim()}“`);
    if (s.typ === 'porovnaj') for (const r of s.riadky) { const n = casti(r).length; if (n !== s.stlpce.length && n !== s.stlpce.length + 1) chyba(t, `${kde}: riadok „${r}“ nesedí so stĺpcami`); }
    if (s.typ === 'citat') for (const z of s.zvyrazni ?? []) if (!s.text.includes(z)) chyba(t, `${kde}: „${z}“ nie je v ukážke`);
  });
}

// Fakty: každé číslo a každé meno s veľkým písmenom má mať oporu v poznámke. Je to upozornenie pre človeka:
// dopočítaný výsledok alebo prvé slovo vety tu môže byť oprávnene.
const bez = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
for (const t of temy) {
  const surova = readFileSync(join(TREZOR, t.poznamka), 'utf8');
  const pozn = bez(surova);
  const cisla = new Set((surova.replace(/(\d)[ \u00a0\u202f](?=\d{3}\b)/g, '$1').match(/\d+(?:[.,]\d+)?/g) ?? []).map((x) => x.replace(',', '.')));
  const { kod: _k, predmet: _p, nazov: _n, poznamka: _c, ...d } = t;
  const texty: string[] = [];
  const zbieraj = (x: unknown, kluc = ''): void => {
    if (typeof x === 'string') { if (!['typ', 'vysvetli'].includes(kluc)) texty.push(kluc === 'vysvetli' ? casti(x).slice(1).join(' ') : x); }
    else if (Array.isArray(x)) x.forEach((y) => zbieraj(kluc === 'vysvetli' ? casti(y as string).slice(1).join(' ') : y, kluc === 'vysvetli' ? '' : kluc));
    else if (x && typeof x === 'object') for (const [a, b] of Object.entries(x)) if (a !== 'body' || !Array.isArray((b as any)[0])) zbieraj(b, a);
  };
  zbieraj(d);
  const cele = texty.join(' \n ');
  const zleCisla = [...new Set((cele.replace(/(\d)[ \u00a0\u202f](?=\d{3}\b)/g, '$1').match(/\d+(?:[.,]\d+)?/g) ?? []).map((x) => x.replace(',', '.')))].filter((c) => !cisla.has(c) && !(Number(c) <= 5));
  const slova = [...new Set((cele.match(/(?<=[\p{Ll}\d,;|–(„>] ?)\p{Lu}\p{L}{3,}/gu) ?? []))].filter((w) => !pozn.includes(bez(w).slice(0, Math.max(4, Math.ceil(w.length * 0.6)))));
  if (zleCisla.length || slova.length) console.log(`? ${t.kod}: ${zleCisla.length ? `ČÍSLA ${zleCisla.join(' ')}; ` : ''}${slova.join(' ')}`);
}

const chyba_ = [...poznamky().keys()].filter((k) => !vsetky.some((t) => t.kod === k));
console.log(`${vsetky.length} tém má video, bez videa: ${chyba_.length}${chyba_.length && chyba_.length < 40 ? ` (${chyba_.join(' ')})` : ''}`);

if (!chyby && !process.argv.includes('--bez-obrazu')) {
  writeFileSync(join(VIDEA, 'src/temy.gen.json'), JSON.stringify(vsetky));
  const OUT = join(process.env.OUT ?? join(VIDEA, 'out'), 'nahlady');
  mkdirSync(OUT, { recursive: true });
  const serveUrl = await bundle({ entryPoint: join(VIDEA, 'src/index.ts') });
  const rad = [...temy];
  await Promise.all([1, 2, 3].map(async () => {
    const b = await openBrowser('chrome', { browserExecutable: prehliadac(), logLevel: 'error' });
    for (let t = rad.shift(); t; t = rad.shift()) {
      const tema = t;
      const p = naplanuj(tema);
      const snimky = [p.prvy - 10, ...p.sceny.map((s) => s.let - 1), p.otazka.do - 10, p.spolu - 1];
      const inputProps = { tema, snimky };
      const composition = await selectComposition({ serveUrl, id: tema.kod, inputProps, puppeteerInstance: b, logLevel: 'error' });
      const dir = mkdtempSync(join(tmpdir(), 'nahlad-'));
      const logy = new Set<string>();
      await renderFrames({ composition, serveUrl, inputProps, imageFormat: 'jpeg', jpegQuality: 85, scale: 0.5, outputDir: dir, muted: true, logLevel: 'error', puppeteerInstance: b, concurrency: 1, onStart() {}, onFrameUpdate() {}, onBrowserLog: (l) => { if (l.text.includes('PRETIEKA')) logy.add(l.text); } });
      logy.forEach((l) => chyba(tema, l));
      await $`ffmpeg -v error -y -pattern_type glob -i ${join(dir, '*.jpeg')} -vf tile=3x3:padding=8:color=white -frames:v 1 -q:v 4 ${join(OUT, `${tema.kod}.jpg`)}`;
      rmSync(dir, { recursive: true });
    }
    await b.close({ silent: true });
  }));
}
console.log(chyby ? `${chyby} chýb` : 'V poriadku');
process.exit(chyby ? 1 : 0);
