---
title: "M02 – Rovnice a nerovnice"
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

# M02 – Rovnice a nerovnice

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=M02)

> [!info] Okruh FIIT
> Lineárne a kvadratické rovnice a nerovnice; rovnice a nerovnice s neznámou v menovateli. V každom teste 11 až 15 bodov.

## Rovnica s neznámou v menovateli

1. Podmienky.
2. Vynásob spoločným menovateľom.
3. Vyrieš a **vyhoď korene, ktoré nespĺňajú podmienky**.

**Príklad (opakuje sa v rokoch 2024 aj 2025).**

$$\frac{2x}{x+3}-\frac{x}{x^2-x-12}+3=\frac{2x-4}{x-4}$$

Platí $x^2-x-12=(x+3)(x-4)$, teda $x\neq-3,\ x\neq4$. Po vynásobení vyjde $3x^2-14x-24=0$ a $K=\{6,\ -\tfrac43\}$.

## Nerovnica s neznámou v menovateli

**Nikdy nenásob výrazom s neznámou**, nevieš jeho znamienko. Postup:

1. Všetko presuň na jednu stranu, aby na druhej bola nula.
2. Uprav na jeden zlomok a rozlož čitateľa aj menovateľa.
3. Nulové body vynes na os a urč znamienka v intervaloch.
4. Nulové body menovateľa sú vždy vynechané. Nulové body čitateľa patria do riešenia len pri $\le,\ \ge$.

**Príklad (23. 1. 2026 A).** $\frac{3-x}{2-x}-2\ge\frac{x+5}{x-2}$ sa upraví na $\frac{-2x-4}{x-2}\ge0$, teda $x\in\langle-2,2)$. Najmenšie celé číslo je $-2$, najväčšie $1$.

> [!warning] Pasca: krátenie
> V $\frac{7x-7}{x^2+x-2}>1$ sa $(x-1)$ skráti, ale $x=1$ do riešenia nepatrí. Preto je $K=(-2,1)\cup(1,5)$, nie $(-2,5)$.

> [!warning] Pasca: množina M
> Ak je zadané $M=\langle-4,5\rangle\cap\mathbb Z$, odpoveď je vymenovaná množina celých čísel, nie interval.

## Kontrolné otázky

> [!question]- Prečo sa nerovnica nesmie násobiť výrazom $(x-2)$?
> Nevieme jeho znamienko a pri zápornom sa znak nerovnosti otáča. Všetko presuň na jednu stranu a rob znamienka v intervaloch.

> [!question]- Rieš: $\frac{7x-7}{x^2+x-2}>1$
> $K=(-2,1)\cup(1,5)$; skrátený koreň $x=1$ ostáva vynechaný

> [!question]- Rieš: $\frac{2x}{x+3}-\frac{x}{x^2-x-12}+3=\frac{2x-4}{x-4}$
> $K=\{6,\ -\frac43\}$, podmienky $x\neq-3,\ x\neq4$

> [!question]- Rieš: $\frac{x}{x-4}-\frac{x}{x^2-x-12}-4=\frac{x-2}{x+3}$
> $K=\{-2,\ 5\}$, podmienky $x\neq4,\ x\neq-3$

> [!question]- Rieš: $\frac{9x-18}{x^2-x-2}>2$
> $K=(-1,2)\cup(2,\frac72)$

> [!question]- Rieš: $\frac{4x+32}{x^2+2x-48}>1$
> $K=(6,10)$, podmienky $x\neq-8,\ x\neq6$

> [!question]- Najmenšie a najväčšie celé číslo, ktoré spĺňa $\frac{3-x}{2-x}-2\ge\frac{x+5}{x-2}$?
> Najmenšie $-2$, najväčšie $1$, lebo $K=\langle-2,2)$

> [!question]- Rieš na $M=\langle-4,5\rangle\cap\mathbb Z$: $\frac{x^2+5x+6}{x^2-11x+28}\le0$
> $K=\{-3,-2,5\}$; na $\mathbb R$ je to $\langle-3,-2\rangle\cup(4,7)$

> [!question]- Rieš na $M=(-5,2)\cap\mathbb Z$: $\frac{x^2-4x+4}{3x^2-5x+3}\le0$
> $K=\emptyset$. Čitateľ je $(x-2)^2\ge0$, menovateľ je vždy kladný, vyhovovalo by len $x=2$ a to v $M$ nie je.

## Súvisiace

- [[Prijímačky FIIT]]
- [[M01 – Úprava výrazov a polynómy]]
- [[M03 – Iracionálne rovnice a absolútna hodnota]]
