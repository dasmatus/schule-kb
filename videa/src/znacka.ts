// Farby, písmo a rozmery. Nikde inde sa farba nepíše.
// Svet série: školská tabuľa (tmavozelená) a papierový lístok, ktorý si maturant ťahá.
// Zvýrazňovacia farba znamená vždy to isté: „toto povedz pri odpovedi“. Každý predmet má svoju.
export const W = 1920;
export const H = 1080;

export const C = {
  tabula: '#12241E',
  tabula2: '#1C352C',
  ciara: '#3F6256',
  krieda: '#EDF4F0',
  tlmena: '#A9BDB4',
  papier: '#F3F8F5',
  atrament: '#11201B',
  linajka: '#CBD9D2',
};

export type Predmet = 'L' | 'J' | 'E' | 'T' | 'A' | 'I' | 'M' | 'C' | 'N' | 'H' | 'R' | 'K' | 'P' | 'D' | 'O' | 'F' | 'B' | 'S' | 'G';
/** Predmety príbuzné maturitnému okruhu majú jeho farbu. */
export const PREDMET: Record<Predmet, { nazov: string; farba: string }> = {
  L: { nazov: 'Literatúra', farba: '#F2606A' },
  J: { nazov: 'Slovenský jazyk', farba: '#6BB6F5' },
  E: { nazov: 'Ekonomika', farba: '#E9CC45' },
  T: { nazov: 'TČOZ', farba: '#58D08F' },
  A: { nazov: 'English', farba: '#3FC8C8' },
  // mimo maturitných tém: hodiny a prijímačky
  I: { nazov: 'FIIT – informatika', farba: '#A3D65C' },
  M: { nazov: 'FIIT – matematika', farba: '#A3D65C' },
  C: { nazov: 'CCNA2 SRWE', farba: '#58D08F' },
  N: { nazov: 'CCNA3 ENSA', farba: '#58D08F' },
  H: { nazov: 'Hardvér a IT', farba: '#58D08F' },
  R: { nazov: 'Elektrotechnické merania', farba: '#58D08F' },
  K: { nazov: 'Aplikovaná ekonomika', farba: '#E9CC45' },
  P: { nazov: 'Matematika', farba: '#F08FB8' },
  D: { nazov: 'Nemecký jazyk', farba: '#E6D3A0' },
  O: { nazov: 'Občianska náuka', farba: '#B5C7F2' },
  F: { nazov: 'Fyzika', farba: '#9ADBE8' },
  B: { nazov: 'Literatúra – hodiny', farba: '#F2606A' },
  S: { nazov: 'Slovenčina – hodiny', farba: '#6BB6F5' },
  G: { nazov: 'English lessons', farba: '#3FC8C8' },
};
export const poAnglicky = (p: Predmet) => p === 'A' || p === 'G';

export const PISMO = '"Atkinson Hyperlegible Next Variable", sans-serif';
export const MONO = '"Atkinson Hyperlegible Mono Variable", monospace';
export const REZY = [
  `400 16px "Atkinson Hyperlegible Next Variable"`,
  `650 16px "Atkinson Hyperlegible Next Variable"`,
  `450 16px "Atkinson Hyperlegible Mono Variable"`,
];

/** Plocha pre obsah scény (pod nadpisom, nad vetou, ktorá ide na lístok). */
export const PLOCHA = { x: 96, y: 236, w: 1728, h: 640 };
