---
title: "UO – Sieťové technológie"
predmet: "Sieťové technológie"
skratka: "SIE"
typ: "učebné osnovy"
odbor: "2561 M informačné a sieťové technológie"
ročníky: "1. – 4."
hodín_spolu: 291
platnosť: "od 1. 9. 2026, začínajúc 1. ročníkom"
zdroj: "99 Zdroje/pdf/19_Sietove_technologie_UO_SIE_IST.pdf"
trieda: "III.IST"
ročník_teraz: "IV.IST"
tags:
  - učebné-osnovy
  - ist
  - počítačové-siete
  - cisco-netacad
aktualizované: 2026-12-18
---

# 🌐 Sieťové technológie — učebné osnovy

> [!info] Zdrojový dokument
> `19_Sietove_technologie_UO_SIE_IST.pdf` — [[19_Sietove_technologie_UO_SIE_IST.pdf|otvoriť originál]]
> · súčasť ŠkVP SPŠE Hálova, vydané 1. 9. 2026

> [!abstract] V skratke
> | | |
> | --- | --- |
> | Ročníky a hodiny | 1. — 2 h/týž. (66 h) · 2. — 2 h/týž. (66 h) · 3. — 3 h/týž. (99 h) · 4. — 2 h/týž. (60 h, 30 týždňov) |
> | Druh | odborný predmet, praktické vyučovanie (teoreticko-praktická výučba) v odbornej učebni cez Cisco NetAcad a Packet Tracer; trieda sa delí na skupiny |
> | Hodnotenie | známky 1 – 5 · bodové hodnotenie praktických zadaní a cvičení, didaktické testy k celkom; v 3. ročníku záverečná práca (návrh a realizácia vlastnej siete, dokumentácia, obhajoba) |
> | Väzby | odborná prax (cvičenia zo sieťových technológií, rozvoj odboru, prax vo firme), operačné systémy, [[Programovanie]], [[Anglický jazyk]] |
> | NetAcad | 1. roč. ≈ CCNA1 ITN moduly 1–7 (+ Big Data, IoT) · 2. roč. ≈ ITN moduly 8–17 · 3. roč. ≈ CCNA2 SRWE · 4. roč. ≈ CCNA3 ENSA (priradenie podľa štruktúry celkov, osnova kurzy nemenuje) |

## O čom predmet je

Návrh, budovanie, konfigurácia, správa, diagnostika a zabezpečenie
počítačových sietí v domácnostiach, podnikoch a organizáciách (LAN, WAN,
WLAN). Výučba ide podľa kurzov Cisco NetAcad, prakticky sa všetko navrhuje,
simuluje a testuje v Packet Traceri. Cieľom je príprava na profesijné
certifikácie a správu sieťovej infraštruktúry vrátane kybernetickej
bezpečnosti, virtualizácie a automatizácie.

## Čo má žiak vedieť

**1. ročník**
- vysvetliť význam a typy sietí, identifikovať komponenty sieťovej infraštruktúry a trendy
- nakonfigurovať koncové zariadenia a prepínač v CLI, overiť konfiguráciu, bezpečne spravovať zariadenia
- charakterizovať protokoly, modely OSI a TCP/IP a funkcie ich vrstiev
- rozlíšiť prenosové médiá, konektory a kabeláž a posúdiť ich vhodnosť
- prevádzať medzi binárnou, desiatkovou a hexadecimálnou sústavou
- vysvetliť linkovú vrstvu, MAC adresy a tvorbu a prenos rámcov
- vysvetliť pojmy Big Data a IoT, uviesť zdroje dát, formáty a referenčný model IoT

**2. ročník**
- analyzovať zapuzdrenie a prenos paketov IPv4 a IPv6, porovnať statické a dynamické smerovanie, nakonfigurovať statické smerovanie
- rozlišovať MAC a IP adresy; vysvetliť ARP, ICMP a Neighbor Discovery
- nakonfigurovať smerovač, rozhrania a predvolenú bránu
- vysvetliť typy IPv4 a IPv6 adries, verejné a privátne adresy; počítať podsiete vrátane VLSM
- porovnať TCP a UDP, porty a sokety; vysvetliť DNS, DHCP, client–server a peer-to-peer
- diagnostikovať sieť príkazmi ping a traceroute
- identifikovať hrozby a útoky, navrhnúť ochranu; navrhnúť, nakonfigurovať a spravovať malú sieť

**3. ročník**
- vysvetliť prepínanie, MAC tabuľky, kolízne a broadcast domény
- navrhovať VLAN, konfigurovať trunk (802.1Q) a smerovanie medzi VLAN
- vysvetliť STP/RSTP, konfigurovať EtherChannel a FHRP (HSRP)
- implementovať DHCPv4, SLAAC a DHCPv6
- zabezpečiť prepínače (Port Security, DHCP Snooping, DAI), nakonfigurovať a zabezpečiť WLAN
- konfigurovať statické a predvolené smerovanie IPv4/IPv6, diagnostikovať poruchy
- navrhnúť, zdokumentovať a obhájiť komplexné sieťové riešenie

**4. ročník**
- nakonfigurovať a overiť OSPFv2 v jednej oblasti
- navrhovať ochranu siete, vytvárať štandardné a rozšírené ACL
- konfigurovať NAT a PAT pre IPv4
- charakterizovať WAN, VPN a IPsec; navrhovať QoS pre hlas, video a dáta
- monitorovať a spravovať sieť, navrhovať podnikové siete a odstraňovať poruchy
- využívať virtualizáciu, SDN, API a automatizáciu

## 1. ročník (66 h)

### Siete v súčasnosti — 8 h

- **Siete v súčasnosti** (8 h) — BOZP v učebni; sieťové komponenty a zariadenia; typy sietí s príkladmi; očakávané charakteristiky sietí; nové trendy
  *Pojmy:* úvodná hodina, BOZP, sieťové komponenty, typy sietí, trendy v sieťach

### Základná konfigurácia koncových zariadení a prepínača — 10 h

- **Základná konfigurácia** (10 h) — navigácia v Cisco IOS, základné nastavenia, uloženie konfigurácie, IP adresy, overenie konektivity
  *Pojmy:* navigácia v IOS, základná konfigurácia zariadenia, uloženie konfigurácie, konfigurácia IP, overenie konektivity

### Protokoly a modely — 8 h

- **Protokoly a modely** (8 h) — pojem protokol a príklady; referenčné modely OSI a TCP/IP; zapuzdrenie dát na vrstvách
  *Pojmy:* protokoly, referenčné modely, zapuzdrenie dát

### Fyzická vrstva — 5 h

- **Fyzická vrstva** (5 h) — technické parametre fyzickej vrstvy; médiá a zdôvodnenie ich použitia
  *Pojmy:* charakteristiky fyzickej vrstvy, médiá na fyzickej vrstve

### Číselné sústavy — 5 h

- **Číselné sústavy** (5 h) — použitie binárneho a hexadecimálneho kódu, prevody do a z desiatkovej sústavy
  *Pojmy:* binárny kód, hexadecimálny kód

### Linková vrstva (data link) — 10 h

- **Vrstva data link** (10 h) — účel vrstvy a jej protokolov; topológie; rámec ako formát dát
  *Pojmy:* účel vrstvy data link, topológie, frame

### Prepínanie ethernetu — 10 h

- **Prepínanie ethernetu** (10 h) — štruktúra MAC adresy; tvorba MAC tabuľky na prepínači; praktické príklady; spôsoby posielania dát na linkovej vrstve
  *Pojmy:* MAC adresa, tabuľka MAC adries, spôsoby posielania dát na vrstve data link

### Úvod do Big Data — 4 h

- **Úvod do Big Data** (4 h) — pojem Big Data; spôsoby a dôvody ukladania a spracovania dát
  *Pojmy:* Big Data, spracovanie Big Data

### Úvod do IoT — 4 h

- **Úvod do IoT** (4 h) — pojem IoT, referenčný model IoT, príklady zariadení
  *Pojmy:* IoT, referenčný model IoT

### Opakovanie a hodnotenie — 2 h

- **Opakovanie a hodnotenie** (2 h) — overenie výkonových štandardov ročníka

## 2. ročník (66 h)

### Sieťová vrstva — 7 h

- **Sieťová vrstva** (7 h) — zapuzdrenie; hlavička paketu IPv4 a IPv6; úlohy sieťovej vrstvy a IP; smerovanie, statické vs. dynamické, konfigurácia statického smerovania, smerovacia tabuľka
  *Pojmy:* pakety, smerovanie

### Typy adries — 9 h

- **Typy adries** (9 h) — komunikácia v rámci LAN a medzi LAN; MAC vs. IP; ARP a ARP tabuľka, príkazy na jej zobrazenie, útoky cez ARP; ICMP; Neighbor Discovery
  *Pojmy:* MAC a IP adresy, ARP, ICMPv6, ND

### Základná konfigurácia smerovača — 7 h

- **Základná konfigurácia routera** (7 h) — prechody medzi módmi, heslá, názov, uloženie a zobrazenie konfigurácie; typy a konfigurácia rozhraní; predvolená brána na koncových a sieťových zariadeniach
  *Pojmy:* základná konfigurácia zariadenia, konfigurácia rozhraní, predvolená brána (default gateway)

### Adresovanie IPv4 — 7 h

- **Adresovanie IPv4** (7 h) — maska, dĺžka prefixu, adresa siete a hosta; unicast, broadcast, multicast; privátne a verejné adresy; výpočet a konfigurácia podsietí
  *Pojmy:* štruktúra IPv4, typy IPv4 adries, subnetovanie v IPv4, VLSM

### Adresovanie IPv6 — 6 h

- **Adresovanie IPv6** (6 h) — potreba IPv6; unicast, anycast, multicast; prefix; konfigurácia GUA, porovnanie GUA a LLA, dynamické adresovanie; podsiete IPv6
  *Pojmy:* problémy IPv4, typy IPv6, konfigurácia GUA a LLA, podsieť IPv6

### ICMP — 8 h

- **ICMP** (8 h) — úlohy ICMPv4 a ICMPv6, správy ICMP; nástroje ping a traceroute na príkladoch
  *Pojmy:* ICMP správy, ping, traceroute testy

### Transportná vrstva — 8 h

- **Transportná vrstva** (8 h) — úlohy vrstvy; TCP vs. UDP, ich hlavičky; porty a soketový pár; komunikácia v TCP
  *Pojmy:* TCP, UDP, čísla portov, hlavičky TCP a UDP

### Aplikačná vrstva — 4 h

- **Aplikačná vrstva** (4 h) — úlohy a protokoly vrstvy; client–server vs. peer-to-peer; DNS ako hierarchický systém; DHCP
  *Pojmy:* aplikačná vrstva, client–server a peer-to-peer, služby IP adresovania

### Základy sieťovej bezpečnosti — 6 h

- **Základy sieťovej bezpečnosti** (6 h) — hrozby a zraniteľnosti; sieťové útoky; zmiernenie (VPN, AAA, zálohovanie, aktualizácie, firewally, ochrana koncových bodov); heslá, silné heslo, šifrovanie hesiel
  *Pojmy:* bezpečnostné hrozby a zraniteľnosť, sieťové útoky, opatrenia na zmiernenie útokov, bezpečnosť zariadení

### Budovanie a zabezpečenie malej siete — 4 h

- **Malá sieť** (4 h) — návrh zariadení, konfigurácia, škálovanie, overenie konektivity, riešenie problémov
  *Pojmy:* malá sieť

## 3. ročník (99 h)

### Prepínacie koncepty — 9 h

- **Prepínacie koncepty** (9 h) — prepínanie rámcov, forwarding, filtering, flooding; MAC tabuľka; kolízna vs. broadcast doména → [[M02 – Switching Concepts]]
  *Pojmy:* posielanie rámcov, kolízne a broadcast domény

### VLAN — 9 h

- **VLAN** (9 h) — význam a typy VLAN, segmentácia; vytvorenie VLAN, access porty, trunk, IEEE 802.1Q, problémy trunku → [[M03 – VLANs]]
  *Pojmy:* prehľad VLAN, konfigurácia VLAN

### Smerovanie medzi VLAN — 9 h

- **Inter-VLAN routing** (9 h) — metódy, konfigurácia cez subrozhrania smerovača (router-on-a-stick), diagnostika VLAN, trunkov a smerovania → [[M04 – Inter-VLAN Routing]]
  *Pojmy:* spôsoby Inter-VLAN routingu, riešenie problémov pri Inter-VLAN routingu

### Koncepty STP — 6 h

- **STP** (6 h) — redundancia a slučky; voľba Root Bridge, role a stavy portov; STP a RSTP, overovacie príkazy → [[M05 – STP Concepts]]
  *Pojmy:* účel STP, prevádzka STP

### EtherChannel — 9 h

- **EtherChannel** (9 h) — agregácia liniek, PAgP a LACP; konfigurácia cez LACP, overenie, diagnostika → [[M06 – EtherChannel]]
  *Pojmy:* účel EtherChannel, konfigurácia a verifikácia EtherChannel

### DHCPv4 — 9 h

- **DHCPv4** (9 h) — prideľovanie adries, proces DORA; DHCP server a DHCP relay → [[M07 – DHCPv4]]
  *Pojmy:* koncept DHCPv4, konfigurácia DHCPv4

### SLAAC a DHCPv6 — 6 h

- **SLAAC a DHCPv6** (6 h) — SLAAC, bezstavový a stavový DHCPv6, konfigurácia a overenie → [[M08 – SLAAC and DHCPv6]]
  *Pojmy:* SLAAC, DHCPv6

### Koncepty FHRP — 9 h

- **FHRP** (9 h) — redundancia predvolenej brány v podnikovej sieti; HSRP, konfigurácia a overenie → [[M09 – FHRP Concepts]]
  *Pojmy:* redundancia predvolenej brány, HSRP

### Koncepcia bezpečnosti LAN — 6 h

- **Bezpečnosť LAN** (6 h) — hrozby na L2: MAC flooding, DHCP spoofing, VLAN hopping; opatrenia na prepínačoch → [[M10 – LAN Security Concepts]]
  *Pojmy:* hrozby na L2, ochrana LAN

### Konfigurácia zabezpečenia prepínača — 9 h

- **Zabezpečenie prepínača** (9 h) — Port Security a režimy porušenia; DHCP Snooping; DAI proti ARP útokom → [[M11 – Switch Security Configuration]]
  *Pojmy:* Port Security, DHCP Snooping, Dynamic ARP Inspection

### Koncepcia a konfigurácia WLAN — 9 h

- **WLAN** (9 h) — štandardy IEEE 802.11, komponenty, kvalita signálu; konfigurácia bezdrôtového smerovača/AP, WPA2/WPA3 → [[M12 – WLAN Concepts]] · [[M13 – WLAN Configuration]]
  *Pojmy:* WLAN technológie, WLAN infraštruktúra, konfigurácia a zabezpečenie WLAN

### Koncepty smerovania — 9 h

- **Smerovanie** (9 h) — smerovacia tabuľka, výber najlepšej trasy; statické a predvolené trasy IPv4 a IPv6, overenie → [[M14 – Routing Concepts]] · [[M15 – IP Static Routing]] · [[M16 – Troubleshoot Static and Default Routes]]
  *Pojmy:* smerovacia tabuľka, rozhodovanie smerovača

## 4. ročník (60 h)

### OSPFv2 v jednej oblasti — 12 h

- **OSPFv2** (12 h) — princíp, susedstvá a výmena smerovacích informácií; konfigurácia jednej oblasti, overenie, smerovacia tabuľka → [[ENSA 01 – Koncepty OSPFv2]] · [[ENSA 02 – Konfigurácia OSPFv2]]
  *Pojmy:* koncepcie OSPFv2 v jednej oblasti, konfigurácia OSPFv2 v jednej oblasti

### Bezpečnosť sietí a ACL — 10 h

- **Bezpečnosť a ACL** (10 h) — hrozby a ochranné opatrenia; štandardné a rozšírené ACL, filtrovanie prevádzky, overenie; základná konfigurácia a uloženie → [[ENSA 03 – Koncepty sieťovej bezpečnosti]] · [[ENSA 04 – Koncepty ACL]] · [[ENSA 05 – Konfigurácia IPv4 ACL]]
  *Pojmy:* koncepcie bezpečnosti sietí, koncepcie ACL, konfigurácia ACL pre IPv4

### NAT pre IPv4 — 8 h

- **NAT** (8 h) — preklad adries; statický NAT, dynamický NAT, PAT; konfigurácia a diagnostika → [[ENSA 06 – NAT pre IPv4]]
  *Pojmy:* NAT pre IPv4

### WAN a VPN technológie — 8 h

- **WAN a VPN** (8 h) — WAN technológie a typy pripojení; VPN a IPsec, bezpečné prepojenie vzdialených sietí → [[ENSA 07 – Koncepty WAN]] · [[ENSA 08 – VPN a IPsec]]
  *Pojmy:* koncepcie WAN, koncepcie VPN a IPsec

### Kvalita služieb (QoS) — 6 h

- **QoS** (6 h) — význam QoS, prevádzka citlivá na oneskorenie, jednoduché QoS politiky a ich vplyv → [[ENSA 09 – Koncepty QoS]] · [[ENSA 10 – Správa siete]]
  *Pojmy:* koncepcie QoS, správa sietí

### Návrh a diagnostika sietí — 8 h

- **Návrh a diagnostika** (8 h) — požiadavky na sieť, topológie a architektúry; metodický postup a nástroje pri riešení porúch → [[ENSA 11 – Návrh siete]] · [[ENSA 12 – Riešenie problémov v sieti]]
  *Pojmy:* návrh sietí, diagnostika sietí

### Moderné sieťové technológie — 8 h

- **Virtualizácia a automatizácia** (8 h) — virtualizácia a SDN, úloha API, základné automatizačné nástroje a jednoduché automatizované konfigurácie → [[ENSA 13 – Virtualizácia sietí]] · [[ENSA 14 – Automatizácia sietí]]
  *Pojmy:* virtualizácia sietí, automatizácia sietí

> [!note] Hodiny
> Súčty sedia: 66 + 66 + 99 + 60 = 291 h. V 2. ročníku sú hodiny prepočítané z pôvodnej osnovy (70 h → 66 h), v 3. ročníku z 66 h na 99 h; obsah tém je nezmenený.

## Súvisiace

- [[Informačné a sieťové technológie]] · [[CCNA2 – SRWE]] · [[CCNA3 – ENSA]] · [[ENSA – Ťahák príkazov]] — poznámky ku kurzom 3. a 4. ročníka
- [[Počítačové siete – TČOZ]] — prehľad sieťových maturitných tém
- [[T06 – Komunikačné modely]] · [[T10 – Hardvér počítačových sietí]] · [[T13 – Komunikácia na vrstve L2]] — 1. ročník
- [[T08 – IP protokoly]] · [[T18 – Algoritmy, vývojové diagramy a VLSM]] · [[T12 – Diagnostika sietí]] · [[T07 – Kybernetická bezpečnosť]] — 2. ročník
- [[T09 – Siete LAN, WAN, VLAN]] · [[T15 – Virtuálne siete VLAN]] · [[T16 – Protokol DHCP]] · [[T11 – Smerovanie a smerovacie protokoly]] — 3. a 4. ročník
- [[T04 – Internet vecí]] — IoT z 1. ročníka
- [[Packet Tracer – Physical View]] — práca v Packet Traceri
- [[Učebné osnovy IST]] — všetky predmety odboru
