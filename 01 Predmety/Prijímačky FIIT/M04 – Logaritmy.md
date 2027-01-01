---
title: "M04 – Logaritmy"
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

# M04 – Logaritmy

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=M04)

> [!info] Okruh FIIT
> Logaritmické funkcie, rovnice a nerovnice. V testoch od apríla 2023 do januára 2026 7 až 14 bodov, od roku 2024 aj porovnávanie logaritmov hneď v úlohe 1.

## Pravidlá

$$\log_a x=y \iff a^y=x, \qquad a>0,\ a\neq1,\ x>0$$

$$\log_a(xy)=\log_a x+\log_a y,\quad \log_a\frac xy=\log_a x-\log_a y,\quad \log_a x^r=r\log_a x$$

$$\log_a x=\frac{\log_b x}{\log_b a},\qquad \log_{1/a}x=-\log_a x$$

## Porovnávanie bez kalkulačky

- Základ väčší ako 1 dáva rastúcu funkciu, znak nerovnosti ostáva.
- Základ medzi 0 a 1 dáva klesajúcu funkciu, znak sa otáča.
- Rýchly odhad je znamienko: číslo aj základ na tej istej strane od 1 dajú kladný logaritmus, na opačných stranách záporný.

**Príklad (23. 1. 2026 A).** $\log_{0{,}25}4=-1$ a $-\log_4 0{,}25=1$, teda $\log_{0{,}25}4<-\log_4 0{,}25$ platí.

## Rovnice

Neznáma v základe: $\log_{2x}(x^2-5x+6)=1$ znamená $x^2-5x+6=2x$. Podmienky sú tri: $2x>0$, $2x\neq1$ a $x^2-5x+6>0$. Vyjde $K=\{1,6\}$.

Exponenciálna vnútri logaritmu: $\log_3(4\cdot3^x-1)=2x+1$ prepíš na $4\cdot3^x-1=3\cdot3^{2x}$ a dosaď $t=3^x$. Vyjde $t=1$ alebo $t=\tfrac13$, teda $x\in\{0,-1\}$.

## Kontrolné otázky

> [!question]- Čo je pravda: $\log_{0{,}25}4<-\log_4 0{,}25$, alebo naopak?
> Platí tak, ako je napísané: vľavo je $-1$, vpravo $1$

> [!question]- Ktoré je väčšie: $\log_{0{,}3}5$ alebo $\log_{0{,}3}8$?
> $\log_{0{,}3}5$, lebo pri základe medzi 0 a 1 je logaritmus klesajúci

> [!question]- Rieš: $\log_{2x}(x^2-5x+6)=1$
> $K=\{1,6\}$; podmienky $x>0$, $x\neq\frac12$ a $x<2$ alebo $x>3$

> [!question]- Rieš: $\log_x(x^2+5x-32)=1$
> $K=\{4\}$; druhý koreň $-8$ nemôže byť základom

> [!question]- Rieš: $\log_2(4^x+1)=x+\log_2(2^{x+3}-6)$
> $x=0$ (pre $t=2^x$ vyjde $7t^2-6t-1=0$, vyhovuje $t=1$)

> [!question]- Rieš: $\log_3(4\cdot3^x-1)=2x+1$
> $x=0$ a $x=-1$

> [!question]- Súčet dvoch čísel je 7, súčet ich dekadických logaritmov je 1. Ktoré sú to čísla?
> 2 a 5, lebo $\log(ab)=1$ znamená $ab=10$

> [!question]- Rieš: $3\log_2(x+1)=\log_2(x^3+x+2)$
> $x=\frac13$; koreň $-1$ odpadá, lebo $x+1>0$

> [!question]- Aké podmienky má $\log_a x$?
> $x>0$, $a>0$, $a\neq1$

## Súvisiace

- [[Prijímačky FIIT]]
- [[M05 – Exponenciálne rovnice a nerovnice]]
