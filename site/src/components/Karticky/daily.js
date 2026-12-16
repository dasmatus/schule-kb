// Téma dňa: one maturita theme a day, the same for everyone on that date.
// The themes are dealt in a fixed shuffled order (seeded, so subjects mix)
// and the date walks through it, so every theme comes up once before any
// comes up again. Adding a theme reshuffles the order from that day on.

const SEED = 0x5c4b; // any constant; changing it changes every day's theme

// mulberry32: a small seeded PRNG, enough for a stable shuffle
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Days since 1970-01-01 for a YYYY-MM-DD key, independent of the time zone.
function dayNumber(key) {
  const [y, m, d] = key.split('-').map(Number);
  return Math.floor(Date.UTC(y, m - 1, d) / 86400000);
}

const orderCache = new Map();
function order(codes) {
  const id = codes.join('|');
  if (!orderCache.has(id)) {
    const next = rng(SEED);
    const out = [...codes].sort();
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(next() * (i + 1));
      [out[i], out[j]] = [out[j], out[i]];
    }
    orderCache.set(id, out);
  }
  return orderCache.get(id);
}

// The theme code for `today` (a YYYY-MM-DD key), or null with no themes.
export function dailyCode(codes, today) {
  if (!codes.length) return null;
  const o = order(codes);
  const n = dayNumber(today) % o.length;
  return o[(n + o.length) % o.length];
}

// "streda 16. 12." for the panel's heading
const WEEKDAYS = ['nedeľa', 'pondelok', 'utorok', 'streda', 'štvrtok', 'piatok', 'sobota'];
export function prettyDay(key) {
  const [y, m, d] = key.split('-').map(Number);
  return `${WEEKDAYS[new Date(y, m - 1, d).getDay()]} ${d}. ${m}.`;
}
