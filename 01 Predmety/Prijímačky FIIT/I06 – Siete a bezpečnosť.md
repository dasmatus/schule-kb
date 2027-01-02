---
title: "I06 – Siete a bezpečnosť"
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

# I06 – Siete a bezpečnosť

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=I06)

> [!info] Okruh FIIT
> V zverejnených okruhoch siete nie sú, vo väčšine testov od roku 2023 do januára 2026 sa však pýtajú. Pre teba sú to body navyše, preberáš ich v odbore.

## Výpočet podsiete

1. Z prefixu zisti veľkosť bloku: $2^{32-\text{prefix}}$, alebo v danom oktete $256-\text{maska}$.
2. Sieť je najbližší nižší násobok bloku.
3. Broadcast je posledná adresa pred ďalšou sieťou.

**Príklady z testov.** 192.168.1.120/25 má blok 128, broadcast je 192.168.1.127. 10.0.132.192/22 má v treťom oktete blok 4, sieť je 10.0.132.0. 172.16.0.19/28 má blok 16, broadcast je 172.16.0.31.

## Koľko hostov

Použiteľných adries je $2^h-2$. Na 40 hostov treba 6 bitov ($62$), teda /26 a maska 255.255.255.192. Na 32 zariadení **tiež** /26, lebo /27 dá len 30.

## IPv6

Interface ID má 64 bitov. Z bloku /56 ostáva na podsiete $64-56=8$ bitov, čiže 256 podsietí.

## Prepínač

Do MAC tabuľky zapisuje **zdrojovú** MAC adresu a **vstupný** port. Rámec s neznámym cieľom pošle na všetky porty okrem vstupného.

## Bezpečnosť

Základné vlastnosti sú dôvernosť, integrita, autentickosť a dostupnosť. DoS je útok na dostupnosť. Vzdialená správa so šifrovaním je SSH, Telnet nešifruje.

## Kontrolné otázky

> [!question]- Broadcast pre 192.168.1.120/25?
> 192.168.1.127

> [!question]- Broadcast pre 172.16.0.19/28?
> 172.16.0.31

> [!question]- Sieťová adresa pre 10.0.132.192/22?
> 10.0.132.0

> [!question]- Akú masku treba na 32 zariadení?
> 255.255.255.192 (/26). Maska /27 dá len 30 použiteľných adries.

> [!question]- Koľko podsietí dá IPv6 blok /56 pri 64-bitovom Interface ID?
> $2^{8}=256$

> [!question]- Čo si prepínač zapisuje do MAC tabuľky?
> Zdrojovú MAC adresu a vstupný port

> [!question]- Ktorá správa nepatrí k DHCP: DISCOVER, RESPONSE, OFFER, REQUEST?
> RESPONSE. Správny sled je DISCOVER, OFFER, REQUEST, ACK.

> [!question]- Ktorý protokol slúži na šifrovanú vzdialenú správu?
> SSH

> [!question]- Štyri základné charakteristiky informačnej bezpečnosti podľa testov FIIT?
> Dôvernosť, integrita, autentickosť a dostupnosť

> [!question]- Čo musí byť nastavené, aby sa otvorila stránka podľa mena?
> IP adresa DNS servera a predvolená brána (okrem vlastnej IP adresy a masky)

> [!question]- Príkaz vo Windows na zobrazenie IP konfigurácie?
> `ipconfig`

> [!question]- Pravidlo ACL `deny ip 192.168.20.0 0.0.3.255` je pred `permit` pre 192.168.22.0/28. Čo sa stane?
> Zablokuje aj 192.168.22.x, lebo wildcard pokrýva 192.168.20.0 až 192.168.23.255. Pravidlá sa čítajú zhora.

## Súvisiace

- [[Prijímačky FIIT]]
- [[T08 – IP protokoly]]
- [[T13 – Komunikácia na vrstve L2]]
- [[T16 – Protokol DHCP]]
- [[T07 – Kybernetická bezpečnosť]]
