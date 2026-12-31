// Scény z čísel: výpočet, graf, stĺpce.
import { E, mix, mixFarba, prog } from '../anim';
import { Ciara, Kus, Platno, Text, cerstva, useHodiny } from '../prvky';
import { casti, dva } from '../typy';
import { C, MONO, PLOCHA } from '../znacka';

const { w: PW, h: PH } = PLOCHA;

/** Výpočet po riadkoch: "čo počítam | výraz". Posledný riadok je výsledok. */
export const Vypocet = ({ riadky }: { riadky: string[] }) => {
  const { f, k, farba } = useHodiny();
  const n = riadky.length;
  const rh = Math.min(140, PH / n);
  const y0 = (PH - rh * n) / 2;
  return (
    <>
      {riadky.map((r, i) => {
        const [a, b] = dva(r);
        const vysl = i === n - 1;
        const p = vysl ? prog(f, k[i], 0.6) : 0;
        return (
          <div key={i}>
            {vysl && <Kus od={k[i]} y={0} style={{ left: 0, top: y0 + rh * i, width: PW * p, height: rh - 8, background: farba }} />}
            <Kus od={k[i]} x={-24} y={0} style={{ left: 30, top: y0 + rh * i }}>
              <Text max={44} min={26} style={{ width: b ? 640 : PW - 60, height: rh - 8, color: vysl ? C.atrament : C.tlmena }}>{a}</Text>
            </Kus>
            {b && (
              <Kus od={k[i] + 6} y={18} style={{ left: 710, top: y0 + rh * i }}>
                <Text max={50} min={26} pismo={MONO} vaha={450} style={{ width: PW - 740, height: rh - 8, color: vysl ? C.atrament : cerstva(f, k[i], farba) }}>{b}</Text>
              </Kus>
            )}
            {!vysl && <Platno><Ciara od={k[i]} hrubka={2} d={`M0,${y0 + rh * (i + 1) - 4} H${PW}`} /></Platno>}
          </div>
        );
      })}
    </>
  );
};

type Krivka = { meno: string; body: [number, number][]; ciarkovane?: boolean };
/** Náčrt grafu v súradniciach 0–100. Prvá krivka je vo farbe predmetu, ostatné svetlé. */
export const Graf = ({ x, y, krivky, znacky = [] }: { x: string; y: string; krivky: Krivka[]; znacky?: { x: number; y: number; text: string }[] }) => {
  const { f, k, farba } = useHodiny();
  const G = { l: 70, t: 56, w: 1060, h: PH - 126 };
  const px = (a: number) => G.l + (a / 100) * G.w;
  const py = (b: number) => G.t + G.h - (b / 100) * G.h;
  const hladka = (b: [number, number][]) => {
    const p = b.map(([u, v]) => [px(u), py(v)]);
    if (p.length < 3) return p.map(([u, v], i) => `${i ? 'L' : 'M'}${u},${v}`).join('');
    let d = `M${p[0][0]},${p[0][1]}`;
    for (let i = 0; i < p.length - 1; i++) {
      const [a, b2, c, e] = [p[Math.max(0, i - 1)], p[i], p[i + 1], p[Math.min(p.length - 1, i + 2)]];
      d += `C${b2[0] + (c[0] - a[0]) / 6},${b2[1] + (c[1] - a[1]) / 6} ${c[0] - (e[0] - b2[0]) / 6},${c[1] - (e[1] - b2[1]) / 6} ${c[0]},${c[1]}`;
    }
    return d;
  };
  const F = (i: number) => (i === 0 ? farba : i === 1 ? C.krieda : C.tlmena);
  const nk = krivky.length;
  const spolu = nk + znacky.length;
  const lh = Math.min(120, PH / spolu);
  const ly = (PH - lh * spolu) / 2;
  return (
    <>
      <Platno>
        <Ciara od={k[0] - 14} d={`M${G.l},${G.t - 10} V${G.t + G.h} H${G.l + G.w + 14}`} farba={C.tlmena} />
        {krivky.map((c, i) => <Ciara key={i} od={k[i]} dlzka={1} farba={F(i)} hrubka={7} ciarkovana={c.ciarkovane} d={hladka(c.body)} />)}
        {znacky.map((z, i) => f >= k[nk + i] && (
          <g key={i} opacity={prog(f, k[nk + i], 0.3, E.smooth)}>
            <path d={`M${px(z.x)},${py(z.y)} V${G.t + G.h} M${px(z.x)},${py(z.y)} H${G.l}`} stroke={C.ciara} strokeWidth={3} strokeDasharray="8 10" />
            <circle cx={px(z.x)} cy={py(z.y)} r={24} fill={C.papier} />
            <text x={px(z.x)} y={py(z.y) + 10} textAnchor="middle" fontSize={28} fontWeight={650} fill={C.atrament}>{i + 1}</text>
          </g>
        ))}
      </Platno>
      <Kus od={k[0] - 14} y={0} style={{ left: 0, top: 0 }}><Text max={30} min={24} style={{ width: 700, height: 42, color: C.tlmena }}>{y}</Text></Kus>
      <Kus od={k[0] - 14} y={0} style={{ left: G.l, top: PH - 58 }}><Text max={30} min={24} style={{ width: G.w, height: 42, textAlign: 'right', color: C.tlmena }}>{x}</Text></Kus>
      {krivky.map((c, i) => (
        <Kus key={i} od={k[i] + 6} x={20} y={0} style={{ left: 1200, top: ly + lh * i }}>
          <div style={{ position: 'absolute', left: 0, top: lh / 2 - 4, width: 44, height: 7, background: c.ciarkovane ? `repeating-linear-gradient(90deg, ${F(i)} 0 12px, ${C.tabula} 12px 18px)` : F(i) }} />
          <Text max={36} min={24} vaha={650} style={{ marginLeft: 64, width: PW - 1264, height: lh - 10, color: F(i) }}>{c.meno}</Text>
        </Kus>
      ))}
      {znacky.map((z, i) => (
        <Kus key={i} od={k[nk + i] + 4} x={20} y={0} style={{ left: 1200, top: ly + lh * (nk + i) }}>
          <div style={{ position: 'absolute', left: 0, top: lh / 2 - 27, width: 44, height: 44, borderRadius: 22, background: C.papier, color: C.atrament, fontWeight: 650, fontSize: 28, lineHeight: '44px', textAlign: 'center' }}>{i + 1}</div>
          <Text max={34} min={24} style={{ marginLeft: 64, width: PW - 1264, height: lh - 10, color: C.krieda }}>{z.text}</Text>
        </Kus>
      ))}
    </>
  );
};

const cislo = (s: string) => parseFloat(s.replace(/[\s\u00a0]/g, '').replace(',', '.'));
/** Vodorovné stĺpce: "názov | hodnota | poznámka". */
export const Stlpce = ({ hodnoty, jednotka = '' }: { hodnoty: string[]; jednotka?: string }) => {
  const { f, k, farba } = useHodiny();
  const d = hodnoty.map(casti);
  const max = Math.max(...d.map((r) => cislo(r[1])));
  const n = d.length;
  const rh = Math.min(150, PH / n);
  const y0 = (PH - rh * n) / 2;
  const bw = 860;
  return (
    <>
      {d.map(([a, v, p], i) => {
        const w = Math.max(6, (cislo(v) / max) * bw);
        return (
          <div key={i}>
            <Kus od={k[i]} x={-20} y={0} style={{ left: 0, top: y0 + rh * i }}>
              <Text max={44} min={26} vaha={650} style={{ width: 440, height: rh - 14, color: C.krieda }}>{a}</Text>
            </Kus>
            <Kus od={k[i]} y={0} style={{ left: 470, top: y0 + rh * i + 14, width: w, height: rh - 42, background: mixFarba(farba, C.ciara, i === 0 ? 0 : 0.25), transformOrigin: '0 0', transform: `scaleX(${mix(0, 1, prog(f, k[i], 0.8))})` }} />
            <Kus od={k[i] + 10} x={-16} y={0} style={{ left: 470 + w + 22, top: y0 + rh * i }}>
              <Text max={42} min={24} style={{ width: PW - 470 - w - 22, height: rh - 14, color: C.krieda }}>
                <span style={{ fontWeight: 650, whiteSpace: 'nowrap' }}>{v}{jednotka && ` ${jednotka}`}</span>{p ? ` ${p}` : ''}
              </Text>
            </Kus>
          </div>
        );
      })}
    </>
  );
};
