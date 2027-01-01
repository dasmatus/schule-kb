---
title: "M12 – Výroková logika"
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

# M12 – Výroková logika

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=M12)

> [!info] Okruh FIIT
> Pravdivostné hodnoty zložených výrokových foriem a ich negácie. V každom teste 6 až 14 bodov. V školských osnovách matematiky logika nie je, nauč sa ju samostatne.

## Spojky

| $A$ | $B$ | $A\land B$ | $A\lor B$ | $A\Rightarrow B$ | $A\Leftrightarrow B$ |
| --- | --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 1 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 | 0 |
| 0 | 1 | 0 | 1 | 1 | 0 |
| 0 | 0 | 0 | 0 | 1 | 1 |

Implikácia je nepravdivá v jedinom prípade: z pravdy vyplýva nepravda.

## Negácie

$$\neg(A\land B)=\neg A\lor\neg B \qquad \neg(A\lor B)=\neg A\land\neg B$$

$$\neg(A\Rightarrow B)=A\land\neg B \qquad \neg(A\Leftrightarrow B)=(A\land\neg B)\lor(\neg A\land B)$$

$$\neg(\forall x)\,V(x)=(\exists x)\,\neg V(x) \qquad \neg(\exists x)\,V(x)=(\forall x)\,\neg V(x)$$

**Príklad (23. 1. 2026 A).** „Ak pes veľa behá, potom je hladný a smädný.“ Zápis $A\Rightarrow(B\land C)$, negácia $A\land(\neg B\lor\neg C)$: „Pes veľa behá a nie je hladný alebo nie je smädný.“ Odpoveď „Nie je pravda, že…“ sa **neuznáva**.

## Ako si overiť negáciu

Dosaď zadané hodnoty do pôvodného výroku aj do svojej negácie. Musia vyjsť opačne. Pri troch premenných je tabuľka s ôsmimi riadkami istota.

## Kontrolné otázky

> [!question]- Neguj $A\Rightarrow B$.
> $A\land\neg B$

> [!question]- Neguj $A\Rightarrow(B\land C)$.
> $A\land(\neg B\lor\neg C)$

> [!question]- Neguj $A\Rightarrow(B\lor C)$.
> $A\land\neg B\land\neg C$

> [!question]- Neguj $A\Leftrightarrow B$.
> $(A\land\neg B)\lor(\neg A\land B)$

> [!question]- Neguj slovne: „Ak pes veľa behá, potom je hladný a smädný.“
> Pes veľa behá a (zároveň) nie je hladný alebo nie je smädný.

> [!question]- Neguj slovne: „Ak je cesta mokrá, potom pršalo alebo tade šlo polievacie auto.“
> Cesta je mokrá a nepršalo a nešlo tade polievacie auto.

> [!question]- Kedy je implikácia nepravdivá?
> Len keď je predpoklad pravdivý a záver nepravdivý.

> [!question]- Neguj $(A\lor B)\Leftrightarrow\neg(A\lor C)$ len pomocou $\neg,\land,\lor$.
> $A\lor(B\land C)\lor(\neg B\land\neg C)$

> [!question]- Ako sa číta $(\exists x)(\exists y)(\exists z)$ „$x$ dal $y$ vec $z$“ a ako s tromi $\forall$?
> S existenčnými: niekto dal niekomu niečo. So všeobecnými: každý dal každému všetko.

> [!question]- Čo je tautológia: $p\lor\neg p$, $p\land\neg p$, $(p\land q)\Rightarrow p$, $p\Rightarrow(p\land q)$?
> $p\lor\neg p$ a $(p\land q)\Rightarrow p$

## Súvisiace

- [[Prijímačky FIIT]]
- [[I02 – Podmienky a logické výrazy]]
- [[T01 – Základy číslicovej techniky]]
