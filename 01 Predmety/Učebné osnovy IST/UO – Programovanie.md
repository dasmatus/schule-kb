---
title: "UO – Programovanie"
predmet: "Programovanie"
skratka: "PRO"
typ: "učebné osnovy"
odbor: "2561 M informačné a sieťové technológie"
ročníky: "1. – 4."
hodín_spolu: 258
platnosť: "od 1. 9. 2026, začínajúc 1. ročníkom"
zdroj: "99 Zdroje/pdf/21_Programovanie_UO_PRO_IST.pdf"
trieda: "III.IST"
ročník_teraz: "IV.IST"
tags:
  - učebné-osnovy
  - ist
  - programovanie
  - cpp-csharp
aktualizované: 2026-12-18
---

# 💻 Programovanie — učebné osnovy

> [!info] Zdrojový dokument
> `21_Programovanie_UO_PRO_IST.pdf` — [[21_Programovanie_UO_PRO_IST.pdf|otvoriť originál]]
> · súčasť ŠkVP SPŠE Hálova, vydané 1. 9. 2026

> [!abstract] V skratke
> | | |
> | --- | --- |
> | Ročníky a hodiny | 1. – 3. ročník — 2 h týždenne (66 h) · 4. ročník — 2 h týždenne (60 h) · spolu 258 h |
> | Jazyky a nástroje | 1. r.: algoritmy, vývojové diagramy, C++ (konzola) · 2. r.: C++ — súbory, dynamické polia, OOP, STL (`vector`), aplikácie s GUI · 3. r.: C# a .NET — OOP, výnimky, kolekcie, GUI a kreslenie, súbory · 4. r.: C# — úložiská údajov, serializácia, databázy, opakovanie k maturite · prostredie MS Visual Studio |
> | Druh | odborný predmet, prevažne praktický; delenie na 2 skupiny, každý žiak pri vlastnom PC |
> | Hodnotenie | známky 1 – 5 · body za praktické zadania, didaktické testy k celkom a záverečnú ročníkovú prácu (softvérový projekt, aj tímový); zohľadňuje sa kvalita a čitateľnosť kódu, samostatnosť a obhajoba projektu pred triedou |
> | Väzby | odborná prax (softvérové aplikácie, rozvoj odboru, webové technológie, databázové aplikácie), [[Matematika]], [[Anglický jazyk]] |

## O čom predmet je

Algoritmizácia a programovanie v C++ a C# na platforme .NET: od algoritmov
a vývojových diagramov cez premenné, riadiace príkazy, polia, funkcie
a súbory až po objektovo orientované programovanie a aplikácie s grafickým
rozhraním. Výučba je prevažne praktická — žiaci väčšinu času programujú
a robia projekty, teória je len nevyhnutný základ. Učivo 4. ročníka je
zhrnutím k maturitným témam TČOZ z programovania.

## Čo má žiak vedieť

**1. ročník**
- vysvetliť algoritmus, jeho vlastnosti a etapy algoritmizácie, nakresliť a čítať vývojový diagram
- vysvetliť zdrojový vs. strojový kód a kompiláciu, štruktúru programu v C++ s funkciou `main()`
- deklarovať premenné základných typov, robiť vstupy a výstupy cez konzolu, konverzie, výpočty s matematickými funkciami
- vetvenie (`if – else`, ternárny operátor, `switch`), cykly `while`, `do while`, `for`, `break`, `continue`, náhodné čísla
- jednorozmerné pole, maximum a minimum, reťazec ako pole znakov
- vlastné funkcie s parametrami a návratovou hodnotou, preťažovanie
- otvoriť, čítať, zapisovať a zatvoriť súbor, prepojiť súbor s poľom

**2. ročník**
- rozlíšiť binárne a znakové súbory, čítať z nich a zapisovať do nich, vyprázdniť I/O prúd
- prepájať polia, kontajnery a súbory
- OOP: trieda, objekt, prístupové modifikátory, zapuzdrenie, prístupové metódy, konštruktory, dedičnosť, predefinovanie metód, statické členy
- vytvoriť GUI, používať komponenty, nastavovať ich vlastnosti a obsluhovať udalosti

**3. ročník**
- charakterizovať virtuálne behové prostredie a štruktúru objektového programu
- premenné so silnou typovou kontrolou, výrazy, trieda `Math`, `Random`, alokácia cez `new`, garbage collector
- vetvenie, cykly vrátane `foreach`, práca s reťazcami
- OOP v C# (triedy, konštruktory, dedičnosť, statické členy)
- plátno a kreslenie útvarov, rastrové obrázky
- čítať a zapisovať binárne a znakové súbory objektovým prístupom

**4. ročník**
- zopakovať a systematizovať celé učivo 1. – 3. ročníka (algoritmy, C++ aj C#, OOP)
- súčasne používať rôzne úložiská údajov, správne používať výnimky
- vytvárať komplexnejšie aplikácie s grafickým rozhraním

## 1. ročník (66 h)

### Algoritmy a vývojové diagramy — 6 h

- **Úvodná hodina, BOZP** (1 h) — bezpečnosť a ochrana zdravia v počítačovej učebni
- **Algoritmus** (2 h) — vlastnosti, zložky, etapy algoritmizácie, príklady, zložitosť; zostaviť jednoduchý algoritmus
- **Vývojový diagram** (1 h) — značky, zostavenie a interpretácia diagramu
- **Číselné sústavy a kódovacie tabuľky** (2 h) — prevody medzi sústavami, orientácia v kódovacích tabuľkách

### Vyšší programovací jazyk — 6 h

- **Programovací jazyk C++** (2 h) — vznik, história, charakteristika; preložiť jednoduchý zdrojový kód
  *Pojmy:* vyšší programovací jazyk, zdrojový kód, kompilácia, program
- **Štruktúra programu** (2 h) — základná štruktúra, lexikálne jednotky
  *Pojmy:* lexikálne jednotky, funkcia `main()` – vstupný bod programu
- **Formát zdrojového kódu** (2 h) — zaužívané formátovanie, typy komentárov
  *Pojmy:* komentáre, výpis literálov pomocou `cout`

### Základné vstupno-výstupné operácie s premennými, výpočty — 12 h

- **Premenná** (4 h) — pojem premenná, deklarácia, základné údajové typy
  *Pojmy:* deklarácia premennej, základné údajové typy
- **Výstupy z premenných pomocou `cout`** (4 h) — výstupy a vstupy premenných rôznych typov
  *Pojmy:* vstupy do premenných pomocou `cin`
- **Matematické funkcie** (4 h) — používanie matematických funkcií

### Riadiace príkazy — 22 h

- **Relačné operátory a výrazy** (2 h) — tvorba a vyhodnotenie relačných operácií
- **Logické operátory a výrazy** (4 h) — logické operácie, štruktúra `if else`, ternárny operátor
  *Pojmy:* podmienený príkaz `if else`, ternárny operátor `?`
- **Príkaz `switch`** (2 h) — použitie a štruktúra
- **Cyklus `while`** (2 h) — cyklus s testom pred telom
- **Cyklus `for`** (4 h) — cyklus s konečným počtom opakovaní
- **Vnorenie cyklov** (4 h) — vnorené cykly, ukončenie a prerušenie iterácie
  *Pojmy:* príkazy `break` a `continue`
- **Náhodné čísla** (4 h) — generovanie z rôznych intervalov

### Zložené údajové typy — 8 h

- **Pole** (2 h) — pole vs. obyčajná premenná, deklarácia, vytvorenie, naplnenie
  *Pojmy:* deklarácia a vytvorenie jednorozmerného poľa
- **Vyhľadávanie v poli** (4 h) — konkrétna hodnota, extrémy
  *Pojmy:* maximum a minimum poľa
- **Reťazec ako pole znakov** (2 h) — práca s reťazcom ako s poľom znakov

### Procedurálne programovanie — 6 h

- **Procedurálne programovanie – charakteristika** (2 h) — výhody a nevýhody, vlastná funkcia, prototyp, volanie
  *Pojmy:* deklarácia a definícia vlastnej funkcie, prototyp funkcie, volanie funkcie
- **Parametre funkcií** (4 h) — deklarácia parametrov, funkcie bez a s návratovou hodnotou, preťažovanie
  *Pojmy:* funkcie bez návratovej hodnoty, funkcie s návratovou hodnotou, preťažovanie funkcií

### Súborové operácie — 6 h

- **Prepojenie súboru s programom** (2 h) — potrebné objekty, otvorenie súboru na výstup, výstup do súboru
  *Pojmy:* otvorenie súboru na výstup
- **Otvorenie súboru na vstup** (2 h) — vstup zo súboru
- **Vstupno-výstupné operácie so súbormi** (2 h) — čítanie a zápis

## 2. ročník (66 h)

### Zhrnutie a opakovanie učiva 1. ročníka — 10 h

- **Polia** (4 h) — efektívna práca s poľami
- **Procedurálne programovanie** (4 h) — zabudované a vlastné funkcie
- **Súbory** (2 h) — zápis a čítanie súborov

### Dynamické údajové štruktúry — 6 h

- **Polia vo voľnom úložisku** (6 h) — dynamické pole, vyhľadanie hodnoty a extrémov
  *Pojmy:* práca s poľami – vyhľadanie konkrétneho prvku, vyhľadanie extrémov

### Prepájanie polí a súborov — 12 h

- **Práca so súbormi – čítanie a zápis** (12 h) — vytvoriť, otvoriť, čítať, zapisovať; prenos údajov medzi poľom a súborom
  *Pojmy:* prenos údajov z poľa do súboru, prenos údajov zo súboru do poľa

### Objektovo orientované programovanie (OOP) — 18 h

- **Charakteristika OOP** (2 h) — základné vlastnosti OOP, verejné premenné, objekt ako inštancia triedy
  *Pojmy:* deklarácia jednoduchej triedy, vytvorenie objektu
- **Súkromné členské premenné** (2 h) — súkromné premenné a prístupové metódy k nim
  *Pojmy:* prístupové metódy
- **Konštruktory, preťaženie konštruktorov** (4 h) — vytvoriť a volať konštruktor, preťažiť ho, deštruktor
  *Pojmy:* deštruktor
- **Dedičnosť** (4 h) — odvodiť triedu, volať konštruktory základnej triedy, predefinovať metódy
- **Statické členy tried** (6 h) — statické premenné a metódy, statické vs. nestatické členy
  *Pojmy:* použitie statických členov v programoch

### Štandardná knižnica šablón — 6 h

- **Sekvenčný kontajner `vector`** (2 h) — objekty triedy `vector`
- **Prenos údajov medzi súbormi, poľami a kontajnermi** (2 h) — práca s rôznymi typmi úložísk
- **Ďalšie typy kontajnerov** (2 h) — prehľad ďalších kontajnerov

### Aplikácie s grafickým rozhraním — 14 h

- **Udalosťami riadené programovanie** (2 h) — generovanie a obsluha udalostí, formulár a jeho vlastnosti
  *Pojmy:* vytvorenie formulára a práca s formulárom
- **Najpoužívanejšie komponenty** (4 h) — `label`, `button`, `textBox`, `checkBox`, `radioButton`, `comboBox`
- **Aplikácia Kalkulačka** (6 h) — kalkulačka zo základných komponentov, komponent `timer`, pohyb objektu
  *Pojmy:* aplikácia Hodiny, aplikácia Pohyb
- **Tvorba komplexnej aplikácie** (2 h) — záverečná komplexná aplikácia

## 3. ročník (66 h)

### Základy programovania v objektovo orientovanom jazyku — 22 h

- **Charakteristika jazyka** (1 h) — objektovo orientovaný jazyk (C#) v porovnaní s inými
- **Prostredie pre beh programov** (1 h) — virtuálne stroje (.NET)
- **Štruktúra a preklad zdrojového kódu** (1 h) — štruktúra kódu, preklad
- **Premenné, reťazce, konverzie** (1 h) — údajové typy, konverzia reťazca na číslo
- **Vstupno-výstupné operácie** (2 h) — vstupy do premenných a výstupy z nich
- **Výpočty a matematické metódy** (4 h) — aritmetické operátory, výrazy, matematické metódy
- **Riadiace príkazy** (4 h) — podmienky, vetvenia, cykly
- **Údajové štruktúry** (4 h) — polia, štruktúry a triedy
- **Metódy** (4 h) — deklarácia, definícia a volanie vlastných metód

### Objektovo orientované programovanie — 22 h

- **Charakteristika OOP** (1 h) — princípy OOP
- **Trieda, objekt** (1 h) — deklarácia triedy, vytvorenie objektu
- **Prístup k členom triedy** (2 h) — prístupové metódy
- **Konštruktory** (2 h) — vytvorenie a volanie konštruktorov
- **Statické a nestatické členy tried** (4 h) — rozlíšenie a použitie
- **Dedičnosť** (6 h) — odvodenie triedy, doplnenie členov, volanie konštruktorov, predefinovanie metód
- **Výnimky** (2 h) — jednoduchá obsluha výnimiek
- **Kolekcie** (4 h) — generické úložiská

### GUI a kreslenie — 10 h

- **Tvorba grafických rozhraní** (4 h) — vloženie, použitie a obsluha grafických komponentov
- **Objekty grafiky** (2 h) — plátno
- **Kreslenie základných grafických útvarov** (2 h) — úsečka, trojuholník, štvoruholník, kružnica
- **Kreslenie zložitejších grafických útvarov** (2 h) — zložitejšie útvary

### Základná práca so súbormi — 12 h

- **Zápis do znakových súborov** (2 h)
- **Čítanie zo znakových súborov** (2 h)
- **Zápis do binárnych súborov** (4 h)
- **Čítanie z binárnych súborov** (4 h)

## 4. ročník (60 h)

### Zhrnutie a opakovanie učiva 3. ročníka — 12 h

- **Polia** (2 h) — efektívna práca s poľami
- **Kolekcie** (4 h) — zabudované a vlastné funkcie
- **Výnimky** (2 h) — obsluha výnimiek
- **Súbory** (4 h) — zápis a čítanie

### Pokročilá práca s úložiskami údajov — 28 h

- **Súbory – čítanie a zápis** (4 h) — rôzne typy súborov
- **Súbory a polia** (4 h) — presuny údajov medzi súbormi a poľami
- **Súbory a kolekcie** (4 h) — presuny údajov medzi súbormi a kolekciami
- **Súbory, polia a kolekcie** (4 h) — presuny medzi všetkými tromi
- **Serializácia a deserializácia** (4 h) — objekt na prúd bajtov a späť
- **Práca so súbormi a priečinkami na úrovni OS** (2 h) — manipulácia so súbormi a priečinkami
- **Práca so súbormi rôznych formátov** (2 h) — zápis a čítanie rôznych formátov
- **Súborové aplikácie s GUI** (4 h) — grafické rozhranie pre prácu so súbormi

### Zhrnutie učiva predmetu programovanie — 20 h

- **Algoritmy a ich prepis do programu** (2 h) — riešiaci algoritmus, jeho vlastnosti a prepis do kódu → [[T18 – Algoritmy, vývojové diagramy a VLSM]]
- **Základné vstupno-výstupné operácie a výpočty** (2 h) — premenné, údajové typy, vstupy a výstupy, operátory, matematické funkcie → [[T19 – Vstupno-výstupné operácie a výpočty]]
- **Riadiace príkazy** (2 h) — podmienené príkazy a typy cyklov → [[T20 – Riadiace príkazy]]
- **Zložené statické a dynamické údajové typy** (4 h) — rozdiel medzi statickými a dynamickými typmi → [[T21 – Jednoduché a zložené údajové typy]]
- **Funkcie a metódy** (4 h) — parametrické a bezparametrické funkcie a metódy → [[T22 – Funkcie a metódy]]
- **Súbory** (2 h) — zápis a čítanie rôznych typov súborov vrátane databáz → [[T23 – Súbory – zápis a čítanie]]
- **Objektovo orientované programovanie** (2 h) — trieda, objekty, konštruktory, `set` a `get` metódy, statické členy, výnimky, kolekcie → [[T24 – Objektovo orientované programovanie]]
- **Tvorba grafických rozhraní** (2 h) — vlastnosti a udalosti komponentov → [[T25 – Tvorba grafických rozhraní]]

> [!warning] Overiť
> - V charakteristike predmetu (časť 2) je pri 4. ročníku „2 hodiny týždenne (30 hodín)“. Všade inde (organizácia, rozpis, kontrola súladu) je 60 h (2 h × 30 týždňov) a súčet 258 h.
> - Pri GUI v 2. ročníku UO nemenuje jazyk ani knižnicu, uvádza iba formulár a komponenty (`label`, `button`, `timer` …).
> - Pri téme „Kolekcie“ (4. ročník, opakovanie) výkonový štandard hovorí o funkciách, nie o kolekciách.

## Súvisiace

- [[Programovanie]] — rozcestník predmetu
- [[Programovanie – TČOZ]] — maturitný prehľad programovania
- [[T18 – Algoritmy, vývojové diagramy a VLSM]] až [[T25 – Tvorba grafických rozhraní]] — maturitné témy TČOZ, ktoré zodpovedajú zhrnutiu vo 4. ročníku
- [[UO – Ročníkový projekt]] — softvérový projekt vo 4. ročníku
- [[Učebné osnovy IST]] — všetky predmety odboru
