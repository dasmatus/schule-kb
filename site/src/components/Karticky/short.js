// Checks a short answer of the external maturita against the answers NIVaM's
// key accepts. Most items ask for a term, so missing diacritics and one typo
// in a longer word are forgiven; items that ask for the right spelling or for
// a word copied from the text (strict) want it letter by letter.
import { fold, within1 } from './quiz';

const words = (s) => fold(s).split(/[^0-9a-z!]+/).filter(Boolean);
const same = (typed, want) => typed === want || (want.length >= 6 && !/\d/.test(want) && within1(typed, want));

// the accepted words stand in the typed ones, in a row, with little else
// around them ("je to metonymia"), and not taken back ("nie metonymia")
function holds(typed, want) {
  if (typed.length > want.length + 3 || typed.some((w) => w === 'nie' || w === 'alebo')) return false;
  for (let i = 0; i + want.length <= typed.length; i++) if (want.every((w, j) => same(typed[i + j], w))) return true;
  return false;
}

const tidy = (s) => s.normalize('NFC').trim().replace(/^[„“"'‚]+|[“”"'‘.!?]+$/g, '').replace(/[\s,;/|–—-]+/g, '-');
const exact = (typed, want) => (/[A-Z]/.test(want) ? tidy(typed) === tidy(want) : tidy(typed).toLowerCase() === tidy(want));

// { known, spelling }: spelling is true when only the spelling is off
export function markShort(item, typed) {
  const lenient = item.k.some((k) => holds(words(typed), words(k)));
  if (!item.s) return { known: lenient, spelling: false };
  const known = item.k.some((k) => exact(typed, k));
  return { known, spelling: !known && lenient };
}
