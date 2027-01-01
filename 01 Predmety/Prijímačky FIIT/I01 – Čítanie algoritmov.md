---
title: "I01 – Čítanie algoritmov"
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

# I01 – Čítanie algoritmov

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=I01)

> [!info] Okruh FIIT
> Tvorba a porozumenie algoritmov, riadiace konštrukcie. Úloha na cykly je v každom teste okrem apríla 2025, spravidla za 8 až 14 bodov.

## Vnorené cykly

```
r = 10
opakuj pre i = 0; kým i <= 2; i = i + 1:
    opakuj pre j = 0; kým j <= 3; j = j + 1:
        r = r + i
r = r - 10
```

Nekrokuj všetko. Vnútorný cyklus prebehne 4-krát a zakaždým pridá to isté $i$, teda $r=10+4(0+1+2)-10=12$.

- Od 0 po $B$ vrátane je $B+1$ opakovaní, nie $B$.
- Znak `<` a `<=` sa líšia o jedno opakovanie. Test to skúša zámerne.
- Pozri, či sa pripočítava $i$ alebo $j$.

**Opačná úloha (9. 2. 2024 A).** Koľko má byť $B$, aby $r=10$, $i$ od 0 po 3, $j$ od 0 po $B$, `r = r + i` a potom `r = r - 25` dalo 15? Súčet $i$ je 6, teda $10+6(B+1)-25=15$ a $B=4$.

## Hviezdičky a bodky

Nakresli mriežku $N\times N$ a v každom riadku nájdi, od ktorého po ktorý stĺpec platí podmienka. Pri podmienke `j < (N+1) - (i div 2) and j > (i div 2)` má riadok $i$ presne $N-2(i\ \text{div}\ 2)$ bodiek, zvyšok sú hviezdičky.

Pre $N=7$ sú hviezdičky po riadkoch $0,2,2,4,4,6,6$, spolu 24.

## Doplň riadok

| Čo má funkcia robiť | Chýbajúci riadok |
| --- | --- |
| súčet prvkov | `sucet = sucet + prvok` |
| kontrola zoradenia | `predchodca = prvok` |
| druhé najväčšie číslo | `max2 = max1` pred prepísaním `max1` |
| index prvého výskytu | `ak pole[index] == prvok:` |
| počet párnych | `zoznam[i] MOD 2 == 0` |

## Rekurzia

Najprv nájdi podmienku, ktorá rekurziu ukončí. Pri $f(n)=f(n-1)+f(n-2)$ počítaj **odspodu**: 1, 1, 2, 3, 5, 8, 13.

## Zložitosť

Dva vnorené cykly, každý $n$-krát, dávajú $n\cdot n$ opakovaní, teda $O(n^2)$. Rovnako Selection Sort.

## Kontrolné otázky

> [!question]- `r = 10`, i od 0 po 2 vrátane, j od 0 po 3 vrátane, vnútri `r = r + i`, na konci `r = r - 10`. Koľko je r?
> 12, lebo $10+4\cdot(0+1+2)-10$

> [!question]- `r = 10`, i od 0 po 3 vrátane, j od 0 po B vrátane, vnútri `r = r + i`, potom `r = r - 25`. Pre aké B je r = 15?
> $B=4$, lebo $10+6(B+1)-25=15$

> [!question]- `r = 10`, i od 0 po A vrátane, j od 0 po 6 vrátane, vnútri `r = r + i`, potom `r = r - 25`. Pre aké A je r = 6?
> $A=2$, lebo $7\cdot(0+1+2)=21$

> [!question]- Koľkokrát prebehne cyklus od 0 po B vrátane?
> $B+1$-krát

> [!question]- i od 1 po 3, j od 2, kým `j < 4`, vypíš súčin. Aký je výstup?
> 2 3 4 6 6 9

> [!question]- Mriežka N = 7, bodka ak `j < (N+1) - (i div 2)` a `j > (i div 2)`, inak hviezdička. Koľko je hviezdičiek?
> 24, po riadkoch $0+2+2+4+4+6+6$

> [!question]- Tá istá mriežka pre N = 9. Koľko je hviezdičiek?
> 40, po riadkoch $0+2+2+4+4+6+6+8+8$

> [!question]- Funkcia sčíta prvky, ktoré sú najviac 10. Čo vráti pre [-1, 4, 9, -6, 12]?
> 6, lebo $-1+4+9-6$

> [!question]- Cyklus v každom kroku urobí `vysledok = text(prvok)` pre Jano, 60, Fero, %%. Čo ostane na konci?
> Len posledný prvok %%. S operátorom += by to bolo Jano60Fero%%.

> [!question]- Rekurzia f(n) = f(n-1) + f(n-2), f(1) = f(2) = 1. Koľko je f(7)?
> 13

> [!question]- Kontrola vzostupného zoradenia: ak je predchodca väčší ako prvok, vráť False. Čo patrí do vetvy inak?
> `predchodca = prvok`

> [!question]- Hľadáš druhé najväčšie číslo a prvok je väčší ako max1. Čo urobíš?
> Najprv `max2 = max1`, až potom `max1 = prvok`

> [!question]- Aká je časová zložitosť dvoch vnorených cyklov, každý n-krát?
> $O(n^2)$, čiže $n\cdot n$ opakovaní

> [!question]- Ako zistíš, či je číslo deliteľné 3 aj 5?
> `x MOD 15 == 0`, alebo obe podmienky spojené cez AND

## Súvisiace

- [[Prijímačky FIIT]]
- [[Programovanie]]
- [[T18 – Algoritmy, vývojové diagramy a VLSM]]
- [[T20 – Riadiace príkazy]]
- [[I02 – Podmienky a logické výrazy]]
