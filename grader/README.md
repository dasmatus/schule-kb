# Kontrola písaných odpovedí cez OpenCode

Malá služba pre [kartičky](https://abitur.dasmat.us/karticky). Spustí `opencode serve` len na loopbacku a von ponúka jediné: `POST /grade` s `{"id", "typed"}` vráti `{"verdict": "correct|partial|wrong", "reason"}`.

- Otázku a vzorovú odpoveď si berie z publikovaného `grader-deck.json` podľa id kartičky, takže sa cez ňu nedá poslať vlastný prompt.
- Každá odpoveď je jedno bezstavové volanie `/api/experimental/generate/text`: bez session, agenta a nástrojov. Tá cesta je v OpenCode označená ako experimentálna, preto je verzia v `Dockerfile` pevná.
- Keď služba spí, je preťažená alebo je vyčerpaný limit, stránka nechá výsledok podľa kľúčových slov.
- Pravidlá hodnotenia sú v `prompt.md`.

## Nasadenie

Beží na Renderi (`karticky-opencode`, free, Frankfurt) z vetvy `main`, priečinok `grader`. Nasadí sa sama po zmene v tomto priečinku.

| Premenná | Predvolené | Načo |
|---|---|---|
| `OPENCODE_API_KEY` | – | Kľúč z OpenCode Console. Nastav ho len v Renderi, nikdy v repozitári. |
| `MODEL` | `opencode/deepseek-v4.1-flash-free` | `provider/model`. Podľa dokumentácie OpenCode poskytovateľ tohto modelu dáta neukladá ani na nich netrénuje. |
| `DAILY_LIMIT` | `500` | Strop volaní modelu za deň (od štartu služby). |
| `PER_MINUTE` | `15` | Strop požiadaviek na jednu IP za minútu. |
| `ORIGINS` | `https://abitur.dasmat.us` | Weby, ktoré smú službu volať, oddelené čiarkou. |
| `DECK_URL` | `https://abitur.dasmat.us/grader-deck.json` | Odkiaľ sú kartičky. |

Stránka volá adresu z `GRADER_ENDPOINT` pri zostavení webu; prázdna hodnota kontrolu vypne.

## Testy

```bash
bun test grader
```
