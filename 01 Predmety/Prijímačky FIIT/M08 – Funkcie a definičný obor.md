---
title: "M08 – Funkcie a definičný obor"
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

# M08 – Funkcie a definičný obor

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=M08)

> [!info] Okruh FIIT
> Definičný obor, vlastnosti, priebeh a graf lineárnej, kvadratickej, mocninovej a racionálnej lomenej funkcie. V každom teste 10 až 15 bodov.

## Definičný obor

- Menovateľ nesmie byť nula.
- Pod párnou odmocninou musí byť nezáporné číslo.
- Argument logaritmu musí byť kladný.

**Príklad (2025 aj 2026).** $y=\frac{x-2}{\sqrt{25-x^2}-4}$. Odmocnina dáva $x\in\langle-5,5\rangle$, menovateľ $25-x^2\neq16$, teda $x\neq\pm3$. $D(f)=\langle-5,5\rangle\setminus\{-3,3\}$.

## Parabola

$$V=\left[-\frac b{2a},\ c-\frac{b^2}{4a}\right]$$

Priesečník s osou $y$ je $[0,c]$, s osou $x$ korene rovnice. Ak máš vybrať parabolu podľa vrcholu, stačí dosadiť: $-\frac b{2a}$ musí sedieť a bod musí ležať na krivke.

## Lineárna lomená funkcia

$y=\frac{ax+b}{cx+d}$ má $D=\mathbb R\setminus\{-\tfrac dc\}$, $H=\mathbb R\setminus\{\tfrac ac\}$. Rastie alebo klesá **na každej vetve zvlášť**, nie na celom definičnom obore.

> [!warning] Pasca: skrátený výraz
> $y=\frac{2-x}{x^2-x-2}=\frac{-1}{x+1}$, ale stále platí $x\neq2$. Preto $D=\mathbb R\setminus\{-1,2\}$ a z oboru hodnôt vypadne aj $-\tfrac13$, hodnota, ktorú by funkcia mala v dvojke.
> Kľúče FIIT s tým narábajú nejednotne, pozri [[Prijímačky FIIT]].

## Parita a ohraničenosť

Funkcia, kde sa $x$ vyskytuje len ako $\lvert x\rvert$ alebo $x^2$, je párna. Mínus pred najvonkajšou absolútnou hodnotou ju ohraničí zhora, plus zdola.

## Kontrolné otázky

> [!question]- Urč $D(f)$: $y=\frac{x-2}{\sqrt{25-x^2}-4}$
> $\langle-5,5\rangle\setminus\{-3,3\}$

> [!question]- Urč $D(f)$: $y=\frac{x+2}{\log_2(2-x^2)}$
> $(-\sqrt2,-1)\cup(-1,1)\cup(1,\sqrt2)$, lebo $2-x^2>0$ a zároveň $2-x^2\neq1$

> [!question]- Urč $D(f)$: $y=\frac{x+1}{2-\sqrt{9-x^2}}$
> $\langle-3,3\rangle\setminus\{-\sqrt5,\sqrt5\}$

> [!question]- Vrchol paraboly $y=2x^2-3x-2$ a priesečníky s osou $x$?
> $V=\left[\frac34,-\frac{25}8\right]$, priesečníky $\left[-\frac12,0\right]$ a $[2,0]$

> [!question]- Vrchol paraboly $y=ax^2+bx+c$?
> $x_V=-\frac b{2a}$, $y_V=c-\frac{b^2}{4a}$

> [!question]- Ktorá z funkcií $\lvert\lvert x\rvert-3\rvert-3$ a $3-\lvert3-\lvert x\rvert\rvert$ je párna a ohraničená zhora?
> $3-\lvert3-\lvert x\rvert\rvert$. Párne sú obe, zhora je ohraničená len tá s mínusom, najviac hodnotou 3.

> [!question]- $D$ a $H$ funkcie $y=\frac{2x-3}{x+3}$?
> $D=\mathbb R\setminus\{-3\}$, $H=\mathbb R\setminus\{2\}$

> [!question]- Je $y=\frac{2x-3}{x+3}$ rastúca na celom definičnom obore?
> Nie. Rastie na $(-\infty,-3)$ a na $(-3,\infty)$, ale nie na ich zjednotení.

> [!question]- $D(f)$ funkcie $y=\frac{2-x}{x^2-x-2}$?
> $\mathbb R\setminus\{-1,2\}$, aj keď sa výraz skráti na $\frac{-1}{x+1}$

## Súvisiace

- [[Prijímačky FIIT]]
- [[Definičný obor funkcie – riešenia]]
- [[M02 – Rovnice a nerovnice]]
