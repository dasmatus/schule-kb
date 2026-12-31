// Pohyb celej série na jednom mieste. Krivky sú z cinetic (MIT, github.com/Leonxlnx/cinetic).
import { Easing, interpolate } from 'remotion';
import { FPS } from './casovanie';

export const E = {
  out: Easing.bezier(0.16, 1, 0.3, 1), // príchody
  exit: Easing.bezier(0.55, 0.055, 0.675, 0.19), // odchody
  smooth: Easing.bezier(0.65, 0, 0.35, 1), // prelínanie, kreslenie čiar
  rest: Easing.bezier(0.45, 0, 0.1, 1), // presuny, ktoré končia v pokoji
};

/** Priebeh 0..1 od snímky `od`, dĺžka v sekundách. Mimo rozsahu sa nikdy nepredlžuje. */
export const prog = (f: number, od: number, sekundy: number, ease = E.out) =>
  interpolate(f, [od, od + Math.max(1, sekundy * FPS)], [0, 1], {
    easing: ease, extrapolateLeft: 'clamp', extrapolateRight: 'clamp',
  });

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
/** Zvislý pohyb textu sa skončí skôr, než by poskakoval po jednom pixeli. */
export const dojazd = (p: number) => Math.min(1, p / 0.94);

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
export const mixFarba = (a: string, b: string, t: number) => {
  const [x, y] = [hex(a), hex(b)];
  return `rgb(${x.map((v, i) => Math.round(mix(v, y[i], t))).join(',')})`;
};
