// Zvuk z kódu: mäkké klávesy a bas pod obrazom, tichý tón pri každom novom prvku.
// Časy berie z toho istého plánu ako obraz, preto sa nemôžu rozísť.
import { DOBA, FPS, naplanuj } from '../src/casovanie';
import type { Tema } from '../src/typy';
import type { Predmet } from '../src/znacka';

const SR = 48000;
const hz = (m: number) => 440 * 2 ** ((m - 69) / 12);
// tónina podľa predmetu, postup akordov podľa čísla témy
const TONINA: Record<Predmet, number> = { L: 57, J: 60, E: 55, T: 62, A: 58, I: 61, M: 56, C: 62, N: 57, H: 60, R: 55, K: 55, P: 59, D: 58, O: 57, F: 60, B: 57, S: 60, G: 58 };
const POSTUPY = [[0, 9, 5, 7], [0, 7, 9, 5], [0, 5, 9, 7], [9, 5, 0, 7]];
const DUR = [0, 4, 7, 11, 14], MOL = [0, 3, 7, 10, 14];
const PENTA = [0, 2, 4, 7, 9];

export function zvuk(t: Tema): Uint8Array {
  const plan = naplanuj(t);
  const n = Math.round((plan.spolu / FPS) * SR);
  const L = new Float32Array(n), R = new Float32Array(n);
  const doba = DOBA / FPS;
  const cas = (f: number) => f / FPS;
  const pridaj = (od: number, dlzka: number, hlas: number, pan: number, fn: (t: number) => number) => {
    const a = Math.round(od * SR), m = Math.min(n - a, Math.round(dlzka * SR));
    const l = hlas * Math.cos(((pan + 1) * Math.PI) / 4), r = hlas * Math.sin(((pan + 1) * Math.PI) / 4);
    for (let i = 0; i < m; i++) { const v = fn(i / SR); L[a + i] += v * l; R[a + i] += v * r; }
  };
  const klaves = (od: number, m: number, hlas: number, tau: number, pan = 0) => {
    const w = 2 * Math.PI * hz(m);
    pridaj(od, tau * 5, hlas, pan, (x) => Math.sin(w * x + Math.sin(w * x) * 0.9 * Math.exp(-x / 0.22)) * Math.exp(-x / tau) * Math.min(1, x / 0.006));
  };
  const tonika = TONINA[t.predmet];
  const cislo = Number(t.kod.slice(1));
  const postup = POSTUPY[cislo % POSTUPY.length];
  const takt = 4 * doba;
  const koniec = cas(plan.zaver.k[plan.zaver.k.length - 1]);
  for (let b = 0; b * takt < koniec; b++) {
    const st = postup[b % 4];
    const akord = (st === 9 ? MOL : DUR).map((x) => tonika + st + x - (st > 6 ? 12 : 0));
    const sila = b * takt < cas(plan.prvy) ? 0.05 : 0.036;
    akord.forEach((m, i) => klaves(b * takt + i * 0.018, m, sila, 1.5, (i - 2) * 0.22));
    akord.slice(0, 3).forEach((m, i) => klaves(b * takt + 2.5 * doba + i * 0.018, m + 12, sila * 0.4, 0.8, (1 - i) * 0.4));
    const w = 2 * Math.PI * hz(akord[0] - 12);
    pridaj(b * takt, takt * 0.95, 0.075, 0, (x) => (Math.sin(w * x) + 0.2 * Math.sin(2 * w * x)) * Math.min(1, x / 0.02) * Math.min(1, (takt * 0.95 - x) / 0.2));
  }
  // otočenie lístka: krátky šum papiera a akord
  let sem = 7 + cislo, nizky = 0;
  pridaj(cas(plan.otoc) - 0.14, 0.32, 0.09, 0, (x) => {
    sem = (sem * 16807) % 2147483647;
    nizky += 0.35 * (sem / 1073741823 - 1 - nizky);
    return nizky * Math.sin(Math.min(1, x / 0.32) * Math.PI) ** 2;
  });
  [0, 7, 12, 16].forEach((x, i) => klaves(cas(plan.otoc) + i * 0.02, tonika + 12 + x, 0.05, 1.1));
  // každý nový prvok o stupeň vyššie, bod na lístok je kvinta
  plan.sceny.forEach((s) => {
    s.k.forEach((k, i) => klaves(cas(k) + 0.03, tonika + 24 + PENTA[i % 5] + 12 * Math.floor(i / 5), 0.032, 0.28, ((i % 3) - 1) * 0.3));
    klaves(cas(s.bod), tonika + 19, 0.05, 0.7, -0.15);
    klaves(cas(s.bod) + 0.09, tonika + 26, 0.045, 0.9, 0.15);
    klaves(cas(s.let) + 0.42, tonika + 36, 0.02, 0.18, -0.5);
  });
  for (let j = 0; j < 4; j++) klaves(cas(plan.otazka.odpoved) - (4 - j) * doba, tonika + 24, 0.03, 0.12);
  [12, 16, 19, 24].forEach((x, i) => klaves(cas(plan.otazka.odpoved) + i * 0.03, tonika + x, 0.045, 1.2));
  plan.zaver.k.forEach((k, i) => klaves(cas(k), tonika + 12 + [0, 4, 7, 12, 16, 19, 24][i % 7], 0.05, 0.8));
  [0, 7, 12, 16, 19, 24].forEach((x, i) => klaves(koniec + doba + i * 0.03, tonika + x, 0.06, 2));

  const pcm = new Int16Array(n * 2);
  const chvost = 0.8 * SR;
  for (let i = 0; i < n; i++) {
    const g = Math.min(1, (n - i) / chvost);
    pcm[2 * i] = Math.tanh(L[i] * 1.6) * g * 30000;
    pcm[2 * i + 1] = Math.tanh(R[i] * 1.6) * g * 30000;
  }
  const h = new DataView(new ArrayBuffer(44));
  const pis = (o: number, s: string) => [...s].forEach((c, i) => h.setUint8(o + i, c.charCodeAt(0)));
  pis(0, 'RIFF'); h.setUint32(4, 36 + pcm.byteLength, true); pis(8, 'WAVEfmt '); h.setUint32(16, 16, true);
  h.setUint16(20, 1, true); h.setUint16(22, 2, true); h.setUint32(24, SR, true); h.setUint32(28, SR * 4, true);
  h.setUint16(32, 4, true); h.setUint16(34, 16, true); pis(36, 'data'); h.setUint32(40, pcm.byteLength, true);
  const von = new Uint8Array(44 + pcm.byteLength);
  von.set(new Uint8Array(h.buffer)); von.set(new Uint8Array(pcm.buffer), 44);
  return von;
}
