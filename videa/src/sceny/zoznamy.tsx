// Scény zo slov: pojmy, porovnanie, vrstvy, citát, veta, kód.
import type { CSSProperties } from 'react';
import { E, mix, mixFarba, prog } from '../anim';
import { FPS } from '../casovanie';
import { Ciara, Kus, Platno, Text, cerstva, useHodiny } from '../prvky';
import { casti, dva } from '../typy';
import { C, MONO, PLOCHA } from '../znacka';

const { w: PW, h: PH } = PLOCHA;

/** Pojem vľavo, vysvetlenie vpravo, medzi nimi sa kreslí linajka. */
export const Pojmy = ({ polozky }: { polozky: string[] }) => {
  const { f, k, farba } = useHodiny();
  const n = polozky.length;
  const rh = Math.min(190, PH / n);
  const y0 = (PH - rh * n) / 2;
  return (
    <>
      <Platno>
        {polozky.slice(1).map((_, i) => <Ciara key={i} od={k[i + 1]} d={`M0,${y0 + rh * (i + 1)} H${PW}`} hrubka={2} />)}
      </Platno>
      {polozky.map((r, i) => {
        const [a, b] = dva(r);
        return (
          <div key={i}>
            <Kus od={k[i]} x={-30} y={0} style={{ left: 0, top: y0 + rh * i }}>
              <Text max={58} min={30} vaha={650} style={{ width: b ? 560 : PW, height: rh, color: cerstva(f, k[i], farba) }}>{a}</Text>
            </Kus>
            {b && (
              <Kus od={k[i] + 6} y={18} style={{ left: 610, top: y0 + rh * i }}>
                <Text max={50} min={28} riadkovanie={1.2} style={{ width: PW - 610, height: rh, color: C.krieda }}>{b}</Text>
              </Kus>
            )}
          </div>
        );
      })}
    </>
  );
};

/** 2–4 stĺpce. Ak má riadok o jednu časť viac ako stĺpce, prvá je kritérium. */
export const Porovnaj = ({ stlpce, riadky }: { stlpce: string[]; riadky: string[] }) => {
  const { f, k, farba } = useHodiny();
  const bunky = riadky.map(casti);
  const kriterium = bunky.some((b) => b.length > stlpce.length);
  const kw = kriterium ? (stlpce.length > 3 ? 250 : 330) : 0;
  const cw = (PW - kw) / stlpce.length;
  const hh = 96;
  const rh = Math.min(150, (PH - hh - 14) / riadky.length);
  const y0 = (PH - hh - 14 - rh * riadky.length) / 2;
  return (
    <>
      {stlpce.map((s, i) => (
        <Kus key={i} od={k[0] + i * 4} y={-20} style={{ left: kw + cw * i, top: y0, width: cw - 16, height: hh, background: C.tabula2, borderTop: `5px solid ${farba}` }}>
          <Text max={48} min={26} vaha={650} style={{ width: cw - 48, height: hh - 5, margin: '0 16px', textAlign: 'center', color: C.krieda }}>{s}</Text>
        </Kus>
      ))}
      <Platno>
        {riadky.map((_, i) => <Ciara key={i} od={k[i + 1]} d={`M0,${y0 + hh + 14 + rh * (i + 1)} H${PW - 16}`} hrubka={2} />)}
      </Platno>
      {bunky.map((b, i) => {
        const top = y0 + hh + 14 + rh * i;
        const hodnoty = kriterium && b.length > stlpce.length ? b.slice(1) : b;
        return (
          <div key={i}>
            {kriterium && b.length > stlpce.length && (
              <Kus od={k[i + 1]} x={-24} y={0} style={{ left: 0, top }}>
                <Text max={40} min={24} vaha={650} style={{ width: kw - 24, height: rh, color: C.tlmena }}>{b[0]}</Text>
              </Kus>
            )}
            {hodnoty.map((t, j) => (
              <Kus key={j} od={k[i + 1] + 3 + j * 5} y={16} style={{ left: kw + cw * j + 16, top }}>
                <Text max={stlpce.length > 2 ? 42 : 48} min={24} style={{ width: cw - 48, height: rh, textAlign: 'center', color: cerstva(f, k[i + 1], farba) }}>{t}</Text>
              </Kus>
            ))}
          </div>
        );
      })}
    </>
  );
};

/** Vrstvy na seba: prvá v zozname je navrchu, stavia sa zdola. */
export const Vrstvy = ({ vrstvy }: { vrstvy: string[] }) => {
  const { f, k, farba } = useHodiny();
  const n = vrstvy.length;
  const rh = Math.min(150, PH / n);
  const y0 = (PH - rh * n) / 2;
  return (
    <>
      {vrstvy.map((r, i) => {
        const [a, b] = dva(r);
        const od = k[n - 1 - i];
        if (f < od) return null;
        const p = prog(f, od, 0.5);
        return (
          <div key={i} style={{ position: 'absolute', left: 0, top: y0 + rh * i, width: PW, height: rh - 10, background: C.tabula2, opacity: prog(f, od, 0.25, E.smooth), transform: `translateY(${mix(-46, 0, Math.min(1, p / 0.94))}px)` }}>
            <div style={{ position: 'absolute', left: 0, top: 0, width: 10, height: '100%', background: mixFarba(farba, C.ciara, prog(f, od + 0.6 * FPS, 0.7, E.smooth)) }} />
            <Text max={50} min={26} vaha={650} style={{ position: 'absolute', left: 40, top: 0, width: 560, height: rh - 10, color: cerstva(f, od, farba) }}>{a}</Text>
            <Text max={44} min={24} style={{ position: 'absolute', left: 630, top: 0, width: PW - 660, height: rh - 10, color: C.krieda }}>{b}</Text>
          </div>
        );
      })}
    </>
  );
};

/** Ukážka textu; zvýraznené slová sa podčiarknu, keď príde na význam. */
export const Citat = ({ text, autor, zvyrazni = [], vyznam }: { text: string; autor: string; zvyrazni?: string[]; vyznam: string }) => {
  const { f, k, farba } = useHodiny();
  const p = prog(f, k[2], 0.6, E.smooth);
  const re = zvyrazni.length ? new RegExp(`(${zvyrazni.map((z) => z.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g') : null;
  const kusy = (r: string) => (re ? r.split(re) : [r]).map((c, i) => zvyrazni.includes(c)
    ? <span key={i} style={{ color: mixFarba(C.krieda, farba, p), backgroundImage: `linear-gradient(${farba},${farba})`, backgroundRepeat: 'no-repeat', backgroundPosition: '0 96%', backgroundSize: `${p * 100}% 4px` }}>{c}</span>
    : <span key={i}>{c}</span>);
  return (
    <>
      <Kus od={k[0]} x={-20} y={0} style={{ left: 0, top: 10, width: 8, height: 340, background: C.ciara }} />
      <Kus od={k[0]} y={20} style={{ left: 60, top: 10 }}>
        <Text max={60} min={32} riadkovanie={1.3} style={{ width: PW - 120, height: 340, color: C.krieda }}>
          {text.trim().split('\n').map((r, i) => <div key={i}>{kusy(r)}</div>)}
        </Text>
      </Kus>
      <Kus od={k[1]} y={12} style={{ left: 60, top: 372 }}>
        <Text max={34} min={26} style={{ width: PW - 120, height: 50, color: C.tlmena }}>{autor}</Text>
      </Kus>
      <Kus od={k[2]} style={{ left: 60, top: 460 }}>
        <Text max={44} min={30} vaha={650} style={{ width: PW - 120, height: 170, color: C.krieda, alignItems: 'start' } as CSSProperties}>{vyznam}</Text>
      </Kus>
    </>
  );
};

/** Slová vedľa seba a pod každým jeho úloha: vetné členy, morfémy, slovné druhy. */
export const Veta = ({ slova, pod }: { slova: string[]; pod?: string }) => {
  const { f, k, farba } = useHodiny();
  const d = slova.map(dva);
  const vaha = d.map(([a, b]) => Math.max(3.5, a.length * 1.25, ...b.split(' ').map((x) => x.length * 0.95), b.length * 0.55));
  const sucet = vaha.reduce((a, b) => a + b, 0);
  const medzera = 18;
  const jednotka = Math.min(46, (PW - medzera * (d.length - 1)) / sucet);
  const siroko = sucet * jednotka + medzera * (d.length - 1);
  let x = (PW - siroko) / 2;
  const y = pod ? 90 : 150;
  return (
    <>
      {d.map(([a, b], i) => {
        const w = vaha[i] * jednotka;
        const l = x;
        x += w + medzera;
        return (
          <div key={i}>
            <Kus od={k[0] + i * 3} y={18} style={{ left: l, top: y, width: w, height: 130, background: C.tabula2 }}>
              <Text max={68} min={28} vaha={650} style={{ width: w - 16, height: 130, margin: '0 8px', textAlign: 'center', color: f < k[i] ? C.krieda : cerstva(f, k[i], farba) }}>{a}</Text>
            </Kus>
            <Kus od={k[i]} y={0} style={{ left: l, top: y + 130, width: w * prog(f, k[i], 0.4), height: 6, background: farba }} />
            <Kus od={k[i]} y={-14} style={{ left: l - 6, top: y + 150 }}>
              <Text max={38} min={22} style={{ width: w + 12, height: 130, textAlign: 'center', color: C.krieda, alignItems: 'start' } as CSSProperties}>{b}</Text>
            </Kus>
          </div>
        );
      })}
      {pod && (
        <Kus od={k[d.length]} style={{ left: 100, top: 430 }}>
          <Text max={42} min={28} style={{ width: PW - 200, height: 180, textAlign: 'center', color: C.krieda }}>{pod}</Text>
        </Kus>
      )}
    </>
  );
};

/** Kód vľavo; ku každému vysvetleniu sa rozsvieti riadok. vysvetli: "číslo riadka | text" */
export const Kod = ({ kod, vysvetli }: { kod: string; vysvetli: string[] }) => {
  const { f, k, farba } = useHodiny();
  const riadky = kod.replace(/\n+$/, '').split('\n');
  const v = vysvetli.map(dva);
  let aktivny = -1;
  v.forEach((_, i) => { if (f >= k[i + 1]) aktivny = i; });
  const cielove = aktivny < 0 ? [] : v[aktivny][0].split('-').map(Number);
  const svieti = (n: number) => cielove.length > 0 && n >= cielove[0] && n <= (cielove[1] ?? cielove[0]);
  const kw = 1040;
  const najdlhsi = Math.max(...riadky.map((r) => r.length));
  const pis = Math.max(22, Math.min(38, (kw - 80) / (najdlhsi * 0.625), (PH - 60) / (riadky.length * 1.5)));
  const rh = pis * 1.5;
  const y0 = (PH - riadky.length * rh) / 2;
  const eh = Math.min(200, PH / v.length);
  const ey = (PH - eh * v.length) / 2;
  const pretieka = najdlhsi * pis * 0.6 > kw - 40 || riadky.length * rh > PH;
  if (pretieka) console.error(`PRETIEKA: kód ${riadky[0]}`);
  return (
    <>
      <Kus od={k[0]} y={20} style={{ left: 0, top: y0 - 30, width: kw, height: riadky.length * rh + 60, background: C.tabula2 }}>
        {riadky.map((r, i) => {
          const s = svieti(i + 1);
          return (
            <div key={i} style={{ position: 'absolute', left: 0, top: 30 + i * rh, width: kw, height: rh, background: s ? C.ciara : 'transparent', borderLeft: `8px solid ${s ? farba : 'transparent'}`, boxSizing: 'border-box' }}>
              <div style={{ paddingLeft: 28, fontFamily: MONO, fontWeight: 450, fontSize: pis, lineHeight: `${rh}px`, whiteSpace: 'pre', color: C.krieda, opacity: prog(f, k[0] + i * 2, 0.3, E.smooth) }}>{r}</div>
            </div>
          );
        })}
      </Kus>
      {v.map(([, t], i) => (
        <Kus key={i} od={k[i + 1]} x={24} y={0} style={{ left: kw + 60, top: ey + eh * i }}>
          <Text max={42} min={26} style={{ width: PW - kw - 60, height: eh - 14, color: i === aktivny ? C.krieda : C.tlmena }}>{t}</Text>
        </Kus>
      ))}
    </>
  );
};
