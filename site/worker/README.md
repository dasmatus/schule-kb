# Claude pre kartičky (Cloudflare Worker)

Worker, ktorý ku kartičke z Leitnerovej krabice napíše otázku so štyrmi
možnosťami a krátku otázku na písanie. Kľúč k Anthropic API je len tu, ako
secret Workera. V prehliadači ani v repozitári nie je.

## Prečo je kľúč v bezpečí

- Stránka posiela len `{"ids": ["T11-abc123", …]}`, nič iné. Worker vezme
  text kartičky z publikovaného `leitner-deck.json`, nie od prehliadača, takže
  cez neho nejde poslať vlastný prompt ani z neho spraviť chat.
- Povolené sú najviac 4 id na požiadavku, telo do 1 KB a len origin z
  `ALLOWED_ORIGINS`.
- Každá IP má limit 12 požiadaviek za minútu (`[[ratelimits]]`).
- Za deň sa vygeneruje najviac `DAILY_LIMIT` kartičiek. Potom Worker vracia
  už len uložené otázky a stránka prejde na lokálne otázky.
- Otázky sa ukladajú do KV podľa hashu textu kartičky, v `VARIANTS`
  variantoch. Strop nákladov je teda približne
  `počet kartičiek × VARIANTS` volaní na jednu verziu krabice. Pri 876
  kartičkách a 3 variantoch je to 2 628 volaní, potom sa už platí len za
  zmenené kartičky.

Kľúč by z prehliadača nedostal von ani WebAssembly: všetko, čo stránka
stiahne, sa dá prečítať a každá požiadavka je vidieť v DevTools. Preto je kľúč
na serveri.

## Nasadenie

Potrebuješ účet na Cloudflare (stačí bezplatný) a kľúč z
[Claude Console](https://platform.claude.com/).

```bash
cd site/worker
bun install
bunx wrangler login
```

```bash
bunx wrangler kv namespace create CACHE
```

Id, ktoré vypíše, vlož do `wrangler.toml` namiesto
`REPLACE_WITH_KV_NAMESPACE_ID`. Skontroluj tam aj `ALLOWED_ORIGINS` a
`DECK_URL`.

```bash
bunx wrangler secret put ANTHROPIC_API_KEY
```

```bash
bunx wrangler deploy
```

Adresu Workera (`https://schule-kb-karticky.<účet>.workers.dev`) ulož v
repozitári ako premennú Actions `CLAUDE_ENDPOINT` (Settings → Secrets and
variables → Actions → Variables). Ďalší build stránky ukáže pri kartičkách
prepínač „Otázky od Clauda“. Bez tejto premennej sa prepínač neukáže a
kartičky fungujú bez Clauda.

V konzole Anthropic si nastav aj mesačný limit výdavkov pre kľúč.

## Lokálne

`.dev.vars` (je v `.gitignore`):

```
ANTHROPIC_API_KEY=sk-ant-…
ALLOWED_ORIGINS=http://localhost:3000
DECK_URL=http://localhost:3000/leitner-deck.json
```

```bash
bun run dev
```

Stránku potom spusti s `CLAUDE_ENDPOINT=http://127.0.0.1:8787`.
