---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T06 – Komunikačné modely

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T06)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> KOMUNIKAČNÉ MODELY – typy modelov, PDU na jednotlivých vrstvách, IPv4, algoritmus

## Úloha komunikačných modelov

Komunikačný model rozdeľuje zložitú komunikáciu na vrstvy s presne definovanými službami a rozhraniami. Vďaka tomu možno meniť technológiu jednej vrstvy bez prepracovania celej aplikácie a ľahšie hľadať chyby. Najčastejšie sa porovnávajú referenčný model OSI a praktický model TCP/IP.

## Typy modelov a vrstvy

**OSI** má sedem vrstiev od najnižšej:

1. fyzická — bity, signály, káble a konektory,
2. linková — rámce, MAC adresy, prístup k médiu a detekcia chýb,
3. sieťová — logické adresy a smerovanie paketov,
4. transportná — spojenie koncových procesov, spoľahlivosť a porty,
5. relačná — vytvorenie, udržiavanie a ukončenie relácie,
6. prezentačná — formát, kódovanie, kompresia a šifrovanie dát,
7. aplikačná — služby priamo používané aplikáciami.

**TCP/IP** zoskupuje vrstvy do prístupovej k sieti, internetovej, transportnej a aplikačnej. OSI je najmä referenčný model; TCP/IP opisuje reálne protokoly ako Ethernet, IP, TCP, UDP, DNS a HTTP. Niekedy sa používa aj päťvrstvový model, v ktorom sú relačná a prezentačná vrstva začlenené do aplikačnej.

## PDU na jednotlivých vrstvách

PDU (*Protocol Data Unit*) je názov dátovej jednotky na konkrétnej vrstve:

| OSI vrstva | PDU | Príklad obsahu |
|---|---|---|
| aplikačná, prezentačná, relačná | dáta | HTTP správa alebo požiadavka aplikácie |
| transportná | segment pri TCP, datagram pri UDP | porty a riadenie prenosu |
| sieťová | paket/datagram | IP hlavička a cieľová IP |
| linková | rámec | zdrojová/cieľová MAC a FCS |
| fyzická | bity/signál | elektrické, optické alebo rádiové impulzy |

Pri odosielaní sa vykoná **zapuzdrenie**: dáta → segment/datagram → IP paket → rámec → bity. Prijímač vykoná opačné rozbalenie. Každá vrstva pridá vlastnú hlavičku a niekedy pätičku.

## IPv4 v modeli

IPv4 je protokol sieťovej vrstvy s 32-bitovou adresou zapisovanou štyrmi desiatkovými oktetmi, napríklad `192.168.1.10/24`. Prefix alebo maska určuje sieťovú a hostiteľskú časť. Paket môže prejsť viacerými smerovačmi; každý smerovač zníži TTL a podľa routovacej tabuľky zvolí ďalší skok. IPv4 nepoužíva porty — tie patria TCP/UDP — a neoveruje sám o sebe spoľahlivé doručenie.

## Algoritmus komunikácie

Algoritmus je konečný, jednoznačný a vykonateľný postup riešenia úlohy. Pri sieťovej komunikácii môže mať napríklad tieto kroky:

```text
získaj cieľovú IP adresu
ak cieľ patrí do lokálnej siete:
    zisti jeho MAC pomocou ARP
inak:
    zisti MAC predvolenej brány
vytvor IP paket a rámec
odošli rámec
na každom routeri vyber najdlhší zodpovedajúci prefix
opakuj, kým paket nedosiahne cieľ alebo nevyprší TTL
```

Pri návrhu algoritmu určujeme vstup, výstup, podmienky, opakovanie a ukončenie. Vývojový diagram alebo pseudokód pomáha overiť postup ešte pred programovaním.

## Protokoly a zariadenia na vrstvách

| OSI | TCP/IP | Protokoly | Zariadenie | Adresa |
| --- | --- | --- | --- | --- |
| 7–5 | aplikačná | HTTP(S), DNS, DHCP, FTP, SMTP, SSH, Telnet | – | – |
| 4 transportná | transportná | TCP, UDP | – | port |
| 3 sieťová | internetová | IPv4, IPv6, ICMP, OSPF | router, L3 switch | IP adresa |
| 2 linková | prístup k sieti | Ethernet, Wi-Fi (802.11), ARP | switch, AP | MAC adresa |
| 1 fyzická | prístup k sieti | kábel, optika, rádio | hub, opakovač | – |

Pomôcka na poradie OSI zdola: **P**lease **D**o **N**ot **T**hrow
**S**ausage **P**izza **A**way (Physical, Data link, Network, Transport,
Session, Presentation, Application).

## TCP a UDP

| | TCP | UDP |
| --- | --- | --- |
| spojenie | nadväzuje (*3-way handshake* SYN → SYN-ACK → ACK) | bez spojenia |
| spoľahlivosť | potvrdzovanie, opakovanie, poradie | nie |
| riadenie toku | okno (*window*) | nie |
| hlavička | 20 B | 8 B |
| použitie | web, e-mail, SSH, prenos súborov | DNS, DHCP, VoIP, video, hry |

Známe porty: HTTP **80**, HTTPS **443**, SSH **22**, Telnet **23**, DNS **53**,
DHCP **67/68**, FTP **20/21**, SMTP **25**.

## Hlavička IPv4 – hlavné polia

Verzia (4), dĺžka hlavičky, celková dĺžka, **TTL** (pri každom routeri −1, pri
0 sa paket zahodí), **protokol** (6 = TCP, 17 = UDP, 1 = ICMP), kontrolný
súčet hlavičky, **zdrojová** a **cieľová IP adresa**. Hlavička má minimálne
**20 bajtov**.

## Vlastnosti algoritmu

| Vlastnosť | Význam |
| --- | --- |
| **konečnosť** | skončí po konečnom počte krokov |
| **jednoznačnosť** (determinovanosť) | v každom kroku je jasné, čo ďalej |
| **hromadnosť** (všeobecnosť) | rieši celú triedu úloh, nie jeden prípad |
| **rezultatívnosť** | pre správny vstup dá výsledok |
| **elementárnosť** | skladá sa z jednoduchých, vykonateľných krokov |
| **efektívnosť** | používa primerane veľa času a pamäte |

Algoritmus sa dá zapísať **slovne**, **pseudokódom**, **vývojovým diagramom**
alebo priamo v **programovacom jazyku** (pozri
[[T18 – Algoritmy, vývojové diagramy a VLSM]]).

## Doplnené z osnov

### Pojem protokol a jeho úlohy

**Protokol** je súbor pravidiel, ktorý určuje formát správ, ich poradie a to, ako odosielateľ a príjemca reagujú. Bez spoločného protokolu si zariadenia nerozumejú, aj keď sú fyzicky prepojené. Protokol určuje:

- **kódovanie a formát** správy — aké polia má hlavička a kde začínajú dáta,
- **veľkosť** správy — dlhé dáta sa delia na menšie časti (segmentácia),
- **časovanie** — riadenie toku, čas čakania na odpoveď (*timeout*), metódu prístupu k médiu,
- **spôsob doručenia** — unicast (jeden), multicast (skupina), broadcast (všetci),
- adresovanie, detekciu chýb a nadviazanie a ukončenie spojenia.

Protokoly spolupracujú v **sade protokolov** (*protocol suite*), napr. TCP/IP. Pri otvorení webu: HTTP (aplikačná) → TCP (transportná) → IP (internetová) → Ethernet (prístup k sieti). Štandardy vydávajú otvorené organizácie: **IETF** (RFC – IP, TCP, HTTP), **IEEE** (802.3 Ethernet, 802.11 Wi-Fi), **ISO** (model OSI), **ITU-T** (telekomunikácie). Otvorené štandardy zaručujú, že spolu fungujú zariadenia rôznych výrobcov.

### Ethernetový rámec – PDU linkovej vrstvy

| Pole | Veľkosť | Význam |
| --- | --- | --- |
| preambula + SFD | 7 + 1 B | synchronizácia prijímača, do veľkosti rámca sa nepočíta |
| cieľová MAC | 6 B | komu je rámec určený |
| zdrojová MAC | 6 B | kto ho poslal |
| EtherType | 2 B | čo je v dátach: `0x0800` IPv4, `0x86DD` IPv6, `0x0806` ARP |
| dáta | 46–1500 B | zapuzdrený paket; kratší sa doplní výplňou |
| FCS | 4 B | kontrolný súčet CRC – príjemca chybný rámec zahodí |

Rámec má **64–1518 B** (s tagom 802.1Q 1522 B). Kratší (*runt*) aj dlhší (*giant*) sa zahodí. Podrobnejšie v [[T13 – Komunikácia na vrstve L2]].

### Hlavička IPv4 a IPv6

**Úlohy sieťovej vrstvy:** adresovanie koncových zariadení, zapuzdrenie (pridá IP hlavičku), smerovanie cez routery a rozbalenie u cieľa. **IP** je bez spojenia (nenadväzuje reláciu), *best effort* (nezaručí doručenie, poradie ani neopakuje stratené pakety) a nezávislé od média (meď, optika, rádio).

Hlavička **IPv4** (riadky po 32 bitoch, minimálne 20 B):

```text
|0      |4      |8             |16    |19                    31|
|Verzia | IHL   | DS (DSCP/ECN)|        Celková dĺžka          |
|       Identifikácia          |Flags | Posun fragmentu        |
|    TTL        |  Protokol    |   Kontrolný súčet hlavičky    |
|                  Zdrojová IPv4 adresa (32 b)                 |
|                  Cieľová IPv4 adresa (32 b)                  |
|                  Voľby (nepovinné)                           |
```

- **IHL** – dĺžka hlavičky v 32-bitových slovách (min. 5 = 20 B),
- **DS** – priorita pre QoS,
- **Identifikácia, Flags, Posun fragmentu** – delenie paketu, ak je väčší ako MTU linky (bit DF zakáže fragmentáciu),
- **Kontrolný súčet** kontroluje len hlavičku; každý router ho prepočíta, lebo mení TTL.

Hlavička **IPv6** má pevne **40 B**:

```text
|Verzia (4)|Trieda prevádzky (8)|      Označenie toku (20 b)      |
|       Dĺžka dát (16 b)        |Ďalšia hlavička (8)|Hop Limit (8)|
|                 Zdrojová IPv6 adresa (128 b)                    |
|                 Cieľová IPv6 adresa (128 b)                     |
```

Rozdiely oproti IPv4: pevná dĺžka, **bez kontrolného súčtu** (kontrolujú L2 a L4), routery **nefragmentujú** (len odosielateľ), *Hop Limit* nahrádza TTL, *Ďalšia hlavička* nahrádza pole Protokol a môže ukazovať na rozšírenú hlavičku, *Označenie toku* zoskupí pakety jedného toku (napr. hovoru).

### Hlavičky TCP a UDP, porty a soketový pár

**Hlavička TCP** (min. 20 B): zdrojový port (16 b), cieľový port (16 b), **poradové číslo** (32 b), **číslo potvrdenia** (32 b), dĺžka hlavičky, príznaky (URG, **ACK**, PSH, **RST**, **SYN**, **FIN**), **okno** (16 b), kontrolný súčet, urgentný ukazovateľ, voľby.

**Hlavička UDP** (8 B): zdrojový port, cieľový port, dĺžka a kontrolný súčet (každé 16 b). Je krátka, lebo UDP nemá spojenie, poradie ani potvrdenia.

**Port** je 16-bitové číslo (0–65 535), ktoré určí aplikáciu v zariadení:

| Rozsah | Názov | Použitie |
| --- | --- | --- |
| 0–1023 | dobre známe (*well-known*) | servery: 80, 443, 22, 53 |
| 1024–49 151 | registrované | aplikácie, napr. 3389 RDP |
| 49 152–65 535 | dynamické (súkromné) | dočasné zdrojové porty klienta |

**Soket** = IP adresa + port, napr. `192.168.1.5:49152`. **Soketový pár** = zdrojový a cieľový soket; jednoznačne určí spojenie: `192.168.1.5:49152 ↔ 93.184.216.34:443`. Dve karty prehliadača na ten istý server majú rôzne zdrojové porty, preto sa odpovede nepomiešajú. Sokety ukáže `netstat -an`.

**Komunikácia v TCP:** spojenie otvorí 3-way handshake (SYN → SYN-ACK → ACK), ukončí ho výmena FIN → ACK → FIN → ACK. Poradové čísla číslujú bajty, príjemca potvrdzuje číslom ďalšieho očakávaného bajtu (ACK). Nepotvrdené dáta odosielateľ po vypršaní času pošle znova. **Okno** udáva, koľko bajtov smie odosielateľ poslať bez potvrdenia (riadenie toku).

### Etapy algoritmizácie a zložitosť

**Zložky algoritmu:** vstupné údaje, spracovanie (kroky poskladané z troch štruktúr – **sekvencia**, **vetvenie**, **cyklus**) a výstupné údaje.

**Etapy algoritmizácie** (riešenia úlohy na počítači):

1. formulácia problému – presné zadanie,
2. analýza – vstupy, výstupy, obmedzenia, hraničné prípady,
3. návrh algoritmu – pseudokód alebo vývojový diagram,
4. zápis v programovacom jazyku (kódovanie),
5. preklad a ladenie – odstránenie syntaktických a logických chýb,
6. testovanie na rôznych vstupoch,
7. dokumentácia a údržba.

**Zložitosť** hovorí, ako rastie počet krokov (časová) alebo potrebná pamäť (pamäťová) s veľkosťou vstupu *n*:

| Zložitosť | Príklad |
| --- | --- |
| O(1) | prístup k prvku poľa podľa indexu |
| O(log n) | binárne vyhľadávanie v usporiadanom poli |
| O(n) | hľadanie maxima, prechod tabuľkou trás |
| O(n²) | dva vnorené cykly, bublinkové triedenie |

**Príklady algoritmov:** výpočet sieťovej adresy (AND adresy a masky), hľadanie maxima, triedenie, Euklidov algoritmus pre NSD, Dijkstrov algoritmus (SPF), ktorým OSPF hľadá najkratšie cesty.

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ Vysvetliť a porovnať referenčné modely OSI a TCP/IP a opísať funkcie vrstiev — *Typy modelov a vrstvy*, *Protokoly a zariadenia na vrstvách* · Sieťové technológie, 1. r.
- ✅ Opísať zapuzdrenie dát na jednotlivých vrstvách — *PDU na jednotlivých vrstvách* · Sieťové technológie, 1. a 2. r.
- ✅ Analyzovať proces komunikácie medzi sieťovými zariadeniami — *Algoritmus komunikácie* · Sieťové technológie, 1. r.
- ✅ Porovnať protokoly TCP a UDP, poznať čísla portov — *TCP a UDP* · Sieťové technológie, 2. r.
- ✅ Vysvetliť pojem algoritmus a charakterizovať jeho vlastnosti — *Vlastnosti algoritmu* · Programovanie, 1. r.
- ✅ Zostaviť jednoduchý algoritmus — *Algoritmus komunikácie* · Programovanie, 1. r.
- ➕ Definovať protokol, uviesť príklady protokolov a organizácie štandardov — *Pojem protokol a jeho úlohy* · Sieťové technológie, 1. r.
- ➕ Popísať rámec ako formát dát linkovej vrstvy — *Ethernetový rámec – PDU linkovej vrstvy* · Sieťové technológie, 1. r.
- ➕ Načrtnúť a popísať hlavičku paketu IPv4 a IPv6, vymenovať úlohy sieťovej vrstvy a vlastnosti IP — *Hlavička IPv4 a IPv6* · Sieťové technológie, 2. r.
- ➕ Porovnať hlavičky TCP a UDP, vysvetliť port, soketový pár a komunikáciu v TCP — *Hlavičky TCP a UDP, porty a soketový pár* · Sieťové technológie, 2. r.
- ➕ Charakterizovať zložky algoritmu a etapy algoritmizácie, posúdiť zložitosť, uviesť príklady algoritmov — *Etapy algoritmizácie a zložitosť* · Programovanie, 1. r.

## Krátka ústna odpoveď

Komunikačné modely delia komunikáciu na vrstvy; hlavné sú OSI a TCP/IP. Pri zapuzdrení sa z dát stanú na transportnej vrstve segment alebo datagram, na sieťovej paket, na linkovej rámec a na fyzickej vrstve bity. IPv4 používa 32-bitové adresy a smerovače podľa nich vyberajú ďalší skok. Algoritmus je presný konečný postup, ktorý možno zapísať pseudokódom alebo vývojovým diagramom.

IPv4 má 32 bitov a zapisuje sa desiatkovo s bodkami. Algoritmus je konečný, jednoznačný a vykonateľný postup riešenia; musí mať vstup, výstup a konečný počet krokov.

## Kontrolné otázky

> [!question]- Vymenuj vrstvy OSI a TCP/IP a ich vzájomný vzťah.
> OSI: fyzická, linková, sieťová, transportná, relačná, prezentačná,
> aplikačná. TCP/IP: prístup k sieti (OSI 1–2), internetová (3), transportná
> (4), aplikačná (5–7).

> [!question]- Ako sa volá PDU na jednotlivých vrstvách?
> Aplikačná – dáta, transportná – segment (TCP) / datagram (UDP), sieťová –
> paket, linková – rámec, fyzická – bity.

> [!question]- Čo je zapuzdrenie?
> Pri odosielaní každá vrstva pridá k dátam vyššej vrstvy svoju hlavičku
> (linková aj pätičku FCS). Prijímač ich postupne odstraňuje (rozbalenie).

> [!question]- Porovnaj TCP a UDP a uveď príklady použitia.
> TCP je spojovaný a spoľahlivý (web, SSH, e-mail). UDP je nespojovaný, rýchly,
> bez potvrdení (DNS, VoIP, streamovanie, hry).

> [!question]- Ktoré zariadenie pracuje na ktorej vrstve?
> Hub – L1, switch – L2 (MAC), router – L3 (IP), L3 switch – L2 aj L3.

> [!question]- Na čo slúži pole TTL?
> Každý router ho zníži o 1; pri 0 paket zahodí a pošle ICMP správu. Zabraňuje
> nekonečnému kolovaniu paketov pri slučke.

> [!question]- Aké vlastnosti má mať algoritmus?
> Konečnosť, jednoznačnosť, hromadnosť, rezultatívnosť, elementárnosť,
> efektívnosť.

> [!question]- Čo je protokol a čo určuje?
> Súbor pravidiel komunikácie. Určuje formát a kódovanie správy, jej veľkosť,
> časovanie (riadenie toku, timeout) a spôsob doručenia (unicast, multicast,
> broadcast). Štandardy vydáva napr. IETF (RFC) a IEEE (802.3, 802.11).

> [!question]- Ako príjemca ethernetového rámca zistí, aký paket nesie?
> Podľa poľa EtherType: `0x0800` IPv4, `0x86DD` IPv6, `0x0806` ARP. Rámec má
> 64–1518 B a končí FCS (CRC) na kontrolu chýb.

> [!question]- Aké sú hlavné rozdiely medzi hlavičkou IPv4 a IPv6?
> IPv6 má pevných 40 B, nemá kontrolný súčet, routery nefragmentujú, TTL
> nahrádza Hop Limit a pole Protokol nahrádza Ďalšia hlavička; pribudlo
> Označenie toku. Adresy majú 128 b namiesto 32 b.

> [!question]- Čo je soketový pár?
> Dvojica zdrojový soket (IP + port) a cieľový soket, napr.
> `192.168.1.5:49152 ↔ 93.184.216.34:443`. Jednoznačne určí jedno spojenie.

> [!question]- Prečo má hlavička UDP len 8 B a TCP aspoň 20 B?
> UDP nesie len porty, dĺžku a kontrolný súčet. TCP potrebuje poradové číslo,
> číslo potvrdenia, príznaky (SYN, ACK, FIN) a okno pre spoľahlivosť a riadenie toku.

> [!question]- Aké sú etapy algoritmizácie?
> Formulácia problému, analýza, návrh algoritmu (pseudokód, vývojový diagram),
> zápis v jazyku, preklad a ladenie, testovanie, dokumentácia a údržba.

> [!question]- Akú zložitosť má hľadanie maxima v poli a prečo?
> O(n) – každý z n prvkov treba raz porovnať, počet krokov rastie lineárne s
> veľkosťou poľa.
