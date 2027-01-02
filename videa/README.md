# Vysvetľujúce videá

Krátke vysvetľujúce video ku každej zo 153 tém v `02 Maturita` a k 122 témam z `01 Predmety`. Video je kód: obsah jednej témy je jeden súbor `temy/<KÓD>.yml`, obraz z neho kreslí [Remotion](https://www.remotion.dev) a komentár číta Supertonic 3 na tvojom počítači.

Fakty pochádzajú z poznámky danej témy. Keď sa zmení poznámka, treba upraviť aj jej `.yml`. Videá k angličtine sú po anglicky, rovnako ako poznámky.

Písmeno v kóde je predmet. Maturitná téma má rovnaký kód ako jej poznámka, video k hodine má cestu k poznámke v poli `poznamka`.

| Kód | Obsah | Počet |
| --- | --- | --- |
| `L`, `J`, `E`, `T`, `A` | maturita: literatúra, jazyk, ekonomika, TČOZ, angličtina | 35, 30, 33, 25, 30 |
| `I`, `M` | prijímačky na FIIT: informatika, matematika | 8, 13 |
| `C`, `N` | siete: CCNA2 SRWE, CCNA3 ENSA | 16, 14 |
| `H`, `R` | hardvér a IT, elektrotechnické merania | 14, 4 |
| `K` | aplikovaná ekonomika | 19 |
| `P`, `F` | matematika, fyzika | 7, 1 |
| `B`, `S` | literatúra a slovenčina z hodín | 13, 6 |
| `G`, `D`, `O` | angličtina, nemčina, občianska náuka | 3, 3, 1 |

## Ako to spustiť

Treba [Bun](https://bun.sh), `ffmpeg` a Chrome alebo Chromium.

```bash
cd videa
bun install
bun run render T16          # jedno video → out/T16.mp4
bun run render              # všetky, hotové a nezmenené preskočí
bun run skontroluj          # skontroluje všetky súbory v temy/
bun run skontroluj T16      # to isté pre jednu tému a náhľad scén v out/nahlady/
bun run studio              # náhľad v prehliadači
```

Vykreslenie jednej témy trvá na štyroch jadrách asi minútu. Cieľový priečinok zmení premenná `OUT`, počet súbežných prehliadačov `PREHLIADACE`.

## Komentár

Číta ho otvorený model [Supertonic 3](https://huggingface.co/Supertone/supertonic-3) priamo na tvojom počítači. Netreba kľúč ani grafickú kartu. Model má asi 400 MB a stiahne sa pri prvom spustení.

```bash
python3 -m venv .venv && .venv/bin/pip install -r scripts/hlas.txt
bun run hlas T16            # nahrá komentár jednej témy
bun run hlas                # všetky témy, hotové úseky preskočí
bun run hlas --odhad        # iba spočíta, čo treba nahrať
bun run render T16          # vykreslí video s komentárom
```

- Hlas, rýchlosť a pauzy sú v `hlas.json`. Na výber sú mužské hlasy `M1` až `M5` a ženské `F1` až `F5`.
- Každá časť komentára sa nahráva zvlášť, preto sa prvok na obrazovke objaví presne vtedy, keď o ňom hlas začne hovoriť.
- Nahrávky sú v `hlas/` pod odtlačkom textu, hlasu a nastavení. Po zmene jednej scény sa nahrá iba tá scéna.
- Bez nahrávok sa video vykreslí tiež, len s hudbou a s časom na čítanie.
- `HLAS=skusobny bun run render T16` iba napodobní dĺžku komentára.
- Iný Python určí premenná `PYTHON`, počet súbežných procesov `PROCESY`.

Kód Supertonicu je pod MIT, model pod [OpenRAIL-M](https://huggingface.co/Supertone/supertonic-3/blob/main/LICENSE). Licencia zakazuje niektoré použitia a žiada priznať, že hlas vytvoril počítač. Preto má záver každého videa s komentárom riadok, ktorý to hovorí.

`hlas/`, `out/`, `.venv/` a `src/temy.gen.json` git ignoruje.

## Stavanie na GitHube

Workflow [Build videos](../.github/workflows/videa.yml) stavia videá aj s komentárom a uloží každé ako artefakt `<KÓD>`, čo je ZIP s jedným MP4. Do gitu MP4 nepatria.

Poznámka odkazuje na svoje video cez `https://abitur.dasmat.us/video.html?t=<KÓD>`. Táto stránka (`site/static/video.html`) nájde najnovší platný artefakt a stiahne ho cez [nightly.link](https://nightly.link), takže odkaz platí aj po obnove a netreba účet na GitHube. Po pridaní novej témy doplní odkaz do poznámky `bun run odkazy`.

Čo sa má postaviť, určí `scripts/plan.ts`. Po zmene v `temy/` na vetve `main` a dvakrát denne postaví videá, ktoré:

- ešte nemajú artefakt,
- majú odvtedy zmenený `.yml`,
- sú v 89. deň platnosti. GitHub drží artefakt najviac 90 dní, takto sa obnoví skôr, než zmizne.

Jeden beh postaví najviac 250 videí, zvyšok si vezme ďalší.

Zmena spoločného kódu (`src/`, `scripts/`, `hlas.json`) hotové videá neprestavia. V pull requeste sa iba overí na ukážke `R01`, ktorá má aj grafy a grécke písmená. Keď ich má dostať každé video, spusti workflow ručne a do poľa `kody` napíš písmená predmetov, napríklad `L J E T A`, a v druhom behu ostatné. Pole berie aj jednotlivé kódy.

GitHub vypne plánované behy vo verejnom repozitári, v ktorom sa 60 dní nič nedialo. Potom ich treba na karte Actions znova zapnúť.

## Súbor témy

```yaml
poznamka: 01 Predmety/Fyzika/Názov.md   # iba videá mimo maturity
nazov: Kratší názov                      # nepovinné, inak názov poznámky
uvod: Prečo sa program zastaví presne tam, kde chcem?
sceny:
  - typ: pojmy
    nadpis: Tri pojmy
    bod: Jedna veta, ktorá sa vráti v zhrnutí
    polozky:
      - Pojem | vysvetlenie
      - Druhý | vysvetlenie
    hlas: Veta k prvému pojmu. / Veta k druhému pojmu.
otazka: Čo sa spýta skúšajúci?
odpoved: Krátka odpoveď.
hlasy:                      # nepovinné, iné znenie na čítanie nahlas
  odpoved: Krátka odpoveď so slovom namiesto čísla.
```

`hlas` je text, ktorý sa číta. ` / ` oddeľuje slová k jednotlivým prvkom na obrazovke. Častí má byť toľko, koľko je prvkov, alebo o jednu viac, potom je prvá úvodom k scéne. Čísla a značky v ňom píš slovom.

| Typ | Čo kreslí | Polia |
| --- | --- | --- |
| `pojmy` | pojem a vysvetlenie | `polozky` (2 – 6) |
| `tok` | kroky za sebou | `kroky` (2 – 8), `cyklus` |
| `spravy` | výmena správ | `ucastnici`, `spravy`: `A > B \| správa \| vysvetlenie` |
| `strom` | delenie na vetvy | `koren`, `vetvy`: `Vetva \| list; list` |
| `porovnaj` | tabuľka | `stlpce`, `riadky` |
| `os` | časová os | `body` (2 – 7) |
| `vypocet` | výpočet, posledný riadok je výsledok | `riadky` |
| `graf` | krivky, súradnice 0 – 100 | `x`, `y`, `krivky`, `znacky` |
| `stlpce` | stĺpcový graf | `hodnoty`, `jednotka` |
| `kod` | ukážka kódu | `kod`, `vysvetli`: `1-2 \| vysvetlenie` |
| `citat` | ukážka z diela | `text`, `autor`, `vyznam`, `zvyrazni` |
| `vztahy` | postavy a vzťahy | `uzly` (2 – 5), `hrany`: `A > B \| vzťah` |
| `vrstvy` | vrstvy na sebe, prvá je hore | `vrstvy` (2 – 7) |
| `veta` | rozbor vety alebo slova | `slova`, `pod` |
| `dej` | dejový oblúk | `body` (3 – 5) |

Téma má 4 až 7 scén. `bun run skontroluj` overí počty, neznáme polia, časti komentára, pretekajúci text a upozorní na čísla a mená, ktoré v poznámke nie sú. Upozornenie s otáznikom treba posúdiť, chyba kontrolu zastaví.

## Čo je kde

| Cesta | Obsah |
| --- | --- |
| `temy/` | obsah videí |
| `src/` | kreslenie: `Film.tsx` skladá video, `sceny/` má jednotlivé typy, `casovanie.ts` počíta časy |
| `scripts/` | kontrola, nahrávanie komentára, hudba a vykreslenie |

Hudba vzniká výpočtom v `scripts/zvuk.ts`, nepoužíva cudzie nahrávky. Remotion je pre jednotlivcov a malé tímy zadarmo, pre väčšie firmy [potrebuje licenciu](https://www.remotion.dev/license).
