// Claude's questions for the cards come from site/worker, a Rust service
// compiled to WebAssembly (Spin, on Render) that holds the Anthropic API key.
// The browser sends only card ids and never sees a key; the service builds
// the prompt from the published deck,
// caches the answers and caps what it spends. With no endpoint configured
// (customFields.claudeEndpoint) the page asks the cards locally (quiz.js).

const STORE = 'schule-kb:claude:v2';

export function loadClaudeOn() {
  try { return localStorage.getItem(STORE) !== 'off'; } catch { return true; }
}

export function saveClaudeOn(on) {
  try { localStorage.setItem(STORE, on ? 'on' : 'off'); } catch { /* private mode */ }
}

export class ClaudeError extends Error {}

// The service validates what Claude wrote, and the page checks it again
// before showing it: anything off and the card is asked the local way.
function valid(item) {
  const { mcq, short } = item ?? {};
  const str = (s) => typeof s === 'string' && s.trim().length > 0;
  return (
    str(mcq?.question) && Array.isArray(mcq.options) && mcq.options.length === 4 && mcq.options.every(str)
    && Number.isInteger(mcq.correct) && mcq.correct >= 0 && mcq.correct < 4
    && str(short?.question) && Array.isArray(short.answers) && short.answers.some(str)
  );
}

// A free Render service sleeps when idle and takes a while to wake, so the
// page knocks once when it opens with Claude on. No CORS: the answer is
// opaque and only the wake-up matters.
export function wake(endpoint) {
  fetch(`${endpoint.replace(/\/$/, '')}/healthz`, { mode: 'no-cors', cache: 'no-store' }).catch(() => {});
}

// Questions for up to four cards. Resolves to Map(cardId -> {mcq, short});
// a card the service could not do is simply absent.
export async function generate(endpoint, ids) {
  let res;
  try {
    res = await fetch(`${endpoint.replace(/\/$/, '')}/questions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids }),
    });
  } catch {
    throw new ClaudeError('Claude je mimo dosahu – si online?');
  }
  if (res.status === 429) throw new ClaudeError('Priveľa otázok naraz – o minútu to pôjde znova.');
  if (!res.ok) throw new ClaudeError('Claude teraz neodpovedá; kartičky sa pýtajú z krabice.');
  const body = await res.json().catch(() => null);
  const out = new Map();
  for (const id of ids) {
    const item = body?.items?.[id];
    if (valid(item)) out.set(id, item);
  }
  return out;
}
