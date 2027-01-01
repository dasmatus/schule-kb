---
title: "I07 – Práca s údajmi, SQL a tabuľky"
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

# I07 – Práca s údajmi, SQL a tabuľky

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=I07)

> [!info] Okruh FIIT
> Práca s údajmi: vyhľadávanie, usporadúvanie, filtrovanie a transformácie. SQL sa boduje 8 až 12 bodmi, vzorce v tabuľke 4 až 7.

## SQL

```sql
SELECT meno, priezvisko
FROM hraci
WHERE cislo_dresu > 10 AND cislo_dresu <= 32;
```

Vyber len stĺpce, ktoré zadanie chce. Pri hranici rozlišuj „väčšie ako“ a „väčšie alebo rovné“.

## Vzorce v tabuľke

| Úloha | Anglicky | Slovensky |
| --- | --- | --- |
| súčet | `=SUM(B2:B8)` | `=SUM(B2:B8)` |
| priemer | `=AVERAGE(B2:B8)` | `=PRIEMER(B2:B8)` |
| podmienka | `=IF(C2>=50,"prospel","neprospel")` | `=AK(C2>=50;"prospel";"neprospel")` |

Funkcia na počet buniek s podmienkou potrebuje **rozsah a podmienku**.

## Štruktúry

Lineárne sú pole, zásobník a fronta. Strom, halda, graf a hašovacia tabuľka lineárne nie sú.

## Kontrolné otázky

> [!question]- SQL: meno a priezvisko hráčov s číslom dresu väčším ako 10 a najviac 32, tabuľka hraci.
> `SELECT meno, priezvisko FROM hraci WHERE cislo_dresu > 10 AND cislo_dresu <= 32`

> [!question]- SQL: email zákazníkov s aspoň 50 a menej ako 70 bodmi, tabuľka zakaznici.
> `SELECT email FROM zakaznici WHERE body >= 50 AND body < 70`

> [!question]- Vzorec: „prospel“, ak je v C2 aspoň 50, inak „neprospel“.
> `=IF(C2>=50,"prospel","neprospel")`, slovensky `=AK(C2>=50;"prospel";"neprospel")`

> [!question]- Vzorec na priemer buniek B2 až B8?
> `=AVERAGE(B2:B8)`, slovensky `=PRIEMER(B2:B8)`

> [!question]- Čo treba zadať funkcii, ktorá počíta bunky spĺňajúce podmienku?
> Rozsah a podmienku

> [!question]- Ktoré štruktúry sú lineárne: pole, strom, graf, zásobník, fronta, halda?
> Pole, zásobník a fronta

> [!question]- Aký je rozdiel medzi zásobníkom a frontou?
> Zásobník vydá ako prvý posledný vložený prvok (LIFO), fronta prvý vložený (FIFO).

## Súvisiace

- [[Prijímačky FIIT]]
- [[Programovanie]]
- [[I01 – Čítanie algoritmov]]
