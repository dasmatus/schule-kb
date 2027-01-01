// bun run odkazy     doplní do poznámok odkaz na ich video, hotové preskočí
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { poAnglicky } from '../src/znacka';
import { nacitajTemy, TREZOR } from './data';

let nove = 0;
for (const t of nacitajTemy()) {
  const url = `https://abitur.dasmat.us/video.html?t=${t.kod}`;
  const cesta = join(TREZOR, t.poznamka);
  const text = readFileSync(cesta, 'utf8');
  if (text.includes(url)) continue;
  const odkaz = poAnglicky(t.predmet) ? `[Download the explainer video (ZIP)](${url})` : `[Stiahnuť vysvetľujúce video (ZIP)](${url})`;
  // Hneď pod hlavný nadpis, v poznámke bez neho na začiatok, vždy až za vlastnosti.
  const [hlava] = text.match(/^(?:---\r?\n[\s\S]*?\r?\n---\r?\n)?\s*(?:# .*\r?\n\s*)?/)!;
  const von = `${hlava.trimEnd()}\n\n🎬 ${odkaz}\n\n${text.slice(hlava.length)}`;
  writeFileSync(cesta, von);
  nove++;
}
console.log(`Odkaz pribudol v ${nove} poznámkach.`);
