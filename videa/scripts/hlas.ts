// bun run hlas T16 E01      nahrá komentár vybraných tém cez ElevenLabs (bez kódov všetky)
// bun run hlas --odhad      iba spočíta znaky, nič neposiela
// Kľúč: premenná ELEVENLABS_API_KEY. Skript sa zastaví skôr, než minie viac, než zostáva na účte;
// platené prečerpanie treba povoliť prepínačom --aj-platene.
import { mkdirSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { nacitajTemy } from './data';
import { NAHRAVKY, NASTAVENIE, useky, type Usek } from './komentar';

const args = process.argv.slice(2);
const chcem = args.filter((a) => !a.startsWith('-'));
const temy = nacitajTemy().filter((t) => !chcem.length || chcem.includes(t.kod));
const bez = temy.filter((t) => !useky(t)).map((t) => t.kod);
if (bez.length) console.log(`Bez textu komentára: ${bez.join(' ')}`);
const treba = temy.map((t) => ({ kod: t.kod, u: useky(t) ?? [] }))
  .map(({ kod, u }) => ({ kod, u, chyba: u.filter((x) => !existsSync(join(NAHRAVKY, `${x.sha}.mp3`))) }))
  .filter((x) => x.chyba.length);
const znakov = (u: Usek[]) => u.reduce((a, x) => a + x.text.length, 0);
console.log(`Nahrať treba ${treba.length} tém, ${znakov(treba.flatMap((x) => x.chyba))} znakov.`);
if (args.includes('--odhad') || !treba.length) process.exit(0);

const API = 'https://api.elevenlabs.io/v1';
const hlavicky = { 'xi-api-key': process.env.ELEVENLABS_API_KEY ?? 'nahradi-ho-proxy', 'Content-Type': 'application/json' };
const over = async (r: Response) => { if (!r.ok) throw new Error(`ElevenLabs ${r.status}: ${(await r.text()).slice(0, 400)}`); return r.json() as any; };
const zostatok = async () => { const s = await over(await fetch(`${API}/user/subscription`, { headers: hlavicky })); return s.character_limit - s.character_count; };

for (const j of ['sk', 'en'] as const)
  if (!NASTAVENIE.hlas[j] && treba.some((t) => t.chyba.some((x) => x.jazyk === j))) throw new Error(`V hlas.json chýba hlas pre „${j}“`);
mkdirSync(NAHRAVKY, { recursive: true });
let zostava = await zostatok();
console.log(`Na účte zostáva ${zostava} kreditov.`);
for (const { kod, u, chyba } of treba) {
  // Jeden znak stojí najviac jeden kredit. Počítame s horšou možnosťou a po každej téme sa pýtame účtu.
  if (!args.includes('--aj-platene') && znakov(chyba) > zostava) { console.log(`${kod}: ${znakov(chyba)} znakov sa už nezmestí do zostatku ${zostava}, končím.`); break; }
  for (const x of chyba) {
    const i = u.indexOf(x);
    const r = await over(await fetch(`${API}/text-to-speech/${NASTAVENIE.hlas[x.jazyk]}/with-timestamps?output_format=mp3_44100_128`, {
      method: 'POST', headers: hlavicky,
      body: JSON.stringify({
        text: x.text, model_id: NASTAVENIE.model, voice_settings: NASTAVENIE.nastavenia, seed: 7,
        ...(NASTAVENIE.model !== 'eleven_multilingual_v2' && { language_code: x.jazyk }),
        previous_text: u[i - 1]?.text, next_text: u[i + 1]?.text,
      }),
    }));
    const a = r.alignment;
    if (!a?.character_start_times_seconds?.length) throw new Error(`${kod}: odpoveď nemá časy znakov`);
    writeFileSync(join(NAHRAVKY, `${x.sha}.mp3`), Buffer.from(r.audio_base64, 'base64'));
    writeFileSync(join(NAHRAVKY, `${x.sha}.json`), JSON.stringify({ kod, text: x.text, znaky: a.character_start_times_seconds, dlzka: a.character_end_times_seconds.at(-1) }));
  }
  zostava = await zostatok();
  console.log(`${kod} nahraté, zostáva ${zostava} kreditov`);
}
