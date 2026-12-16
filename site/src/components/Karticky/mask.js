// Hiding, in an ABCD option, the words its card's question names, so the
// right answer cannot be told by echoing the question: "Aký je rozdiel medzi
// faktoringom a forfaitingom?" shows "… – odkúpenie krátkodobých
// pohľadávok… … – …". Every option hides its own card's terms, so a wrong one
// whose card does the same looks alike. One blank for every term, not X and
// Y: a wrong option's X would be a different word from the right one's, and
// letters would say they are the same. The options are shown whole again once
// answered. Pure functions, no React.
import { keywords, mapWords, plainText, termOf } from './quiz';

const BLANK = '<span class="kw-mask" title="slovo z otázky">…</span>';

// The question's key words that the answer repeats, as stems. Numbers are
// left, since they are what is asked about. None when they make up half the
// answer: hiding them would leave nothing to choose by.
export function sharedTerms(card) {
  const answer = keywords(plainText(card.a));
  const terms = new Set(Array.from(keywords(plainText(card.q))).filter((k) => answer.has(k) && !/^\d+$/.test(k)));
  return terms.size * 2 >= answer.size ? new Set() : terms;
}

export function maskOption(html, terms) {
  if (!terms.size) return html;
  return mapWords(html, (w) => (terms.has(termOf(w)) ? BLANK : w));
}
