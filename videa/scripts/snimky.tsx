import { renderToStaticMarkup } from 'react-dom/server';
import { naplanuj } from '../src/casovanie';
import { Obraz } from '../src/Film';
import type { Tema } from '../src/typy';

/**
 * Čísla snímok, na ktorých sa obraz líši od predošlej. Obraz je čistá funkcia snímky,
 * takže stačí porovnať vygenerované HTML; snímky počas čítania sa potom nekreslia dvakrát.
 */
export function zmeny(t: Tema): number[] {
  const von: number[] = [];
  let pred = '';
  for (let f = 0, n = naplanuj(t).spolu; f < n; f++) {
    const html = renderToStaticMarkup(<Obraz tema={t} f={f} />);
    if (html !== pred) von.push(f);
    pred = html;
  }
  return von;
}
