// Scény zo vzťahov: postup, správy, strom, časová os, vzťahy, dej.
import type { CSSProperties } from 'react';
import { E, mix, mixFarba, prog } from '../anim';
import { FPS } from '../casovanie';
import { Ciara, Kus, Platno, Text, cerstva, useHodiny } from '../prvky';
import { casti, dva } from '../typy';
import { C, PLOCHA } from '../znacka';

const { w: PW, h: PH } = PLOCHA;
const stred = { textAlign: 'center' } as const;
const hore = { alignItems: 'start' } as CSSProperties;

const Uzol = ({ i, x, y, w, h, a, b, od, max = 46 }: { i?: number; x: number; y: number; w: number; h: number; a: string; b?: string; od: number; max?: number }) => {
  const { f, farba } = useHodiny();
  const okraj = mixFarba(farba, C.ciara, prog(f, od + 0.6 * FPS, 0.7, E.smooth));
  return (
    <Kus od={od} y={20} style={{ left: x, top: y, width: w, height: h, background: C.tabula2, border: `3px solid ${okraj}`, boxSizing: 'border-box' }}>
      {i !== undefined && <div style={{ position: 'absolute', left: -3, top: -3, width: 46, height: 46, background: farba, color: C.atrament, fontWeight: 650, fontSize: 28, lineHeight: '46px', textAlign: 'center' }}>{i}</div>}
      <Text max={max} min={24} vaha={650} style={{ position: 'absolute', left: 14, top: i !== undefined ? 40 : 6, width: w - 34, height: (b ? h * 0.4 : h - (i !== undefined ? 34 : 0)) - 18, ...stred, color: cerstva(f, od, farba) }}>{a}</Text>
      {b && <Text max={40} min={24} style={{ position: 'absolute', left: 14, top: h * 0.4 + (i !== undefined ? 28 : 0), width: w - 34, height: h * 0.6 - (i !== undefined ? 42 : 16), ...stred, color: C.krieda }}>{b}</Text>}
    </Kus>
  );
};

/** Postup zľava doprava (od šiestich krokov v dvoch radoch), prípadne kolobeh. */
export const Tok = ({ kroky, cyklus }: { kroky: string[]; cyklus?: boolean }) => {
  const { f, k, farba } = useHodiny();
  const n = kroky.length;
  const d = kroky.map(dva);
  const rady = n > 5 ? 2 : 1;
  const vRade = Math.ceil(n / rady);
  const med = 70;
  const w = (PW - med * (vRade - 1)) / vRade;
  const maPopis = d.some(([, b]) => b);
  const h = rady === 2 ? 270 : maPopis ? (cyklus ? 380 : 420) : 220;
  const y0 = rady === 2 ? 20 : (PH - h) / 2 - (cyklus ? 40 : 0);
  const poz = d.map((_, i) => ({ x: (i % vRade) * (w + med), y: y0 + Math.floor(i / vRade) * (h + 60) }));
  // značka putuje po krokoch
  let ti = 0;
  k.forEach((c, i) => { if (f >= c) ti = i; });
  return (
    <>
      <Platno>
        {poz.slice(1).map((p, i) => {
          const z = poz[i];
          return p.y === z.y
            ? <Ciara key={i} od={k[i + 1] - 8} dlzka={0.4} hrubka={5} farba={C.tlmena} d={`M${z.x + w + 10},${z.y + h / 2} H${p.x - 12}`} sipka={[p.x - 12, p.y + h / 2, 0]} />
            : <Ciara key={i} od={k[i + 1] - 8} dlzka={0.5} hrubka={5} farba={C.tlmena} d={`M${z.x + w / 2},${z.y + h + 6} V${z.y + h + 30} H${p.x + w / 2} V${p.y - 8}`} sipka={[p.x + w / 2, p.y - 8, 90]} />;
        })}
        {cyklus && rady === 1 && <Ciara od={k[n - 1] + 14} dlzka={0.9} hrubka={5} farba={farba} d={`M${poz[n - 1].x + w / 2},${y0 + h + 8} V${y0 + h + 80} H${w / 2} V${y0 + h + 14}`} sipka={[w / 2, y0 + h + 14, -90]} />}
        {cyklus && rady === 2 && <Ciara od={k[n - 1] + 14} dlzka={0.9} hrubka={5} farba={farba} d={`M${poz[n - 1].x + w / 2 + 60},${poz[n - 1].y - 6} V${y0 + h + 14} H${w / 2 - 60} V${y0 + h + 10}`} sipka={[w / 2 - 60, y0 + h + 10, -90]} />}
      </Platno>
      {d.map(([a, b], i) => <Uzol key={i} i={i + 1} x={poz[i].x} y={poz[i].y} w={w} h={h} a={a} b={b} od={k[i]} />)}
      {f >= k[0] && <div style={{ position: 'absolute', left: 0, top: 0, width: w, height: 8, background: farba, transform: `translate(${mix(ti ? poz[ti - 1].x : poz[0].x, poz[ti].x, prog(f, k[ti], 0.5, E.rest))}px, ${poz[ti].y + h - 8}px)`, opacity: poz[Math.max(0, ti - 1)].y === poz[ti].y ? 1 : prog(f, k[ti], 0.4, E.smooth) }} />}
    </>
  );
};

/** Kto komu čo posiela. "Klient > Server | Discover | vysvetlenie" */
export const Spravy = ({ ucastnici, spravy }: { ucastnici: string[]; spravy: string[] }) => {
  const { f, k, farba } = useHodiny();
  const n = ucastnici.length;
  const uw = n > 2 ? 380 : 420;
  const x = ucastnici.map((_, i) => (n === 1 ? PW / 2 : uw / 2 + (i * (PW - uw)) / (n - 1)));
  const hh = 92;
  const rh = Math.min(150, (PH - hh - 10) / spravy.length);
  return (
    <>
      <Platno>
        {x.map((c, i) => <Ciara key={i} od={k[0] - 14} dlzka={0.8} hrubka={3} d={`M${c},${hh} V${PH}`} />)}
        {spravy.map((s, i) => {
          const [kto] = casti(s);
          const [a, b] = kto.split('>').map((u) => x[ucastnici.indexOf(u.trim())]);
          const y = hh + 10 + rh * (i + 1) - 14;
          const sm = b > a ? 1 : -1;
          const p = prog(f, k[i], 0.7, E.rest);
          const ciel = mixFarba(farba, C.tlmena, prog(f, k[i] + 0.9 * FPS, 0.6, E.smooth));
          return (
            <g key={i}>
              <Ciara od={k[i]} dlzka={0.7} farba={ciel} hrubka={5} d={`M${a + 8 * sm},${y} H${b - 10 * sm}`} sipka={[b - 10 * sm, y, sm > 0 ? 0 : 180]} />
              {f >= k[i] && p < 1 && <rect x={mix(a, b, p) - 13} y={y - 13} width={26} height={26} fill={farba} />}
            </g>
          );
        })}
      </Platno>
      {ucastnici.map((u, i) => (
        <div key={i} style={{ position: 'absolute', left: x[i] - uw / 2, top: 0, width: uw, height: hh, background: C.papier }}>
          <Text max={46} min={26} vaha={650} style={{ width: uw - 20, height: hh, margin: '0 10px', ...stred, color: C.atrament }}>{u}</Text>
        </div>
      ))}
      {spravy.map((s, i) => {
        const [kto, a, b] = casti(s);
        const [p, q] = kto.split('>').map((u) => x[ucastnici.indexOf(u.trim())]);
        const l = Math.min(p, q) + 24;
        return (
          <Kus key={i} od={k[i] + 4} y={14} style={{ left: l, top: hh + 10 + rh * i }}>
            <Text max={46} min={25} style={{ width: Math.abs(p - q) - 48, height: rh - 26, ...stred, alignItems: 'end', color: C.krieda } as CSSProperties}>
              <span style={{ fontWeight: 650, color: cerstva(f, k[i], farba) }}>{a}</span>{b ? ` – ${b}` : ''}
            </Text>
          </Kus>
        );
      })}
    </>
  );
};

/** Delenie: koreň hore, vetvy pod ním. "Vetva | list; list; list" */
export const Strom = ({ koren, vetvy }: { koren: string; vetvy: string[] }) => {
  const { f, k, farba } = useHodiny();
  const n = vetvy.length;
  const med = 28;
  const w = (PW - med * (n - 1)) / n;
  const kw = 760;
  const vy = 178;
  return (
    <>
      <Platno>
        {vetvy.map((_, i) => {
          const c = i * (w + med) + w / 2;
          return <Ciara key={i} od={k[i + 1] - 8} dlzka={0.5} d={`M${PW / 2},100 V138 H${c} V${vy}`} farba={C.tlmena} />;
        })}
      </Platno>
      <Kus od={k[0]} y={-20} style={{ left: PW / 2 - kw / 2, top: 0, width: kw, height: 100, background: C.papier }}>
        <Text max={46} min={28} vaha={650} style={{ width: kw - 40, height: 100, margin: '0 20px', ...stred, color: C.atrament }}>{koren}</Text>
      </Kus>
      {vetvy.map((v, i) => {
        const [a, b] = dva(v);
        const listy = b ? b.split(';').map((s) => s.trim()) : [];
        const lh = Math.min(112, (PH - vy - 112) / Math.max(1, listy.length));
        return (
          <div key={i}>
            <Kus od={k[i + 1]} y={-16} style={{ left: i * (w + med), top: vy, width: w, height: 96, background: C.tabula2, borderBottom: `5px solid ${farba}`, boxSizing: 'border-box' }}>
              <Text max={44} min={24} vaha={650} style={{ width: w - 24, height: 91, margin: '0 12px', ...stred, color: cerstva(f, k[i + 1], farba) }}>{a}</Text>
            </Kus>
            {listy.map((t, j) => (
              <Kus key={j} od={k[i + 1] + 7 + j * 6} y={16} style={{ left: i * (w + med), top: vy + 108 + j * lh }}>
                <Text max={38} min={24} style={{ width: w - 16, height: lh - 8, margin: '0 8px', ...stred, color: C.krieda }}>{t}</Text>
              </Kus>
            ))}
          </div>
        );
      })}
    </>
  );
};

/** Časová os; udalosti striedavo nad ňou a pod ňou. "rok | udalosť" */
export const Os = ({ body }: { body: string[] }) => {
  const { f, k, farba } = useHodiny();
  const n = body.length;
  const krok = PW / n;
  const y = PH / 2;
  const w = Math.min(560, krok * (n > 2 ? 1.72 : 0.94));
  let i0 = 0;
  k.forEach((c, i) => { if (f >= c) i0 = i; });
  const x = (i: number) => krok * (i + 0.5);
  const kon = f < k[0] ? 0 : mix(i0 ? x(i0 - 1) : 0, x(i0), prog(f, k[i0], 0.6, E.rest));
  return (
    <>
      <Platno>
        <Ciara od={k[0] - 14} dlzka={0.8} d={`M0,${y} H${PW}`} hrubka={4} />
        <path d={`M0,${y} H${kon}`} stroke={farba} strokeWidth={8} />
        {body.map((_, i) => f >= k[i] && (
          <g key={i}>
            <path d={`M${x(i)},${y} v${(i % 2 ? 1 : -1) * 46 * prog(f, k[i] + 6, 0.4)}`} stroke={C.tlmena} strokeWidth={3} />
            <rect x={x(i) - 13} y={y - 13} width={26} height={26} fill={farba} transform={`rotate(45 ${x(i)} ${y})`} opacity={prog(f, k[i] + 4, 0.3, E.smooth)} />
          </g>
        ))}
      </Platno>
      {body.map((b, i) => {
        const [a, t] = dva(b);
        const dole = i % 2 === 1;
        const l = Math.max(0, Math.min(PW - w, x(i) - w / 2));
        return (
          <Kus key={i} od={k[i] + 8} y={dole ? 20 : -20} style={{ left: l, top: dole ? y + 54 : 10, width: w, height: y - 64 }}>
            <Text max={40} min={25} style={{ width: w - 20, height: y - 66, margin: '0 10px', ...stred, alignItems: dole ? 'start' : 'end', color: C.krieda } as CSSProperties}>
              <div style={{ fontSize: '1.25em', fontWeight: 650, color: cerstva(f, k[i], farba) }}>{a}</div>{t}
            </Text>
          </Kus>
        );
      })}
    </>
  );
};

/** Postavy alebo prvky a vzťahy medzi nimi. uzly: "Meno | rola", hrany: "A > B | vzťah" */
export const Vztahy = ({ uzly, hrany }: { uzly: string[]; hrany: string[] }) => {
  const { f, k, farba } = useHodiny();
  const d = uzly.map(dva);
  const n = d.length;
  const w = 420, h = 150;
  const S: Record<number, [number, number][]> = {
    2: [[0.5, 1.5], [3.5, 1.5]],
    3: [[2, 0], [0, 3], [4, 3]],
    4: [[0, 0], [4, 0], [0, 3], [4, 3]],
    5: [[2, 1.5], [0, 0], [4, 0], [0, 3], [4, 3]],
  };
  const poz = S[n].map(([a, b]) => ({ x: (a / 4) * (PW - w), y: (b / 3) * (PH - h) }));
  const hr = hrany.map((r) => {
    const [kto, t] = dva(r);
    const [a, b] = kto.split('>').map((u) => d.findIndex(([m]) => m === u.trim()));
    return { a, b, t };
  });
  // dve uhlopriečky sa krížia v strede, ich popisy preto patria bližšie k začiatku šípky
  const uhl = ({ a, b }: { a: number; b: number }) => n === 4 && a + b === 3;
  const kriz = hr.some((x) => uhl(x) && x.a * x.b === 0) && hr.some((x) => uhl(x) && x.a * x.b !== 0);
  const okraj = (a: number, b: number, od: number): [number, number] => {
    const cx = poz[a].x + w / 2, cy = poz[a].y + h / 2;
    const dx = poz[b].x + w / 2 - cx, dy = poz[b].y + h / 2 - cy;
    const s = Math.min((w / 2 + od) / Math.abs(dx || 1e-6), (h / 2 + od) / Math.abs(dy || 1e-6));
    return [cx + dx * s, cy + dy * s];
  };
  return (
    <>
      <Platno>
        {hr.map(({ a, b }, i) => {
          if (a < 0 || b < 0) return null;
          const [x1, y1] = okraj(a, b, 6), [x2, y2] = okraj(b, a, 12);
          return <Ciara key={i} od={k[i + 1]} dlzka={0.6} hrubka={5} farba={mixFarba(farba, C.tlmena, prog(f, k[i + 1] + FPS, 0.7, E.smooth))} d={`M${x1},${y1} L${x2},${y2}`} sipka={[x2, y2, (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI]} />;
        })}
      </Platno>
      {d.map(([a, b], i) => <Uzol key={i} x={poz[i].x} y={poz[i].y} w={w} h={h} a={a} b={b} od={k[0] + i * 6} max={40} />)}
      {hr.map(({ a, b, t }, i) => {
        if (a < 0 || b < 0) return null;
        const [x1, y1] = okraj(a, b, 6), [x2, y2] = okraj(b, a, 12);
        const kde = kriz && uhl({ a, b }) ? 0.27 : 0.5;
        const lw = Math.abs(y1 - y2) < 60 ? Math.min(440, Math.abs(x1 - x2) - 60) : 330;
        const ly = Math.abs(y1 - y2) < 60 ? (y1 + y2) / 2 - 62 : y1 + (y2 - y1) * kde;
        return (
          <Kus key={i} od={k[i + 1] + 8} y={0} style={{ left: x1 + (x2 - x1) * kde - lw / 2, top: ly - 42 }}>
            <Text max={34} min={24} riadkovanie={1.12} style={{ width: lw, height: 84, ...stred, color: C.krieda }}>
              <span style={{ background: C.tabula, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone', padding: '2px 8px' }}>{t}</span>
            </Text>
          </Kus>
        );
      })}
    </>
  );
};

/** Oblúk deja: expozícia, kolízia, kríza, peripetia, katastrofa (alebo len jeho časť). */
export const Dej = ({ body }: { body: string[] }) => {
  const { f, k, farba } = useHodiny();
  const n = body.length;
  const w = PW / n;
  const vyska = (t: number) => Math.sin(Math.PI * Math.min(1, t * 0.92 + 0.04)) ** 1.3;
  const vrch = 250, dno = 330;
  const pt = (t: number): [number, number] => [t * PW, dno - vyska(t) * vrch];
  let i0 = 0;
  k.forEach((c, i) => { if (f >= c) i0 = i; });
  const kon = f < k[0] ? 0 : mix(i0 ? (i0 - 0.5) / n : 0, i0 === n - 1 ? 1 : (i0 + 0.5) / n, prog(f, k[i0], 0.8, E.rest));
  const cesta = (do_: number) => Array.from({ length: 61 }, (_, i) => pt((i / 60) * do_)).map(([a, b], i) => `${i ? 'L' : 'M'}${a.toFixed(1)},${b.toFixed(1)}`).join('');
  return (
    <>
      <Platno>
        <path d={cesta(1)} fill="none" stroke={C.ciara} strokeWidth={4} opacity={prog(f, k[0] - 14, 0.4, E.smooth)} />
        {kon > 0 && <path d={cesta(kon)} fill="none" stroke={farba} strokeWidth={8} strokeLinejoin="round" />}
        {body.map((_, i) => {
          if (f < k[i]) return null;
          const [a, b] = pt((i + 0.5) / n);
          return <g key={i} opacity={prog(f, k[i] + 8, 0.3, E.smooth)}><path d={`M${a},${b + 18} V${dno + 24}`} stroke={C.ciara} strokeWidth={3} /><rect x={a - 13} y={b - 13} width={26} height={26} fill={C.papier} transform={`rotate(45 ${a} ${b})`} /></g>;
        })}
      </Platno>
      {body.map((r, i) => {
        const [a, b] = dva(r);
        return (
          <Kus key={i} od={k[i] + 6} style={{ left: i * w, top: dno + 34 }}>
            <Text max={40} min={24} vaha={650} style={{ width: w - 24, height: 56, margin: '0 12px', ...stred, color: cerstva(f, k[i], farba) }}>{a}</Text>
            <Text max={38} min={24} style={{ width: w - 24, height: 210, margin: '4px 12px 0', ...stred, ...hore, color: C.krieda }}>{b}</Text>
          </Kus>
        );
      })}
    </>
  );
};
