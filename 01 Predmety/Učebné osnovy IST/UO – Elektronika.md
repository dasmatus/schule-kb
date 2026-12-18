---
title: "UO – Elektronika"
predmet: "Elektronika"
skratka: "ELE"
typ: "učebné osnovy"
odbor: "2561 M informačné a sieťové technológie"
ročníky: "2. – 3."
hodín_spolu: 132
platnosť: "od 1. 9. 2026, začínajúc 1. ročníkom"
zdroj: "99 Zdroje/pdf/14_Elektronika_UO_ELE_IST.pdf"
trieda: "III.IST"
ročník_teraz: "IV.IST"
tags:
  - učebné-osnovy
  - ist
  - elektronika
  - číslicová-technika
aktualizované: 2026-12-18
---

# 🔌 Elektronika — učebné osnovy

> [!info] Zdrojový dokument
> `14_Elektronika_UO_ELE_IST.pdf` — [[14_Elektronika_UO_ELE_IST.pdf|otvoriť originál]]
> · súčasť ŠkVP SPŠE Hálova, vydané 1. 9. 2026

> [!abstract] V skratke
> | | |
> | --- | --- |
> | Ročníky a hodiny | 2. ročník — 2 h týždenne (66 h) · 3. ročník — 2 h týždenne (66 h) |
> | Druh | odborný predmet, teoretické vyučovanie; cvičenia (merania, simulácie) v laboratóriách na elektrotechnických meraniach |
> | Hodnotenie | známky 1 – 5 · ústna odpoveď, referát/prezentácia, písomná kontrolná práca, didaktický test, riešenie problému, aktivita; kontrolný test po celkoch, záverečná písomka v každom ročníku |
> | Väzby | elektrotechnika, [[Elektrotechnické merania]], odborná prax (elektronika I.), PC architektúra, [[Fyzika]] |

## O čom predmet je

V 2. ročníku súčiastky — lineárne, polovodičové (diódy, tranzistory,
tyristory) a optoelektronické, ďalej sieťové napájacie zdroje a základy
číslicovej techniky (Booleova algebra, kombinačné a sekvenčné obvody,
pamäte). V 3. ročníku obvody a systémy: spínané zdroje, zosilňovače
a operačné zosilňovače, oscilátory a generátory, elektromagnetické vlny
a modulácie, vysielače, obrazovky a televízna technika.

## Čo má žiak vedieť

**2. ročník**
- klasifikovať súčiastky (pasívne/aktívne, lineárne/nelineárne) a poznať ich vzorce a použitie
- vysvetliť vlastnú a nevlastnú vodivosť, PN priechod, VACH diódy, Zenerovu diódu a stabilizáciu
- vysvetliť bipolárny a unipolárny tranzistor (JFET, MOSFET), zapojenia SB, SE, SK; tyristor, diak, triak
- vysvetliť pojmy optoelektroniky, LED, fotosúčiastky, optróny, displeje a optické vlákna
- opísať sieťový zdroj: transformátor, usmerňovače, násobiče, deliče, filtre, stabilizátory
- definovať algebru logiky, minimalizovať funkcie (Karnaughova mapa, pravdivostná tabuľka), poznať TTL a CMOS
- počítať v binárnom kóde, prevádzať sústavy, opísať prevodníky, dekodéry, MUX/DX, sčítačku a ALU
- charakterizovať klopné obvody RS, D, JK, čítače, registre a typy pamätí

**3. ročník**
- opísať klasický a spínaný napájací zdroj
- definovať zosilňovač, jeho parametre a pracovné triedy, vypočítať Au, Ai, Ap jednostupňového zosilňovača
- opísať operačné zosilňovače (ideálne a reálne parametre, základné zapojenia)
- odlíšiť oscilátor od generátora, vysvetliť LC, RC a kryštálové oscilátory a preklápacie obvody
- vysvetliť elektromagnetické pole, antény, analógové, číslicové a impulzové modulácie
- popísať vysielače, klasifikovať obrazovky a vysvetliť princíp televízneho prenosu a digitálnej TV

## 2. ročník (66 h)

### Lineárne súčiastky — 5 h

- **Opakovanie z 1. ročníka** (2 h) — poznatky a výpočtové zručnosti z elektrotechniky
  *Pojmy:* poznatky a výpočty z elektrotechniky 1. ročníka
- **Klasifikácia súčiastok** (1 h) — rozdelenie podľa rôznych hľadísk
  *Pojmy:* pasívne, aktívne, lineárne, nelineárne, odporové, reaktančné súčiastky
- **Vlastnosti a parametre** (1 h) — teoretické vzorce
  *Pojmy:* parametre súčiastky
- **Konštrukcia, označovanie a použitie** (1 h)
  *Pojmy:* konštrukcia, označovanie lineárnych súčiastok

### Nelineárne polovodičové súčiastky — 12 h

- **Polovodič, vlastná a nevlastná vodivosť** (1 h) — súčiastky bez PN priechodu
  *Pojmy:* vlastná vodivosť, nevlastná vodivosť, termistor, varistor
- **PN priechod** (1 h) — javy v PN priechode, usmerňovací efekt
  *Pojmy:* PN priechod
- **Dióda** (1 h) — označenie, medzné a prevádzkové parametre, usmerňovacia dióda
  *Pojmy:* dióda, VACH
- **Zenerova dióda** (1 h) — princíp stabilizácie napätia
  *Pojmy:* Zenerova dióda, stabilizácia
- **Vf diódy** (1 h) — typy a vlastnosti
  *Pojmy:* vysokofrekvenčná dióda
- **Bipolárny tranzistor** (1 h) — rozdelenie, tranzistorový jav, rovnice tranzistora
  *Pojmy:* bipolárny tranzistor, tranzistorový jav
- **VACH tranzistorov** (1 h) — v zapojení SB a SE
  *Pojmy:* VACH, SB, SE
- **Zapojenia SB, SE, SK** (1 h) — vlastnosti zapojení
  *Pojmy:* SB, SE, SK
- **Unipolárne tranzistory** (2 h) — rozdelenie; štruktúra a funkcia, H a Y rovnice, význam parametrov
  *Pojmy:* JFET, MOSFET, plávajúce hradlo, riadiace hradlo
- **Ďalšie polovodičové súčiastky** (1 h) — aplikácie; integrované obvody a technológia ich výroby
  *Pojmy:* diak, tyristor, triak, integrovaný obvod
- **Opakovanie a kontrolný test** (1 h)

### Optoelektronické súčiastky — 8 h

- **Základné pojmy, svetlo** (2 h) — pojmy optoelektroniky, delenie svetelného žiarenia
  *Pojmy:* vlnová dĺžka, svetelné žiarenie
- **Rozdelenie optoelektronických súčiastok** (1 h) — podľa princípu činnosti
  *Pojmy:* optoelektronická súčiastka
- **LED a fotosúčiastky** (1 h) — princípy a typy
  *Pojmy:* LED, fotorezistor, fotodióda, fototranzistor
- **Optróny** (1 h)
  *Pojmy:* optrón
- **Displeje** (1 h) — typy a zapojenie
  *Pojmy:* LCD, LED, OLED
- **Optické vlákna a káble** (1 h) — druhy, vlastnosti, výhody
  *Pojmy:* optické vlákno, optický kábel
- **Opakovanie a kontrolný test** (1 h)

### Sieťové napájacie zdroje — 14 h

- **Druhy napájacích zdrojov** (1 h)
  *Pojmy:* sieťový napájací zdroj
- **Vlastnosti a charakteristiky zdrojov** (2 h) — zaťažovacie charakteristiky, prispôsobenie zdroja a spotrebiča
  *Pojmy:* zaťažovacia charakteristika, prispôsobenie
- **Bloková schéma zdroja** (2 h) — bloky klasického zdroja, funkcia sieťového transformátora
  *Pojmy:* bloková schéma, sieťový transformátor
- **Usmerňovače** (3 h) — zapojenie a činnosť 1-fázových jednocestných a dvojcestných, príklad 3-fázového
  *Pojmy:* jednocestný, dvojcestný, trojfázový usmerňovač
- **Zdvojovače a násobiče napätia** (1 h)
  *Pojmy:* zdvojovač, násobič napätia
- **Deliče napätia** (1 h) — výpočet a návrh odporového deliča
  *Pojmy:* odporový delič
- **Filtrácia v usmerňovačoch** (1 h) — frekvenčné filtre a ich druhy
  *Pojmy:* filter, filtrácia
- **Stabilizácia napätia** (1 h) — princíp filtrov, význam stabilizátorov
  *Pojmy:* stabilizátor
- **Pasívne a aktívne stabilizátory** (1 h) — integrované stabilizátory, impulzné zdroje
  *Pojmy:* integrovaný stabilizátor, impulzný zdroj
- **Opakovanie a kontrolný test** (1 h)

### Základy číslicovej techniky — 10 h

- **Logika a logické funkcie** (1 h) — algebra logiky, základné zákony
  *Pojmy:* logická funkcia, Booleova algebra
- **Booleova algebra a forma zápisu** (1 h) — základné funkcie a ich aplikácia
  *Pojmy:* základné logické funkcie
- **Minimalizácia logických funkcií** (2 h) — algoritmy, algebrická a grafická forma
  *Pojmy:* minimalizácia
- **Karnaughova mapa** (1 h)
  *Pojmy:* Karnaughova mapa
- **Pravdivostná tabuľka** (1 h)
  *Pojmy:* pravdivostná tabuľka
- **Realizácia logických obvodov** (1 h) — typy logických obvodov
  *Pojmy:* kontaktové, bezkontaktné, kombinačné, sekvenčné obvody
- **Logické integrované obvody** (1 h) — vybrané kombinačné LIO
  *Pojmy:* logický integrovaný obvod
- **Technológie TTL a CMOS** (1 h)
  *Pojmy:* TTL, CMOS
- **Opakovanie a kontrolný test** (1 h)

### Kombinačné logické obvody (KLO) — 8 h

- **Matematické operácie v binárnom kóde** (2 h) — prevody medzi sústavami
  *Pojmy:* desiatková, dvojková, šestnástková sústava, BCD
- **Kódy vo výpočtovej technike** (1 h)
  *Pojmy:* BCD kód, šestnástková sústava
- **Technická realizácia KLO** (2 h) — vybrané prevodníky a dekodéry
  *Pojmy:* prevodník, dekodér (detektor)
- **Prevodník kódu a dekodéry** (1 h) — funkcia
  *Pojmy:* prevodník kódu
- **Multiplexor a demultiplexor** (1 h)
  *Pojmy:* MUX, DX
- **Sčítačka a ALU** (1 h)
  *Pojmy:* sčítačka, ALU

### Sekvenčné logické obvody (SLO) — 5 h

- **Rozdelenie SLO** (1 h) — preklápacie obvody
  *Pojmy:* nesynchronizované, synchronizované obvody
- **Klopné obvody** (1 h)
  *Pojmy:* RS, D, JK
- **RS z hradiel NAND a NOR** (1 h)
  *Pojmy:* NAND, NOR
- **Integrované SLO** (1 h)
  *Pojmy:* integrovaný sekvenčný obvod
- **Čítače a posuvné registre** (1 h)
  *Pojmy:* asynchrónny binárny čítač, dekadický čítač, posuvný register

### Pamäte číslicových obvodov — 4 h

- **Typy a parametre pamätí** (3 h) — typy, parametre, porovnanie podľa vlastností a použitia
  *Pojmy:* pamäť, parametre pamätí
- **Záverečná písomka a skúšanie** (1 h) — komplexné vedomosti za 2. ročník

## 3. ročník (66 h)

### Opakovanie ELE z 2. ročníka — 5 h

- **Opakovanie** (4 h) — polovodiče a diódy; tyristory, triaky a optoelektronika; Booleova algebra a logické obvody; KLO, SLO a pamäte
  *Pojmy:* dióda, tyristor, triak, Booleova algebra, KLO, SLO
- **Kontrolný test z 2. ročníka** (1 h)

### Sieťové spínané napájacie zdroje — 3 h

- **Klasický napájací zdroj** (1 h) — zloženie a princíp
  *Pojmy:* klasický zdroj
- **Spínaný zdroj** (1 h) — bloková schéma a činnosť
  *Pojmy:* spínaný napájací zdroj
- **Vlastnosti a aplikácie** (1 h) — oblasti a dôvody použitia
  *Pojmy:* spínaný zdroj, použitie

### Zosilňovače — 16 h

- **Rozdelenie a bloková schéma** (1 h)
  *Pojmy:* zosilňovač
- **Parametre zosilňovačov** (1 h)
  *Pojmy:* napäťové, prúdové, výkonové zosilnenie, zisk, účinnosť
- **Opakovanie – tranzistor** (1 h) — princíp a základné zapojenia
  *Pojmy:* tranzistor
- **Základné tranzistorové zosilňovače** (2 h) — spätná väzba, zapojenia, jednostupňový zosilňovač
  *Pojmy:* spätná väzba, jednostupňový zosilňovač
- **Pracovné triedy** (2 h) — vlastnosti tried, nastavenie a stabilizácia pracovného bodu
  *Pojmy:* pracovná trieda, pracovný bod
- **Jednostupňový tranzistorový zosilňovač** (1 h) — výpočet zosilnení, stabilizačný obvod
  *Pojmy:* Au, Ai, Ap
- **Viacstupňové zosilňovače** (1 h) — návrh jednostupňového, zapojenia viacstupňových
  *Pojmy:* viacstupňový zosilňovač
- **Jednosmerné zosilňovače** (1 h) — vlastnosti, použitie, schémy
  *Pojmy:* jednosmerný zosilňovač
- **Výkonové zosilňovače** (1 h) — druhy, vlastnosti, schémy
  *Pojmy:* výkonový zosilňovač
- **Operačné zosilňovače** (4 h) — základné pojmy, vlastnosti a použitie, ideálne vs. reálne parametre, základné zapojenia, integrované zosilňovače
  *Pojmy:* operačný zosilňovač, ideálny OZ, reálny OZ
- **Opakovanie a kontrolný test** (1 h)

### Generátory signálov — 16 h

- **Oscilátor vs. generátor** (1 h) — rozdiel a určenie
  *Pojmy:* oscilátor, generátor
- **Vlastnosti a parametre oscilátorov** (1 h)
  *Pojmy:* parametre oscilátora
- **Tlmené a netlmené kmity** (1 h)
  *Pojmy:* tlmené kmity, netlmené kmity
- **Princíp činnosti oscilátora** (1 h)
  *Pojmy:* oscilátor
- **Zapojenia oscilátorov** (1 h) — schémy typov oscilátorov
  *Pojmy:* zapojenie oscilátora
- **LC oscilátor** (1 h)
  *Pojmy:* LC oscilátor
- **RC oscilátor** (1 h)
  *Pojmy:* RC oscilátor
- **Kryštál a kryštálom riadený oscilátor** (2 h)
  *Pojmy:* kryštál, kryštálový oscilátor
- **Generátory neharmonických signálov** (2 h) — príklady a princíp
  *Pojmy:* pílový, pravouhlý priebeh
- **Preklápacie obvody** (2 h) — charakteristika, schémy zapojení
  *Pojmy:* astabilný, monostabilný, bistabilný obvod
- **Schmittov preklápací obvod** (1 h)
  *Pojmy:* Schmittov obvod
- **IO na generovanie signálov** (1 h)
  *Pojmy:* integrovaný obvod
- **Opakovanie a kontrolný test** (1 h)

### Vznik a šírenie elektromagnetických vĺn — 8 h

- **Elektromagnetické pole** (2 h) — základné pojmy, vlastnosti, šírenie vĺn
  *Pojmy:* elektromagnetické pole, elektromagnetická vlna
- **Antény** (2 h) — určenie, rozdelenie, princíp činnosti
  *Pojmy:* anténa
- **Modulácia a demodulácia** (1 h) — význam
  *Pojmy:* modulácia, demodulácia
- **Analógová a číslicová modulácia** (1 h)
  *Pojmy:* analógová modulácia, číslicová modulácia
- **Impulzová modulácia** (1 h) — PCM a ďalšie typy
  *Pojmy:* impulzová modulácia, PCM
- **Opakovanie a kontrolný test** (1 h)

### Rozhlasové vysielače a prijímače — 3 h

- **Druhy vysielačov** (1 h)
  *Pojmy:* vysielač
- **Vlastnosti vysielačov** (1 h)
  *Pojmy:* demodulácia
- **Parametre vysielačov** (1 h) — rozdelenie rozhlasových prijímačov
  *Pojmy:* parametre vysielača, rozhlasový prijímač

### Obrazovky — 7 h

- **Rozdelenie obrazoviek** (1 h) — podľa rôznych kritérií
  *Pojmy:* obrazovka, zobrazovač
- **Obrazovka osciloskopu** (1 h)
  *Pojmy:* osciloskop
- **CRT obrazovka** (1 h) — princíp, zloženie, vychyľovací systém
  *Pojmy:* CRT, vychyľovací systém
- **LCD panel** (1 h)
  *Pojmy:* LCD
- **Plazmový panel** (1 h)
  *Pojmy:* plazma
- **LED a OLED panel** (1 h)
  *Pojmy:* LED, OLED
- **Opakovanie a kontrolný test** (1 h)

### Televízna technika — 8 h

- **Princíp televízneho prenosu** (1 h)
  *Pojmy:* televízny prenos
- **Farebná televízia** (1 h)
  *Pojmy:* farebný televízny prenos
- **TV vysielač a prijímač** (1 h) — bloková schéma
  *Pojmy:* televízny vysielač, televízny prijímač
- **Digitalizácia obrazových signálov** (1 h)
  *Pojmy:* digitalizácia
- **Digitálna TV** (1 h)
  *Pojmy:* digitálna televízia
- **Televízne sústavy** (1 h) — normy, TV štúdio
  *Pojmy:* televízna sústava, norma
- **Opakovanie a záverečná písomka** (2 h) — komplexné vedomosti za 3. ročník

## Na čo si dať pozor

- Takmer každý tematický celok končí **kontrolným testom**; oba ročníky končia **záverečnou písomkou**.
- Cvičenia (simulované aj reálne merania) prebiehajú v laboratóriách v rámci elektrotechnických meraní, s delením triedy na skupiny.
- Učebnica: Maťátko, J.: *Elektronika* (Bratislava 2005) a interné skriptá.

## Súvisiace

- [[T05 – Polovodiče]] — PN priechod, diódy, usmerňovače, tranzistor, tyristor a triak
- [[T01 – Základy číslicovej techniky]] — Booleova algebra, KLO, SLO, čítače a registre
- [[T02 – Digitalizácia signálu a spracovanie informácií]] — signály, A/D a D/A prevod
- [[Elektronika a obvody – TČOZ]] — elektrotechnické podotázky TČOZ
- [[Pamäte]] — pamäte v počítači (IST)
- [[UO – Elektrotechnika]] · [[UO – Elektrotechnické merania]] — nadväzujúce predmety
- [[Učebné osnovy IST]] — všetky predmety odboru
