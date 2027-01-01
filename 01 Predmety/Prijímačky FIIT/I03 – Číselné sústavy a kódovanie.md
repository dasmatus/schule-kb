---
title: "I03 – Číselné sústavy a kódovanie"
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

# I03 – Číselné sústavy a kódovanie

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=I03)

> [!info] Okruh FIIT
> Základné pojmy konštrukcie počítača: prevody, bitové operácie, rozsahy. Prevod je takmer v každom teste a sú to rýchle body.

## Prevody

- Z desiatkovej: deľ základom a čítaj zvyšky **odspodu**.
- Medzi dvojkovou a šestnástkovou: štyri bity sú jedna číslica. Skupiny rob sprava.
- Medzi dvojkovou a osmičkovou: tri bity sú jedna číslica.

$$123=111\,1011_2=7B_{16} \qquad 1234=4D2_{16} \qquad 2345=929_{16}$$

## Koľko bitov treba

Na $n$ rôznych stavov treba najmenšie $b$, pre ktoré $2^b\ge n$. Pre 8088 adries je to 13 bitov ($2^{13}=8192$), pre 21 stavov 5 bitov.

Osem bitov so znamienkom v doplnkovom kóde má rozsah $-128$ až $127$.

## Bitové operácie

XOR dá 1, keď sa bity líšia: $1010\oplus1100=0110$, čiže 10 XOR 12 = 6.

Posun o $k$ miest doprava je celočíselné delenie $2^k$, doľava násobenie $2^k$.

## Miešané výrazy

Najprv všetko preveď do desiatkovej: $5E_{16}=94$, $1A_{16}=26$, $64_8=52$.

> [!warning] Chyták z 25. 4. 2025
> $5E_{16}:(10_2\cdot1A_{16}-64_8)=94:(2\cdot26-52)=94:0$. Správna odpoveď je „nedefinované“. S $62_8=50$ vyjde $94:2=47$.

## Kontrolné otázky

> [!question]- Preveď 123 do šestnástkovej.
> $7B_{16}$

> [!question]- Preveď 1234 do šestnástkovej.
> $4D2_{16}$

> [!question]- Preveď 2345 do šestnástkovej.
> $929_{16}$

> [!question]- Preveď $3E7_{16}$ do desiatkovej.
> $3\cdot256+14\cdot16+7=999$

> [!question]- Preveď 321 do dvojkovej.
> $101000001_2$, lebo $321=256+64+1$

> [!question]- Preveď $0101001_2$ do šestnástkovej.
> $29_{16}$

> [!question]- Vypočítaj $5E_{16}:(10_2\cdot1A_{16}-64_8)$.
> Nedefinované. $2\cdot26-52=0$ a nulou sa deliť nedá.

> [!question]- 10 XOR 12 v desiatkovej?
> 6, lebo $1010\oplus1100=0110$

> [!question]- Najmenej koľko bitov treba na adresovanie 8088 miest?
> 13, lebo $2^{12}=4096<8088\le2^{13}=8192$

> [!question]- Koľko adries sa dá vyjadriť 16 bitmi?
> $2^{16}=65\,536$

> [!question]- Najväčšie číslo v 8 bitoch so znamienkom?
> 127, rozsah je $-128$ až $127$

> [!question]- Koľko bitov má znak v základnom kóde ASCII?
> 7

> [!question]- Čo spraví posun x o k bitov doprava?
> Celočíselne vydelí $x$ číslom $2^k$

## Súvisiace

- [[Prijímačky FIIT]]
- [[T01 – Základy číslicovej techniky]]
- [[T02 – Digitalizácia signálu a spracovanie informácií]]
- [[I04 – Jednotky a prenos dát]]
