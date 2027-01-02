---
title: "I04 – Jednotky a prenos dát"
predmet: "Prijímačky FIIT"
typ: "poznámky"
trieda: "IV.IST"
ročník_teraz: "IV.IST"
zdroj: "FIIT STU – zadania a riešenia prijímacích skúšok 2023 – 2026"
tags:
  - "fiit"
  - "prijímačky"
  - "informatika"
aktualizované: 2026-12-30
---

# I04 – Jednotky a prenos dát

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=I04)

> [!info] Okruh FIIT
> Výpočty veľkosti súborov a času prenosu. V okruhoch samostatne nie sú, v testoch sa však opakujú.

## Predpony

| Desiatkové | Dvojkové |
| --- | --- |
| kB = 1 000 B | KiB = 1 024 B |
| MB = $10^6$ B | MiB = $2^{20}$ B |
| GB = $10^9$ B | GiB = $2^{30}$ B |

Rýchlosť siete sa udáva v **bitoch** za sekundu (b), veľkosť súboru v **bajtoch** (B). Ôsmimi sa násobí takmer vždy.

$$t=\frac{\text{veľkosť v bajtoch}\cdot8}{\text{rýchlosť v bitoch za sekundu}}$$

**Príklad (9. 2. 2024 A).** 5 KiB kanálom 128 b/s: $5\cdot1024\cdot8:128=320$ s.

## Obrázok bez kompresie

$$\text{šírka}\cdot\text{výška}\cdot\text{farebná hĺbka v bitoch}:8$$

$640\cdot480\cdot24:8=921\,600$ B, čo je 900 KiB.

## Frekvencia

$3{,}2$ GHz znamená 3,2 miliardy taktov za sekundu.

## Kontrolné otázky

> [!question]- Ako dlho trvá prenos 5 KiB rýchlosťou 128 b/s?
> $5\cdot1024\cdot8:128=320$ s

> [!question]- Ako dlho trvá prenos 5 KiB rýchlosťou 512 b/s?
> 80 s

> [!question]- Z koľkých bajtov pozostáva 5 KiB súbor?
> 5 120 B

> [!question]- Koľko KiB má nekomprimovaný obrázok 640 × 480 s 24-bitovou farbou?
> 900 KiB

> [!question]- Koľko celých MB prenesieš za 2 s pri 10 Mbit/s?
> 2 MB. Je to 20 Mbit, teda 2,5 MB.

> [!question]- Stihne sa preniesť 3 GiB rýchlosťou 80 Mbit/s za 320 s?
> Nie, treba asi 322 s: $3\cdot2^{30}\cdot8:(80\cdot10^6)$

> [!question]- Koľko taktov za sekundu má procesor s 3,2 GHz?
> 3,2 miliardy

> [!question]- Aký je rozdiel medzi kB a KiB?
> kB = 1 000 B, KiB = 1 024 B

## Súvisiace

- [[Prijímačky FIIT]]
- [[T02 – Digitalizácia signálu a spracovanie informácií]]
- [[I03 – Číselné sústavy a kódovanie]]
