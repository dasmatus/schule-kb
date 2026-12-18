// Synonym groups for typed answers (src/data/synonyms.json, read by
// src/components/Karticky/synonyms.js). Two sources:
// - OpenThesaurus-SK (data/thesaurus/, MIT-style licence in its README):
//   every meaning line of a word is one group, the word and its synonyms;
// - the vault's own list, "90 Prílohy/Synonymá pre kartičky.md": every list
//   line "- smieš, môžeš, oprávnenie" is one group, for what the thesaurus
//   lacks (English terms, verb forms, school jargon). A line "- nie: overenie,
//   povolenie" says the opposite: no thesaurus group keeps two of its words, which
//   is how a meaning the thesaurus merges (authentication and authorization)
//   is kept apart.
// Words become roots the way quiz.js compares typed text, and only groups
// with a root some card's answer uses are kept, so the file stays small.

import fs from 'node:fs';
import path from 'node:path';
import { fold, keywordRoots, plainText, root } from '../src/components/Karticky/quiz.js';

const THESAURUS = path.join(import.meta.dirname, '..', 'data', 'thesaurus', 'th_sk_SK_v2.dat');
export const OWN_LIST = path.join('90 Prílohy', 'Synonymá pre kartičky.md');

const LETTERS = /[0-9a-z\u00c0-\u024f]+/g;

// One word's root, or null for a phrase or a word too short to compare.
function wordRoot(word) {
  const words = fold(word.replace(/\([^)]*\)/g, '')).match(LETTERS) ?? [];
  if (words.length !== 1 || words[0].length < 4) return null;
  return root(words[0]);
}

function group(words) {
  return Array.from(new Set(words.map(wordRoot).filter(Boolean)));
}

// "smola|1" then one "-|katastrofa|malér (hovorovo)|…" line per meaning.
function thesaurusGroups() {
  const out = [];
  let head = null;
  for (const line of fs.readFileSync(THESAURUS, 'utf8').split('\n').slice(1)) {
    const parts = line.split('|');
    if (/^\d+$/.test(parts[1] ?? '') && !line.startsWith('-') && !line.startsWith('(')) head = parts[0];
    else if (head) out.push(group([head, ...parts.slice(1)]));
  }
  return out;
}

// In the own list a line may hold phrases: each word of them counts.
function ownList(vault) {
  const file = path.join(vault, OWN_LIST);
  const groups = [];
  const apart = [];
  if (!fs.existsSync(file)) return { groups, apart };
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const m = line.match(/^\s*[-*+]\s+(nie:\s*)?(.+)$/i);
    if (!m) continue;
    const g = group(m[2].split(',').flatMap((entry) => entry.trim().split(/\s+/)));
    (m[1] ? apart : groups).push(g);
  }
  return { groups, apart };
}

// A thesaurus group with two words of one "nie:" line loses all of them.
function keepApart(g, apart) {
  let out = g;
  for (const words of apart) {
    if (out.filter((r) => words.includes(r)).length >= 2) out = out.filter((r) => !words.includes(r));
  }
  return out;
}

export function buildSynonyms(cards, vault) {
  const used = new Set();
  for (const c of cards) for (const roots of keywordRoots(plainText(c.a)).values()) for (const r of roots) used.add(r);
  const own = ownList(vault);
  const seen = new Set();
  const groups = [];
  const thesaurus = thesaurusGroups().map((g) => keepApart(g, own.apart));
  for (const g of [...own.groups, ...thesaurus]) {
    if (g.length < 2 || !g.some((r) => used.has(r))) continue;
    const key = [...g].sort().join(' ');
    if (seen.has(key)) continue;
    seen.add(key);
    groups.push(g);
  }
  return groups;
}
