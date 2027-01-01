---
title: "M05 – Exponenciálne rovnice a nerovnice"
predmet: "Prijímačky FIIT"
typ: "poznámky"
trieda: "IV.IST"
ročník_teraz: "IV.IST"
zdroj: "FIIT STU – zadania a riešenia prijímacích skúšok 2023 – 2026"
tags:
  - "fiit"
  - "prijímačky"
  - "matematika"
aktualizované: 2026-12-30
---

# M05 – Exponenciálne rovnice a nerovnice

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=M05)

> [!info] Okruh FIIT
> Exponenciálne funkcie, rovnice a nerovnice. Dve krátke úlohy v každom teste od roku 2024, spolu 5 až 6 bodov.

## Je mocnina väčšia ako 1?

- Základ väčší ako 1 a kladný exponent dávajú viac ako 1.
- Základ medzi 0 a 1 a **záporný** exponent dávajú tiež viac ako 1, lebo $\left(\tfrac23\right)^{-2}=\left(\tfrac32\right)^2$.
- Ostatné dve kombinácie dávajú menej ako 1.
- Záporný základ s exponentom $\tfrac12$ v $\mathbb R$ nie je definovaný.

## Rovnaký exponent, rôzny základ

$\left(\tfrac32\right)^k>\left(\tfrac72\right)^k$ vydeľ pravou stranou: $\left(\tfrac37\right)^k>1$, teda $k<0$.

## Rovnaký základ, rôzny exponent

$a^{4/6}<a^{4/8}$: väčší exponent dal menšie číslo, funkcia je teda klesajúca a $0<a<1$.

## Rovnice so substitúciou

$2^{2x+1}-12\cdot2^{x-1}+4=0$. S $t=2^x$ je to $2t^2-6t+4=0$, teda $t\in\{1,2\}$ a $x\in\{0,1\}$. Záporné $t$ vždy zahoď.

## Kontrolné otázky

> [!question]- Kedy je $\left(\frac23\right)^r$ väčšie ako 1?
> Keď $r<0$, lebo $\left(\frac23\right)^{r}=\left(\frac32\right)^{-r}$

> [!question]- Pre aké $k$ platí $\left(\frac32\right)^k>\left(\frac72\right)^k$?
> $k<0$

> [!question]- Pre aké $a$ platí $a^{4/6}<a^{4/8}$?
> $0<a<1$

> [!question]- Pre aké $m$ platí $m^{2/5}<m^{-2/5}$?
> $0<m<1$

> [!question]- Rieš: $2^{2x+1}-12\cdot2^{x-1}+4=0$
> $x=0$ a $x=1$

> [!question]- Rieš: $3^{2x-1}+3\cdot3^x-12=0$
> $x=1$ (pre $t=3^x$: $t^2+9t-36=0$, vyhovuje len $t=3$)

> [!question]- Je $\left(-\frac32\right)^{1/2}$ väčšie ako 1?
> Nie je to vôbec reálne číslo, odmocnina zo záporného čísla v $\mathbb R$ neexistuje

## Súvisiace

- [[Prijímačky FIIT]]
- [[M04 – Logaritmy]]
