---
title: "M10 – Kombinatorika a faktoriál"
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

# M10 – Kombinatorika a faktoriál

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=M10)

> [!info] Okruh FIIT
> Kombinácie, variácie, permutácie s opakovaním a bez opakovania, faktoriál a kombinačné čísla. V rokoch 2023 – 2025 jedna úloha za 4 až 5 bodov, v januári 2026 žiadna.

## Rovnice s faktoriálom

Rozpíš väčší faktoriál, kým sa menší nedá skrátiť: $\frac{(n+2)!}{n!}=(n+2)(n+1)$. Podmienka: pod každým faktoriálom musí byť nezáporné celé číslo.

**Príklad (14. 2. 2025 A).** $\frac{(x+2)!}{x!}+\frac{(x+1)!}{(x-1)!}=50$ je $(x+2)(x+1)+(x+1)x=50$, teda $x^2+2x-24=0$ a $x=4$. Koreň $-6$ odpadá.

## Kombinácie druhej triedy

$\binom n2=\frac{n(n-1)}2$. Ak je kombinácií 55, je $n(n-1)=110$ a prvkov je 11. V úlohe sa potom pýtajú na číslo **pred** zväčšením alebo zmenšením, na to pozor.

## Rozdeľovanie rovnakých predmetov

Rozdeliť $n$ rovnakých guľôčok medzi $k$ detí sa dá $\binom{n+k-1}{k-1}$ spôsobmi (kombinácie s opakovaním). Ak má každé dostať aspoň jednu, najprv každému jednu daj a rozdeľ zvyšok.

**Príklad (3. 2. 2023).** 7 červených a 8 modrých medzi 6 detí: $\binom{12}5\cdot\binom{13}5$.

## Kontrolné otázky

> [!question]- Rieš: $\frac{(x+2)!}{x!}+\frac{(x+1)!}{(x-1)!}=50$
> $x=4$, podmienka $x\ge1$

> [!question]- Rieš: $\frac{(n-1)!}{(n-3)!}+\frac{(n+2)!}{(n+1)!}=19$
> $n=5$, podmienka $n\ge3$

> [!question]- Číslo n zväčšíme o 2 a z toľkých prvkov je 55 kombinácií 2. triedy. Aké je n?
> $n=9$, lebo $\binom{11}2=55$

> [!question]- Číslo n zmenšíme o 2 a z toľkých prvkov je 55 kombinácií 2. triedy. Aké je n?
> $n=13$, lebo $\binom{11}2=55$

> [!question]- Koľkými spôsobmi rozdelíš 7 rovnakých červených a 8 rovnakých modrých guľôčok medzi 6 detí?
> $\binom{12}5\cdot\binom{13}5=\frac{12!}{7!\,5!}\cdot\frac{13!}{8!\,5!}$

> [!question]- Koľko párnych štvorciferných čísel vznikne z číslic 1, 2, 3, 5, ak každú použiješ raz?
> 6, posledná musí byť 2 a zvyšok je $3!$

> [!question]- Koľkými spôsobmi rozdelíš $n$ rovnakých predmetov medzi $k$ ľudí?
> $\binom{n+k-1}{k-1}$, ak niekto môže ostať bez ničoho

## Súvisiace

- [[Prijímačky FIIT]]
- [[Kombinatorika]]
- [[Faktoriál – úpravy a rovnice]]
