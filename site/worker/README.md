# Claude pre kartičky (Rust → WebAssembly, Spin na Render)

Služba, ktorá ku kartičke z Leitnerovej krabice napíše otázku so štyrmi
možnosťami a krátku otázku na písanie. Je to komponent v Ruste preložený do
WebAssembly (`wasm32-wasip2`), ktorý spúšťa [Spin](https://spinframework.dev)
v Docker kontajneri na [Render](https://render.com). Kľúč k Anthropic API je
len premenná prostredia služby na Render. V prehliadači ani v repozitári nie
je.

## Prečo je kľúč v bezpečí

- Stránka posiela len `{"ids": ["T11-abc123", …]}`, nič iné. Služba vezme
  text kartičky z publikovaného `leitner-deck.json`, nie od prehliadača, takže
  cez ňu nejde poslať vlastný prompt ani z nej spraviť chat.
- Povolené sú najviac 4 id na požiadavku, telo do 1 KB a len origin z
  `SPIN_VARIABLE_ALLOWED_ORIGINS`.
- Komponent sa dostane len na API, na stránku s balíčkom a na Redis
  (`allowed_outbound_hosts` v `spin.toml`); nič iné mu Spin nepustí.
- Každá IP má limit 12 požiadaviek za minútu.
- Za deň sa vygeneruje najviac `DAILY_LIMIT` kartičiek. Potom služba vracia
  už len uložené otázky a stránka prejde na lokálne otázky.
- Otázky sa ukladajú do Redis (Render Key Value) podľa hashu textu kartičky,
  v 3 variantoch. Strop nákladov je teda približne
  `počet kartičiek × 3` volaní na jednu verziu krabice. Pri 876 kartičkách je
  to 2 628 volaní, potom sa už platí len za zmenené kartičky.

Kľúč by z prehliadača nedostal von ani WebAssembly: všetko, čo stránka
stiahne, sa dá prečítať a každá požiadavka je vidieť v DevTools. Preto je
WebAssembly tu na serveri a kľúč s ním.

## Nasadenie na Render

`render.yaml` v koreni repozitára je Blueprint: webová služba
`karticky-claude` (Docker, free) a Key Value `karticky-cache` (free), obe vo
Frankfurte.

1. V Render: **New → Blueprint**, vyber tento repozitár (vetva `main`).
2. Render sa opýta na `SPIN_VARIABLE_ANTHROPIC_API_KEY`: vlož kľúč z
   [Claude Console](https://platform.claude.com/). Nastav tam pre kľúč aj
   mesačný limit výdavkov.
3. Po nasadení skopíruj adresu služby
   (`https://karticky-claude-….onrender.com`) a ulož ju v GitHube ako premennú
   Actions `CLAUDE_ENDPOINT` (Settings → Secrets and variables → Actions →
   Variables). Ďalší build stránky ukáže pri kartičkách prepínač „Otázky od
   Clauda“. Bez tejto premennej sa prepínač neukáže a kartičky fungujú bez
   Clauda.

Bezplatná služba na Render po 15 minútach bez požiadaviek zaspí a prvé
prebudenie trvá asi minútu. Stránka ju preto zobudí hneď, ako sa otvorí
s Claudom zapnutým, a na otázku od Clauda čaká najviac 8 sekúnd; potom sa
kartička opýta z krabice.
Bezplatný Key Value si nič neukladá na disk, takže po reštarte sa cache
naplní znova.

### Premenné

Spin číta premenné z prostredia ako `SPIN_VARIABLE_<NÁZOV>`:

| Premenná | Predvolená hodnota |
|---|---|
| `ANTHROPIC_API_KEY` | – (povinná, tajná) |
| `REDIS_URL` | – (povinná, z Key Value) |
| `ALLOWED_ORIGINS` | `https://abitur.dasmat.us` |
| `DECK_ORIGIN` | `https://abitur.dasmat.us` |
| `ANTHROPIC_URL` | `https://api.anthropic.com` |
| `MODEL` | `claude-opus-5-5` |
| `VARIANTS` | `3` |
| `DAILY_LIMIT` | `500` |
| `PER_MINUTE` | `12` |

## Lokálne

Potrebuješ Rust s cieľom `wasm32-wasip2`, Spin a Redis.

```bash
rustup target add wasm32-wasip2
```

```bash
cargo build --target wasm32-wasip2 --release
```

```bash
redis-server --port 6379
```

```bash
SPIN_VARIABLE_ANTHROPIC_API_KEY=sk-ant-… \
SPIN_VARIABLE_REDIS_URL=redis://127.0.0.1:6379 \
SPIN_VARIABLE_ALLOWED_ORIGINS=http://localhost:3000 \
SPIN_VARIABLE_DECK_ORIGIN=http://localhost:3000 \
spin up --listen 127.0.0.1:3001
```

Stránku potom spusti s `CLAUDE_ENDPOINT=http://127.0.0.1:3001`. Testy:

```bash
cargo test
```
