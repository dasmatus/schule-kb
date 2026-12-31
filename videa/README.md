# Videá k maturitným témam

Krátke vysvetľujúce video ku každej zo 153 tém v `02 Maturita`. Video je kód: obsah jednej témy je jeden súbor `temy/<KÓD>.yml`, obraz z neho kreslí [Remotion](https://www.remotion.dev) a komentár číta ElevenLabs.

Fakty pochádzajú z poznámky danej témy. Keď sa zmení poznámka, treba upraviť aj jej `.yml`. Videá k angličtine sú po anglicky, rovnako ako poznámky.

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

```bash
bun run hlas --odhad        # koľko znakov ešte treba nahrať, nič neposiela
bun run hlas T16            # nahrá komentár jednej témy
bun run render T16          # vykreslí video s komentárom
```

Kľúč patrí do premennej `ELEVENLABS_API_KEY`, nikdy nie do repozitára. V `hlas.json` je model, nastavenia a ID slovenského a anglického hlasu. Oba hlasy treba vyplniť pred prvým nahrávaním.

- Jedna téma má približne 1 300 znakov.
- Skript pred každou témou zistí zostatok na účte a zastaví sa skôr, než by ho prekročil. Platené prečerpanie povolí až prepínač `--aj-platene`.
- Nahrávky sú v `hlas/` pod odtlačkom textu, hlasu a nastavení. Nezmenený text sa druhýkrát neplatí.
- Bez nahrávok sa video vykreslí tiež, len s hudbou a s časom na čítanie. S nahrávkami sa dĺžka scén riadi hlasom.
- `HLAS=skusobny bun run render T16` napodobní dĺžku komentára bez volania služby.

`hlas/`, `out/` a `src/temy.gen.json` git ignoruje.

## Súbor témy

```yaml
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
