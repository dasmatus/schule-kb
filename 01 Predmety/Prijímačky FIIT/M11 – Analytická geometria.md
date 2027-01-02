---
title: "M11 – Analytická geometria"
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

# M11 – Analytická geometria

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=M11)

> [!info] Okruh FIIT
> Bod, vektor, priamka a kružnica v rovine, polohové a metrické úlohy. Najdrahšia jednotlivá úloha testu, až 10 bodov.

## Priamka

- Parametricky: $x=a_1+u_1t,\ y=a_2+u_2t$
- Všeobecne: $ax+by+c=0$, normálový vektor $(a,b)$ je kolmý na smerový $(u_1,u_2)=(-b,a)$
- Bod leží na priamke, ak obe rovnice dajú **to isté** $t$.

## Kružnica

$$(x-m)^2+(y-n)^2=r^2 \quad\longleftrightarrow\quad x^2+y^2-2mx-2ny+(m^2+n^2-r^2)=0$$

Zo všeobecného tvaru sa stred dostane doplnením na štvorec.

## Kružnica a priamka

**Príklad (2025 aj 23. 1. 2026 za 10 bodov).** $S=[1,3]$, $r=2$, $A=[-2,2]$, $B=[2,6]$.

1. Smerový vektor $(4,4)\sim(1,1)$, normálový $(1,-1)$, priamka $x-y+4=0$.
2. Dosaď $y=x+4$ do $(x-1)^2+(y-3)^2=4$: $(x-1)^2+(x+1)^2=4$, teda $x^2=1$.
3. Priesečníky $[1,5]$ a $[-1,3]$.
4. Všeobecný tvar kružnice $x^2+y^2-2x-6y+6=0$.

Ak priamka prechádza stredom, tetiva je priemer a má dĺžku $2r$. Stojí za to skontrolovať to skôr, než začneš počítať.

## Kružnica dotýkajúca sa osí

Dotyk s oboma osami znamená $\lvert m\rvert=\lvert n\rvert=r$, znamienka určí kvadrant daného bodu. Pre bod $[6,-3]$ je $S=[r,-r]$ a $(6-r)^2+(r-3)^2=r^2$ dá $r=3$ a $r=15$. Riešenia sú dve.

## Kontrolné otázky

> [!question]- Priesečníky kružnice $S=[1,3]$, $r=2$ s priamkou cez $A=[-2,2]$, $B=[2,6]$?
> $[1,5]$ a $[-1,3]$

> [!question]- Všeobecná rovnica priamky cez $A=[-2,2]$ a $B=[2,6]$?
> $x-y+4=0$

> [!question]- Všeobecný tvar kružnice $S=[1,3]$, $r=2$?
> $x^2+y^2-2x-6y+6=0$

> [!question]- Ktoré kružnice sa dotýkajú oboch osí a prechádzajú bodom $[6,-3]$?
> $S_1=[3,-3]$, $r_1=3$ a $S_2=[15,-15]$, $r_2=15$

> [!question]- Stred a polomer kružnice $x^2+y^2-4x-2y-20=0$?
> $S=[2,1]$, $r=5$

> [!question]- Akú dlhú tetivu vytína priamka $x=2+t,\ y=1+2t$ na kružnici $x^2+y^2-4x-2y-20=0$?
> 10. Priamka prechádza stredom $[2,1]$, tetiva je teda priemer $2r$.

> [!question]- Pre aké $t$ leží bod $[-2,5]$ na priamke $x=2-t,\ y=-3+2t$?
> $t=4$, sedí v oboch rovniciach

> [!question]- Dotyčnice z bodu $[0,10]$ ku kružnici $(x-5)^2+(y-5)^2=25$ a body dotyku?
> $x=0$ s bodom $[0,5]$ a $y=10$ s bodom $[5,10]$

> [!question]- Stredy strán sú $P$ (na $AB$), $Q$ (na $BC$), $R$ (na $CA$). Ako vypočítaš vrchol $A$?
> $A=P+R-Q$ po súradniciach

## Súvisiace

- [[Prijímačky FIIT]]
- [[M07 – Sústavy rovníc]]
