---
title: "M06 – Goniometria"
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

# M06 – Goniometria

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=M06)

> [!info] Okruh FIIT
> Goniometrické funkcie, rovnice a nerovnice. V rokoch 2023 – 2025 jedna úloha za 5 až 6 bodov, v januári 2026 žiadna. V okruhoch však ostáva.

## Tabuľka

| $x$ | $0$ | $\frac\pi6$ | $\frac\pi4$ | $\frac\pi3$ | $\frac\pi2$ |
| --- | --- | --- | --- | --- | --- |
| $\sin x$ | $0$ | $\frac12$ | $\frac{\sqrt2}2$ | $\frac{\sqrt3}2$ | $1$ |
| $\cos x$ | $1$ | $\frac{\sqrt3}2$ | $\frac{\sqrt2}2$ | $\frac12$ | $0$ |

## Posuny

V testoch je vždy posunutý argument. Najprv ho zjednoduš:

$$\sin\left(x+\tfrac\pi2\right)=\cos x,\quad \cos\left(x-\tfrac\pi2\right)=\sin x,\quad \cos\left(x+\tfrac\pi2\right)=-\sin x,\quad \cos(x-\pi)=-\cos x$$

## Základné rovnice

$$\cos x=c:\ x=\pm\alpha+2k\pi \qquad \sin x=s:\ x=\alpha+2k\pi \text{ alebo } x=\pi-\alpha+2k\pi$$

## Nerovnica cez substitúciu

$6\sin^2x-7\cos x-1\le0$. Nahraď $\sin^2x=1-\cos^2x$, vyjde $6c^2+7c-5\ge0$ s koreňmi $\tfrac12$ a $-\tfrac53$. Keďže $c\in\langle-1,1\rangle$, ostáva $\cos x\ge\tfrac12$, teda $x\in\langle-\tfrac\pi3+2k\pi,\ \tfrac\pi3+2k\pi\rangle$.

## Kontrolné otázky

> [!question]- Rieš: $2\sin\left(x+\frac\pi2\right)=\sqrt3$
> $x=\pm\frac\pi6+2k\pi$, lebo $\sin(x+\frac\pi2)=\cos x$

> [!question]- Rieš: $2\cos(x-\pi)=1$
> $x=\pm\frac{2\pi}3+2k\pi$, lebo $\cos(x-\pi)=-\cos x$

> [!question]- Rieš: $2\cos\left(x-\frac\pi2\right)=\sqrt2$
> $x=\frac\pi4+2k\pi$ alebo $x=\frac{3\pi}4+2k\pi$

> [!question]- Rieš na $\langle-\pi,\pi\rangle$: $2\cos\left(x+\frac52\pi\right)=\sqrt3$
> $x=-\frac{2\pi}3$ a $x=-\frac\pi3$, lebo ľavá strana je $-2\sin x$

> [!question]- Rieš: $6\sin^2x-7\cos x-1\le0$
> $x\in\langle-\frac\pi3+2k\pi,\ \frac\pi3+2k\pi\rangle$

> [!question]- Rieš: $\sin x+\cos^2x-\frac14\ge0$
> $x\in\langle-\frac\pi6+2k\pi,\ \frac{7\pi}6+2k\pi\rangle$, lebo vyjde $\sin x\ge-\frac12$

> [!question]- Hodnoty $\sin\frac\pi3$ a $\cos\frac\pi3$?
> $\sin\frac\pi3=\frac{\sqrt3}2$, $\cos\frac\pi3=\frac12$

## Súvisiace

- [[Prijímačky FIIT]]
- [[M08 – Funkcie a definičný obor]]
