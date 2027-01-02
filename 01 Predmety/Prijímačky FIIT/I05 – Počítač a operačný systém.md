---
title: "I05 – Počítač a operačný systém"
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

# I05 – Počítač a operačný systém

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=I05)

> [!info] Okruh FIIT
> Základné pojmy konštrukcie počítača a základy práce s operačným systémom.

## Pamäte podľa rýchlosti

Registre sú najrýchlejšie a najmenšie, potom ide cache, operačná pamäť (RAM) a disk. Procesor vykonáva program z operačnej pamäte, nie priamo z disku.

## Pojmy, ktoré sa pýtajú

- **Programový čítač (PC)** – register s adresou nasledujúcej inštrukcie
- **Inštrukčná sada (ISA)** – súbor inštrukcií, ktorým procesor rozumie, napríklad x86, ARM a RISC-V
- **Zbernica** – prenáša dáta medzi komponentmi počítača, napríklad PCIe, USB a SATA
- **Cache** – malá rýchla pamäť s často používanými dátami medzi procesorom a RAM
- **RAID 1** – zrkadlenie, tie isté dáta sú na dvoch diskoch
- **Zásobník (stack)** – oblasť pamäte, kam sa typicky ukladajú lokálne premenné funkcií
- **Proces** – bežiaci program s vlastným pridelením pamäte a času procesora

## Čo robí operačný systém

Spravuje procesy, pamäť, súbory a zariadenia. Naraz môže existovať oveľa viac procesov, než má procesor jadier, lebo sa o čas procesora delia.

## Kontrolné otázky

> [!question]- Zoraď od najrýchlejšej: RAM, registre, disk, cache.
> Registre, cache, RAM, disk

> [!question]- Z ktorej pamäte procesor vykonáva program?
> Z operačnej pamäte (RAM)

> [!question]- Kde sa typicky alokujú lokálne premenné funkcií?
> Na zásobníku (stack)

> [!question]- Ktoré sú inštrukčné sady: ARM, ASCII, SPI, RISC-V, x86, UART?
> ARM, RISC-V a x86

> [!question]- Čo spravuje operačný systém?
> Procesy, pamäť, súbory a vstupno-výstupné zariadenia

> [!question]- Môže bežať viac procesov, než má procesor jadier?
> Áno, aj tisíce. Operačný systém im prideľuje čas procesora.

## Súvisiace

- [[Prijímačky FIIT]]
- [[T14 – Architektúra počítača a operačné systémy]]
- [[I03 – Číselné sústavy a kódovanie]]
