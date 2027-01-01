---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T12 – Diagnostika sietí

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T12)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> DIAGNOSTIKA SIETÍ – zásady diagnostiky sietí, nastavenie parametrov na sieťové zariadenia a ich zobrazenie, softvéry na diagnostiku siete, kryptovanie, polia v programe

## Zásady diagnostiky sietí

Diagnostika má byť systematická a reprodukovateľná:

1. presne opísať príznak, čas a rozsah výpadku,
2. overiť fyzickú vrstvu — napájanie, kábel, konektor, link LED a stav portu,
3. skontrolovať linkovú a IP konfiguráciu — VLAN, adresu, prefix/masku, bránu a DNS,
4. otestovať lokálny cieľ, bránu, vzdialenú IP a potom názov služby,
5. oddeliť problém klienta, segmentu, servera a aplikácie,
6. meniť naraz jednu vec, zapísať výsledok a po oprave overiť pôvodný scenár.

Pomáha porovnanie s funkčným zariadením a uloženou referenčnou konfiguráciou. Pri zásahu treba dbať na oprávnenie, bezpečnosť a dokumentovanie zmeny; diagnostické skenovanie sa vykonáva iba na povolených sieťach.

## Nastavenie a zobrazenie parametrov

Na hostiteľovi možno použiť:

```text
ipconfig /all        # Windows
ip addr              # Linux
ip route             # smerovacia tabuľka Linux
```

Na zariadení v štýle Cisco IOS sa konfigurácia nastavuje napríklad takto:

```text
enable
configure terminal
interface GigabitEthernet0/1
 ip address 192.168.20.1 255.255.255.0
 no shutdown
end
show running-config
show ip interface brief
show interfaces
show ip route
```

Pri switchi sú užitočné `show vlan brief`, `show interfaces status` a `show mac address-table`. Príkazy sa líšia podľa operačného systému; výpis treba čítať v súvislosti s fyzickou schémou, nie izolovane.

## Softvér a príkazy na diagnostiku

- `ping` overí dosiahnuteľnosť a približnú odozvu pomocou ICMP,
- `tracert`/`traceroute` ukáže jednotlivé skoky,
- `nslookup` alebo `dig` overí DNS,
- `arp -a`/`ip neigh` zobrazí susedov v lokálnej linke,
- `netstat` alebo `ss` zobrazí spojenia a počúvajúce porty,
- Wireshark zachytí a filtruje pakety na podrobné overenie,
- Nmap môže overovať porty a služby, ale iba s výslovným oprávnením.

Ak ping na bránu funguje, ale DNS meno nie, problém je pravdepodobne v DNS, nie v kábli. Ak nefunguje ani lokálna brána, hľadáme skôr fyziku, VLAN, adresu alebo lokálne rozhranie.

## Kryptovanie a ochrana komunikácie

**Symetrické šifrovanie** používa rovnaký tajný kľúč na šifrovanie aj dešifrovanie; je rýchle, ale kľúč treba bezpečne doručiť. **Asymetrické šifrovanie** používa verejný a súkromný kľúč; uľahčuje výmenu a podpis, ale je výpočtovo náročnejšie. V praxi TLS používa certifikáty a kombinuje asymetrickú výmenu so symetrickým šifrovaním dát. Hash nie je šifrovanie: je jednosmerný odtlačok na kontrolu integrity alebo hesiel.

## Polia v programe

Pole je súvislá kolekcia prvkov rovnakého typu s indexom, často od nuly. Napríklad `pingy[0]` môže uchovávať prvú nameranú odozvu. Pri diagnostickom programe sa pole prechádza cyklom, počíta sa minimum, maximum a priemer a treba kontrolovať hranice:

```text
súčet = 0
pre i od 0 po počet - 1:
    ak meranie[i] >= 0:
        súčet = súčet + meranie[i]
priemer = súčet / počet
```

Prístup mimo rozsahu spôsobí chybu alebo poškodenie pamäte. Pri neznámej veľkosti je vhodnejšia bezpečná kolekcia.

## Metódy riešenia problémov

| Metóda | Postup |
| --- | --- |
| **zdola nahor** (*bottom-up*) | od fyzickej vrstvy nahor – keď je podozrenie na kábel |
| **zhora nadol** (*top-down*) | od aplikácie nadol – keď ide o jednu službu |
| **rozdeľ a panuj** | začne sa v strede (napr. ping = L3) a podľa výsledku sa ide hore alebo dole |
| **sledovanie cesty** | po trase paketu od zdroja k cieľu |
| **výmena** | nahradí sa podozrivý komponent funkčným |
| **porovnanie** | porovná sa s funkčnou konfiguráciou |
| **odhad** | podľa skúseností, rýchle, ale neisté |

## Čítanie výsledkov ping a traceroute

Na Cisco zariadení: `!` odpoveď prišla · `.` vypršal čas · `U` cieľ
nedosiahnuteľný (router poslal ICMP *unreachable*).

Ak sa `traceroute` zastaví na niektorom skoku, problém je za posledným
routerom, ktorý odpovedal (chýbajúca trasa, ACL, vypnuté rozhranie).

| Príznak | Pravdepodobná príčina | Čím overím |
| --- | --- | --- |
| rozhranie `down/down` | kábel, port, druhá strana vypnutá | `show ip interface brief`, LED |
| `administratively down` | chýba `no shutdown` | `show ip interface brief` |
| adresa `169.254.x.x` | nedostupný DHCP server | `ipconfig /all` |
| ping na IP funguje, na meno nie | DNS | `nslookup` |
| ping v rámci VLAN funguje, inde nie | brána, trunk, inter-VLAN routing | `show vlan brief`, `show interfaces trunk` |

## Kryptografické algoritmy

| Typ | Príklady | Použitie |
| --- | --- | --- |
| symetrické | **AES**, (3DES – zastaraný) | šifrovanie dát, VPN, Wi-Fi WPA2/3 |
| asymetrické | **RSA**, ECC | certifikáty, digitálny podpis, SSH kľúče |
| výmena kľúča | Diffie-Hellman | dohoda na spoločnom kľúči cez nezabezpečený kanál |
| hash | **SHA-256**, (MD5 – nebezpečný) | kontrola integrity, ukladanie hesiel |

Pri **digitálnom podpise** odosielateľ zašifruje hash správy svojím
**súkromným** kľúčom, príjemca ho overí **verejným** kľúčom odosielateľa.

Heslá na Cisco: `enable password` je uložené čitateľne (alebo slabo typom 7
po `service password-encryption`), `enable secret` ako hash – vždy používaj
`secret`.

## Pole v C# – vyhodnotenie meraní pingu

```csharp
int[] odozvy = { 12, 15, 11, 40, 13 };        // ms

int min = odozvy[0], max = odozvy[0], sucet = 0;
for (int i = 0; i < odozvy.Length; i++)
{
    if (odozvy[i] < min) min = odozvy[i];
    if (odozvy[i] > max) max = odozvy[i];
    sucet += odozvy[i];
}
double priemer = (double)sucet / odozvy.Length;   // 18.2
Console.WriteLine($"min {min} ms, max {max} ms, priemer {priemer} ms");
```

- deklarácia s veľkosťou: `int[] pole = new int[5];` (prvky majú hodnotu 0)
- indexy idú od `0` po `Length − 1`; `odozvy[5]` vyhodí
  `IndexOutOfRangeException`
- dvojrozmerné pole: `int[,] tabulka = new int[3, 4];`
- prechod bez indexu: `foreach (int x in odozvy) { ... }`

## Doplnené z osnov

### Navigácia v Cisco IOS a správa konfigurácie

| Režim | Výzva | Čo v ňom robím |
| --- | --- | --- |
| používateľský EXEC | `R1>` | základné `show`, `ping` |
| privilegovaný EXEC | `R1#` (`enable`) | všetky `show`, `copy`, `reload`, `debug` |
| globálna konfigurácia | `R1(config)#` (`configure terminal`) | nastavenia celého zariadenia |
| podrežimy | `(config-if)#`, `(config-line)#`, `(config-router)#` | rozhranie, linky, smerovací protokol |

`exit` vráti o úroveň vyššie, `end` alebo Ctrl+Z rovno do privilegovaného režimu. **Pomoc:** `?` vypíše možnosti, **Tab** doplní príkaz, stačia skratky (`sh ip int br`), šípka hore vráti predchádzajúci príkaz, Ctrl+Shift+6 preruší bežiaci ping či traceroute.

**Konfigurácie:** **running-config** je aktuálna konfigurácia v RAM (po vypnutí sa stratí), **startup-config** je uložená v NVRAM a načíta sa pri štarte.

```text
R1# copy running-config startup-config    ! uloženie (staršie: write memory)
R1# show startup-config
R1# reload                                ! reštart; neuložené zmeny sa stratia
R1# erase startup-config                  ! vymaže uloženú konfiguráciu
R1# copy running-config tftp:             ! záloha na TFTP server
Address or name of remote host []? 192.168.10.50
Destination filename [r1-confg]? R1-zaloha
R1# copy tftp: running-config             ! obnova zo zálohy
R1# show version                          ! verzia IOS, doba behu, pamäť
```

IP adresa switcha sa nastavuje na virtuálnom rozhraní `interface vlan 1` (postup v [[T11 – Smerovanie a smerovacie protokoly]]).

### Protokol ICMP a princíp traceroute

**ICMP** posiela chybové a riadiace správy o doručovaní IP paketov (ICMPv4 pre IPv4, ICMPv6 pre IPv6). Sám nezaručuje doručenie a firewally ho niekedy blokujú, preto neúspešný ping ešte neznamená nedostupný hostiteľ.

| Správa | ICMPv4 typ | ICMPv6 typ | Význam |
| --- | --- | --- | --- |
| Echo Request / Echo Reply | 8 / 0 | 128 / 129 | ping |
| Destination Unreachable | 3 | 1 | cieľ nedosiahnuteľný (v ICMPv4 kód 0 sieť, 1 hostiteľ, 3 port) |
| Time Exceeded | 11 | 3 | TTL / Hop Limit kleslo na 0 |
| RS / RA | – | 133 / 134 | hľadanie routera a jeho oznámenie |
| NS / NA | – | 135 / 136 | zistenie MAC suseda (náhrada ARP) |

**Princíp traceroute:** pošle pakety s TTL = 1, 2, 3 … Router, na ktorom TTL klesne na 0, paket zahodí a vráti **Time Exceeded** so svojou adresou – tak sa postupne ukážu všetky skoky a čas odozvy každého (tri merania). Cieľ odpovie Echo Reply (Windows `tracert` posiela ICMP Echo) alebo Port Unreachable (Linux a Cisco `traceroute` posielajú UDP). `*` znamená, že odpoveď neprišla včas.

**Postupnosť testov pingom:** `ping 127.0.0.1` (funguje TCP/IP v PC) → vlastná IP → predvolená brána → vzdialený hostiteľ → meno (DNS). Na Cisco zariadení `ping` bez adresy v privilegovanom režime spustí rozšírený ping (počet, veľkosť, zdrojové rozhranie).

### Správa a monitorovanie siete

- **CDP** (*Cisco Discovery Protocol*, L2, len Cisco) – zariadenie oznamuje susedom meno, model, verziu IOS, rozhranie a IP adresu. `show cdp neighbors`, `show cdp neighbors detail`. Na portoch do cudzích sietí sa vypína (`no cdp enable` na rozhraní, `no cdp run` globálne), lebo prezrádza informácie útočníkovi.
- **LLDP** – otvorený štandard s rovnakou úlohou: `lldp run`, `show lldp neighbors`.
- **NTP** – synchronizuje čas, aby sedeli časy v logoch a platnosť certifikátov: `ntp server 10.0.0.1`, overenie `show clock detail`, `show ntp associations`.
- **Syslog** – zariadenie posiela hlásenia na server: `logging 10.0.0.5`, `service timestamps log datetime msec`. Úrovne 0 – 7: 0 emergencies, 1 alerts, 2 critical, 3 errors, 4 warnings, 5 notifications, 6 informational, 7 debugging (čím nižšie číslo, tým vážnejšie).
- **SNMP** – riadiaca stanica (NMS) zbiera údaje od agentov na zariadeniach (databáza MIB): *get* číta hodnotu, *set* ju mení, *trap* je hlásenie, ktoré agent pošle sám. UDP 161 a 162. SNMPv1/v2c posielajú *community string* v otvorenom texte, **SNMPv3** pridáva autentifikáciu a šifrovanie.

### Jednoduché šifry

**Šifrovanie** mení čitateľný text (*plaintext*) na nečitateľný (*ciphertext*) pomocou algoritmu a kľúča; kto pozná kľúč, text dešifruje.

**Cézarova šifra** posunie každé písmeno o *k* miest v abecede. Pre `k = 3`: `SIET` → `VLHW` (S→V, I→L, E→H, T→W). Dešifruje sa posunom o −3. Je slabá: má len 25 kľúčov, takže sa dá vyskúšať všetky, a prezradí ju aj frekvencia písmen.

Ďalšie jednoduché šifry: **substitučná** (každé písmeno sa nahradí podľa tabuľky), **transpozičná** (písmená sa len poprehadzujú), **Vigenèrova** (posun sa mení podľa kľúčového slova), **XOR** (`znak ^ kľúč`; tá istá operácia šifruje aj dešifruje). Moderné šifry ako AES tiež kombinujú substitúciu a permutáciu, ale s dlhým kľúčom a v mnohých kolách.

Reťazec ako pole znakov – Cézarova šifra v C#:

```csharp
static string Cezar(string text, int k)          // k od -26 po 26
{
    char[] znaky = text.ToUpper().ToCharArray(); // reťazec → pole znakov
    for (int i = 0; i < znaky.Length; i++)
    {
        if (znaky[i] >= 'A' && znaky[i] <= 'Z')  // len písmená bez diakritiky
            znaky[i] = (char)('A' + (znaky[i] - 'A' + k + 26) % 26);
    }
    return new string(znaky);                    // pole znakov → reťazec
}

Console.WriteLine(Cezar("SIET", 3));    // VLHW
Console.WriteLine(Cezar("VLHW", -3));   // SIET
```

Znak je v pamäti číslo (kód Unicode), preto sa dá posúvať aritmetikou; `% 26` zabezpečí, že za `Z` nasleduje znova `A`.

### Vyhľadanie hodnoty v poli

**Lineárne vyhľadávanie** prechádza pole od začiatku, kým nenájde hľadanú hodnotu:

```csharp
string[] blokovane = { "10.0.0.5", "10.0.0.9", "192.168.1.66" };
string hladana = "10.0.0.9";
int index = -1;                                   // -1 = nenájdená
for (int i = 0; i < blokovane.Length; i++)
{
    if (blokovane[i] == hladana)
    {
        index = i;
        break;                                    // ďalej netreba hľadať
    }
}
Console.WriteLine(index >= 0 ? $"Nájdená na indexe {index}" : "Nenájdená");
// to isté: Array.IndexOf(blokovane, hladana) vráti 1, alebo -1
```

Zložitosť je O(n). V **usporiadanom** poli je rýchlejšie binárne vyhľadávanie O(log n) (`Array.BinarySearch`).

**Pole s veľkosťou zadanou počas behu** (pole vo voľnom úložisku):

```csharp
int n = int.Parse(Console.ReadLine());
int[] merania = new int[n];                       // C#: uvoľní garbage collector
```

V C++ `int* merania = new int[n];` a po použití treba pamäť uvoľniť `delete[] merania;`.

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ Využívať metodický postup pri riešení problémov v sieti — *Zásady diagnostiky sietí*, *Metódy riešenia problémov* · Sieťové technológie, 4. r.
- ✅ Nastaviť základnú konfiguráciu a IP adresy na zariadenia a overiť konektivitu — *Nastavenie a zobrazenie parametrov* · Sieťové technológie, 1. r.
- ✅ Aktívne používať diagnostické príkazy show — *Nastavenie a zobrazenie parametrov*, *Čítanie výsledkov ping a traceroute* · Odborná prax, 3. r.
- ✅ Použiť ping a traceroute, analyzovať výsledky a lokalizovať poruchu — *Softvér a príkazy na diagnostiku*, *Čítanie výsledkov ping a traceroute* · Sieťové technológie, 2. r.
- ✅ Aplikovať diagnostické nástroje na identifikáciu porúch — *Softvér a príkazy na diagnostiku* · Sieťové technológie, 4. r.
- ✅ Diagnostikovať a odstraňovať poruchy v prepínaných a smerovaných sieťach — *Čítanie výsledkov ping a traceroute* · Sieťové technológie, 3. r.
- ✅ Vysvetliť kryptografiu (symetrické a asymetrické šifrovanie, hash, podpis) — *Kryptovanie a ochrana komunikácie*, *Kryptografické algoritmy* · Odborná prax, 4. r.
- ✅ Deklarovať, vytvoriť a naplniť pole, nájsť maximum a minimum — *Polia v programe*, *Pole v C# – vyhodnotenie meraní pingu* · Programovanie, 1. r.
- ➕ Navigovať v IOS, uložiť konfiguráciu a zálohovať ju na TFTP server — *Navigácia v Cisco IOS a správa konfigurácie* · Sieťové technológie, 1. r.; Odborná prax, 3. r.
- ➕ Vysvetliť úlohy ICMPv4 a ICMPv6 a popísať správy ICMP — *Protokol ICMP a princíp traceroute* · Sieťové technológie, 2. r.
- ➕ Monitorovať a spravovať sieť (CDP, LLDP, NTP, Syslog, SNMP) — *Správa a monitorovanie siete* · Sieťové technológie, 4. r.; Odborná prax, 4. r.
- ➕ Vysvetliť pojem šifrovanie a použiť jednoduché šifry; pracovať s reťazcom ako s poľom znakov — *Jednoduché šifry* · PC architektúra, 2. r.; Programovanie, 1. r.
- ➕ Vyhľadať konkrétnu hodnotu v poli a vytvoriť pole vo voľnom úložisku — *Vyhľadanie hodnoty v poli* · Programovanie, 1. a 2. r.

## Krátka ústna odpoveď

Sieť diagnostikujem od fyzickej vrstvy cez linkovú a IP až po DNS a aplikáciu. Parametre zobrazím cez `ipconfig /all`, `ip addr` alebo príkazy `show` na zariadení; spojenie overím `ping`, trasu `traceroute`, DNS `nslookup` a porty `netstat`/`ss`. Wireshark ukáže pakety. Kryptovanie chráni obsah, hash kontroluje integritu. Pole je indexovaná kolekcia rovnakých prvkov, pri ktorej musím kontrolovať hranice.

## Súvisiace poznámky (CCNA2)

[[M01 – Basic Device Configuration]] · [[M13 – WLAN Configuration]] · [[M16 – Troubleshoot Static and Default Routes]] — rozcestník [[CCNA2 – SRWE]]

## Pozri aj – CCNA3 ENSA

- [[ENSA 12 – Riešenie problémov v sieti]]
- [[ENSA 10 – Správa siete]]

## Kontrolné otázky

> [!question]- Aký postup zvolíš, keď PC nemá internet?
> Fyzika (kábel, LED) → `ipconfig /all` (adresa, maska, brána, DNS) → ping na
> bránu → ping na vzdialenú IP (8.8.8.8) → ping na meno (DNS) → aplikácia.

> [!question]- Aké metódy riešenia problémov poznáš?
> Zdola nahor, zhora nadol, rozdeľ a panuj, sledovanie cesty, výmena,
> porovnanie, odhad.

> [!question]- Čo znamená adresa 169.254.x.x?
> APIPA – PC nedostal adresu z DHCP servera a priradil si ju sám.

> [!question]- Na čo slúži ping, traceroute a nslookup?
> Ping – dosiahnuteľnosť a odozva (ICMP). Traceroute – cesta po skokoch.
> nslookup – overenie preloženia DNS mena na IP.

> [!question]- Ktoré príkazy show použiješ na switchi a routeri?
> `show running-config`, `show ip interface brief`, `show interfaces`,
> `show ip route`, `show vlan brief`, `show mac address-table`,
> `show interfaces trunk`.

> [!question]- Porovnaj symetrické a asymetrické šifrovanie.
> Symetrické (AES) – jeden kľúč, rýchle, problém s doručením kľúča.
> Asymetrické (RSA) – verejný a súkromný kľúč, pomalšie, rieši výmenu kľúčov
> a podpis. TLS kombinuje obe.

> [!question]- Aký je rozdiel medzi šifrovaním a hashom?
> Šifrovanie je vratné (s kľúčom). Hash je jednosmerný odtlačok pevnej dĺžky,
> slúži na kontrolu integrity a ukladanie hesiel.

> [!question]- Čo je pole a aké má vlastnosti?
> Kolekcia prvkov rovnakého typu s pevnou veľkosťou, prístup cez index od 0.
> Prístup mimo rozsahu spôsobí výnimku.

> [!question]- Aký je rozdiel medzi running-config a startup-config?
> Running-config je aktuálna konfigurácia v RAM, po vypnutí sa stratí.
> Startup-config je v NVRAM a načíta sa pri štarte; ukladá sa
> `copy running-config startup-config`.

> [!question]- Ako zálohuješ konfiguráciu routera na TFTP server?
> `copy running-config tftp:`, zadáš IP servera a meno súboru. Obnova
> `copy tftp: running-config`.

> [!question]- Na akom princípe funguje traceroute?
> Posiela pakety s TTL 1, 2, 3 …; router, kde TTL klesne na 0, vráti ICMP Time
> Exceeded so svojou adresou. Tak sa ukáže každý skok po cieľ.

> [!question]- Aké správy ICMP poznáš?
> Echo Request/Reply (ping), Destination Unreachable, Time Exceeded; v ICMPv6
> aj RS, RA, NS a NA (Neighbor Discovery).

> [!question]- Na čo slúži CDP a prečo ho niekde vypínaš?
> Zistí susedné Cisco zariadenia (meno, model, IOS, port, IP) – `show cdp
> neighbors`. Na portoch do cudzích sietí prezrádza informácie, preto
> `no cdp enable`.

> [!question]- Aký je rozdiel medzi SNMPv2c a SNMPv3?
> v2c posiela community string v otvorenom texte, v3 pridáva autentifikáciu a
> šifrovanie. Agent hlási udalosti sám správou trap.

> [!question]- Ako funguje Cézarova šifra a prečo je slabá?
> Každé písmeno sa posunie o k miest (k = 3: SIET → VLHW). Má len 25 kľúčov,
> preto sa dá prelomiť vyskúšaním všetkých alebo frekvenčnou analýzou.

> [!question]- Ako nájdeš konkrétnu hodnotu v poli?
> Lineárne: cyklus porovnáva prvky, pri zhode uloží index a `break`; ak nenájde,
> vráti −1. Zložitosť O(n); `Array.IndexOf` robí to isté.
