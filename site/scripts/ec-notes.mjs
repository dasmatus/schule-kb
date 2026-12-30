// The external maturita's past tests ("EČ SJL 2026.md"), one per note: a text
// per "## Ukážka 1 – …" and its eight items as question callouts, each with
// the key's answer and why. Turns such a note into what the flash cards and
// the exam room use:
//
//   { year, set: 'EC26', texts: [{ id, k, title, route, html, items: [item] }] }
//   item: { id, n, q, a, e, ev, th, o: [{ h, ok, why }] }     A–D
//      or { id, n, q, a, e, ev, th, k: [accepted], s: strict } short answer
//
// ev are the places in the text the answer rests on, as [from, to] offsets in
// the text's characters (what its HTML shows, tags left out). A quote that is
// not in its text stops the build: the page would point at nothing.
import { textOf } from '../src/components/Marker/ranges.js';

export const EC_RE = /^EČ SJL (20\d{2})$/;

const ITEM_RE = /^>\s*\[!question\][-+]?\s*(\d+)\.\s+(.+)$/;
const OPTION_RE = /^- \*\*([A-D])\)( ✓)?\*\*\s+(.+)$/;
const FIELD_RE = /^\*\*(Odpoveď|Uznáva sa|Pravopis|Prečo|V ukážke|Téma):\*\*\s*(.+)$/;

// The text's markdown: paragraphs, "\" line breaks, lists, bold and <u>.
// A line break stays between blocks, so words never run together in textOf.
export function passageHtml(md, inline) {
  const text = (s) => inline(s).replace(/&lt;(\/?)u&gt;/g, '<$1u>');
  return md.trim().split(/\n{2,}/).map((block) => {
    const lines = block.split('\n');
    const list = /^- /.test(lines[0]) ? 'ul' : /^1\. /.test(lines[0]) ? 'ol' : null;
    if (list) return `<${list}>\n${lines.map((l) => `<li>${text(l.replace(/^(-|\d+\.) /, ''))}</li>`).join('\n')}\n</${list}>`;
    return `<p>${lines.map((l) => text(l.replace(/\\$/, ''))).join('<br>\n')}</p>`;
  }).join('\n');
}

// where a quote stands in the text; line breaks and spaces do not matter
export function locate(quote, text) {
  const at = [];
  let packed = '';
  for (let i = 0; i < text.length; i++) if (!/\s/.test(text[i])) { packed += text[i]; at.push(i); }
  const want = quote.replace(/\s+/g, '');
  const i = packed.indexOf(want);
  return want && i >= 0 ? [at[i], at[i + want.length - 1] + 1] : null;
}

export function parseEc(note, { inline, blocks, anchor, themeRoute }) {
  const year = Number(note.base.match(EC_RE)[1]);
  const set = `EC${year % 100}`;
  const fail = (msg) => { throw new Error(`${note.rel}: ${msg}`); };
  const texts = note.body.split(/^(?=## Ukážka \d)/m).slice(1).map((part) => {
    const [, k, title] = part.match(/^## Ukážka (\d) – (.+)$/m) ?? fail('ukážka bez názvu');
    const [md, tasks = ''] = part.replace(/^## .*\n/, '').split(/^### Úlohy.*$/m);
    const html = passageHtml(md, inline);
    const text = textOf(html);
    const items = tasks.split(/^(?=>\s*\[!question\])/m).filter((c) => c.trim()).map((callout) => {
      const lines = callout.trim().split('\n');
      const [, n, ask] = lines[0].match(ITEM_RE) ?? fail(`nečitateľná úloha: ${lines[0]}`);
      const item = { id: `${set}-${n}`, n: Number(n), q: inline(ask) };
      const field = {};
      const options = [];
      const rest = [];
      for (const raw of lines.slice(1)) {
        const line = raw.replace(/^>\s?/, '').trim();
        const o = line.match(OPTION_RE);
        const f = line.match(FIELD_RE);
        if (o) {
          const cut = o[2] ? -1 : o[3].indexOf(' — ');
          if (!o[2] && cut < 0) fail(`úloha ${n}: možnosť ${o[1]} nemá dôvod`);
          options.push(o[2] ? { h: inline(o[3]), ok: true } : { h: inline(o[3].slice(0, cut)), why: inline(o[3].slice(cut + 3)) });
        } else if (f) field[f[1]] = f[2];
        else if (line) rest.push(line);
      }
      if (rest.length) item.q += `<span class="ec-quote">${inline(rest.join(' '))}</span>`;
      if (options.length) {
        if (options.length !== 4 || options.filter((o) => o.ok).length !== 1) fail(`úloha ${n}: treba 4 možnosti a jednu správnu`);
        item.o = options;
        item.a = `<p>${options.find((o) => o.ok).h}</p>`;
      } else {
        if (!field['Odpoveď']) fail(`úloha ${n}: chýba odpoveď`);
        item.k = [field['Odpoveď'], ...(field['Uznáva sa'] ?? '').split(';')].map((s) => s.trim()).filter(Boolean);
        if (field.Pravopis) item.s = 1;
        item.a = blocks([field['Odpoveď']]);
      }
      if (!field['Prečo']) fail(`úloha ${n}: chýba vysvetlenie`);
      item.e = inline(field['Prečo']);
      item.ev = Array.from((field['V ukážke'] ?? '').matchAll(/==([^=]+)==/g), (m) => locate(m[1], text) ?? fail(`úloha ${n}: v ukážke niet „${m[1]}“`));
      const theme = field['Téma']?.match(/\[\[([^\]|]+)/)?.[1];
      if (theme) item.th = [theme, themeRoute(theme) ?? fail(`úloha ${n}: neznáma téma ${theme}`)];
      return item;
    });
    if (items.length !== 8) fail(`ukážka ${k} má ${items.length} úloh, nie 8`);
    return { id: `${set}-${k}`, k: Number(k), title, route: note.route + anchor(`Ukážka ${k} – ${title}`), html, items };
  });
  if (texts.length !== 8) fail(`${texts.length} ukážok, nie 8`);
  return { year, set, texts };
}
