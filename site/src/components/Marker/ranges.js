// The highlighter's arithmetic. A mark is [from, to]: offsets in the text a
// piece of HTML shows, tags left out, the way Range.toString() counts them.
// Pure functions, used by the page and by the build script.

const TOKEN = /(<[^>]+>)|(&(?:amp|lt|gt|quot|#39|nbsp);)|([^<&]+|&)/g;
const ENTITY = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' };
const LETTER = /[0-9A-Za-z\u00c0-\u00d6\u00d8-\u00f6\u00f8-\u024f]/;

export function textOf(html) {
  let out = '';
  for (const [, tag, entity, text] of html.matchAll(TOKEN)) if (!tag) out += entity ? ENTITY[entity] : text;
  return out;
}

// sorted, with overlapping and touching ones joined
export function merge(ranges) {
  const out = [];
  for (const [a, b] of ranges.slice().sort((x, y) => x[0] - y[0])) {
    const last = out[out.length - 1];
    if (last && a <= last[1]) last[1] = Math.max(last[1], b);
    else out.push([a, b]);
  }
  return out;
}

// a rough selection becomes whole words; null when it holds none
export function snap([from, to], text) {
  let a = Math.max(0, Math.min(from, to));
  let b = Math.min(text.length, Math.max(from, to));
  while (a < b && !LETTER.test(text[a])) a++;
  while (b > a && !LETTER.test(text[b - 1])) b--;
  if (a === b) return null;
  while (a > 0 && LETTER.test(text[a - 1])) a--;
  while (b < text.length && LETTER.test(text[b])) b++;
  return [a, b];
}

const covering = (ranges, i) => ranges.findIndex(([a, b]) => i >= a && i < b);

// The HTML with its text wrapped where a range covers it: marks become
// <mark data-mark="index">, evidence <span class="evidence">. A range may run
// across tags; each piece of text is wrapped on its own.
export function paint(html, marks = [], evidence = []) {
  if (!marks.length && !evidence.length) return html;
  const cuts = Array.from(new Set([...marks, ...evidence].flat())).sort((x, y) => x - y);
  let at = 0;
  let out = '';
  for (const [, tag, entity, text] of html.matchAll(TOKEN)) {
    if (tag) { out += tag; continue; }
    const from = at;
    at += entity ? 1 : text.length;
    if (!entity && !text.trim()) { out += text; continue; } // the line break between two blocks
    const stops = [from, ...cuts.filter((c) => c > from && c < at), at];
    for (let i = 0; i + 1 < stops.length; i++) {
      let piece = entity ?? text.slice(stops[i] - from, stops[i + 1] - from);
      const m = covering(marks, stops[i]);
      if (covering(evidence, stops[i]) >= 0) piece = `<span class="evidence">${piece}</span>`;
      if (m >= 0) piece = `<mark data-mark="${m}">${piece}</mark>`;
      out += piece;
    }
  }
  return out;
}
