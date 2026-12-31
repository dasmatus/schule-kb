import '@fontsource-variable/atkinson-hyperlegible-next';
import '@fontsource-variable/atkinson-hyperlegible-mono';
import { useEffect, useState, type ReactNode } from 'react';
import { cancelRender, continueRender, delayRender } from 'remotion';
import { REZY } from './znacka';

/** Kým nie sú písma načítané, nič sa nevykreslí – inak by sa text zmeral náhradným písmom. */
export const FontGate = ({ children }: { children: ReactNode }) => {
  const [drzim] = useState(() => delayRender('písma'));
  const [hotovo, setHotovo] = useState(false);
  useEffect(() => {
    // „ľščťž“ stiahne aj časť latin-ext so slovenskými znakmi
    Promise.all(REZY.map((r) => document.fonts.load(r, 'aľščťžŕ')))
      .then(() => { setHotovo(true); requestAnimationFrame(() => continueRender(drzim)); })
      .catch(cancelRender);
  }, [drzim]);
  return hotovo ? <>{children}</> : null;
};
