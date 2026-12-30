// The highlighter's marks on the cards' texts, in this browser only:
// { textId: [[from, to], …] }
import { useCallback, useEffect, useState } from 'react';

const KEY = 'schule-kb:marker:v1';

function load() {
  try {
    const all = JSON.parse(localStorage.getItem(KEY));
    return all && typeof all === 'object' ? all : {};
  } catch {
    return {};
  }
}

export function useMarks(id) {
  const [all, setAll] = useState({});
  useEffect(() => setAll(load()), []);
  const set = useCallback((ranges) => {
    const next = { ...load(), [id]: ranges };
    if (!ranges.length) delete next[id];
    setAll(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* private mode */ }
  }, [id]);
  return [all[id] ?? [], set];
}
