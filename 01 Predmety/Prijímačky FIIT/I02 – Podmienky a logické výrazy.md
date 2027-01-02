---
title: "I02 – Podmienky a logické výrazy"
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

# I02 – Podmienky a logické výrazy

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=I02)

> [!info] Okruh FIIT
> Logické uvažovanie a zápis podmienok. Úloha „zapíšte podmienku“ býva za 10 až 12 bodov.

## Zapíš podmienku

1. Vypíš čiastkové podmienky.
2. Rozhodni AND alebo OR podľa slov „a zároveň“ a „alebo“.
3. Skontroluj hranicu: „viac ako 50“ je `> 50`, „vrátane“ je `>=`.
4. Daj zátvorky. AND má prednosť pred OR.

**Štvorciferné číslo s ciframi T, S, D, J:** párne a aspoň 7000 je `(J mod 2 == 0) AND (T >= 7)`. Palindróm je `(T == J) AND (S == D)`.

**Priestupný rok:** `(R mod 4 == 0 AND R mod 100 != 0) OR (R mod 400 == 0)`.

## Zjednodušenie výrazu

Vynímaj pred zátvorku a používaj $A+\overline A=1$, $A+A=A$:

$$ABCD+\overline ABCD+A\overline BCD+\overline A\,\overline BCD=CD$$

$$ABC+\overline ABC+AB\overline C=BC+AB$$

## Koľko riešení má výraz

$(K\lor L)\Rightarrow(L\land M\land N)=0$. Implikácia je 0 len vtedy, keď je vľavo 1 a vpravo 0. Vľavo je 1 pre 12 zo 16 kombinácií. Z nich majú pravú stranu 1 dve ($L=M=N=1$, $K$ ľubovoľné). Výsledok je $12-2=10$.

## Skrátené vyhodnocovanie

Pri `&&` sa druhá časť nevyhodnotí, ak je prvá nepravdivá. Pri `||` sa nevyhodnotí, ak je prvá pravdivá.

## Prírastok pred a za

`++x` najprv zvýši a potom vráti, `x++` najprv vráti a potom zvýši. Pre `x = 5, y = 10` dá `z = x > y ? ++x : y++` hodnoty `x = 5, y = 11, z = 10`.

## Kontrolné otázky

> [!question]- Podmienka priestupného roka?
> `(R mod 4 == 0 AND R mod 100 != 0) OR (R mod 400 == 0)`

> [!question]- Štvorciferné číslo má cifry T, S, D, J. Kedy je palindróm?
> `(T == J) AND (S == D)`

> [!question]- Štvorciferné číslo má cifry T, S, D, J. Kedy je párne a aspoň 7000?
> `(J mod 2 == 0) AND (T >= 7)`

> [!question]- Podozrivá je transakcia nad 50 % zostatku, alebo nad 2000 € pri zostatku najviac 20 €. Zapíš podmienku.
> `(T > 0.5 * Z) OR ((T > 2000) AND (Z <= 20))`

> [!question]- Zjednoduš: $ABCD+\overline ABCD+A\overline BCD+\overline A\,\overline BCD$
> $CD$

> [!question]- Zjednoduš: $ABC+\overline ABC+AB\overline C$
> $BC+AB$

> [!question]- Koľko riešení má $(K\lor L)\Rightarrow(L\land M\land N)=0$?
> 10

> [!question]- Platí $\neg(X=Y)$, $(X>Y)\Rightarrow(Y>Z)$, $(Y>X)\Rightarrow(Z>Y)$, $X=45$, $Z=43$. Koľko je celé Y?
> 44. Pre $Y>45$ by muselo byť $43>Y$, čo nejde, takže $43<Y<45$.

> [!question]- Čo je skrátené vyhodnocovanie pri && a ||?
> Pri && sa druhá časť nevyhodnotí, ak je prvá false. Pri || sa nevyhodnotí, ak je prvá true.

> [!question]- `x = 5, y = 10; z = x > y ? ++x : y++;` Aké sú x, y, z?
> x = 5, y = 11, z = 10

> [!question]- Čo má prednosť, AND alebo OR?
> AND

## Súvisiace

- [[Prijímačky FIIT]]
- [[M12 – Výroková logika]]
- [[T01 – Základy číslicovej techniky]]
- [[I01 – Čítanie algoritmov]]
