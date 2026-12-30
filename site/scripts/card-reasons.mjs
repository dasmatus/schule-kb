// Why a card's answer is right, written by hand: "90 Prílohy/Prečo ku
// kartičkám/<subject>.md", one list item per card:
//
//   - **otázka** vysvetlenie ^id-kartičky
//
// The id at the end (an Obsidian block id) names the card; the question is
// there only for the reader. The id is a hash of the question, so a reworded
// question needs its line's id changed too: the build says which are missing.
import fs from 'node:fs';
import path from 'node:path';

export const REASONS_DIR = '90 Prílohy/Prečo ku kartičkám';
const ITEM_RE = /^- \*\*(?:.+?)\*\* (.+) \^(\S+)$/;

// { id: html } for the cards given, plus what does not match up.
export function readReasons(vault, cards, markup) {
  const dir = path.join(vault, REASONS_DIR);
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort() : [];
  const written = new Map();
  for (const f of files) {
    fs.readFileSync(path.join(dir, f), 'utf8').split('\n').forEach((line, i) => {
      if (!line.startsWith('- ')) return;
      const m = line.match(ITEM_RE);
      if (!m) throw new Error(`${REASONS_DIR}/${f}:${i + 1}: čakám "- **otázka** vysvetlenie ^id"`);
      if (written.has(m[2])) throw new Error(`${REASONS_DIR}/${f}:${i + 1}: ${m[2]} už vysvetlenie má`);
      written.set(m[2], markup(m[1]));
    });
  }
  const ids = new Set(cards.map((c) => c.id));
  return {
    reasons: Object.fromEntries([...written].filter(([id]) => ids.has(id))),
    missing: [...ids].filter((id) => !written.has(id)),
    orphans: [...written.keys()].filter((id) => !ids.has(id)),
  };
}
