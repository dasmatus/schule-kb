# Kontrola písaných odpovedí cez OpenCode

Malá služba pre [kartičky](https://abitur.dasmat.us/karticky). Spustí `opencode serve` len na loopbacku a von ponúka jediné: `POST /grade` s `{"id", "typed"}` vráti `{"verdict": "correct|partial|wrong", "reason"}`.

- Otázku a vzorovú odpoveď si berie z publikovaného `grader-deck.json` podľa id kartičky, takže sa cez ňu nedá poslať vlastný prompt.
- Ako prvý hodnotí `jev-1.13-free`. Vyberá len z verdiktov a nepíše text, preto je `reason` prázdny. Volá sa priamo na `opencode.ai`, bez kľúča. Dokumentácia OpenCode nehovorí, či jeho poskytovateľ dáta ukladá.
- Keď Jev zlyhá, idú na rad chatové modely cez `opencode serve`. Každý pokus je jedno bezstavové volanie `/api/experimental/generate/text`: bez session, agenta a nástrojov. Tá cesta je v OpenCode označená ako experimentálna, preto je verzia v `Dockerfile` pevná.
- Keď model odmietne alebo neodpovie do 10 sekúnd, služba skúsi ďalší model z ponuky OpenCode, ktorého id končí na `-free`, kým jeden neodpovie (spolu najviac 25 sekúnd). Model, ktorý zlyhal, minútu vynechá, po vyčerpaní bezplatného limitu 15 minút.
- Platené modely sa nepoužijú nikdy, ani keď sú v `MODEL`.
- Z chatových modelov idú ako prvé tie, ktorých poskytovateľ podľa [dokumentácie](https://opencode.ai/docs/zen/) dáta neukladá. Niektoré z ďalších si odpovede môžu uložiť alebo na nich trénovať, preto stránka upozorňuje, aby v odpovedi neboli osobné údaje.
- Keď služba spí, je preťažená alebo je vyčerpaný limit, stránka nechá výsledok podľa kľúčových slov.
- Pravidlá hodnotenia sú v `prompt.md`, pre Jev v `grade.mjs`.

## Nasadenie

Beží na Renderi (`karticky-opencode`, free, Frankfurt) z vetvy `main`, priečinok `grader`. Nasadí sa sama po zmene v tomto priečinku.

| Premenná | Predvolené | Načo |
|---|---|---|
| `OPENCODE_API_KEY` | – | Netreba ho. Kľúč z OpenCode Console pre chatové modely. Nastav ho len v Renderi, nikdy v repozitári. |
| `MODEL` | `opencode/deepseek-v4.1-flash-free` | `provider/model`, ktorý sa z chatových skúsi ako prvý. Musí končiť na `-free`. Podľa dokumentácie OpenCode poskytovateľ tohto modelu dáta neukladá ani na nich netrénuje. |
| `DAILY_LIMIT` | `500` | Strop volaní modelu za deň (od štartu služby). |
| `PER_MINUTE` | `15` | Strop požiadaviek na jednu IP za minútu. |
| `ORIGINS` | `https://abitur.dasmat.us` | Weby, ktoré smú službu volať, oddelené čiarkou. |
| `AWAKE_HOURS` | `14-22` | Hodiny (slovenský čas), keď služba nezaspí. Prázdne to vypne. |
| `DECK_URL` | `https://abitur.dasmat.us/grader-deck.json` | Odkiaľ sú kartičky. |

Stránka volá adresu z `GRADER_ENDPOINT` pri zostavení webu; prázdna hodnota kontrolu vypne.

## Aby nezaspala

Render uspí free službu po 15 minútach bez návštevy a zobudenie trvá asi minútu. V hodinách `AWAKE_HOURS` sa preto služba každých 10 minút sama zavolá cez verejnú adresu a `.github/workflows/wake-grader.yml` ju na začiatku zobudí. Mimo nich ju zobudí stránka na začiatku kola.

Nerozširuj to na celý deň: Render dáva 750 free hodín mesačne na celý workspace, 24/7 je 744, a po minutí uspí do konca mesiaca **všetky** free služby. 14–22 je asi 248 hodín.

## Testy

```bash
bun test grader
```
