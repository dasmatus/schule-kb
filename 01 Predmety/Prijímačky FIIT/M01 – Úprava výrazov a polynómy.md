---
title: "M01 – Úprava výrazov a polynómy"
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

# M01 – Úprava výrazov a polynómy

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=M01)

> [!info] Okruh FIIT
> Úprava výrazov, rozklad mnohočlenov a práca s polynómami. V testoch 2023 – 2025 15 až 20 bodov, v januári 2026 6 bodov.

## Postup pri zlomkoch

1. Rozlož každý menovateľ na súčin a vypíš podmienky.
2. Zjednoť znamienka: $4 - x = -(x - 4)$. Tu vzniká najviac chýb.
3. Uprav na spoločný menovateľ, roznásob čitateľa, sčítaj.
4. Výsledok má mať v čitateli len číslo. Ak tam ostalo $x$, hľadaj chybu.

Podmienky sa berú z **pôvodného** výrazu, nie z výsledku. Pri zloženom zlomku nesmie byť nula ani celý dolný zlomok.

## Vzorce

$$a^2-b^2=(a-b)(a+b), \qquad (a\pm b)^2=a^2\pm 2ab+b^2$$

$$a^3\pm b^3=(a\pm b)(a^2\mp ab+b^2)$$

## Korene polynómu

Ak poznáš koreň $r$, vydeľ polynóm dvojčlenom $(x-r)$. Zvyšok musí byť nula. Zostane polynóm nižšieho stupňa, spravidla kvadratický.

**Príklad (26. 4. 2024 A).** $2x^3-7x^2-10x+24$, koreň $x=4$. Po delení $(x-4)$ ostane $2x^2+x-6=(2x-3)(x+2)$. Korene: $-2,\ \tfrac32,\ 4$.

**Príklad (23. 1. 2026 A).** 

$$\frac{1+2x}{4+x}+\frac{2-x}{4-x}-\frac{x(3x-5)}{x^2-16}=\frac{(1+2x)(x-4)-(2-x)(x+4)-3x^2+5x}{x^2-16}=\frac{-12}{x^2-16}$$

## Kontrolné otázky

> [!question]- Uprav a urč podmienky: $\frac{1+2x}{4+x}+\frac{2-x}{4-x}-\frac{x(3x-5)}{x^2-16}$
> $\frac{-12}{x^2-16}$, podmienky $x\neq 4,\ x\neq -4$

> [!question]- Uprav a urč podmienky: $\frac{3-2x}{2+x}+\frac{2+3x}{2-x}-\frac{x(1+5x)}{4-x^2}$
> $-\frac{10}{x^2-4}$, podmienky $x\neq \pm 2$

> [!question]- Uprav: $\frac{1-x}{x}\cdot\left(\frac{1}{1+x}-\frac{2x}{x^2-1}\right)$
> $\frac1x$, podmienky $x\neq 0,\ x\neq\pm1$

> [!question]- Zjednoduš zložený zlomok $\dfrac{\frac{b}{b-1}-\frac{b+1}{b}}{\frac{b}{1+b}-\frac{b-1}{b}}$
> $\frac{b+1}{b-1}$, podmienky $b\neq 0,\ b\neq\pm1$

> [!question]- Nájdi všetky korene $2x^3-7x^2-10x+24$, ak jeden z nich je $x=4$.
> $-2,\ \frac32,\ 4$ (po delení $(x-4)$ ostane $2x^2+x-6$)

> [!question]- Nájdi všetky korene $x^3+6x^2-x-30$, ak jeden z nich je $x=-3$.
> $-5,\ -3,\ 2$

> [!question]- Rozlož $a^3-b^3$ na súčin.
> $(a-b)(a^2+ab+b^2)$

> [!question]- Z čoho sa určujú podmienky, z pôvodného alebo z upraveného výrazu?
> Z pôvodného. Pri zloženom zlomku nesmie byť nula ani celý dolný zlomok.

## Súvisiace

- [[Prijímačky FIIT]]
- [[Matematika]]
- [[M02 – Rovnice a nerovnice]]
