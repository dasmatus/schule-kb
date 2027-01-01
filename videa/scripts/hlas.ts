// bun run hlas T16 E01      nahrá komentár vybraných tém (bez kódov všetky), hotové úseky preskočí
// bun run hlas --odhad      iba spočíta, čo treba nahrať
// Číta model Supertonic 3 na tomto počítači, bez kľúča a bez poplatkov. Python s balíkmi
// z scripts/hlas.txt sa hľadá v .venv, iný určí premenná PYTHON.
import { existsSync, mkdirSync } from 'node:fs';
import { availableParallelism } from 'node:os';
import { join } from 'node:path';
import { nacitajTemy, VIDEA } from './data';
import { hotova, NAHRAVKY, NASTAVENIE, useky } from './komentar';

const args = process.argv.slice(2);
const chcem = args.filter((a) => !a.startsWith('-'));
const vsetky = nacitajTemy();
const nezname = chcem.filter((k) => !vsetky.some((t) => t.kod === k));
if (nezname.length) { console.error(`Neznáme témy: ${nezname.join(', ')}`); process.exit(1); }
const temy = vsetky.filter((t) => !chcem.length || chcem.includes(t.kod));
const bez = temy.filter((t) => !useky(t)).map((t) => t.kod);
if (bez.length) console.log(`Bez textu komentára: ${bez.join(' ')}`);
const treba = temy.flatMap((t) => (useky(t) ?? []).filter((u) => !hotova(u.sha)).map((u) => ({ kod: t.kod, ...u, hlas: NASTAVENIE.hlas[u.jazyk] })));
console.log(`Nahrať treba ${treba.length} úsekov, ${treba.reduce((a, u) => a + u.text.length, 0)} znakov.`);
if (args.includes('--odhad') || !treba.length) process.exit(0);

mkdirSync(NAHRAVKY, { recursive: true });
const venv = join(VIDEA, '.venv/bin/python');
// Jeden proces využije len časť jadier, preto ich beží viac a každý číta svoj diel.
const n = Math.min(treba.length, Number(process.env.PROCESY ?? availableParallelism()));
const kody = await Promise.all(Array.from({ length: n }, (_, i) => Bun.spawn(
  [process.env.PYTHON ?? (existsSync(venv) ? venv : 'python3'), join(import.meta.dir, 'hlas.py')], {
    stdin: new Blob([JSON.stringify({ model: NASTAVENIE.model, nastavenia: NASTAVENIE.nastavenia, dir: NAHRAVKY, useky: treba.filter((_, j) => j % n === i) })]),
    stdout: 'inherit', stderr: 'inherit',
  }).exited));
process.exit(Math.max(...kody));
