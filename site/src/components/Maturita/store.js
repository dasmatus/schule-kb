// Mock exams in this browser only (localStorage): the run in progress per
// subject and the history of finished ones.
import { useCallback, useEffect, useState } from 'react';

const KEY = 'schule-kb:ecms:v1';
const EMPTY = { runs: {}, history: [] };

function load() {
  try {
    return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) ?? '{}') };
  } catch {
    return EMPTY;
  }
}

// [state | null while loading on the server, update(fn)]
export function useExamStore() {
  const [state, setState] = useState(null);
  useEffect(() => {
    setState(load());
    const onStorage = (e) => e.key === KEY && setState(load());
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);
  const update = useCallback((fn) => {
    setState((prev) => {
      const next = fn(prev ?? load());
      localStorage.setItem(KEY, JSON.stringify(next));
      return next;
    });
  }, []);
  return [state, update];
}

// seconds spent writing, pauses left out
export function elapsedSec(run, now = Date.now()) {
  if (!run) return 0;
  const end = run.pausedAt ?? run.stoppedAt ?? now;
  return Math.max(0, (end - run.startedAt - (run.pausedMs ?? 0)) / 1000);
}

export function todayKey(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
