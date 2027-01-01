---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T18 – Algoritmy, vývojové diagramy a VLSM

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T18)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> ALGORITMY A ICH VLASTNOSTI, VÝVOJOVÉ DIAGRAMY - značky vývojového diagramu, redundancia na L2, EtherChannel, subneting VLSM

## Algoritmus a vývojový diagram

Algoritmus je presný, konečný a jednoznačný postup, ktorý z daných vstupov vytvorí požadovaný výstup. Má byť vykonateľný, správny, konečný a podľa potreby efektívny. Pri návrhu určujeme vstupy, výstupy, kroky, podmienky, opakovania a ukončenie.

Základné značky vývojového diagramu:

- ovál — začiatok alebo koniec,
- obdĺžnik — spracovanie/činnosť,
- rovnobežník — vstup alebo výstup,
- kosoštvorec — rozhodnutie s vetvami áno/nie,
- šípky — smer toku,
- spojovací symbol — prepojenie častí diagramu.

Diagram má mať čitateľný tok a každá vetva rozhodnutia musí viesť k ďalšiemu kroku alebo ukončeniu. Pri cykle je dôležité, aby sa menila podmienka, inak vznikne nekonečné opakovanie.

## Redundancia na L2

Redundancia znamená viac fyzických spojení alebo zariadení, aby výpadok jednej cesty neodstavil sieť. Na druhej vrstve však paralelné linky vytvoria slučku: rámce sa môžu neustále replikovať, MAC tabuľka sa bude meniť a vznikne broadcastová búrka. **STP** zvolí koreňový bridge, vypočíta cenu ciest a blokuje nadbytočné porty. **RSTP** skracuje čas rekonvergencie; MSTP môže mapovať viac VLAN do inštancií.

## EtherChannel

EtherChannel (link aggregation) združí viac fyzických ethernetových liniek do jedného logického port-channelu. Zvyšuje dostupnosť a súhrnnú kapacitu a STP ho vidí ako jednu linku. Príklad v štýle Cisco IOS:

```text
interface range GigabitEthernet0/1-2
 channel-group 1 mode active
interface Port-channel1
 switchport mode trunk
 switchport trunk allowed vlan 10,20
```

`mode active` používa LACP; `PAgP` je vendorovo špecifická alternatíva. Členské porty musia mať zhodný typ portu, rýchlosť, duplex, native a povolené VLAN. Overujeme `show etherchannel summary` a `show interfaces port-channel`.

## Subneting VLSM

VLSM (*Variable Length Subnet Mask*) umožňuje prideliť rôznym podsieťam rôzne prefixy, aby sa adresný priestor nemíňal na veľké rovnako široké bloky. Postup:

1. spísať podsiete podľa požadovaného počtu hostiteľov,
2. zoradiť ich od najväčšej,
3. pre každú zvoliť počet hostiteľských bitov `h`, aby `2^h - 2` pokrylo hostiteľov,
4. prideliť zarovnaný blok a pokračovať od nasledujúcej adresy,
5. overiť sieťovú adresu, rozsah, broadcast a že sa bloky neprekrývajú.

Pre `192.168.10.0/24` a potreby 100, 50, 20 a 10 hostiteľov môže byť návrh:

| Potreba | Prefix | Sieť | Použiteľné adresy | Broadcast |
|---:|---:|---|---|---|
| 100 | `/25` | `192.168.10.0` | `.1 – .126` | `.127` |
| 50 | `/26` | `192.168.10.128` | `.129 – .190` | `.191` |
| 20 | `/27` | `192.168.10.192` | `.193 – .222` | `.223` |
| 10 | `/28` | `192.168.10.224` | `.225 – .238` | `.239` |

Zvyšný priestor `.240 – .255` ostáva na ďalšie zarovnané podsiete. Pri point-to-point linke môže byť podľa technológie vhodný aj `/31`; vždy treba zohľadniť pravidlá konkrétneho zariadenia.

## Príklad vývojového diagramu – väčšie z dvoch čísel

```mermaid
flowchart TD
    A([Začiatok]) --> B[/Načítaj a, b/]
    B --> C{a > b ?}
    C -- áno --> D[max = a]
    C -- nie --> E[max = b]
    D --> F[/Vypíš max/]
    E --> F
    F --> G([Koniec])
```

Rovnaký algoritmus v C#:

```csharp
int a = int.Parse(Console.ReadLine());
int b = int.Parse(Console.ReadLine());
int max = (a > b) ? a : b;
Console.WriteLine(max);
```

Cyklus vo vývojovom diagrame sa kreslí ako rozhodnutie, z ktorého šípka
vedie späť pred telo cyklu (napr. súčet čísel 1 až n: `i = 1`, `s = 0` →
`i <= n?` → `s = s + i`, `i = i + 1` → späť na podmienku).

Základné **algoritmické konštrukcie**: postupnosť (sekvencia), vetvenie
(podmienka) a cyklus (opakovanie).

## EtherChannel – režimy vyjednávania

| Protokol | Režimy | Kanál vznikne pri |
| --- | --- | --- |
| **LACP** (IEEE 802.3ad, otvorený) | `active`, `passive` | active–active, active–passive |
| **PAgP** (Cisco) | `desirable`, `auto` | desirable–desirable, desirable–auto |
| bez protokolu | `on` | on–on |

`passive–passive` ani `auto–auto` kanál nevytvorí – nikto nezačne vyjednávať.
Do jedného kanála možno spojiť až **8 aktívnych** portov. Prevádzka sa
rozdeľuje podľa MAC alebo IP adries (*load balancing*), jeden tok ide vždy
jednou linkou.

## Druhý príklad VLSM – s linkami medzi routermi

Sieť `172.16.0.0/24`, potreby: LAN A 60 hostí, LAN B 28 hostí, 2 linky medzi routermi.

| Podsieť | Hostí | Prefix | Sieť | Rozsah | Broadcast |
| --- | --- | --- | --- | --- | --- |
| LAN A | 60 | /26 | 172.16.0.0 | .1 – .62 | .63 |
| LAN B | 28 | /27 | 172.16.0.64 | .65 – .94 | .95 |
| linka R1–R2 | 2 | /30 | 172.16.0.96 | .97 – .98 | .99 |
| linka R2–R3 | 2 | /30 | 172.16.0.100 | .101 – .102 | .103 |

Postup: najprv najväčšia podsieť, ďalšia začína hneď za broadcastom
predchádzajúcej. Linky medzi routermi dostávajú `/30` (2 použiteľné adresy).

## Doplnené z osnov

### Vlastnosti, zložky a etapy algoritmizácie

| Vlastnosť | Význam |
| --- | --- |
| **elementárnosť** | skladá sa z krokov, ktoré vykonávateľ vie priamo urobiť |
| **jednoznačnosť** (determinovanosť) | po každom kroku je jasné, čo nasleduje; rovnaký vstup → rovnaký výsledok |
| **konečnosť** | skončí po konečnom počte krokov |
| **rezultatívnosť** | vždy dá výsledok (aj oznam, že riešenie neexistuje) |
| **hromadnosť** (všeobecnosť) | rieši celú triedu úloh, nie jeden konkrétny prípad |
| **správnosť** | pre každý prípustný vstup dá správny výsledok |
| **efektívnosť** | rieši úlohu s čo najmenším počtom krokov a pamäte |

**Zložky algoritmu:** údaje (vstupné, pomocné premenné, výstupné) a operácie s nimi (priradenie, výpočet, vstup, výstup), usporiadané tromi riadiacimi štruktúrami – **postupnosť, vetvenie, cyklus**.

**Etapy algoritmizácie** (riešenia úlohy na počítači):

1. **rozbor úlohy** – čo je vstup, výstup a aké sú obmedzenia,
2. **návrh algoritmu** – slovne, vývojovým diagramom alebo pseudokódom,
3. **zápis programu** v programovacom jazyku,
4. **preklad a ladenie** – odstránenie syntaktických a logických chýb,
5. **testovanie** na testovacích údajoch vrátane hraničných (0, záporné číslo, prázdny vstup),
6. **dokumentácia a údržba**.

### Zložitosť algoritmu

**Časová zložitosť** vyjadruje, ako rastie počet krokov s veľkosťou vstupu *n*; **pamäťová**, koľko pamäte algoritmus potrebuje. Zapisuje sa notáciou O(…).

| Zložitosť | Príklad | Kroky pre n = 1000 |
| --- | --- | --- |
| O(1) | prístup k prvku poľa `pole[i]` | 1 |
| O(log n) | binárne vyhľadávanie v usporiadanom poli | asi 10 |
| O(n) | lineárne vyhľadávanie, hľadanie maxima | 1 000 |
| O(n²) | bublinkové triedenie, dva vnorené cykly | 1 000 000 |

```csharp
static int Linearne(int[] pole, int x)        // O(n)
{
    for (int i = 0; i < pole.Length; i++)
        if (pole[i] == x) return i;
    return -1;                                 // nenašiel
}

static int Binarne(int[] pole, int x)         // O(log n), pole musí byť usporiadané
{
    int lavy = 0, pravy = pole.Length - 1;
    while (lavy <= pravy)
    {
        int stred = (lavy + pravy) / 2;
        if (pole[stred] == x) return stred;
        if (pole[stred] < x) lavy = stred + 1;
        else pravy = stred - 1;
    }
    return -1;
}
```

Binárne vyhľadávanie v každom kroku zahodí polovicu poľa, preto pri 1 000 prvkoch stačí najviac 10 porovnaní (2¹⁰ = 1024).

### STP – voľba root bridge, role a stavy portov

**Bridge ID** = priorita (0–61 440 v krokoch po 4096, predvolene 32 768) + číslo VLAN (*extended system ID*) + MAC adresa. Root bridge je switch s **najnižším BID**; pri rovnakej priorite rozhodne najnižšia MAC. Pre VLAN 1 má teda switch s predvolenou prioritou BID 32 769.

| Rola portu | Význam |
| --- | --- |
| **root port** | na každom ne-root switchi port s najnižšou cenou cesty k rootu |
| **designated port** | na každom segmente port, ktorý posiela rámce smerom od rootu (na roote sú všetky designated) |
| **alternate** (blocked) | záložná cesta, rámce neposiela |
| **backup** (RSTP) | záloha designated portu na tom istom segmente |

| Stav (802.1D) | Prijíma BPDU | Učí sa MAC | Posiela dáta |
| --- | --- | --- | --- |
| blocking | áno | nie | nie |
| listening | áno, aj posiela | nie | nie |
| learning | áno | áno | nie |
| forwarding | áno | áno | áno |
| disabled | nie | nie | nie |

Časovače: hello 2 s, forward delay 15 s, max age 20 s, preto prechod z blocking do forwarding trvá 30–50 s. **RSTP** má len stavy *discarding, learning, forwarding* a konverguje za pár sekúnd.

```text
spanning-tree mode rapid-pvst           ! RSTP
spanning-tree vlan 10 priority 4096     ! alebo: spanning-tree vlan 10 root primary
show spanning-tree vlan 10              ! root ID, role a stavy portov
show spanning-tree summary
```

Podrobnosti: [[M05 – STP Concepts]].

### Diagnostika EtherChannel

Porty sa spoja do kanála, len ak majú **zhodné** nastavenia. Typické chyby:

- rozdielna rýchlosť alebo duplex, jeden port access a druhý trunk, iná native alebo povolené VLAN → port je **suspended** (`s`),
- nekompatibilné režimy (`passive`–`passive`, `auto`–`auto`, `on` proti LACP alebo PAgP) → kanál nevznikne,
- zmena nastavení len na členskom porte – nastavenia sa robia na rozhraní **Port-channel**, ktoré ich prenesie na členov.

```text
show etherchannel summary        ! príznaky: P = v kanáli, s = suspended,
                                 ! I = samostatný, D = down, SU = L2 v prevádzke
show etherchannel port-channel   ! protokol a členské porty
show interfaces port-channel 1
show running-config interface port-channel 1
```

Oprava: zosúladiť nastavenia na oboch koncoch, prípadne port z kanála vybrať (`no channel-group 1`), opraviť a znova pridať.

### Konfigurácia VLSM podsietí na zariadeniach

Podľa druhého príkladu VLSM (`172.16.0.0/24`):

```text
! R1
interface g0/0
 ip address 172.16.0.1 255.255.255.192       ! LAN A /26
 no shutdown
interface s0/0/0
 ip address 172.16.0.97 255.255.255.252      ! linka R1–R2 /30
 no shutdown
! R2
interface s0/0/0
 ip address 172.16.0.98 255.255.255.252
 no shutdown
```

PC v LAN A: IP `172.16.0.10`, maska `255.255.255.192`, brána `172.16.0.1`. Zlá maska na PC (napr. `/24` namiesto `/26`) spôsobí, že PC považuje adresy iných podsietí za lokálne a nepošle ich bráne. Overenie: `show ip interface brief`, `ping`.

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ Vysvetliť pojem algoritmus a uviesť príklady algoritmov — *Algoritmus a vývojový diagram* · Programovanie, 1. r.
- ➕ Charakterizovať vlastnosti a zložky algoritmu a etapy algoritmizácie — *Vlastnosti, zložky a etapy algoritmizácie* · Programovanie, 1. r.
- ➕ Zostaviť jednoduchý algoritmus a posúdiť jeho zložitosť — *Zložitosť algoritmu* · Programovanie, 1. r.
- ✅ Charakterizovať značky vývojového diagramu, zostaviť a interpretovať diagram — *Príklad vývojového diagramu – väčšie z dvoch čísel* · Programovanie, 1. r.
- ✅ Vysvetliť potrebu redundancie a problémy slučiek v Ethernete — *Redundancia na L2* · Sieťové technológie, 3. r.
- ➕ Popísať voľbu root bridge, role a stavy portov, STP a RSTP a overovacie príkazy — *STP – voľba root bridge, role a stavy portov* · Sieťové technológie, 3. r.
- ✅ Vysvetliť výhody agregácie liniek a charakterizovať PAgP a LACP — *EtherChannel – režimy vyjednávania* · Sieťové technológie, 3. r.
- ✅ Nakonfigurovať EtherChannel pomocou LACP a overiť ho — *EtherChannel* · Sieťové technológie, 3. r.
- ➕ Diagnostikovať chyby EtherChannel — *Diagnostika EtherChannel* · Sieťové technológie, 3. r.
- ✅ Zdôvodniť subnetovanie a vypočítať podsiete vrátane VLSM — *Subneting VLSM* · Sieťové technológie, 2. r.
- ➕ Nakonfigurovať podsiete na koncové a sieťové zariadenia — *Konfigurácia VLSM podsietí na zariadeniach* · Sieťové technológie, 2. r.

## Krátka ústna odpoveď

Algoritmus je konečný a jednoznačný postup; vo vývojovom diagrame ovál znamená začiatok/koniec, obdĺžnik činnosť, rovnobežník vstup/výstup a kosoštvorec rozhodnutie. Redundantné L2 linky vytvárajú slučky, preto ich riadi STP/RSTP. EtherChannel združuje porty do jedného logického kanála pomocou LACP alebo PAgP. VLSM prideľuje rôzne prefixy podľa počtu hostiteľov a bloky musia byť zarovnané a neprekrývať sa.

## Súvisiace poznámky (CCNA2)

[[M05 – STP Concepts]] · [[M06 – EtherChannel]] — rozcestník [[CCNA2 – SRWE]]

## Pozri aj – CCNA3 ENSA

- [[ENSA 11 – Návrh siete]]

## Kontrolné otázky

> [!question]- Čo je algoritmus a aké má vlastnosti?
> Konečný, jednoznačný postup z elementárnych krokov, ktorý pre vstup dá
> výsledok. Vlastnosti: konečnosť, jednoznačnosť, hromadnosť, rezultatívnosť,
> elementárnosť, efektívnosť.

> [!question]- Aké značky má vývojový diagram?
> Ovál – začiatok/koniec, obdĺžnik – spracovanie, rovnobežník – vstup/výstup,
> kosoštvorec – rozhodnutie, šípky – tok, krúžok – spojka.

> [!question]- Prečo je redundancia na L2 problém a ako sa rieši?
> Vznikajú slučky: broadcastové búrky, nestabilná MAC tabuľka, duplicitné rámce.
> Rieši sa STP/RSTP (blokovanie portov) alebo EtherChannel.

> [!question]- Čo je EtherChannel a aké má výhody?
> Spojenie viacerých fyzických liniek do jednej logickej. Väčšia šírka pásma,
> redundancia, STP neblokuje jednotlivé linky, jednoduchšia konfigurácia.

> [!question]- Ktoré kombinácie režimov LACP a PAgP vytvoria kanál?
> LACP: active–active, active–passive. PAgP: desirable–desirable,
> desirable–auto. Bez protokolu on–on.

> [!question]- Čo musia mať porty v EtherChannel zhodné?
> Rýchlosť, duplex, režim (access/trunk), VLAN, native VLAN a povolené VLAN.

> [!question]- Opíš postup VLSM.
> Zoradiť podsiete od najväčšej, každej zvoliť najmenší vyhovujúci prefix
> (`2^h − 2 ≥ hostí`), prideľovať bloky za sebou bez prekrytia, nakoniec linky /30.

> [!question]- Aký prefix zvolíš pre 50 hostí?
> `/26` (62 hostí); `/27` má len 30.

> [!question]- Aké sú etapy algoritmizácie?
> Rozbor úlohy, návrh algoritmu (diagram, pseudokód), zápis programu, preklad a
> ladenie, testovanie, dokumentácia a údržba.

> [!question]- Čo je zložitosť algoritmu? Porovnaj lineárne a binárne vyhľadávanie.
> Ako rastie počet krokov s veľkosťou vstupu. Lineárne O(n) – až n porovnaní,
> binárne O(log n) – v usporiadanom poli pri 1000 prvkoch najviac 10.

> [!question]- Ako sa volí root bridge a aké role majú porty?
> Vyhrá najnižšie Bridge ID (priorita + VLAN + MAC). Root port = najlacnejšia
> cesta k rootu, designated = posiela na segment, alternate = blokovaný.

> [!question]- Aké stavy portov má STP a RSTP?
> STP: blocking, listening, learning, forwarding, disabled. RSTP: discarding,
> learning, forwarding.

> [!question]- Prečo je port v EtherChannel v stave suspended?
> Nezhoduje sa s ostatnými členmi (rýchlosť, duplex, režim, native alebo
> povolené VLAN). Overenie `show etherchannel summary`.

> [!question]- Akú masku nastavíš na rozhraní linky medzi routermi s prefixom /30?
> `255.255.255.252` – dve použiteľné adresy, jedna pre každý router.
