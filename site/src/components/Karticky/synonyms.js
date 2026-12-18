// Words of the same meaning, for typed answers. scripts/build-synonyms.mjs
// writes src/data/synonyms.json: groups of word roots (see root in quiz.js),
// one group per meaning, from OpenThesaurus-SK and the vault's own list
// "90 Prílohy/Synonymá pre kartičky.md", kept only where a group touches a
// word some card's answer uses. Two roots mean the same when one group holds
// both: meanings are not chained, "povolenie" ~ "súhlas" ~ "zhoda" is not
// "povolenie" ~ "zhoda".

export function synonymLookup(groups) {
  const byRoot = new Map();
  groups.forEach((g, i) => {
    for (const r of g) {
      if (!byRoot.has(r)) byRoot.set(r, new Set());
      byRoot.get(r).add(i);
    }
  });
  return (typedRoot, answerRoot) => {
    const mine = byRoot.get(typedRoot);
    const theirs = byRoot.get(answerRoot);
    if (!mine || !theirs) return false;
    return Array.from(mine).some((i) => theirs.has(i));
  };
}
