---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T11 – Smerovanie a smerovacie protokoly

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T11)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> SMEROVANIE A SMEROVACIE PROTOKOLY – router, smerovacie protokoly, routing, routovacia tabuľka, riadiace príkazy programovacieho jazyka

## Router a smerovanie

Router prepája odlišné IP siete a na tretej vrstve rozhoduje, kam poslať paket. **Smerovanie (routing)** je výber cesty a tvorba informácie o cestách; **forwarding** je samotné odovzdanie konkrétneho paketu na výstupné rozhranie. Router oddelí broadcastové domény, zmení linkovú hlavičku na každom skoku a znižuje TTL/Hop Limit.

Pri výbere sa používa najdlhší zhodný prefix. Ak má viac ciest rovnaký prefix, rozhoduje dôveryhodnosť zdroja a metrika podľa implementácie. Paket môže byť zahodený, ak neexistuje vhodná trasa alebo je rozhranie nedostupné.

## Routovacia tabuľka

Záznam zvyčajne obsahuje:

- cieľovú sieť a prefix,
- next-hop router alebo výstupné rozhranie,
- zdroj záznamu (priamo pripojená, statická alebo dynamická trasa),
- metriku a prípadne administratívnu vzdialenosť,
- čas platnosti a informáciu o dostupnosti.

Príklad rozhodovania: pre cieľ `10.1.2.5` majú záznamy `10.0.0.0/8` a `10.1.2.0/24`; vyberie sa `/24`, pretože je presnejší. Predvolená IPv4 trasa `0.0.0.0/0` sa použije až vtedy, keď sa nezhoduje žiadna konkrétnejšia.

## Smerovacie protokoly

- **Statické smerovanie** zadáva správca ručne. Je predvídateľné a vhodné pre malé alebo okrajové siete, ale pri výpadku sa samo neprepočíta.
- **RIP** je jednoduchý distance-vector protokol; používa počet skokov a má obmedzenú škálovateľnosť.
- **OSPF** je link-state protokol. Routery si v oblasti vymieňajú stav liniek, vytvoria databázu topológie a pomocou SPF vyberú cestu podľa ceny.
- **EIGRP** je routing protokol rozšírený najmä v prostredí Cisco; používa kompozitnú metriku a rýchlu konvergenciu.
- **BGP** vymieňa trasy medzi autonómnymi systémami na internete a rozhoduje podľa politík a atribútov.

Konkrétna voľba závisí od veľkosti, politiky, požadovanej konvergencie a podpory výrobcu.

## Príklad základnej konfigurácie

Syntax sa medzi výrobcami líši; nasledujúci príklad je v štýle Cisco IOS:

```text
enable
configure terminal
interface GigabitEthernet0/0
 ip address 192.168.10.1 255.255.255.0
 no shutdown
exit
ip route 0.0.0.0 0.0.0.0 192.168.10.254
end
show ip route
```

Najprv sa nastaví rozhranie, adresa a stav `up`, potom statická alebo dynamická trasa. Konfiguráciu treba uložiť podľa platformy a overiť príkazmi `show ip interface brief`, `show interfaces` a `show ip route`.

## Riadiace príkazy programovacieho jazyka

Smerovacie rozhodovanie v programe využíva riadiace príkazy: `if/else` na výber vetvy, `switch` pri viacerých diskrétnych hodnotách, cykly `for`/`while` na opakovanie a `break`, `continue` alebo `return` na zmenu toku. Príkazy musia mať jasnú podmienku ukončenia a nemali by potláčať chyby bez záznamu.

## Administratívna vzdialenosť

Ak sa o tej istej sieti dozvie router z viacerých zdrojov, vyberie zdroj s
**najnižšou administratívnou vzdialenosťou (AD)**. Metrika rozhoduje až medzi
cestami z toho istého protokolu.

| Zdroj | AD |
| --- | --- |
| priamo pripojená sieť | 0 |
| statická trasa | 1 |
| eBGP | 20 |
| EIGRP | 90 |
| OSPF | 110 |
| RIP | 120 |
| iBGP | 200 |

## Kódy vo výpise `show ip route`

`C` priamo pripojená sieť · `L` lokálna adresa rozhrania (/32) · `S` statická ·
`O` OSPF · `D` EIGRP · `R` RIP · `*` kandidát na predvolenú trasu.

```text
S*    0.0.0.0/0 [1/0] via 10.0.0.2
C     192.168.10.0/24 is directly connected, GigabitEthernet0/0
L     192.168.10.1/32 is directly connected, GigabitEthernet0/0
O     192.168.20.0/24 [110/2] via 10.0.0.2, 00:01:12, Serial0/0/0
```

V hranatých zátvorkách je `[AD/metrika]`.

## Druhy statických trás

```text
ip route 192.168.20.0 255.255.255.0 10.0.0.2      ! štandardná (next hop)
ip route 192.168.20.0 255.255.255.0 s0/0/0        ! cez výstupné rozhranie
ip route 0.0.0.0 0.0.0.0 10.0.0.2                 ! predvolená (default)
ip route 0.0.0.0 0.0.0.0 10.0.1.2 5               ! plávajúca (záložná, AD 5)
ipv6 route ::/0 2001:db8:acad:1::2                ! predvolená IPv6
```

**Plávajúca trasa** má vyššiu AD, preto sa do tabuľky dostane, až keď hlavná
trasa vypadne.

## Porovnanie protokolov

| | RIP | OSPF | EIGRP | BGP |
| --- | --- | --- | --- | --- |
| typ | distance-vector | link-state | pokročilý distance-vector | path-vector |
| metrika | počet skokov (max 15) | cena (*cost*) z šírky pásma | šírka pásma + oneskorenie | atribúty, politiky |
| použitie | malé siete | podnikové siete, otvorený štandard | siete Cisco | medzi AS na internete |
| rozsah | IGP | IGP | IGP | EGP |

**Cena OSPF** = referenčná šírka pásma (100 Mb/s) / šírka pásma linky.
Fast Ethernet → 1, Ethernet 10 Mb/s → 10.

## Konfigurácia OSPF (jedna oblasť)

```text
router ospf 10
 router-id 1.1.1.1
 network 192.168.10.0 0.0.0.255 area 0
 network 10.0.0.0 0.0.0.3 area 0
 passive-interface g0/0
```

Za sieťou sa píše **wildcard maska** (inverzná maska: `0.0.0.255` pre /24).
`passive-interface` zastaví posielanie OSPF správ do LAN, kde nie je ďalší
router. Kontrola: `show ip ospf neighbor`, `show ip route ospf`.

## Riadiace príkazy – výber trasy v C#

```csharp
string VyberTrasu(int prefix)
{
    if (prefix == 32)
        return "host route";
    else if (prefix >= 24)
        return "konkrétna sieť";
    else if (prefix > 0)
        return "súhrnná trasa";
    else
        return "predvolená trasa";
}

switch (zdroj)
{
    case "C": ad = 0; break;
    case "S": ad = 1; break;
    case "O": ad = 110; break;
    default:  ad = 255; break;   // nedôveryhodný zdroj
}
```

## Doplnené z osnov

### Základná konfigurácia smerovača a typy rozhraní

```text
Router> enable                                  ! používateľský → privilegovaný režim
Router# configure terminal                      ! globálna konfigurácia
Router(config)# hostname R1
R1(config)# enable secret Trieda_IST_2026
R1(config)# line console 0
R1(config-line)# password Konzola_IST_2026
R1(config-line)# login
R1(config-line)# exit
R1(config)# banner motd # Pristup len pre opravnenych #
R1(config)# interface g0/0
R1(config-if)# description LAN ucebna
R1(config-if)# ip address 192.168.10.1 255.255.255.0
R1(config-if)# ipv6 address 2001:db8:acad:10::1/64
R1(config-if)# no shutdown
R1(config-if)# end
R1# copy running-config startup-config          ! uloženie
R1# show ip interface brief                     ! overenie
```

**Typy rozhraní smerovača:**

- **LAN** – Ethernet (FastEthernet, GigabitEthernet; RJ45 alebo SFP), pripája lokálne siete,
- **WAN** – sériové (staršie, strana DCE potrebuje `clock rate`), DSL, optika či mobilný modul podľa modelu,
- **správa** – **konzolový** port (prístup mimo siete, aj bez IP adresy), AUX (vzdialene cez modem),
- **logické** – **loopback** (vždy zapnuté, router ID, testovanie), subrozhrania (`g0/0.10` pre VLAN), tunely.

Stav rozhrania `up/up` znamená fyzicky aj linkovo v poriadku; podrobnosti `show interfaces g0/0`, pre IPv6 `show ipv6 interface brief`.

### Predvolená brána

**Predvolená brána** je adresa rozhrania routera v lokálnej sieti. Host podľa masky zistí, či je cieľ v jeho podsieti; ak nie, pošle rámec na MAC brány. Bez brány komunikuje len v rámci LAN.

- **PC:** IP `192.168.10.10`, maska `255.255.255.0`, brána `192.168.10.1` (overenie `ipconfig`).
- **Switch L2** potrebuje bránu len pre vlastnú správu (SSH z inej siete):

```text
S1(config)# interface vlan 1
S1(config-if)# ip address 192.168.10.2 255.255.255.0
S1(config-if)# no shutdown
S1(config-if)# exit
S1(config)# ip default-gateway 192.168.10.1
```

- **Router** bránu nemá, namiesto nej používa predvolenú trasu `ip route 0.0.0.0 0.0.0.0 <next-hop>`.

Typická chyba: brána nie je v podsieti hosta alebo je zadaná zle – ping v rámci LAN funguje, do iných sietí nie.

### Redundancia brány – FHRP a HSRP

Ak jediná brána vypadne, hostitelia stratia spojenie do iných sietí, hoci druhý router by bol k dispozícii (bránu majú zadanú pevne alebo z DHCP). **FHRP** (*First Hop Redundancy Protocol*) vytvorí z dvoch routerov jeden **virtuálny router** s virtuálnou IP a MAC adresou; hostitelia majú ako bránu virtuálnu IP.

**HSRP** (Cisco): **aktívny** router preposiela prevádzku, **pohotovostný** (*standby*) ho sleduje cez správy Hello a pri výpadku prevezme virtuálnu adresu. Aktívnym sa stane router s vyššou **prioritou** (predvolená 100, pri zhode vyššia IP). **Preempt** dovolí routeru s vyššou prioritou prevziať rolu späť, keď sa vráti. Ďalšie FHRP: **VRRP** (otvorený štandard), **GLBP** (Cisco, rozkladá záťaž).

```text
R1(config)# interface g0/1
R1(config-if)# ip address 192.168.1.2 255.255.255.0
R1(config-if)# standby 1 ip 192.168.1.1
R1(config-if)# standby 1 priority 150
R1(config-if)# standby 1 preempt
! R2: ip address 192.168.1.3 ..., standby 1 ip 192.168.1.1 (priorita ostane 100)
R1# show standby brief
```

Hostitelia majú bránu `192.168.1.1`. `show standby brief` ukáže, ktorý router je Active a ktorý Standby.

### OSPF – susedstvá a výmena informácií

OSPF ako link-state protokol pracuje v krokoch:

1. routery si cez **Hello** (multicast `224.0.0.5`) nájdu susedov a vytvoria susedstvo,
2. vymenia si **LSA** (opis svojich liniek), takže všetky routery v oblasti majú rovnakú databázu **LSDB**,
3. každý spustí algoritmus **SPF** (Dijkstra) a vypočíta strom najkratších ciest,
4. najlepšie trasy vloží do smerovacej tabuľky.

| Paket | Úloha |
| --- | --- |
| Hello | nájdenie a udržiavanie susedstva |
| DBD | prehľad LSA v databáze |
| LSR | žiadosť o chýbajúce LSA |
| LSU | aktualizácia, nesie LSA |
| LSAck | potvrdenie prijatia |

**Stavy susedstva:** Down → Init → 2-Way → ExStart → Exchange → Loading → **Full**.

Susedmi sa routery stanú, len ak sa zhoduje oblasť, Hello a Dead interval (na Ethernete 10 a 40 s), maska podsiete a typ siete; router ID musí byť jedinečné. **Router ID** sa určí: 1. ručne príkazom `router-id`, 2. najvyššia IP loopbacku, 3. najvyššia IP aktívneho rozhrania.

Na Ethernete (multiaccess) sa volí **DR** a **BDR** – podľa najvyššej OSPF priority rozhrania, potom najvyššieho router ID. Ostatné routery (DROTHER) sú v stave Full len s DR a BDR, medzi sebou ostanú v 2-Way; LSA posielajú DR na `224.0.0.6` a DR ich rozošle všetkým na `224.0.0.5`. Tým sa zníži počet výmen. Voľba DR nie je preemptívna: po zmene priority treba `clear ip ospf process`.

```text
R1(config)# interface g0/0
R1(config-if)# ip ospf 10 area 0                ! alternatíva k príkazu network
R1(config-if)# ip ospf priority 255             ! R1 vyhrá voľbu DR
R1(config)# router ospf 10
R1(config-router)# auto-cost reference-bandwidth 1000   ! rozlíši 1 Gb/s od 100 Mb/s
R1# show ip ospf neighbor                       ! stav FULL/DR, FULL/BDR
R1# show ip protocols                           ! router ID, siete, AD
R1# show ip ospf interface brief
```

### Cykly a náhodné čísla v C#

```csharp
string[] trasy = { "192.168.10.0/24", "192.168.20.0/24", "0.0.0.0/0" };

for (int i = 0; i < trasy.Length; i++)          // známy počet opakovaní
    Console.WriteLine($"{i}: {trasy[i]}");

foreach (string t in trasy)                      // prechod všetkými prvkami
{
    if (t == "0.0.0.0/0") continue;              // preskočí predvolenú trasu
    Console.WriteLine(t);
}

Random rnd = new Random();
int pokus = 0;
bool odpoved = false;
while (!odpoved && pokus < 4)                    // test pred telom, nemusí sa vykonať
{
    pokus++;
    int odozva = rnd.Next(0, 200);               // náhodné číslo 0 – 199 ms
    if (odozva < 150)
    {
        odpoved = true;
        Console.WriteLine($"Odpoveď za {odozva} ms");
    }
}

int ad;
do                                               // test po tele, vykoná sa aspoň raz
{
    Console.Write("Zadaj AD (0 – 255): ");
} while (!int.TryParse(Console.ReadLine(), out ad) || ad < 0 || ad > 255);
```

- `break` ukončí celý cyklus, pri vnorených cykloch len ten najvnútornejší; `continue` preskočí zvyšok iterácie.
- `rnd.Next(a, b)` vráti celé číslo od `a` po `b − 1`. V C++ sa používa `srand(time(0));` a `rand() % 200`.

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ Vysvetliť smerovanie a porovnať statické a dynamické smerovanie — *Router a smerovanie*, *Smerovacie protokoly*, *Porovnanie protokolov* · Sieťové technológie, 2. r.
- ✅ Popísať a analyzovať smerovaciu tabuľku — *Routovacia tabuľka*, *Kódy vo výpise `show ip route`* · Sieťové technológie, 2. a 3. r.
- ✅ Popísať výber najlepšej trasy pre paket — *Routovacia tabuľka*, *Administratívna vzdialenosť* · Sieťové technológie, 3. r.
- ✅ Nakonfigurovať statické a predvolené trasy IPv4 a IPv6 — *Druhy statických trás* · Sieťové technológie, 2. a 3. r.
- ✅ Nakonfigurovať OSPFv2 v jednej oblasti a analyzovať smerovaciu tabuľku — *Konfigurácia OSPF (jedna oblasť)* · Sieťové technológie, 4. r.; Odborná prax, 4. r.
- ✅ Použiť príkazy if-else a switch na vetvenie — *Riadiace príkazy – výber trasy v C#* · Programovanie, 1. a 3. r.
- ➕ Aplikovať základnú konfiguráciu smerovača (módy, heslá, názov, uloženie) a popísať typy rozhraní — *Základná konfigurácia smerovača a typy rozhraní* · Sieťové technológie, 2. r.; Odborná prax, 3. r.
- ➕ Nakonfigurovať a overiť predvolenú bránu na koncových a sieťových zariadeniach — *Predvolená brána* · Sieťové technológie, 2. r.
- ➕ Vysvetliť redundanciu predvolenej brány, nakonfigurovať a overiť HSRP — *Redundancia brány – FHRP a HSRP* · Sieťové technológie, 3. r.
- ➕ Opísať vytváranie susedstiev OSPF a výmenu smerovacích informácií — *OSPF – susedstvá a výmena informácií* · Sieťové technológie, 4. r.
- ➕ Správne použiť cykly while, do-while, for a foreach, príkazy break a continue a náhodné čísla — *Cykly a náhodné čísla v C#* · Programovanie, 1. a 3. r.

## Krátka ústna odpoveď

Router spája IP siete a podľa routovacej tabuľky vykonáva forwarding. Tabuľka obsahuje cieľový prefix, next hop alebo rozhranie, zdroj a metriku; rozhoduje najdlhší zhodný prefix. Trasy môžu byť statické alebo získané protokolmi RIP, OSPF, EIGRP či BGP. Základná konfigurácia nastaví rozhranie a trasu a overí sa príkazmi `show`. V programe smerovacie rozhodnutia realizujú podmienky, prepínače a cykly.

## Súvisiace poznámky (CCNA2)

[[M09 – FHRP Concepts]] · [[M14 – Routing Concepts]] · [[M15 – IP Static Routing]] · [[M16 – Troubleshoot Static and Default Routes]] — rozcestník [[CCNA2 – SRWE]]

## Pozri aj – CCNA3 ENSA

- [[ENSA 01 – Koncepty OSPFv2]]
- [[ENSA 02 – Konfigurácia OSPFv2]]

## Kontrolné otázky

> [!question]- Čo robí router a čím sa líši routing od forwardingu?
> Router spája rôzne IP siete. Routing je tvorba a výber ciest (tabuľka),
> forwarding je odoslanie konkrétneho paketu na výstupné rozhranie.

> [!question]- Čo obsahuje záznam v routovacej tabuľke?
> Cieľovú sieť s prefixom, next hop alebo výstupné rozhranie, zdroj (kód),
> administratívnu vzdialenosť a metriku.

> [!question]- Podľa čoho router vyberá trasu?
> Najprv najdlhší zhodný prefix, pri rovnakom prefixe najnižšia AD, potom
> najnižšia metrika.

> [!question]- Aký je rozdiel medzi statickým a dynamickým smerovaním?
> Statické nastaví správca ručne – jednoduché, bezpečné, ale nereaguje na
> výpadky. Dynamické (OSPF, EIGRP) sa samo prispôsobí, ale zaťažuje router a sieť.

> [!question]- Čo je plávajúca statická trasa?
> Záložná statická trasa s vyššou AD; použije sa, až keď hlavná trasa vypadne.

> [!question]- Porovnaj RIP a OSPF.
> RIP: distance-vector, metrika počet skokov (max 15), pomalá konvergencia.
> OSPF: link-state, metrika cena podľa šírky pásma, rýchla konvergencia, oblasti.

> [!question]- Ako nakonfiguruješ predvolenú trasu?
> `ip route 0.0.0.0 0.0.0.0 <next-hop>`; pre IPv6 `ipv6 route ::/0 <next-hop>`.

> [!question]- Kedy použiješ if-else a kedy switch?
> if-else pre rozsahy a zložené podmienky, switch pri porovnaní jednej
> premennej s viacerými konkrétnymi hodnotami.

> [!question]- Ako uložíš konfiguráciu routera a prečo?
> `copy running-config startup-config`. Running-config je v RAM a po
> reštarte by sa stratila, startup-config v NVRAM sa načíta pri štarte.

> [!question]- Aké typy rozhraní má smerovač?
> LAN (Ethernet), WAN (sériové, DSL, optika), konzolový a AUX port na správu a
> logické rozhrania – loopback, subrozhrania, tunely.

> [!question]- Ako nastavíš predvolenú bránu na switchi a načo ju potrebuje?
> `interface vlan 1` s IP adresou a `no shutdown`, potom `ip default-gateway
> <IP routera>`. Potrebuje ju len na vlastnú správu z iných sietí.

> [!question]- Ako funguje HSRP?
> Dva routery tvoria virtuálny router s virtuálnou IP, ktorú majú hostitelia ako
> bránu. Aktívny (vyššia priorita) preposiela, standby pri výpadku prevezme;
> `preempt` vráti rolu routeru s vyššou prioritou.

> [!question]- Aké pakety používa OSPF a kedy sú susedia v stave Full?
> Hello, DBD, LSR, LSU, LSAck. Full sú, keď majú zosynchronizované databázy
> LSDB; musí sa zhodovať oblasť, Hello/Dead interval a maska.

> [!question]- Ako sa určí router ID v OSPF?
> Ručne `router-id`, inak najvyššia IP loopbacku, inak najvyššia IP aktívneho
> fyzického rozhrania.

> [!question]- Aký je rozdiel medzi while a do-while?
> while testuje podmienku pred telom (nemusí prebehnúť ani raz), do-while po
> tele (prebehne aspoň raz) – vhodný na opakované pýtanie vstupu.
