// Grades typed flashcard answers with OpenCode, for the static site.
// Starts `opencode serve` on loopback and answers POST /grade
// { id, typed } → { verdict, reason }. Set-up: README.md.
import { JEV, awakeAt, firstVerdict, jevRequest, limiter, modelsToTry, promptFor, readJev, readRequest, readVerdict } from './grade.mjs';

const env = process.env;
const PORT = Number(env.PORT ?? 8080);
const ORIGINS = (env.ORIGINS ?? 'https://abitur.dasmat.us').split(',');
const DECK_URL = env.DECK_URL ?? 'https://abitur.dasmat.us/grader-deck.json';
const MODEL = env.MODEL ?? 'opencode/deepseek-v4.1-flash-free';
const TIMEOUT = 25_000;
const TIMEOUT_ONE = 10_000;
const REST_AFTER_FAILURE = 60_000;
const REST_AFTER_LIMIT = 900_000;
const DECK_RETRY = 60_000;
const MAX_AT_ONCE = 2;

const perMinute = limiter(Number(env.PER_MINUTE ?? 15), 60_000);
const perDay = limiter(Number(env.DAILY_LIMIT ?? 500), 86_400_000);

// ------------------------------------------------------------ OpenCode

const OPENCODE = 'http://127.0.0.1:4096';
const password = crypto.randomUUID();
const child = Bun.spawn(['opencode', 'serve', '--hostname', '127.0.0.1', '--port', '4096'], {
  env: { ...env, OPENCODE_PASSWORD: password }, stdout: 'inherit', stderr: 'inherit',
});
// Without OpenCode there is nothing to serve: leave, and the host restarts us.
child.exited.then((code) => { console.error(`opencode ended with ${code}`); process.exit(1); });
for (const sig of ['SIGTERM', 'SIGINT']) process.on(sig, () => { child.kill(); process.exit(0); });

async function opencode(path, timeout, body) {
  const res = await fetch(`${OPENCODE}/api/${path}`, {
    method: body ? 'POST' : 'GET',
    signal: AbortSignal.timeout(timeout),
    headers: { authorization: `Basic ${btoa(`opencode:${password}`)}`, 'content-type': 'application/json' },
    body: body && JSON.stringify(body),
  });
  const json = await res.json();
  if (!res.ok) throw Object.assign(new Error(`${res.status} ${json.reason ?? json._tag}: ${json.message}`), { tag: json._tag, reason: json.reason });
  return json.data;
}

// OpenCode listens before it has loaded its models, and has none until then.
let models = [];
async function isReady() {
  if (!models.length) {
    const found = modelsToTry(await opencode('model', 3000).catch(() => []), MODEL);
    if (found.length && !models.length) {
      models = found;
      console.log(`models: ${models.map((m) => m.id).join(', ')}`);
    }
  }
  return models.length > 0;
}

// One stateless generation: no session, no agent and no tools. It loads its
// models apart from the list above, so just after a start it can still miss
// one that is listed; that is asked again until `until`.
const rules = await Bun.file(new URL('./prompt.md', import.meta.url)).text();
async function generate({ providerID, id }, prompt, until) {
  try {
    return (await opencode('experimental/generate/text', until - Date.now(), { model: { providerID, id }, prompt })).text;
  } catch (e) {
    if (e.tag !== 'ModelNotFoundError' || until - Date.now() < 1000) throw e;
    await Bun.sleep(500);
    return generate({ providerID, id }, prompt, until);
  }
}

async function askJev(card, typed, until) {
  const res = await fetch('https://opencode.ai/inference/systemone/v1/systemone', {
    method: 'POST',
    signal: AbortSignal.timeout(until - Date.now()),
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(jevRequest(card, typed)),
  });
  if (!res.ok) throw Object.assign(new Error(`${res.status} ${(await res.text()).slice(0, 300)}`), { reason: res.status === 429 && 'rate_limit' });
  return readJev(await res.json());
}

// A model that failed rests, so the next answer starts with one that works.
const restUntil = new Map();
const awake = (all) => all.filter((m) => !(restUntil.get(m.id) > Date.now()));

// Jev first: it answers in under a second. Then the chat models in turn.
async function ask(card, typed) {
  const until = Date.now() + TIMEOUT;
  const tryOne = async (model, answer) => {
    if (until - Date.now() < 1000) throw new Error('no time left');
    if (!perDay('all')) throw new Error('daily limit');
    try {
      const verdict = await answer(Math.min(until, Date.now() + TIMEOUT_ONE));
      if (!verdict) throw new Error('no verdict in the reply');
      return verdict;
    } catch (e) {
      restUntil.set(model.id, Date.now() + (e.reason === 'rate_limit' ? REST_AFTER_LIMIT : REST_AFTER_FAILURE));
      console.error(`${model.id}: ${e.message}`);
      throw e;
    }
  };
  const byJev = await firstVerdict(awake([{ id: JEV }]), (m) => tryOne(m, (end) => askJev(card, typed, end)));
  if (byJev || !(await isReady())) return byJev;
  const prompt = promptFor(rules, card, typed);
  return firstVerdict(awake(models), (m) => tryOne(m, async (end) => readVerdict(await generate(m, prompt, end))));
}

// ---------------------------------------------------------------- deck

let deck = {};
let deckTried = 0;
async function cardOf(id) {
  if (!Object.hasOwn(deck, id) && Date.now() - deckTried > DECK_RETRY) {
    deckTried = Date.now();
    try {
      const res = await fetch(DECK_URL, { signal: AbortSignal.timeout(10_000) });
      if (!res.ok) throw new Error(String(res.status));
      deck = await res.json();
    } catch (e) {
      console.error(`deck: ${e.message}`);
    }
  }
  return Object.hasOwn(deck, id) ? deck[id] : null;
}

// ---------------------------------------------------------------- HTTP

let running = 0;

async function grade(req, ip) {
  if (!perMinute(ip)) return [429, { error: 'slow down' }];
  const wanted = readRequest(await req.json().catch(() => null));
  if (!wanted) return [400, { error: 'bad request' }];
  const card = await cardOf(wanted.id);
  if (!card) return [404, { error: 'unknown card' }];
  if (running >= MAX_AT_ONCE) return [503, { error: 'busy' }];
  running++;
  const started = Date.now();
  try {
    const found = await ask(card, wanted.typed);
    if (!found) return [502, { error: 'no verdict' }];
    console.log(`graded ${wanted.id} ${found.verdict.verdict} ${found.model.id} ${Date.now() - started}ms`);
    return [200, found.verdict];
  } finally {
    running--;
  }
}

Bun.serve({
  port: PORT,
  hostname: '0.0.0.0',
  idleTimeout: 60,
  maxRequestBodySize: 8192,
  async fetch(req, server) {
    const { pathname } = new URL(req.url);
    const origin = req.headers.get('origin');
    const allowed = ORIGINS.includes(origin);
    const headers = allowed ? { 'access-control-allow-origin': origin, vary: 'origin' } : { vary: 'origin' };
    if (pathname === '/healthz') {
      const up = await isReady();
      return new Response(up ? 'ok' : 'starting', { status: up ? 200 : 503, headers });
    }
    if (pathname !== '/grade') return new Response(null, { status: 404, headers });
    if (!allowed) return new Response(null, { status: 403, headers });
    if (req.method === 'OPTIONS') {
      return new Response(null, {
        status: 204,
        headers: { ...headers, 'access-control-allow-methods': 'POST', 'access-control-allow-headers': 'content-type', 'access-control-max-age': '86400' },
      });
    }
    if (req.method !== 'POST') return new Response(null, { status: 405, headers });
    // The proxy in front appends the address it saw, so only the last one is its own.
    const ip = req.headers.get('x-forwarded-for')?.split(',').pop().trim() ?? server.requestIP(req)?.address ?? '';
    const [status, body] = await grade(req, ip);
    return Response.json(body, { status, headers });
  },
});
// The free host stops a service nobody has called for 15 minutes. In the awake
// hours it calls itself through its public address, which counts as a visit.
// Not round the clock: the host's free hours are shared (README.md).
const AWAKE_HOURS = env.AWAKE_HOURS ?? '14-22';
if (env.RENDER_EXTERNAL_URL) {
  setInterval(() => {
    if (!awakeAt(AWAKE_HOURS, new Date())) return;
    fetch(`${env.RENDER_EXTERNAL_URL}/healthz`, { signal: AbortSignal.timeout(20_000) })
      .catch((e) => console.error(`keepalive: ${e.message}`));
  }, Number(env.KEEPALIVE_MS ?? 600_000));
}

console.log(`grader on :${PORT}, models ${JEV}, then ${MODEL}`);
