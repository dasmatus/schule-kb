---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T08 – IP protokoly

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T08)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> IP PROTOKOLY – IPv6, dĺžka prefixu, maska, typy adries IPv4

## IP protokoly a logické adresovanie

IP je sieťový protokol, ktorý poskytuje logické adresovanie a doručovanie paketov medzi rôznymi sieťami. Sám negarantuje doručenie, poradie ani odstránenie duplicít; spoľahlivosť môže zabezpečiť transportný protokol TCP. Router pri rozhodovaní používa cieľovú IP adresu a routovaciu tabuľku.

## IPv6

IPv6 používa 128-bitové adresy zapisované v ôsmich hexadecimálnych skupinách, napríklad `2001:db8:1:2::10/64`. Nuly na začiatku skupiny možno vynechať a jednu súvislú najdlhšiu postupnosť nulových skupín nahradiť `::`; skratka sa v jednej adrese použije iba raz.

IPv6 prináša veľký adresný priestor, automatickú konfiguráciu, Neighbor Discovery namiesto ARP a podporu rozšírených hlavičiek. Broadcast nemá; jeho funkciu v príslušných situáciách nahrádza multicast. Bežne sa používa globálna unicast adresa, link-local adresa a dočasné adresy na ochranu súkromia.

## Dĺžka prefixu a maska

Zápis `/n` určuje počet bitov sieťovej časti. Pri IPv6 je typická podsieť `/64`: prvých 64 bitov je prefix a zvyšok identifikátor rozhrania. Dve adresy patria do rovnakej podsiete, ak majú rovnaký prefix dĺžky `n`.

Pri IPv4 je prefix ekvivalentný maske v desiatkovom tvare. Napríklad `/24` znamená `255.255.255.0`, pretože prvých 24 bitov je `1`. Pre `192.168.10.37/24` je sieť `192.168.10.0`, broadcast `192.168.10.255` a použiteľný hostiteľský rozsah zvyčajne `.1` až `.254`. Počet adries podsiete s `h` hostiteľskými bitmi je `2^h`; v bežnej IPv4 podsieti sa odpočítava sieťová a broadcastová adresa.

## Typy adries IPv4

- **unicast** — jeden odosielateľ a jeden príjemca,
- **broadcast** — všetci hostitelia v lokálnej podsieti; obmedzený je `255.255.255.255`, priamy broadcast má hostiteľské bity nastavené na jednotky,
- **multicast** — skupina príjemcov, rozsah IPv4 je `224.0.0.0/4`,
- **anycast** — rovnakú adresu môže mať viac uzlov a sieť vyberie topologicky najbližší; v IPv4 sa realizuje smerovaním, nie osobitným formátom.

Podľa použitia poznáme aj verejné a súkromné adresy (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), loopback `127.0.0.0/8`, link-local/APIPA `169.254.0.0/16` a dokumentačné rozsahy. Súkromné adresy nie sú priamo smerované internetom a často sa prekladajú cez NAT.

## Praktická kontrola

Na hostiteľovi možno adresy zobraziť napríklad `ip addr` alebo `ipconfig`. IPv6 konektivitu overí `ping -6` a trasu `traceroute -6`/`tracert`; presný príkaz závisí od systému. Pri návrhu treba skontrolovať prefix, duplicitu adresy, predvolenú bránu a DNS záznamy typu A/AAAA.

## Triedy IPv4 (historické)

| Trieda | Prvý oktet | Predvolená maska | Použitie |
| --- | --- | --- | --- |
| A | 1–126 | /8 (255.0.0.0) | veľké siete |
| B | 128–191 | /16 (255.255.0.0) | stredné siete |
| C | 192–223 | /24 (255.255.255.0) | malé siete |
| D | 224–239 | – | multicast |
| E | 240–255 | – | experimentálne |

Dnes sa používa beztriedne adresovanie **CIDR** (ľubovoľný prefix). `127.x.x.x`
je loopback, preto trieda A končí 126.

## Prehľad masiek

| Prefix | Maska | Adries | Použiteľných hostí |
| --- | --- | --- | --- |
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |
| /29 | 255.255.255.248 | 8 | 6 |
| /30 | 255.255.255.252 | 4 | 2 (spoj medzi routermi) |

Počet hostí: `2^h − 2`, kde `h = 32 − prefix`.

## Riešený príklad podsiete

Adresa `192.168.10.37/27`:

1. maska `/27` = `255.255.255.224`, veľkosť bloku `256 − 224 = 32`
2. bloky v poslednom oktete: 0, 32, 64… → `37` leží v bloku **32**
3. **sieť** `192.168.10.32`, **broadcast** `192.168.10.63`
4. **hostia** `192.168.10.33` – `192.168.10.62` (30 adries)

Binárne: sieťovú adresu dostanem logickým **AND** adresy a masky.

## Skracovanie IPv6

`2001:0db8:0000:0000:0000:ff00:0042:8329`

1. vynechám úvodné nuly v skupinách → `2001:db8:0:0:0:ff00:42:8329`
2. najdlhšiu súvislú postupnosť nulových skupín nahradím `::` →
   **`2001:db8::ff00:42:8329`**

## EUI-64 – identifikátor rozhrania z MAC

MAC `00:1A:2B:3C:4D:5E`:

1. rozdelím na polovice a vložím `FFFE` → `001A:2BFF:FE3C:4D5E`
2. preklopím 7. bit prvého bajtu (`00` → `02`) → `021A:2BFF:FE3C:4D5E`

Pri prefixe `2001:db8:1:1::/64` vznikne `2001:db8:1:1:21a:2bff:fe3c:4d5e`.

## Konfigurácia IPv6 na routeri Cisco

```text
ipv6 unicast-routing
interface g0/0
 ipv6 address 2001:db8:1:1::1/64
 ipv6 address fe80::1 link-local
 no shutdown
```

`ipv6 unicast-routing` zapne smerovanie IPv6 a router začne posielať RA správy
(SLAAC). Kontrola: `show ipv6 interface brief`.

## Prechod z IPv4 na IPv6

- **Dual stack** – zariadenie má IPv4 aj IPv6 súčasne (pozri [[T21 – Jednoduché a zložené údajové typy]])
- **Tunelovanie** – IPv6 paket sa zabalí do IPv4
- **Preklad** (NAT64) – preklad medzi IPv6 a IPv4

## Doplnené z osnov

### Potreba IPv6

IPv4 má 2³² ≈ 4,3 miliardy adries. Organizácia IANA rozdelila posledné voľné bloky v roku 2011 a európsky register RIPE NCC minul voľné IPv4 adresy v roku 2019, pričom pribúdajú mobilné a IoT zariadenia. **NAT** nedostatok len odďaľuje: rozbíja priamu komunikáciu medzi koncovými zariadeniami (end-to-end), komplikuje VoIP, P2P a IPsec a pridáva oneskorenie. **IPv6** má 2¹²⁸ ≈ 3,4 · 10³⁸ adries, jednoduchšiu hlavičku, automatickú konfiguráciu (SLAAC) a nepotrebuje NAT ani broadcast.

### Delenie siete na podsiete (subnetting)

**Prečo:** menšie broadcastové domény (menej broadcastov, lepší výkon), bezpečnosť (oddelenia sa dajú filtrovať), prehľadnejšia správa a šetrenie adries.

**Postup:** z hostiteľskej časti si požičiam *n* bitov, aby `2ⁿ ≥ počet podsietí`; každá podsieť má `2ʰ − 2` hostí.

Príklad: `192.168.1.0/24` rozdeliť na 4 podsiete → `2² = 4`, požičané 2 bity → **/26**, maska `255.255.255.192`, blok `256 − 192 = 64`, hostí `2⁶ − 2 = 62`.

| Podsieť | Adresa siete | Hostia | Broadcast |
| --- | --- | --- | --- |
| 1 | 192.168.1.0/26 | .1 – .62 | .63 |
| 2 | 192.168.1.64/26 | .65 – .126 | .127 |
| 3 | 192.168.1.128/26 | .129 – .190 | .191 |
| 4 | 192.168.1.192/26 | .193 – .254 | .255 |

**Binárne:** `192 = 11000000` (128 + 64). Kam patrí `192.168.1.130`? `130 = 10000010`, AND s `11000000` dá `10000000 = 128` → sieť `192.168.1.128/26`.

Pre siete triedy B a A platí to isté o oktet vyššie: `172.16.0.0/16` s maskou `/24` dá `2⁸ = 256` podsietí po 254 hostí; `10.0.0.0/8` s maskou `/16` dá 256 podsietí po 65 534 hostí. Podsiete rôznych veľkostí rieši VLSM v [[T18 – Algoritmy, vývojové diagramy a VLSM]].

Konfigurácia prvej podsiete:

```text
R1(config)# interface g0/0
R1(config-if)# ip address 192.168.1.1 255.255.255.192
R1(config-if)# no shutdown
```

PC v nej: IP `192.168.1.10`, maska `255.255.255.192`, brána `192.168.1.1`.

### GUA a LLA – štruktúra a dynamické prideľovanie

**GUA** (*Global Unicast Address*, `2000::/3`) je smerovaná v celom internete:

```text
2001:0db8:acad : 0001     : 0000:0000:0000:0010
globálny prefix  ID podsiete  ID rozhrania (64 b)
(/48 od ISP)     (16 b)
```

**LLA** (*Link-Local Address*, `fe80::/10`) platí len na jednej linke, router ju nepreposiela. Má ju **každé** IPv6 rozhranie (vytvorí si ju samo) a používa sa ako adresa brány v RA a ako next hop v smerovacej tabuľke.

| | GUA | LLA |
| --- | --- | --- |
| prefix | `2000::/3` | `fe80::/10` |
| platnosť | celý internet | jedna linka |
| smerovaná | áno | nie |
| povinná | nie | áno, na každom IPv6 rozhraní |

**Dynamická GUA** – router so zapnutým `ipv6 unicast-routing` posiela správy **RA** (*Router Advertisement*) s prefixom a svojou LLA ako bránou; host si o RA môže požiadať správou **RS**. Podľa príznakov v RA:

1. **SLAAC** – host si adresu zloží sám z prefixu z RA a ID rozhrania (EUI-64 alebo náhodné),
2. **SLAAC + bezstavový DHCPv6** – adresa zo SLAAC, DNS a ďalšie údaje z DHCPv6 servera,
3. **stavový DHCPv6** – adresu aj ostatné údaje prideľuje DHCPv6 server; bránu sa host aj tak dozvie z RA.

**Dynamická LLA** – OS ju vytvorí z prefixu `fe80::/64` a ID rozhrania (EUI-64 alebo náhodného). Na routeri sa kvôli prehľadnosti nastavuje ručne (`ipv6 address fe80::1 link-local`).

**Neighbor Discovery** (správy ICMPv6) nahrádza ARP:

- **RS/RA** – host a router: zistenie brány a prefixu,
- **NS/NA** – preklad IPv6 adresy na MAC (NS ide na multicast *solicited-node* `ff02::1:ffXX:XXXX`, nie broadcast),
- **DAD** – host pošle NS na vlastnú novú adresu; ak niekto odpovie, adresa je duplicitná.

Tabuľka susedov: `show ipv6 neighbors` (Cisco), `netsh interface ipv6 show neighbors` (Windows), `ip -6 neigh` (Linux).

### Podsiete IPv6

Z prefixu **/48** ostáva na ID podsiete 16 bitov → `2¹⁶ = 65 536` podsietí **/64**. Nepočíta sa sieťová ani broadcastová adresa a hostiteľská časť má vždy 64 bitov, takže sa netreba „šetriť“. Podsiete sa tvoria zvyšovaním štvrtého hextetu:

```text
2001:db8:acad::/48  →  2001:db8:acad:1::/64
                       2001:db8:acad:2::/64
                       ...
                       2001:db8:acad:ffff::/64
```

```text
R1(config)# ipv6 unicast-routing
R1(config)# interface g0/0
R1(config-if)# ipv6 address 2001:db8:acad:1::1/64
R1(config-if)# ipv6 address fe80::1 link-local
R1(config)# interface g0/1
R1(config-if)# ipv6 address 2001:db8:acad:2::1/64
R1(config-if)# ipv6 address fe80::1 link-local
```

Rovnaká LLA `fe80::1` môže byť na viacerých rozhraniach, lebo platí len na svojej linke. Overenie: `show ipv6 interface brief`, `ping 2001:db8:acad:2::10`.

### NAT a PAT

**NAT** na hraničnom routeri prekladá súkromné adresy na verejné. Pojmy: **inside local** (súkromná adresa hosta), **inside global** (jeho verejná adresa po preklade), **outside global** (adresa servera v internete).

| Typ | Preklad | Použitie |
| --- | --- | --- |
| statický NAT | 1 : 1, natrvalo | server dostupný z internetu |
| dynamický NAT | mnoho : mnoho z poolu verejných adries | kto príde prvý, dostane voľnú adresu |
| **PAT** (*NAT overload*) | mnoho : 1, rozlíšenie podľa portu | domáci a firemný prístup na internet |

```text
interface g0/0
 ip nat inside
interface s0/0/0
 ip nat outside
!
! statický NAT – web server
ip nat inside source static 192.168.1.10 209.165.200.226
!
! ktoré adresy sa smú prekladať
access-list 1 permit 192.168.1.0 0.0.0.255
!
! A) dynamický NAT z poolu
ip nat pool VEREJNE 209.165.200.230 209.165.200.235 netmask 255.255.255.224
ip nat inside source list 1 pool VEREJNE
!
! B) alebo PAT na adresu výstupného rozhrania
ip nat inside source list 1 interface s0/0/0 overload
```

Diagnostika: `show ip nat translations`, `show ip nat statistics`, `clear ip nat translation *`. Časté chyby: prehodené `inside`/`outside`, ACL nezahŕňa vnútornú sieť, chýba predvolená trasa k ISP.

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ Definovať a vysvetliť masku siete a dĺžku prefixu — *Dĺžka prefixu a maska*, *Prehľad masiek* · Sieťové technológie, 2. r.
- ✅ Popísať štruktúru IPv4 a porovnať adresu siete a hosta — *Dĺžka prefixu a maska*, *Riešený príklad podsiete* · Sieťové technológie, 2. r.
- ✅ Definovať IPv4 unicast, broadcast a multicast — *Typy adries IPv4* · Sieťové technológie, 2. r.
- ✅ Rozlíšiť verejné a privátne IPv4 adresy a zdôvodniť ich použitie — *Typy adries IPv4* · Sieťové technológie, 2. r.
- ✅ Popísať vlastnosti protokolu IP — *IP protokoly a logické adresovanie* · Sieťové technológie, 2. r.
- ✅ Definovať IPv6 unicast, anycast a multicast a vysvetliť prefix IPv6 — *IPv6*, *Dĺžka prefixu a maska* · Sieťové technológie, 2. r.
- ✅ Konfigurovať statickú GUA a LLA na smerovači — *Konfigurácia IPv6 na routeri Cisco* · Sieťové technológie, 2. r.; Odborná prax, 3. r.
- ➕ Vysvetliť a zdôvodniť potrebu zavedenia IPv6 — *Potreba IPv6* · Sieťové technológie, 2. r.
- ➕ Zdôvodniť subnetovanie, vypočítať podsiete IPv4 (aj pre siete triedy A, B, C) a nakonfigurovať ich — *Delenie siete na podsiete (subnetting)* · Sieťové technológie, 2. r.; Odborná prax, 3. r.
- ➕ Porovnať GUA a LLA a vysvetliť ich dynamické prideľovanie a Neighbor Discovery — *GUA a LLA – štruktúra a dynamické prideľovanie* · Sieťové technológie, 2. r.
- ➕ Vypočítať a nakonfigurovať podsiete IPv6 — *Podsiete IPv6* · Sieťové technológie, 2. r.; Odborná prax, 3. r.
- ➕ Vysvetliť preklad adries, rozlíšiť statický NAT, dynamický NAT a PAT, nakonfigurovať a diagnostikovať ich — *NAT a PAT* · Sieťové technológie, 4. r.; Odborná prax, 4. r.

## Krátka ústna odpoveď

IPv6 má 128-bitovú adresu a používa prefix, napríklad `/64`; prefix určuje sieťovú časť. IPv4 má 32 bitov a maska `/24` je `255.255.255.0`. IPv4 adresy delíme na unicast, broadcast, multicast a smerovaním realizovaný anycast, pričom existujú aj verejné, súkromné, loopback a link-local adresy. IPv6 používa unicast, multicast a anycast, ale nemá broadcast; pri konfigurácii treba správne určiť prefix a bránu.

IPv6 má 128 bitov, zapisuje sa hexadecimálne a používa prefixy. `::` smie v adrese nahradiť iba jednu súvislú skupinu núl. Typy adries: globálna unicast, link-local `fe80::/10`, unique-local `fc00::/7`, multicast `ff00::/8` a anycast. IPv6 nemá broadcast.

## Súvisiace poznámky (CCNA2)

[[M08 – SLAAC and DHCPv6]] — rozcestník [[CCNA2 – SRWE]]

## Pozri aj – CCNA3 ENSA

- [[ENSA 06 – NAT pre IPv4]]

## Kontrolné otázky

> [!question]- Aký je rozdiel medzi IPv4 a IPv6?
> IPv4 má 32 bitov, desiatkový zápis, broadcast, často NAT. IPv6 má 128 bitov,
> hexadecimálny zápis, bez broadcastu (multicast), SLAAC, jednoduchšiu
> hlavičku, NDP namiesto ARP.

> [!question]- Urč sieť, broadcast a rozsah hostí pre 192.168.10.37/27.
> Sieť `.32`, broadcast `.63`, hostia `.33`–`.62` (30 hostí).

> [!question]- Ako skrátiš IPv6 adresu a aké sú pravidlá?
> Vynechám úvodné nuly v skupinách; jednu najdlhšiu súvislú postupnosť nulových
> skupín nahradím `::` – len raz v adrese.

> [!question]- Vymenuj súkromné rozsahy IPv4.
> `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`.

> [!question]- Aké typy adries IPv6 poznáš?
> Global unicast (`2000::/3`), link-local (`fe80::/10`), unique local
> (`fc00::/7`), multicast (`ff00::/8`), anycast, loopback `::1`, neurčená `::`.

> [!question]- Čo vyjadruje prefix a maska?
> Počet bitov sieťovej časti adresy. `/24` = 24 jednotiek = `255.255.255.0`.

> [!question]- Ako vznikne identifikátor rozhrania metódou EUI-64?
> MAC sa rozdelí, do stredu sa vloží `FFFE` a preklopí sa 7. bit prvého bajtu.

> [!question]- Koľko použiteľných hostí má podsieť /26?
> `2⁶ − 2 = 62`.

> [!question]- Prečo bolo potrebné zaviesť IPv6?
> IPv4 má len asi 4,3 miliardy adries a voľné bloky sa minuli. NAT problém len
> odďaľuje a rozbíja end-to-end komunikáciu. IPv6 má 2¹²⁸ adries a SLAAC.

> [!question]- Rozdeľ 192.168.1.0/24 na 4 podsiete.
> /26, maska 255.255.255.192, blok 64: `.0`, `.64`, `.128`, `.192`; každá má 62
> hostí, napr. prvá `.1`–`.62`, broadcast `.63`.

> [!question]- Porovnaj GUA a LLA.
> GUA (`2000::/3`) je smerovaná v internete, nie je povinná. LLA (`fe80::/10`)
> platí len na linke, router ju nepreposiela a má ju každé IPv6 rozhranie.

> [!question]- Ako môže host dostať IPv6 adresu dynamicky?
> Z RA správy routera: SLAAC (adresu si zloží sám), SLAAC + bezstavový DHCPv6
> (DNS z DHCPv6) alebo stavový DHCPv6 (všetko zo servera).

> [!question]- Čo v IPv6 nahrádza ARP?
> Neighbor Discovery: správa NS (na multicast solicited-node) a odpoveď NA s
> MAC adresou. RS/RA slúžia na zistenie brány a prefixu.

> [!question]- Koľko podsietí /64 získaš z prefixu /48?
> 16 bitov ID podsiete → 2¹⁶ = 65 536 podsietí, napr. `2001:db8:acad:1::/64`.

> [!question]- Aký je rozdiel medzi statickým NAT, dynamickým NAT a PAT?
> Statický 1 : 1 natrvalo (server), dynamický z poolu verejných adries, PAT
> preloží mnoho súkromných adries na jednu verejnú a rozlíši ich podľa portov.

> [!question]- Ako overíš, že NAT funguje?
> `show ip nat translations` (tabuľka prekladov), `show ip nat statistics`;
> skontrolovať `ip nat inside`/`outside` na rozhraniach a ACL.
