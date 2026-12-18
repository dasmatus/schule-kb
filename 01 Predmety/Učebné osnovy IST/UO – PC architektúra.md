---
title: "UO – PC architektúra"
predmet: "PC architektúra"
skratka: "PAY"
typ: "učebné osnovy"
odbor: "2561 M informačné a sieťové technológie"
ročníky: "2."
hodín_spolu: 66
platnosť: "od 1. 9. 2026, začínajúc 1. ročníkom"
zdroj: "99 Zdroje/pdf/15_PC_architektura_UO_PAY_IST.pdf"
trieda: "III.IST"
ročník_teraz: "IV.IST"
tags:
  - učebné-osnovy
  - ist
  - hardvér
  - architektúra-počítača
aktualizované: 2026-12-18
---

# 🖥️ PC architektúra — učebné osnovy

> [!info] Zdrojový dokument
> `15_PC_architektura_UO_PAY_IST.pdf` — [[15_PC_architektura_UO_PAY_IST.pdf|otvoriť originál]]
> · súčasť ŠkVP SPŠE Hálova, vydané 1. 9. 2026

> [!abstract] V skratke
> | | |
> | --- | --- |
> | Ročník a hodiny | 2. ročník — 2 h týždenne (66 h, 33 týždňov) |
> | Druh | odborný predmet, teoretické vyučovanie; trieda sa nedelí |
> | Hodnotenie | známky 1 – 5 · ústne a písomné skúšanie, didaktické testy, praktické úlohy, projekty a prezentácie, aktivita |
> | Väzby | odborná prax (3D tlač a počítačové systémy), operačné systémy, sieťové technológie, elektronika |

## O čom predmet je

Konštrukcia, činnosť a funkcia osobného počítača: hlavné funkčné bloky
(základná doska, pamäte, disky, procesor, zbernice, grafický a multimediálny
podsystém, BIOS) a ich vzájomné väzby. História sa preberá len čiastočne,
dôraz je na súčasných technológiách, programovom vybavení a servise PC.

## Čo má žiak vedieť po ročníku

- vysvetliť pojmy architektúra a organizácia počítača, vymenovať časti počítača von Neumannovho typu a ich funkcie
- opísať činnosť procesora (riadiaca jednotka, ALU), cyklus fetch-decode-execute, pipeline a paralelizmus
- porovnať CISC a RISC; poznať moderné trendy (viacjadrové systémy, GPU, ARM vs. x86)
- opísať hierarchiu pamätí (cache, RAM, ROM, virtuálna pamäť), ich približné kapacity a obmedzenia
- vysvetliť princíp zberníc a vstupno-výstupných zariadení, charakterizovať prídavné zariadenia, čítať blokové schémy
- charakterizovať operačný systém, získať informácie o systéme, zariadeniach, priečinkoch a súboroch
- vysvetliť škody od vírusov a princíp antivírusu, rozoznať spôsoby ochrany počítača v sieti
- vysvetliť pojmy údaj, informácia, digitalizácia, kódovanie, šifrovanie, komprimácia; prevádzať medzi dvojkovou a desiatkovou sústavou
- vybrať a zdôvodniť aplikáciu podľa typu informácie, poznať vlastnosti bežných formátov dokumentov
- opísať princíp internetu (klient–server), Web 2.0, e-mail, vyhľadávanie (index, katalóg), dodržiavať etiketu

## 2. ročník (66 h)

### Modulárna architektúra počítača — 10 h

- **História počítačov** (2 h) — princípy jednotlivých generácií PC → [[História počítačov]]
  *Pojmy:* generácie počítačov, vývoj PC
- **Klasifikácia a druhy personálnych počítačov** (1 h) — spôsoby klasifikácie PC
  *Pojmy:* osobný počítač, klasifikácia PC
- **Server a počítače na špecifické použitie** (1 h) — rozdiel pracovná stanica vs. server
  *Pojmy:* server, pracovná stanica
- **Von Neumannova a harvardská architektúra** (1 h) — rozdiel medzi architektúrami → [[Harvardská a von Neumannova architektúra]]
  *Pojmy:* von Neumannova architektúra, harvardská architektúra
- **Form faktor základných dosiek** (1 h) — orientácia vo form faktoroch → [[Základná doska]]
  *Pojmy:* form faktor, základná doska
- **Severný a južný mostík** (1 h) — úloha mostíkov na základnej doske
  *Pojmy:* northbridge, southbridge, čipset
- **Napájacie zdroje v počítačoch** (1 h) — typy zdrojov
  *Pojmy:* napájací zdroj (PSU)
- **Konektory typu MOLEX** (1 h) — napájacie konektory na doske a zariadeniach
  *Pojmy:* MOLEX
- **Chladenie komponentov v PC** (1 h) — spôsoby chladenia
  *Pojmy:* chladenie, chladič

### Architektúra pamäťového podsystému — 11 h

- **Pamäte ROM a RAM** (2 h) — chronologický prehľad radov ROM a RAM → [[Pamäte]]
  *Pojmy:* ROM, RAM
- **Radič pamätí a integrácia do CPU** (1 h) — CPU a jeho funkcia v PC, pamäťový radič v procesore
  *Pojmy:* radič pamätí, CPU
- **Operačná pamäť** (1 h) — chronológia pamäťových modulov a slotov
  *Pojmy:* SIMM, DIMM, DDR, DDR2, DDR3, DDR4, DDR5
- **Interné a externé pamäte v PC** (1 h) — rozdiel internej a externej pamäte
  *Pojmy:* interná pamäť, externá pamäť
- **Optické mechaniky** (1 h) — chronologický prehľad mechaník
  *Pojmy:* CD, DVD, Blu-ray
- **Konštrukcia magnetických pevných diskov** (1 h) — konštrukcia HDD → [[Pevné disky]]
  *Pojmy:* HDD 2,5", HDD 3,5"
- **Formátovanie diskov** (1 h) — naformátovať disk
  *Pojmy:* formátovanie
- **Radiče diskov** (1 h) — chronologický prehľad radičov
  *Pojmy:* FDD, ATA, Ultra ATA, SCSI, SATA, SATA 2, SATA 3
- **Solid State Disk** (1 h) — zálohovacie médiá
  *Pojmy:* SSD, flashdisk, USB kľúč, RAMDISK
- **Diskové polia** (1 h) — druhy RAID
  *Pojmy:* RAID, striping, mirroring

### Architektúra procesorového podsystému — 7 h

- **Vývoj architektúry procesorov** (2 h) — chronologický vývoj CPU
  *Pojmy:* vývoj CPU
- **Druhy a charakteristika CPU** (1 h) — druhy procesorov
  *Pojmy:* CPU, parametre procesora
- **Architektúra CISC, RISC, ZISC** (1 h) — prehľad architektúr
  *Pojmy:* CISC, RISC, ZISC
- **Procesory Intel a AMD** (1 h) — porovnanie výkonu
  *Pojmy:* Intel, AMD
- **Úsporné procesory** (1 h) — úsporné procesory Intel, AMD, VIA
  *Pojmy:* úsporný procesor, VIA
- **Viacjadrové a viacprocesorové systémy** (1 h) — princíp viacjadrových procesorov a ich využitie
  *Pojmy:* viacjadrový procesor, viacprocesorový systém

### Architektúra zbernicového podsystému — 10 h

- **Význam a druhy zberníc** (2 h) — definovať význam a druhy zberníc
  *Pojmy:* zbernica
- **Externé vstupno-výstupné periférne zariadenia** (1 h) — prehľad periférií a história ich konektorov
  *Pojmy:* periféria, vstupno-výstupné zariadenie
- **Klávesnice, myši, tablety, ovládacie zariadenia** (1 h) — vstupné a ovládacie zariadenia
  *Pojmy:* klávesnica, myš, tablet
- **Sloty** (1 h) — rôzne typy rozširujúcich slotov
  *Pojmy:* PCI, AGP, ISA, PCMCIA, PCI Express
- **Typy interfejsov v počítači** (1 h) — zvoliť optimálne rozhranie PC
  *Pojmy:* interfejs, rozhranie
- **Rozhranie PATA, štandardy SCSI, SATA** (1 h) — diskové rozhrania
  *Pojmy:* PATA, SCSI, SATA
- **Tlačiarne a plotre** (1 h) — modely tlačiarní
  *Pojmy:* tlačiareň, ploter
- **Skenery a ďalšie vstupné zariadenia** (1 h) — ovládanie rôznych V/V zariadení
  *Pojmy:* skener, multifunkčné zariadenie, OCR, čítačka čiarového kódu, svetelné pero
- **Univerzálna sériová zbernica USB** (1 h) — charakteristika USB
  *Pojmy:* USB

### Architektúra multimediálneho a zobrazovacieho podsystému — 8 h

- **Zvukové karty** (2 h) — modely zvukových kariet
  *Pojmy:* integrovaná, interná, externá viackanálová zvuková karta, MIDI, DMX
- **Akcelerácia HD a Flash videa** (1 h) — princíp akcelerácie HD
  *Pojmy:* HD video, akcelerácia
- **Štandardy pre spracovanie obrazu a zvuku** (1 h) — štandardy a kodeky
  *Pojmy:* kodek, štandard obrazu a zvuku
- **Monitory** (1 h) — rozdiely medzi typmi monitorov
  *Pojmy:* CRT, LCD, PDP
- **Projektory** (1 h) — rozdiely medzi projektormi
  *Pojmy:* DLP, LED, LCD projektor
- **Premietacie plátna** (1 h) — navrhnúť optimálny spôsob projekcie
  *Pojmy:* predná projekcia, zadná projekcia
- **Veľkoplošné zobrazenie** (1 h) — spôsoby veľkoplošného zobrazenia
  *Pojmy:* LED video stena

### Architektúra grafického podsystému — 7 h

- **Grafický adaptér, karta** (2 h) — úloha grafického adaptéra → [[Grafické karty]]
  *Pojmy:* grafický adaptér, grafická karta
- **Typy zberníc pre grafiku** (1 h) — prehľad zberníc grafických kariet
  *Pojmy:* PCMCIA (II), ExpressCard, AGP 2x/4x/8x/Pro, PCI, PCI Express 16x
- **Grafické karty a integrácia do CPU** (1 h) — výrobcovia a integrovaná grafika
  *Pojmy:* NVIDIA, ATI, Matrox, integrovaná grafika
- **Technológie výrobcov** (1 h) — viac-GPU a výpočty na GPU
  *Pojmy:* NVIDIA SLI, GPGPU, PhysX, CUDA, CrossFireX
- **Grafické rozhrania** (1 h) — charakteristika výstupov
  *Pojmy:* D-SUB, DVI, HDMI, DisplayPort, Thunderbolt
- **Výkonové značenie grafických kariet** (1 h) — značenie výrobcov
  *Pojmy:* výkonové značenie, modelové rady

### Programové vybavenie počítača — 6 h

- **Softvér a vývoj operačných systémov** (1 h) — prehľad softvéru a vývoja OS
  *Pojmy:* softvér, operačný systém
- **Procesy operačného systému** (1 h) — vymenovať procesy v OS
  *Pojmy:* proces OS
- **Aplikačné a bezpečnostné programy** (1 h) — definovať aplikačné a bezpečnostné programy
  *Pojmy:* aplikačný softvér, bezpečnostný softvér
- **Multitasking, multiuser, jadro, proces, virtuálna pamäť** (1 h) — základné pojmy OS
  *Pojmy:* multitasking, multiuser, jadro, proces, virtuálna pamäť
- **Súborové systémy partícií** (1 h) — význam súborových systémov
  *Pojmy:* partícia, súborový systém
- **BIOS v počítači** (1 h) — postavenie BIOS medzi používateľom, OS a hardvérom
  *Pojmy:* BIOS

### Súčasné trendy — 7 h

- **Novinky v počítačovej technike** (1 h) — aktuálne trendy v PC technike
  *Pojmy:* trendy PC
- **Aktuálne rady čipsetov** (1 h) — prehľad aktuálnych čipsetov
  *Pojmy:* čipset
- **Zloženie PC, konektory** (1 h) — aktuálne rady konektorov → [[Zostavenie PC]]
  *Pojmy:* zostava PC, konektor
- **Zabezpečenie PC** (1 h) — aktuálne spôsoby zabezpečenia
  *Pojmy:* zabezpečenie PC
- **Spôsoby prístupu** (1 h) — rôzne spôsoby prístupu k médiu
  *Pojmy:* prístupová metóda
- **Testovanie hardvéru** (1 h) — programy na test hardvéru
  *Pojmy:* diagnostický program, test HW
- **Servis PC** (1 h) — profylaktika PC
  *Pojmy:* servis, profylaktika

> [!warning] Overiť
> - V celku *Architektúra zbernicového podsystému* sú v zdroji výkonové štandardy posunuté o riadok voči témam (napr. pri „Význam a druhy zberníc“ stojí „popísať externé periférne zariadenia“); témy sú tu opísané podľa ich názvu.
> - Ciele ročníka (8.2) obsahujú aj učivo, ktoré v tematických celkoch nie je: vírusy a antivírus, kódovanie, šifrovanie, komprimácia, číselné sústavy, aplikácie na spracovanie informácií, internet, Web 2.0, e-mail.
> - Hodiny tém sú prepočítané z pôvodnej osnovy (60 h) na 66 h; obsah je nezmenený.

## Súvisiace

- [[T14 – Architektúra počítača a operačné systémy]] — maturitná téma TČOZ k tomu istému učivu
- [[Hardvér a IoT – TČOZ]] — prehľad hardvérových maturitných tém
- [[Harvardská a von Neumannova architektúra]] · [[História počítačov]] · [[Základná doska]] · [[Pamäte]] · [[Pevné disky]] · [[Grafické karty]] — poznámky k jednotlivým celkom
- [[Pamäť, adaptérové karty a rozširujúce sloty]] · [[Zostavenie PC]] · [[Pokročilý počítačový hardvér]] · [[Elektrická bezpečnosť a hardvér PC]] — poznámky z PC Essentials
- [[Učebné osnovy IST]] — všetky predmety odboru
