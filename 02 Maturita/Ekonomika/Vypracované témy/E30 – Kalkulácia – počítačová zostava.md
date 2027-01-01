---
title: "E30 – Kalkulácia – počítačová zostava"
predmet: "Ekonomika"
typ: "maturitná téma"
okruh: "ekonomika"
číslo: 30
stav: "vypracované"
tags:
  - maturita
  - ekonomika
  - vypracovaná-téma
---

# E30 – Kalkulácia – počítačová zostava

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=E30)

> [!abstract] Zadanie
> dokáže vypočítať pre navrhnutú počítačovú zostavu náklady na dodávku hardvérového zariadenia potrebného pre aplikácie, ktoré umožňujú: prehrávať multimediálny obsah pamäťových médií, upravovať fotografie a video, hranie nenáročných počítačových hier

## 1. Vymedzenie pojmu

**Kalkulácia** je spôsob zisťovania alebo predbežného stanovenia [[Náklady|nákladov]], marže a ceny na kalkulačnú jednotku – v tomto prípade na jednu zostavenú počítačovú zostavu (hardvérové zariadenie). Základom je **[[Kalkulácia|kalkulačný vzorec]]**, ktorý postupne pripočítava jednotlivé druhy nákladov k priamemu materiálu, až kým sa nedospeje k predajnej cene.

Typický [[Kalkulácia|kalkulačný vzorec]]:

1. priamy materiál,
2. priame [[Mzda|mzdy]],
3. ostatné [[Náklady|priame náklady]],
4. výrobná (prevádzková) réžia,
5. **vlastné náklady výroby** (súčet položiek 1 až 4),
6. správna réžia,
7. **vlastné náklady výkonu** (súčet položiek 1 až 6),
8. zisk (zisková prirážka),
9. **predajná cena bez DPH**,
10. DPH,
11. **predajná cena s DPH**.

Pri tvorbe ceny podľa nákladov sa najčastejšie používa **prirážková metóda** – podnik vyčísli celkové náklady na jednotku výkonu a k nim pripočíta ziskovú prirážku.

## 2. Členenie a charakteristika

Zadanie požaduje navrhnúť hardvér pre tri typy úloh, z ktorých vyplývajú nároky na komponenty:

- **prehrávanie multimediálneho obsahu** (video, hudba z pamäťových médií) – nízke nároky na výkon, dôležitá je len dostatočná pripojiteľnosť a stabilný výkon procesora a grafiky pre dekódovanie videa,
- **úprava fotografií a videa** – vyššie nároky na **procesor (CPU)**, **operačnú pamäť (RAM)** a rýchle **úložisko (SSD)**, pri strihu videa pomáha aj výkonnejšia grafická karta (hardvérová akcelerácia),
- **hranie nenáročných počítačových hier** – vyžaduje samostatnú (dedikovanú) **grafickú kartu** aspoň nižšej strednej triedy, keďže integrovaná grafika procesora by na plynulý chod hier nestačila.

Z týchto požiadaviek vychádza návrh vyváženej zostavy strednej triedy (nie hráčsky „high-end“, ale ani základný kancelársky počítač).

Náklady na dodávku hardvéru sa z pohľadu firmy (napr. IT firmy alebo e-shopu s komponentmi, ktorá zostavu zákazníkovi dodáva a montuje) delia na:

- **priamy materiál** – nákupná cena jednotlivých hardvérových komponentov,
- **priame [[Mzda|mzdy]]** – práca technika pri zostavení, inštalácii a otestovaní zariadenia,
- **réžiu** – podiel spoločných nákladov firmy (prenájom predajne/dielne, energie, správa) pripadajúci na túto zákazku,
- **zisk** – zisková prirážka firmy,
- **DPH** – daň z pridanej hodnoty, ktorú firma pripočíta k predajnej cene.

## 3. Postup / vzorce / výpočet

> [!info] Modelový výpočet
> Ceny komponentov sa v čase aj podľa dodávateľa výrazne menia, preto nasledujúca tabuľka používa ilustračné (modelové) ceny zodpovedajúce strednej triede zostavy. Postup kalkulácie (kalkulačný vzorec) zostáva rovnaký aj pri reálnych, aktuálnych cenách, ktoré treba pred použitím overiť v cenníku konkrétneho dodávateľa.

**Navrhnutá zostava a cena komponentov (priamy materiál):**

| Komponent | Modelová cena |
| --- | --- |
| Procesor (stredná trieda, 6 jadier) | 120 € |
| Základná doska | 90 € |
| Operačná pamäť 16 GB | 45 € |
| SSD disk (NVMe, 500 GB) | 35 € |
| Grafická karta (nižšia stredná trieda) | 220 € |
| Zdroj (550 W) | 45 € |
| Skriňa | 45 € |
| **Priamy materiál spolu** | **600 €** |

**Kalkulácia nákladov a ceny:**

- Priamy materiál: **600 €**
- Priama mzda (montáž, inštalácia OS a ovládačov, test – 2 hodiny × 15 €/hod): **30 €**
- Priame náklady spolu: 600 € + 30 € = **630 €**
- Výrobná a správna réžia (napr. 15 % z priamych nákladov): 630 € × 0,15 = **94,50 €**
- **Vlastné náklady výkonu:** 630 € + 94,50 € = **724,50 €**
- Zisková prirážka (napr. 10 % z vlastných nákladov): 724,50 € × 0,10 = **72,45 €**
- **Predajná cena bez DPH:** 724,50 € + 72,45 € = **796,95 €**
- DPH (základná sadzba 23 %, platná od 1. 1. 2025 aj v roku 2026): 796,95 € × 0,23 = **183,30 €**
- **Predajná cena s DPH:** 796,95 € + 183,30 € = **980,25 €**

Zákazník by za takto navrhnutú a zostavenú počítačovú zostavu zaplatil približne **980 €**, pričom firme z tejto ceny ostáva po odpočítaní nákladov zisk **72,45 €** pred zdanením jej vlastného hospodárskeho výsledku.

## 4. Príklad z praxe

Uvedený postup zodpovedá bežnej praxi malej **IT firmy alebo e-shopu s komponentmi**, ktorý zostavuje počítače na mieru podľa požiadaviek zákazníka. Zákazník príde s požiadavkou „chcem počítač na sledovanie filmov, úpravu fotiek z dovolenky, strih videa z dronu a občas si zahrať menej náročnú hru“ – predajca na základe toho navrhne konkrétnu zostavu komponentov (ako v tabuľke vyššie), vypočíta jej obstarávaciu cenu, pripočíta si prácu za zostavenie a otestovanie, réžiu prevádzky a primeraný zisk, a takto stanovenú cenu (s DPH) ponúkne zákazníkovi ako konečnú cenu zostavy.

Firma pritom musí sledovať aj **ceny [[Konkurencia|konkurencie]]** (iné e-shopy s podobnou konfiguráciou) – ak by bola jej cena podstatne vyššia ako u [[Konkurencia|konkurencie]] pri porovnateľnom výkone, riskuje stratu zákazníka; ak by bola príliš nízka, mohla by nedostatočne pokryť svoje náklady a neprimerane znížiť zisk.

## Doplnené z osnov

### Ako sa určí percento réžie (réžijná prirážka)

Réžiu nemožno priradiť ku konkrétnej zostave priamo (nájom predajne sa platí, aj keď sa žiadna zostava nepredá). Preto sa na zákazky **rozpočíta** pomocou rozvrhovej základne – najčastejšie priamych nákladov alebo priamych miezd:

**Réžijná prirážka (%) = réžijné náklady za obdobie : rozvrhová základňa za obdobie × 100**

*Príklad (modelové čísla za mesiac):*

| Réžijný náklad | Suma |
|---|---|
| nájom predajne a dielne | 900 € |
| energie | 300 € |
| účtovníctvo a administratíva | 600 € |
| odpisy náradia a meracích prístrojov | 150 € |
| internet, softvér | 150 € |
| **Réžia spolu** | **2 100 €** |

Priame náklady (materiál + priame mzdy) všetkých zákaziek za mesiac = 14 000 €.

Réžijná prirážka = 2 100 : 14 000 × 100 = **15 %** – presne toto percento sa použilo v kalkulácii vyššie (630 € × 0,15 = 94,50 €).

- **výrobná (prevádzková) réžia** – súvisí s dielňou (náradie, energia dielne, odpisy prístrojov),
- **správna réžia** – súvisí s riadením firmy (vedenie, účtovníctvo, kancelária).

Réžia je prevažne **fixný náklad** – keď firma predá menej zákaziek, rovnaká réžia sa rozpočíta na menej zostáv a réžia na jednu zostavu rastie.

### DPH v kalkulácii: platiteľ a neplatiteľ DPH

Ceny komponentov v e-shopoch sú zvyčajne **s DPH**. Ako s nimi počítať, závisí od toho, či je firma platiteľ DPH:

| | Platiteľ DPH | Neplatiteľ DPH |
|---|---|---|
| Nákup materiálu | DPH na vstupe si **odpočíta** → materiál v kalkulácii **bez DPH** | DPH si odpočítať nemôže → DPH je jeho **náklad**, materiál počíta **s DPH** |
| Predaj | k cene bez DPH **pripočíta 23 %** (sadzba 2026) a DPH odvedie štátu | DPH **nepripočítava** |

*Príklad (rovnaká zostava, rovnaké percentá):*

- **Platiteľ** (výpočet v časti 3): materiál 600 € bez DPH → cena pre zákazníka **980,25 €** s DPH. Štátu odvedie DPH na výstupe 183,30 € − DPH na vstupe 600 × 0,23 = 138 € → **45,30 €**.
- **Neplatiteľ:** materiál 600 × 1,23 = 738 € + mzda 30 € = 768 €; réžia 15 % = 115,20 € → vlastné náklady 883,20 €; zisk 10 % = 88,32 € → **cena 971,52 €** (bez pripočítania DPH).

Pre zákazníka – súkromnú osobu – je cena podobná. Firma, ktorá je sama platiteľom DPH, však od platiteľa môže DPH z faktúry odpočítať, kým od neplatiteľa nie.

### Kedy je zákazka zisková a kedy stratová

Firma dosahuje na zákazke **zisk**, ak je **cena bez DPH vyššia ako vlastné náklady výkonu** (tu 724,50 €), a **stratu**, ak je nižšia. DPH sa do porovnania nezapočítava – platiteľ ju len odvádza.

*Príklad:* Konkurencia ponúka podobnú zostavu za nižšiu cenu a firma zvažuje, za koľko ju môže predať:

| Cena s DPH | Cena bez DPH (cena : 1,23) | Výsledok (cena bez DPH − 724,50 €) |
|---|---|---|
| 980,25 € | 796,95 € | **zisk 72,45 €** |
| 900,00 € | 731,71 € | **zisk 7,21 €** |
| 880,00 € | 715,45 € | **strata 9,05 €** |

Pod 891,14 € s DPH (= 724,50 × 1,23) by firma predávala pod vlastnými nákladmi. Ak chce byť lacnejšia, musí **znížiť náklady** – lacnejší dodávateľ komponentov, rýchlejšia montáž, nižšia réžia na kus vďaka väčšiemu počtu zákaziek.

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ objasniť podstatu nákladov – priamy materiál, priame mzdy, réžia — *1. Vymedzenie pojmu*, *2. Členenie a charakteristika* · Ekonomika, 3. r.
- ✅ zostaviť kalkuláciu ceny podľa kalkulačného vzorca so ziskovou prirážkou a DPH — *3. Postup / vzorce / výpočet* · Ekonomika, 3. r.
- ➕ vysvetliť, ako sa nepriame náklady (réžia) rozpočítajú na výkon — *Ako sa určí percento réžie (réžijná prirážka)* · Ekonomika, 3. r.
- ➕ správne zahrnúť DPH do kalkulácie (platiteľ a neplatiteľ DPH) — *DPH v kalkulácii: platiteľ a neplatiteľ DPH* · Ekonomika, 3. r.
- ➕ vysvetliť, kedy podnik dosahuje zisk a kedy stratu, a ako znížiť náklady — *Kedy je zákazka zisková a kedy stratová* · Ekonomika, 3. r.

## 5. Zhrnutie na ústnu odpoveď

- Kalkulácia ceny hardvérovej zostavy postupuje podľa kalkulačného vzorca: priamy materiál + priame mzdy + réžia = vlastné náklady výkonu; k nim sa pripočíta zisk (predajná cena bez DPH) a napokon DPH (predajná cena s DPH).
- Voľba komponentov vychádza z požiadaviek úlohy: multimédiá a foto/video úprava kladú nároky na CPU, RAM a SSD, hranie hier vyžaduje samostatnú grafickú kartu.
- V modelovom príklade: priamy materiál 600 € + práca 30 € + réžia 94,50 € = vlastné náklady 724,50 €; po pripočítaní [[Zisk|zisku]] (10 %) a DPH (23 %) vychádza predajná cena cca 980 € s DPH.
- Použitá metóda tvorby ceny je **prirážková metóda** (náklady + prirážka na zisk), ktorú je vhodné porovnať aj s cenou konkurencie.

## Súvisiace poznámky

- [[E13 – Cenová politika podniku]]
- [[E11 – Náklady a výnosy podniku]]
- [[E31 – Kalkulácia – dátová dvojzásuvka]]

## Kontrolné otázky

> [!question]- Aký je kalkulačný vzorec?
> Priamy materiál + priame mzdy + ostatné priame náklady + výrobná réžia =
> vlastné náklady výroby; + správna réžia = vlastné náklady výkonu; + zisk =
> cena bez DPH; + DPH = cena s DPH.

> [!question]- Aké komponenty treba na multimédiá, úpravu fotiek a nenáročné hry?
> Procesor strednej triedy, 16 GB RAM, rýchly SSD, dedikovaná grafická karta
> nižšej strednej triedy, kvalitný zdroj.

> [!question]- Prečo nestačí integrovaná grafika?
> Na plynulé hry a akceleráciu strihu videa nemá dostatočný výkon.

> [!question]- Vypočítaj cenu zostavy z materiálu 600 €.
> Materiál 600 € + mzda 30 € = 630 €; réžia 15 % = 94,50 € → 724,50 €; zisk 10 % = 72,45 € →
> 796,95 € bez DPH; DPH 23 % → 980,25 €.

> [!question]- Akú metódu tvorby ceny si použil?
> Nákladovú prirážkovú – k vlastným nákladom sa pripočíta zisková prirážka.

> [!question]- Čo patrí do priamej mzdy pri dodávke zostavy?
> Práca technika – montáž, inštalácia OS a ovládačov, test.

> [!question]- Ako sa vypočíta réžijná prirážka?
> Réžijné náklady za obdobie : rozvrhová základňa (napr. priame náklady) ×
> 100. Napr. 2 100 € : 14 000 € = 15 %.

> [!question]- Ako sa líši kalkulácia platiteľa a neplatiteľa DPH?
> Platiteľ počíta materiál bez DPH (odpočíta si ju) a k cene pripočíta 23 %.
> Neplatiteľ má DPH z nákupu ako náklad a k cene DPH nepripočítava.

> [!question]- Pri akej cene by firma predávala zostavu so stratou?
> Ak je cena bez DPH nižšia ako vlastné náklady 724,50 €, teda pod asi 891 € s
> DPH. Napr. pri 880 € s DPH je strata 9,05 €.
