// bun run render T16 E01     vykreslí vybrané témy do out/
// bun run render             vykreslí všetky, hotové (nezmenené) preskočí
import { bundle } from '@remotion/bundler';
import { openBrowser, renderFrames, selectComposition } from '@remotion/renderer';
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { $ } from 'bun';
import { naplanuj } from '../src/casovanie';
import { nacitajTemy, VIDEA } from './data';
import { prehliadac } from './prehliadac';
import { zmeny } from './snimky';
import { zvuk } from './zvuk';

const args = process.argv.slice(2);
const vsetky = nacitajTemy();
const chcem = args.filter((a) => !a.startsWith('-'));
const nezname = chcem.filter((k) => !vsetky.some((t) => t.kod === k));
if (nezname.length) { console.error(`Neznáme témy: ${nezname.join(', ')}`); process.exit(1); }
const temy = chcem.length ? vsetky.filter((t) => chcem.includes(t.kod)) : vsetky;
const OUT = process.env.OUT ?? join(VIDEA, 'out');
mkdirSync(OUT, { recursive: true });
writeFileSync(join(VIDEA, 'src/temy.gen.json'), JSON.stringify(vsetky));

// Odtlačok zdrojov: video sa kreslí znova, len keď sa zmenil kód alebo jeho téma.
const kodovy = createHash('sha1');
for (const d of ['src', 'src/sceny', 'scripts/zvuk.ts'])
  for (const s of d.endsWith('.ts') ? [d] : readdirSync(join(VIDEA, d)).filter((x) => /\.tsx?$/.test(x)).sort().map((x) => `${d}/${x}`))
    kodovy.update(readFileSync(join(VIDEA, s)));
const kod = kodovy.digest('hex');

const VF = 'fps=30,scale=1920:1080:in_range=pc:out_range=tv:out_color_matrix=bt709,format=yuv420p';
const browserExecutable = prehliadac();
const serveUrl = await bundle({ entryPoint: join(VIDEA, 'src/index.ts') });
// Jeden prehliadač kreslí všetky karty jedným procesom, preto ich beží viac vedľa seba.
const rad = [...temy];
let hotovych = 0;
await Promise.all(Array.from({ length: Number(process.env.PREHLIADACE ?? 3) }, async () => {
const prehl = await openBrowser('chrome', { browserExecutable, logLevel: 'error' });
for (let t = rad.shift(); t; t = rad.shift()) {
  const ciel = join(OUT, `${t.kod}.mp4`);
  const znamka = join(OUT, `.${t.kod}.sha`);
  const sha = createHash('sha1').update(kod + JSON.stringify(t)).digest('hex');
  if (existsSync(ciel) && existsSync(znamka) && readFileSync(znamka, 'utf8') === sha) { hotovych++; continue; }
  const zac = Date.now();
  const fps = 30, spolu = naplanuj(t).spolu;
  const snimky = zmeny(t); // len snímky, na ktorých sa niečo zmenilo – asi polovica filmu
  const inputProps = { tema: t, snimky };
  const composition = await selectComposition({ serveUrl, id: t.kod, inputProps, puppeteerInstance: prehl, browserExecutable, logLevel: 'error' });
  const dir = mkdtempSync(join(tmpdir(), `${t.kod}-`));
  const wav = join(dir, 'zvuk.wav'), hotove = join(OUT, `.${t.kod}.hotove.mp4`);
  const { assetsInfo } = await renderFrames({
    composition, serveUrl, inputProps, imageFormat: 'jpeg', jpegQuality: 95, outputDir: dir, muted: true, logLevel: 'error',
    puppeteerInstance: prehl, browserExecutable, concurrency: Number(process.env.SUBEZNE ?? 2), onStart: () => {}, onFrameUpdate: () => {},
  });
  const meno = (j: number) => assetsInfo.imageSequenceName.replace(/%0?(\d*)d/, (_, c) => String(j).padStart(Number(c || 1), '0'));
  const zoznam = snimky.map((f, j) => `file '${meno(j)}'\nduration ${((snimky[j + 1] ?? spolu) - f) / fps}`).join('\n');
  writeFileSync(join(dir, 'zoznam.txt'), `ffconcat version 1.0\n${zoznam}\nfile '${meno(snimky.length - 1)}'\n`);
  writeFileSync(wav, zvuk(t));
  await $`ffmpeg -v error -y -f concat -safe 0 -i ${join(dir, 'zoznam.txt')} -i ${wav} -map 0:v -map 1:a -vf ${VF} -frames:v ${spolu} -c:v libx264 -preset veryfast -tune animation -crf 20 -color_primaries bt709 -color_trc bt709 -colorspace bt709 -af loudnorm=I=-18:TP=-2:LRA=9 -ar 48000 -c:a aac -b:a 128k -shortest -movflags +faststart ${hotove}`;
  renameSync(hotove, ciel);
  rmSync(dir, { recursive: true });
  writeFileSync(znamka, sha);
  console.log(`${++hotovych}/${temy.length} ${t.kod} ${(spolu / fps).toFixed(0)} s videa za ${((Date.now() - zac) / 1000).toFixed(0)} s`);
}
await prehl.close({ silent: true });
}));
