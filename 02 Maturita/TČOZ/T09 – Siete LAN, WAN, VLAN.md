---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T09 – Siete LAN, WAN, VLAN

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T09)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> SIETE LAN, WAN, VLAN – topológie, intranet, extranet, základné charakteristiky siete, tradičné a konvergované siete, aritmetické operátory

LAN pokrýva malý priestor a spravuje ju organizácia, WAN prepája vzdialené LAN cez poskytovateľa. Intranet je interná sieť organizácie, extranet poskytuje vybraný prístup partnerom. Topológie sú hviezda, zbernica, kruh, strom a mesh; dnes prevažuje hviezda so switchom.

## Základné charakteristiky siete

Počítačová sieť je sústava koncových zariadení, sieťových zariadení, prenosových médií a protokolov, ktoré umožňujú zdieľanie dát a služieb. Pri opise siete sledujeme najmä:

- rozsah a geografické pokrytie,
- prenosové médium a rýchlosť/šírku pásma,
- oneskorenie, priepustnosť a straty,
- topológiu a spôsob riadenia prístupu k médiu,
- adresovanie, smerovanie, dostupnosť a redundanciu,
- bezpečnosť, správu používateľov a škálovateľnosť.

**LAN** (*Local Area Network*) pokrýva miestnosť, budovu alebo areál; Ethernet a Wi-Fi v nej zvyčajne spravuje jedna organizácia. **WAN** (*Wide Area Network*) prepája vzdialené LAN cez prenajaté linky, internet alebo sieť poskytovateľa. Medzi nimi sa niekedy uvádza MAN pre mestský rozsah a PAN pre osobné zariadenia.

## Topológie

- **zbernicová** — všetky zariadenia zdieľajú jeden kábel; je lacná, ale porucha chrbtice vyradí sieť a vznikajú kolízie,
- **hviezdicová** — zariadenia sú pripojené k centrálnemu switchu; ľahko sa spravuje, no výpadok centra zasiahne segment,
- **kruhová** — každý uzol má dvoch susedov; tok môže byť riadený jedným alebo oboma smermi,
- **stromová/hierarchická** — viac hviezd sa pripája do vrstiev prístupu, distribúcie a jadra,
- **mesh (mriežková)** — uzly majú viacero ciest; poskytuje redundanciu, ale je drahšia a zložitejšia,
- **hybridná** — kombinuje viac topológií podľa potrieb.

V dnešnej LAN prevláda hierarchická hviezda so switchmi a pri dôležitých spojoch sa dopĺňajú redundantné linky.

## Intranet a extranet

**Intranet** je interná sieť organizácie s internými aplikáciami, súbormi a službami. Prístup majú iba zamestnanci alebo iné oprávnené účty. **Extranet** sprístupní vybranú časť zdrojov partnerom, dodávateľom alebo zákazníkom. Musí byť oddelený autentifikáciou, firewallom, VPN alebo aplikačnou bránou; nie je to otvorený internet.

## VLAN v sieti

VLAN (*Virtual Local Area Network*) logicky rozdelí jednu fyzickú prepínanú sieť na viac samostatných broadcastových domén. Access port patrí do jednej VLAN, trunk prenáša viac VLAN a označuje rámce tagom IEEE 802.1Q. VLAN sa používa na oddelenie používateľov, serverov, hlasu alebo správy a zmenšuje rozsah broadcastov. Komunikácia medzi VLAN už vyžaduje router alebo multilayer switch; samotná VLAN nie je náhradou firewallu.

## Tradičné a konvergované siete

Tradičná infraštruktúra mohla mať oddelenú sieť pre hlas, inú pre dáta a ďalšiu pre video. Konvergovaná sieť prenáša všetky tieto služby na spoločnej IP infraštruktúre. Znižuje počet technológií a zjednodušuje správu, ale vyžaduje QoS, dostatočnú kapacitu, segmentáciu a zálohovanie. Hlas a video sú citlivé na oneskorenie, jitter a stratu paketov, preto sa im prideľuje priorita.

## Aritmetické operátory

Pri programovaní alebo výpočte parametrov siete používame:

`+` sčítanie, `-` odčítanie, `*` násobenie, `/` delenie a `%` zvyšok po celočíselnom delení. V mnohých jazykoch existuje aj `++`, `--`, zložené priradenie `+=` a `-=`. Treba sledovať prioritu: násobenie, delenie a modulo sa vyhodnocujú pred sčítaním a odčítaním; zátvorky poradie spresnia. Pri celočíselnom delení môže byť výsledok skrátený, preto priemer alebo pomer často vyžaduje desatinný typ.

## Porovnanie typov sietí

| | PAN | LAN | MAN | WAN |
| --- | --- | --- | --- | --- |
| rozsah | ~10 m | budova, areál | mesto | krajina, svet |
| správa | používateľ | organizácia | operátor / mesto | poskytovateľ (ISP) |
| technológie | Bluetooth, USB | Ethernet, Wi-Fi | metro Ethernet, optika | MPLS, DSL, optika, 4G/5G, prenajatá linka |
| rýchlosť | nízka | vysoká (1–10 Gb/s) | vysoká | rôzna, drahšia |

Ďalej sa rozlišuje **WLAN** (bezdrôtová LAN) a **SAN** (sieť úložísk).

## Prenosové médiá

| Médium | Dosah | Poznámka |
| --- | --- | --- |
| krútená dvojlinka UTP Cat5e / Cat6 | 100 m | 1 Gb/s, Cat6A až 10 Gb/s; najbežnejšia v LAN |
| optika multimode | stovky m | LED/VCSEL, kratšie vzdialenosti v budove |
| optika singlemode | desiatky km | laser, chrbticové a WAN spoje, odolná voči rušeniu |
| bezdrôtové (Wi-Fi) | desiatky m | 2,4 / 5 / 6 GHz, zdieľané médium |

## Hierarchický model siete

1. **Prístupová vrstva** (*access*) – pripojenie koncových zariadení, VLAN, port security, PoE
2. **Distribučná vrstva** – smerovanie medzi VLAN, ACL, redundancia
3. **Jadro** (*core*) – rýchly prenos medzi časťami siete, vysoká dostupnosť

V menších sieťach sa distribúcia a jadro zlúčia (**collapsed core**, dvojvrstvový model).

## Štyri vlastnosti spoľahlivej siete

- **odolnosť voči chybám** (*fault tolerance*) – redundantné cesty, pri výpadku sa nájde iná
- **škálovateľnosť** – sieť sa dá rozšíriť bez narušenia existujúcich služieb
- **kvalita služby** (*QoS*) – priorita pre hlas a video
- **bezpečnosť** – dôvernosť, integrita, dostupnosť

## Riešený príklad – čas prenosu

Súbor `1 GB` cez linku `100 Mb/s`: `1 GB = 8 000 Mb`, čas `8 000 / 100 = 80 s`.
Pozor na rozdiel **b** (bit) a **B** (bajt): rýchlosť sa udáva v bitoch,
veľkosť súborov v bajtoch.

## Aritmetické operátory v C#

```csharp
int a = 7, b = 2;
Console.WriteLine(a + b);          // 9
Console.WriteLine(a - b);          // 5
Console.WriteLine(a * b);          // 14
Console.WriteLine(a / b);          // 3   – celočíselné delenie
Console.WriteLine(a % b);          // 1   – zvyšok
Console.WriteLine((double)a / b);  // 3.5 – pretypovanie na desatinné číslo
a += 3;                            // a = 10
a++;                               // a = 11
Console.WriteLine(2 + 3 * 4);      // 14, nie 20 – násobenie má prednosť
```

Rozdiel `a++` a `++a`: pri `x = a++` sa do `x` uloží pôvodná hodnota a až
potom sa `a` zvýši, pri `x = ++a` sa najprv zvýši `a`.

Praktické použitie `%`: párnosť čísla (`n % 2 == 0`) alebo veľkosť bloku podsiete.

## Doplnené z osnov

### Trendy v sieťach

- **BYOD** (*Bring Your Own Device*) – zamestnanci a žiaci používajú vlastné zariadenia vo firemnej sieti; treba politiku prístupu a oddelenú sieť.
- **Online spolupráca** – zdieľané dokumenty, Teams, Webex; práca v tíme odkiaľkoľvek.
- **Videokomunikácia** – hovory, konferencie a streamovanie, ktoré potrebujú šírku pásma a QoS.
- **Cloud computing** – služby a úložiská u poskytovateľa; verejný, súkromný, hybridný a komunitný cloud; modely SaaS, PaaS, IaaS.
- **Inteligentná domácnosť a IoT** – spotrebiče, senzory a kamery pripojené k sieti.
- **Powerline** – sieť cez elektrické rozvody budovy.
- **Bezdrôtový širokopásmový prístup** – WISP a mobilné 4G/5G tam, kde nie je kábel.
- **Virtualizácia, SDN a automatizácia** – sieť riadená softvérom a skriptami cez API.

### Šírka pásma, priepustnosť a oneskorenie

| Parameter | Význam | Jednotka |
| --- | --- | --- |
| **šírka pásma** (*bandwidth*) | kapacita média preniesť dáta | b/s (kb/s, Mb/s, Gb/s; násobky 1000) |
| **priepustnosť** (*throughput*) | skutočne prenesené dáta za čas, vrátane réžie | b/s |
| **goodput** | užitočné dáta aplikácie bez hlavičiek a opakovaní | b/s |
| **latencia** (oneskorenie) | čas, za ktorý dáta prejdú od zdroja k cieľu | ms |
| **jitter** | kolísanie oneskorenia | ms |
| **stratovosť** | podiel stratených paketov | % |

Priepustnosť je menšia ako šírka pásma pre réžiu protokolov, chyby, zaťaženie siete a typ prevádzky. Príklad: súbor 50 MB sa po linke 100 Mb/s preniesol za 5 s → priepustnosť `50 · 8 / 5 = 80 Mb/s`.

### Fyzická a logická topológia, duplex

- **Fyzická topológia** – ako sú zariadenia naozaj prepojené (káble, porty, miestnosti, racky).
- **Logická topológia** – ako cez sieť tečú dáta a ako sú adresované (IP podsiete, VLAN).

Na topologickom diagrame fyzickej siete sú miestnosti a porty, na logickom IP adresy, VLAN a zariadenia.

**WAN topológie:** bod–bod (*point-to-point*), hviezda (*hub-and-spoke*, pobočky cez centrálu), úplná alebo čiastočná mesh a dvojité pripojenie (*dual-homed*) kvôli redundancii.

**Duplex:**

- **half-duplex** – zariadenia vysielajú striedavo, na zdieľanom médiu vznikajú kolízie (rozbočovač, starý Ethernet, Wi-Fi),
- **full-duplex** – vysielanie aj príjem naraz, bez kolízií (switch).

Nezhodný duplex na dvoch koncoch linky (*duplex mismatch*) spôsobí chyby a pomalú sieť.

**Prístup k médiu:** súťaživý – **CSMA/CD** (starý half-duplex Ethernet, kolíziu zistí a zopakuje) a **CSMA/CA** (Wi-Fi, kolízii sa vyhýba) – alebo riadený (token). Podrobne v [[T13 – Komunikácia na vrstve L2]].

### Typy WAN pripojení

WAN prenáša dáta buď **prepájaním okruhov** (vyhradený okruh na celý čas spojenia, klasická telefónna sieť, ISDN), alebo **prepájaním paketov** (zdieľaná sieť, pakety idú samostatne – Ethernet WAN, MPLS, internet).

| Pripojenie | Druh | Poznámka |
| --- | --- | --- |
| prenajatá linka (*leased line*) | súkromné | vyhradený okruh bod–bod, garantovaná rýchlosť, drahé |
| Metro Ethernet | súkromné | Ethernet cez sieť poskytovateľa v meste |
| MPLS | súkromné | poskytovateľ smeruje podľa značiek, podpora QoS |
| DSL (ADSL, VDSL) | internet | cez telefónnu linku, rýchlosť klesá so vzdialenosťou |
| káblové pripojenie | internet | cez koaxiál káblovej televízie |
| optika FTTH | internet | vlákno až do domu, najvyššie rýchlosti |
| mobilné 4G/5G | internet | bezdrôtovo, aj ako záloha |
| satelitné | internet | dostupné všade, veľké oneskorenie |

Súkromné pripojenia sú spoľahlivejšie a drahšie, cez internet sa vzdialené siete bezpečne spoja pomocou **VPN** (viď [[T07 – Kybernetická bezpečnosť]]). **Demarkačný bod** je miesto, kde končí zodpovednosť poskytovateľa a začína zodpovednosť zákazníka.

### Typy VLAN a výhody segmentácie

| Typ | Úloha |
| --- | --- |
| **dátová** | bežná prevádzka používateľov |
| **predvolená** (VLAN 1) | všetky porty v nej sú po štarte switcha |
| **natívna** | netagované rámce na trunku (predvolene VLAN 1, odporúča sa zmeniť) |
| **správcovská** | správa switcha cez SVI (SSH, SNMP) |
| **hlasová** | IP telefóny, s prioritou QoS |

**Výhody segmentácie:** menšie broadcastové domény, vyššia bezpečnosť (skupiny sú oddelené), lepší výkon, nižšie náklady (menej zariadení) a správa podľa funkcie, nie podľa miesta. Rozsahy: normálny 1–1005, rozšírený 1006–4094. Konfigurácia je v [[T15 – Virtuálne siete VLAN]].

### QoS v konvergovanej sieti

| Prevádzka | Oneskorenie | Jitter | Strata | Poznámka |
| --- | --- | --- | --- | --- |
| hlas | ≤ 150 ms | ≤ 30 ms | ≤ 1 % | UDP, malé pakety, citlivý |
| video | ≤ 200–400 ms | ≤ 30–50 ms | ≤ 0,1–1 % | UDP, veľké dávky |
| dáta | tolerantné | – | TCP opakuje | web, e-mail, súbory |

**Modely QoS:** *best effort* (bez QoS, všetko rovnako), *IntServ* (rezervácia zdrojov pre tok cez RSVP, zle škálovateľné), **DiffServ** (prevádzka sa rozdelí do tried a každá trieda má svoje zaobchádzanie; najpoužívanejší).

**Nástroje:** klasifikácia a **značkovanie** (CoS v 802.1Q tagu na L2, DSCP v IP hlavičke na L3), **fronty** s prioritou (LLQ – prioritný front pre hlas), predchádzanie zahlteniu (WRED zahodí časť TCP paketov skôr, než sa front zaplní), *policing* a *shaping* (obmedzenie rýchlosti).

**Jednoduchá politika:** hlas označiť DSCP **EF** (46) a dať do prioritného frontu s obmedzenou šírkou pásma, video **AF41**, ostatné dáta *best effort*. Značky sa preberajú od IP telefónu na prístupovom switchi (hranica dôvery). Hlas a video tak nečakajú za veľkými prenosmi súborov a limit zabráni, aby prioritná prevádzka zablokovala ostatnú.

### Trieda Math

```csharp
int h = 32 - 26;                              // hostiteľské bity pre /26
double hostia = Math.Pow(2, h) - 2;           // 62
Console.WriteLine(Math.Sqrt(16));             // 4
Console.WriteLine(Math.Abs(-5));              // 5
Console.WriteLine(Math.Round(3.456, 2));      // 3.46
Console.WriteLine(Math.Max(12, 40));          // 40
Console.WriteLine(Math.Min(12, 40));          // 12
Console.WriteLine(Math.Ceiling(80 / 7.0));    // 12 – nahor (koľko blokov treba)
Console.WriteLine(Math.Floor(3.9));           // 3  – nadol
Console.WriteLine(Math.PI);                   // 3,14159...
```

`Math.Pow` vracia `double`, výsledok sa dá pretypovať `(int)Math.Pow(2, 6)`. V C++ sú rovnaké funkcie v knižnici `<cmath>`: `pow`, `sqrt`, `fabs`, `round`, `ceil`, `floor`.

**Unárne** operátory majú jeden operand (`-x`, `++i`, `!b`), **binárne** dva (`a + b`, `a % b`).

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ Vysvetliť pojem sieťové komponenty a charakteristiky siete — *Základné charakteristiky siete* · Sieťové technológie, 1. r.
- ✅ Vymenovať a popísať typy počítačových sietí s príkladmi — *Porovnanie typov sietí* · Sieťové technológie, 1. r.
- ✅ Vysvetliť charakteristiky siete, ktoré očakávajú používatelia — *Štyri vlastnosti spoľahlivej siete* · Sieťové technológie, 1. r.
- ✅ Vymenovať a popísať topológie — *Topológie* · Sieťové technológie, 1. r.
- ✅ Popísať prenosové médiá a zdôvodniť ich použitie — *Prenosové médiá* · Sieťové technológie, 1. r.
- ✅ Vysvetliť význam VLAN v prepínaných sieťach — *VLAN v sieti* · Sieťové technológie, 3. r.
- ✅ Navrhovať topológie a architektúry podnikovej siete — *Hierarchický model siete* · Sieťové technológie, 4. r.
- ✅ Zostaviť a vyhodnotiť aritmetické výrazy, používať konverzie medzi typmi — *Aritmetické operátory*, *Aritmetické operátory v C#* · Programovanie, 1. a 3. r.
- ➕ Popísať nové trendy v sieťach — *Trendy v sieťach* · Sieťové technológie, 1. r.
- ➕ Vysvetliť technické parametre prenosu (šírka pásma, priepustnosť, oneskorenie) — *Šírka pásma, priepustnosť a oneskorenie* · Sieťové technológie, 1. r.
- ➕ Rozlíšiť fyzickú a logickú topológiu, WAN topológie, duplex a prístup k médiu — *Fyzická a logická topológia, duplex* · Sieťové technológie, 1. r.
- ➕ Charakterizovať WAN technológie a porovnať typy WAN pripojení — *Typy WAN pripojení* · Sieťové technológie, 4. r.; Odborná prax, 4. r.
- ➕ Charakterizovať typy VLAN a výhody segmentácie — *Typy VLAN a výhody segmentácie* · Sieťové technológie, 3. r.
- ➕ Identifikovať prevádzku citlivú na oneskorenie a navrhnúť jednoduchú QoS politiku — *QoS v konvergovanej sieti* · Sieťové technológie, 4. r.; Odborná prax, 4. r.
- ➕ Používať matematické funkcie a unárne a binárne operátory — *Trieda Math* · Programovanie, 1. a 3. r.

## Krátka ústna odpoveď

LAN je lokálna sieť, WAN spája vzdialené LAN. Topológia môže byť zbernica, hviezda, kruh, strom, mesh alebo hybrid; najčastejšia je hierarchická hviezda so switchmi. Intranet je interná sieť a extranet dáva obmedzený prístup partnerom. Tradičné siete oddeľovali hlas, dáta a video, konvergované ich prenášajú spoločne s QoS. Pri výpočtoch používam `+`, `-`, `*`, `/` a `%` s ohľadom na typ a prioritu operátorov.

## Súvisiace poznámky (CCNA2)

[[M03 – VLANs]] · [[M12 – WLAN Concepts]] — rozcestník [[CCNA2 – SRWE]]

## Pozri aj – CCNA3 ENSA

- [[ENSA 07 – Koncepty WAN]]
- [[ENSA 11 – Návrh siete]]

## Kontrolné otázky

> [!question]- Aký je rozdiel medzi LAN a WAN?
> LAN pokrýva malé územie, spravuje ju organizácia, je rýchla a lacná. WAN
> spája vzdialené LAN cez poskytovateľa, je pomalšia a drahšia.

> [!question]- Porovnaj hviezdicovú a mesh topológiu.
> Hviezda: všetko cez centrálny switch, jednoduchá správa, ale centrum je
> slabé miesto. Mesh: viac ciest medzi uzlami, vysoká redundancia, drahá a zložitá.

> [!question]- Čo je intranet a extranet?
> Intranet – interná sieť a služby len pre zamestnancov. Extranet – vybraná
> časť dostupná partnerom cez autentifikáciu, VPN alebo firewall.

> [!question]- Čo je konvergovaná sieť a čo potrebuje?
> Jedna IP sieť pre dáta, hlas aj video. Potrebuje QoS, dostatočnú kapacitu a
> segmentáciu, lebo hlas a video sú citlivé na oneskorenie a jitter.

> [!question]- Aké vlastnosti má mať spoľahlivá sieť?
> Odolnosť voči chybám, škálovateľnosť, QoS a bezpečnosť.

> [!question]- Opíš hierarchický model siete.
> Prístupová vrstva (koncové zariadenia), distribučná (smerovanie medzi VLAN,
> ACL), jadro (rýchly prenos).

> [!question]- Čo vypíše `7 / 2` a `7 % 2` v C#?
> `3` (celočíselné delenie) a `1` (zvyšok).

> [!question]- Ako dlho trvá prenos 1 GB pri 100 Mb/s?
> `8 000 Mb / 100 Mb/s = 80 s`.

> [!question]- Aké sú súčasné trendy v sieťach?
> BYOD, online spolupráca, videokomunikácia, cloud computing, inteligentná
> domácnosť a IoT, powerline, bezdrôtový širokopásmový prístup, SDN a automatizácia.

> [!question]- Aký je rozdiel medzi šírkou pásma a priepustnosťou?
> Šírka pásma je kapacita média (napr. 100 Mb/s). Priepustnosť je skutočne
> prenesené množstvo za čas, kvôli réžii a zaťaženiu menšie. Goodput sú len
> užitočné dáta aplikácie.

> [!question]- Čo je fyzická a logická topológia?
> Fyzická opisuje skutočné prepojenie káblami a porty, logická tok dát a
> adresovanie (IP podsiete, VLAN).

> [!question]- Aký je rozdiel medzi half-duplex a full-duplex?
> Half-duplex vysiela striedavo a vznikajú kolízie (CSMA/CD), full-duplex
> vysiela a prijíma naraz bez kolízií (switch).

> [!question]- Aké typy WAN pripojení poznáš?
> Súkromné: prenajatá linka, Metro Ethernet, MPLS. Cez internet: DSL, káblové,
> optika FTTH, mobilné 4G/5G, satelitné; bezpečne ich spája VPN.

> [!question]- Aké typy VLAN poznáš?
> Dátová, predvolená (VLAN 1), natívna, správcovská a hlasová.

> [!question]- Aké požiadavky má hlas na sieť a ako ich QoS splní?
> Oneskorenie do 150 ms, jitter do 30 ms, strata do 1 %. Hlas sa označí DSCP EF
> a ide do prioritného frontu (LLQ) s obmedzenou šírkou pásma.

> [!question]- Ako v C# vypočítaš počet hostí pre prefix /26?
> `Math.Pow(2, 32 - 26) - 2` = 62. `Math.Pow` vracia `double`.
