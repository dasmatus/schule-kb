---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T07 – Kybernetická bezpečnosť

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T07)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> KYBERNETICKÁ BEZPEČNOSŤ – hrozby, metóda AAA, typy útokov, spôsoby zabezpečenia sietí, zariadení, dát, malvér, premenná v programovaní

## Kybernetická bezpečnosť a hrozby

Kybernetická bezpečnosť chráni systémy, siete, zariadenia a údaje pred neoprávneným prístupom, zmenou, zničením alebo výpadkom. Základné ciele sa označujú CIA triádou:

- **dôvernosť** — údaje vidí iba oprávnený subjekt,
- **integrita** — údaje neboli neoprávnene zmenené,
- **dostupnosť** — služba a údaje sú k dispozícii v potrebnom čase.

Hrozba je možný zdroj škody, zraniteľnosť je slabé miesto a riziko je kombinácia pravdepodobnosti a dopadu. Hrozby môžu byť technické, organizačné, fyzické aj ľudské: neaktualizovaný server, slabé heslo, krádež zariadenia alebo chyba používateľa.

## Metóda AAA

AAA znamená:

1. **Authentication (autentifikácia)** — overenie, kto používateľ alebo zariadenie je; heslo, certifikát, token alebo biometria,
2. **Authorization (autorizácia)** — určenie, čo overený subjekt smie robiť; roly a oprávnenia,
3. **Accounting/Auditing (účtovanie a audit)** — zaznamenanie prihlásenia, príkazov, zmien a využitia zdrojov.

Bezpečná autentifikácia používa viacfaktorové overenie a heslá sa ukladajú ako bezpečné hashované hodnoty so soľou, nie v otvorenom texte. Autorizácia má uplatniť najmenšie potrebné oprávnenie.

## Typy útokov a malvéru

Medzi časté útoky patria:

- phishing a sociálne inžinierstvo, pri ktorom útočník manipuluje človeka,
- hádanie hesiel, slovníkový útok, brute force a krádež relácie,
- spoofing a útok typu Man-in-the-Middle,
- zneužitie chyby aplikácie, napríklad injekcia alebo neoprávnené zvýšenie práv,
- DoS/DDoS, ktorý vyčerpáva dostupné zdroje,
- odpočúvanie nezabezpečenej komunikácie.

**Malvér** je škodlivý softvér. Vírus sa pripája k súborom, červ sa šíri samostatne po sieti, trójsky kôň sa vydáva za užitočný program, ransomware šifruje alebo zablokuje dáta, spyware sleduje používateľa a bot môže byť ovládaný v sieti napadnutých zariadení. Jeden program môže kombinovať viac vlastností.

## Zabezpečenie sietí, zariadení a dát

- Sieť: segmentácia pomocou VLAN a firewallu, pravidlá najmenších práv, VPN, IDS/IPS, vypnutie nepotrebných služieb a bezpečné Wi-Fi s WPA2/WPA3.
- Zariadenia: aktualizovaný firmware, silné jedinečné heslá, MFA, zamknutý boot, fyzická ochrana, zálohovaná konfigurácia a centrálne logovanie.
- Dáta: šifrovanie pri prenose (TLS, IPsec) aj v úložisku, riadenie prístupu, hashovanie na kontrolu integrity, pravidlo záloh 3-2-1 a pravidelné testovanie obnovy.

Bezpečnosť je proces: monitorujeme udalosti, aktualizujeme, školíme používateľov, reagujeme na incident a po ňom upravíme opatrenia.

## Premenná v programovaní

Premenná je pomenované miesto alebo referencia, ktorá má typ, hodnotu, rozsah platnosti a životnosť. Typ určuje, aké hodnoty môže obsahovať a aké operácie sú povolené:

```text
int pokusy = 3
bool prihlaseny = false
string pouzivatel = nacitajVstup()
```

V bezpečnom programe sa vstup validuje, premenné sa neinicializujú náhodnými hodnotami, citlivé údaje sa zbytočne nekopírujú a rozsah premennej sa obmedzí na potrebný blok. Konštanta sa po inicializácii nemení. Premenná sama o sebe bezpečnosť nezaručí, ale nesprávne typy, pretečenie alebo neoverený vstup môžu vytvoriť zraniteľnosť.

## Útoky v LAN (vrstva 2)

| Útok | Princíp | Obrana |
| --- | --- | --- |
| **MAC flooding** | zaplavenie MAC tabuľky switchu, ten potom posiela rámce všade | port security |
| **VLAN hopping** | útočník vyjedná trunk alebo použije dvojitý tag | vypnúť DTP (`switchport nonegotiate`), nepoužívať VLAN 1 ako native |
| **DHCP starvation** | vyčerpanie adries DHCP servera | port security, DHCP snooping |
| **DHCP spoofing** | podvrhnutý DHCP server rozdáva falošnú bránu | DHCP snooping (dôveryhodné porty) |
| **ARP spoofing** | falošné ARP odpovede, útočník sa vloží medzi obete (MitM) | Dynamic ARP Inspection |
| **STP útok** | útočník sa vyhlási za root bridge | BPDU Guard, Root Guard |

## AAA – RADIUS a TACACS+

| | RADIUS | TACACS+ |
| --- | --- | --- |
| transport | UDP 1812/1813 | TCP 49 |
| šifrovanie | len heslo | celé telo správy |
| AAA | autentifikácia a autorizácia spolu | všetky tri časti oddelene |
| použitie | Wi-Fi (802.1X), VPN | správa sieťových zariadení |

## Zabezpečenie Cisco zariadenia

```text
enable secret Silne_Heslo1
service password-encryption
security passwords min-length 10
login block-for 120 attempts 3 within 60
!
hostname R1
ip domain-name skola.local
crypto key generate rsa general-keys modulus 2048
ip ssh version 2
username admin secret Admin_Heslo1
!
aaa new-model
aaa authentication login default local
!
line vty 0 4
 transport input ssh
 login local
 exec-timeout 5 0
```

**Port security** na prístupovom porte switchu:

```text
interface f0/1
 switchport mode access
 switchport port-security
 switchport port-security maximum 2
 switchport port-security mac-address sticky
 switchport port-security violation shutdown
```

Režimy porušenia: **protect** (zahodí rámce potichu), **restrict** (zahodí a
zaloguje), **shutdown** (port prejde do stavu *err-disabled*, predvolené).

## Premenná v C#

```csharp
int pokusy = 3;                 // celé číslo
double teplota = 21.5;          // desatinné číslo
bool prihlaseny = false;        // pravda/nepravda
char znak = 'A';                // jeden znak
string meno = "admin";          // reťazec
const int MAX_POKUSOV = 5;      // konštanta, nedá sa zmeniť
var ip = "192.168.1.1";         // typ odvodí prekladač (string)
```

- **Deklarácia** určí typ a meno, **inicializácia** priradí prvú hodnotu.
- **Rozsah platnosti** (*scope*): premenná deklarovaná v bloku `{ }` existuje
  len v ňom; lokálna premenná v metóde, atribút v triede.
- Hodnotové typy (`int`, `double`, `bool`) uchovávajú hodnotu priamo,
  referenčné (`string`, polia, objekty) odkaz na objekt v halde.
- Názov začína písmenom alebo `_`, nesmie byť kľúčové slovo, rozlišujú sa
  veľké a malé písmená.

## Doplnené z osnov

### Kategórie sieťových útokov a aktéri hrozieb

| Kategória | Cieľ | Príklady |
| --- | --- | --- |
| **prieskumné** (*reconnaissance*) | zmapovať sieť pred útokom | dotazy whois a DNS, ping sweep, skenovanie portov, zisťovanie verzií služieb |
| **útoky na prístup** (*access*) | získať neoprávnený prístup k zariadeniu, účtu alebo údajom | útok na heslá, zneužitie dôvery, presmerovanie portov, MitM, pretečenie vyrovnávacej pamäte |
| **DoS / DDoS** | znefunkčniť službu | SYN flood, zahltenie linky, DDoS z botnetu |

**Druhy zraniteľností:**

- **technologické** – slabiny protokolov (Telnet, HTTP, SNMPv1 posielajú dáta v otvorenom texte) a chyby OS či zariadení,
- **konfiguračné** – predvolené heslá, zapnuté nepotrebné služby, zle nastavený firewall,
- **v bezpečnostnej politike** – chýba politika hesiel, záloh či prístupov, alebo sa nedodržiava.

**Fyzické hrozby:** hardvérové (krádež, poškodenie), environmentálne (teplota, vlhkosť), elektrické (výkyvy napätia, výpadok) a údržbové (ESD, chýbajúce náhradné diely).

**Aktéri hrozieb:** amatéri (*script kiddies*, hotové nástroje), hacktivisti (politické a spoločenské motívy), organizovaný zločin (finančný zisk – ransomware, krádež údajov), štátom podporovaní útočníci (špionáž, sabotáž kritickej infraštruktúry) a insideri (vlastní zamestnanci). Podľa zámeru: **white hat** (etický, s povolením), **gray hat**, **black hat** (škodlivý).

### Princíp antivírusového programu

**Škody vírusu:** zničenie alebo zašifrovanie dát, krádež hesiel a údajov, spomalenie systému, zneužitie PC v botnete, šírenie na ďalšie zariadenia, finančná strata a výpadok prevádzky.

Antivírus kombinuje viac metód:

- **signatúrová detekcia** – porovnáva súbory s databázou vzoriek (signatúr) známeho malvéru; spoľahlivá na známe hrozby, preto sa databáza musí denne aktualizovať,
- **heuristika** – hľadá podozrivé časti kódu a podobnosť so známymi rodinami, zachytí aj upravený malvér,
- **behaviorálna analýza** – sleduje správanie procesov (hromadné šifrovanie súborov, zásahy do systému, vkladanie kódu do iných procesov),
- **sandbox** – podozrivý súbor spustí v izolovanom prostredí a sleduje, čo robí.

**Rezidentný štít** kontroluje súbor pri otvorení alebo stiahnutí, **kontrola na požiadanie** prehľadá disk. Nález antivírus vylieči, presunie do **karantény** alebo zmaže. Vo firmách sa používa EDR s centrálnou správou. Nový (*zero-day*) malvér signatúra nezachytí, preto antivírus nestačí bez aktualizácií, najmenších oprávnení a záloh. Príklad použitia: Microsoft Defender → Ochrana pred vírusmi a hrozbami → Rýchla alebo Úplná kontrola.

### Silné heslo a heslá na Cisco zariadení

**Silné heslo** má aspoň 8, lepšie 12 a viac znakov (najlepšie fráza, napr. `Tri-Mosty_Nad-Dunajom!`), kombinuje veľké a malé písmená, číslice a znaky, nie je slovníkovým slovom, menom ani dátumom a pre každú službu je iné. Pomáha správca hesiel a MFA.

```text
security passwords min-length 10      ! kratšie heslo IOS neprijme
enable secret Tri-Mosty_Nad-Dunajom!  ! privilegovaný režim, uložené ako hash
line console 0
 password Konzola_IST_2026
 login
line vty 0 4
 password Vzdialene_IST_2026
 login
exit
service password-encryption           ! zašifruje heslá v konfigurácii (typ 7)
banner motd # Pristup len pre opravnenych osob! #
```

`password` je v konfigurácii čitateľné, `service password-encryption` ho skryje len slabým typom 7 (dá sa ľahko dešifrovať). `secret` sa ukladá ako hash, preto pre privilegovaný režim a používateľov vždy `secret`. Kontrola: `show running-config`.

### DHCP snooping, DAI a nepoužívané porty

```text
ip dhcp snooping
ip dhcp snooping vlan 10,20
interface g0/1                       ! uplink k skutočnému DHCP serveru
 ip dhcp snooping trust
 ip arp inspection trust
interface range f0/1 - 18            ! prístupové porty (untrusted)
 ip dhcp snooping limit rate 6       ! max. 6 DHCP správ za sekundu
exit
ip arp inspection vlan 10,20
interface range f0/19 - 24           ! nepoužívané porty
 switchport mode access
 switchport access vlan 999          ! nepoužívaná VLAN
 shutdown
```

- **DHCP snooping** delí porty na dôveryhodné a nedôveryhodné. Na nedôveryhodných zahodí správy servera (Offer, Ack), takže falošný DHCP server nefunguje; obmedzenie rýchlosti brzdí DHCP starvation. Vytvára tabuľku väzieb MAC – IP – VLAN – port.
- **DAI** (*Dynamic ARP Inspection*) porovná každú ARP správu z nedôveryhodného portu s tabuľkou väzieb a falošnú zahodí – chráni pred ARP spoofingom. Potrebuje zapnutý DHCP snooping.
- Nepoužívané porty sa vypnú a presunú do nepoužívanej VLAN; na trunkoch `switchport nonegotiate` a natívna VLAN iná ako 1.

Overenie: `show ip dhcp snooping`, `show ip dhcp snooping binding`, `show ip arp inspection`.

### Zabezpečenie WLAN

| Metóda | Šifrovanie | Hodnotenie |
| --- | --- | --- |
| otvorená sieť | žiadne | len hotspot, dáta chrániť VPN alebo HTTPS |
| WEP | RC4 | prelomiteľné za minúty, nepoužívať |
| WPA | TKIP | zastarané |
| WPA2 | AES-CCMP | súčasné minimum |
| WPA3 | AES, SAE namiesto PSK | odolné voči offline hádaniu hesla, povinná ochrana riadiacich rámcov |

- **Personal (PSK, SAE)** – všetci zadávajú spoločné heslo; domácnosti a malé firmy.
- **Enterprise (802.1X)** – každý používateľ má vlastné meno a heslo alebo certifikát, overuje ich **RADIUS** server (AAA); firmy a školy.

Ďalej: zmeniť predvolené heslo správy smerovača, vypnúť WPS, aktualizovať firmware, oddeliť sieť pre hostí. Skrytie SSID a filtrovanie MAC sú len slabé doplnky – SSID sa dá zistiť a MAC podvrhnúť.

### Prístupové zoznamy ACL

**ACL** je zoznam pravidiel `permit`/`deny`, ktorý router prechádza **zhora nadol** a použije **prvú zhodu**. Na konci je vždy skryté **`deny any`**, preto ACL musí mať aspoň jedno `permit`. Na rozhranie a smer (in/out) patrí jeden ACL pre každý protokol.

| | Štandardné | Rozšírené |
| --- | --- | --- |
| čísla | 1–99, 1300–1999 | 100–199, 2000–2699 |
| filtruje podľa | zdrojovej IP | zdroja, cieľa, protokolu a portu |
| umiestnenie | čo najbližšie k **cieľu** | čo najbližšie k **zdroju** |

**Wildcard maska:** bit 0 sa musí zhodovať, bit 1 je ľubovoľný. `0.0.0.255` = /24, `host 10.0.0.10` = `10.0.0.10 0.0.0.0`, `any` = všetky adresy.

```text
! štandardné: sieť 192.168.10.0/24 nesmie do siete za g0/1
access-list 10 deny 192.168.10.0 0.0.0.255
access-list 10 permit any
interface g0/1
 ip access-group 10 out
!
! rozšírené pomenované: zo siete 192.168.20.0/24 na server len HTTP a HTTPS
ip access-list extended LEN-WEB
 permit tcp 192.168.20.0 0.0.0.255 host 10.0.0.10 eq 80
 permit tcp 192.168.20.0 0.0.0.255 host 10.0.0.10 eq 443
 deny ip 192.168.20.0 0.0.0.255 host 10.0.0.10
 permit ip any any
interface g0/0
 ip access-group LEN-WEB in
```

Overenie: `show access-lists` (počty zhôd pri riadkoch), `show ip interface g0/0`. Prístup na VTY linky obmedzí štandardný ACL príkazom `access-class 10 in` v `line vty 0 4`.

### VPN a IPsec

**VPN** je šifrovaný tunel cez verejnú sieť (internet), ktorý spojí vzdialené siete alebo používateľa s firmou, akoby boli v jednej LAN.

- **site-to-site** – tunel medzi dvoma bránami (pobočka – centrála), koncové zariadenia o ňom nevedia,
- **remote-access** – klient na notebooku sa pripája do firmy (VPN klient alebo SSL/TLS VPN cez prehliadač).

**IPsec** je rámec protokolov na L3, ktorý poskytuje:

- **dôvernosť** – šifrovanie (AES),
- **integritu** – hash (SHA, HMAC),
- **autentifikáciu pôvodu** – zdieľaný kľúč (PSK) alebo certifikáty (RSA),
- **ochranu proti opakovaniu** (*anti-replay*),
- bezpečnú **výmenu kľúčov** – Diffie-Hellman v rámci IKE.

Protokol **AH** zabezpečí integritu a autentifikáciu bez šifrovania, **ESP** aj šifrovanie (v praxi sa používa ESP). **Tunelový režim** zabalí celý pôvodný paket (site-to-site), **transportný** chráni len dáta.

### Údajové typy a silná typová kontrola

C# je **silne typový** jazyk: typ premennej sa určí pri deklarácii a nemení sa, prekladač nedovolí priradiť nekompatibilnú hodnotu (`int x = "5";` je chyba prekladu).

| Typ | Veľkosť | Rozsah / použitie |
| --- | --- | --- |
| `byte` | 1 B | 0 – 255 (oktet IP adresy) |
| `short` | 2 B | −32 768 – 32 767 |
| `int` | 4 B | asi ±2,1 miliardy |
| `long` | 8 B | asi ±9,2 · 10¹⁸ |
| `float` | 4 B | asi 7 platných číslic |
| `double` | 8 B | asi 15–16 platných číslic |
| `decimal` | 16 B | 28–29 číslic, peniaze |
| `char` | 2 B | jeden znak Unicode |
| `bool` | 1 B | `true` / `false` |

**Konverzie:** implicitná – bez straty, automaticky (`int` → `long`, `int` → `double`); explicitná – pretypovanie `(int)3.9` = `3` (odrezanie), `Convert.ToInt32(...)`, `int.Parse(...)`. Pri prekročení rozsahu `int` potichu pretečie, v bloku `checked { }` vyhodí `OverflowException`.

Bezpečné načítanie vstupu – neplatný text program nezhodí:

```csharp
Console.Write("Počet pokusov (1–5): ");
if (int.TryParse(Console.ReadLine(), out int pokusy) && pokusy >= 1 && pokusy <= 5)
    Console.WriteLine($"Nastavené: {pokusy}");
else
    Console.WriteLine("Neplatný vstup");
```

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ Vysvetliť typy hrozieb a zraniteľnosti — *Kybernetická bezpečnosť a hrozby* · Sieťové technológie, 2. r.
- ✅ Popísať opatrenia na zmiernenie útokov (VPN, AAA, zálohovanie, aktualizácie, firewall, ochrana koncových bodov) — *Zabezpečenie sietí, zariadení a dát* · Sieťové technológie, 2. r.
- ✅ Vysvetliť škody, ktoré spôsobuje malvér — *Typy útokov a malvéru* · PC architektúra, 2. r.
- ✅ Rozoznať spôsoby ochrany počítača zapojeného v sieti — *Zabezpečenie sietí, zariadení a dát* · PC architektúra, 2. r.
- ✅ Aplikovať bezpečnosť s AAA — *Metóda AAA*, *AAA – RADIUS a TACACS+*, *Zabezpečenie Cisco zariadenia* · Odborná prax, 3. r.
- ✅ Identifikovať hrozby vrstvy L2 (MAC flooding, DHCP spoofing, VLAN hopping) a navrhnúť ochranu — *Útoky v LAN (vrstva 2)* · Sieťové technológie, 3. r.
- ✅ Nakonfigurovať port security a vysvetliť režimy porušenia — *Zabezpečenie Cisco zariadenia* · Sieťové technológie, 3. r.
- ✅ Charakterizovať premennú, deklarovať premenné základných typov — *Premenná v programovaní*, *Premenná v C#* · Programovanie, 1. r.
- ➕ Vymenovať a popísať sieťové útoky, druhy zraniteľností a aktérov hrozieb — *Kategórie sieťových útokov a aktéri hrozieb* · Sieťové technológie, 2. r.; Odborná prax, 4. r.
- ➕ Vysvetliť princíp práce antivírusového programu — *Princíp antivírusového programu* · PC architektúra, 2. r.
- ➕ Vysvetliť silné heslo, nastaviť a zašifrovať heslá zariadenia — *Silné heslo a heslá na Cisco zariadení* · Sieťové technológie, 2. r.
- ➕ Konfigurovať DHCP snooping a DAI — *DHCP snooping, DAI a nepoužívané porty* · Sieťové technológie, 3. r.
- ➕ Zabezpečiť bezdrôtovú sieť WPA2/WPA3 — *Zabezpečenie WLAN* · Sieťové technológie, 3. r.
- ➕ Vytvárať štandardné a rozšírené ACL a overiť ich — *Prístupové zoznamy ACL* · Sieťové technológie, 4. r.
- ➕ Vysvetliť princíp VPN a IPsec — *VPN a IPsec* · Sieťové technológie, 4. r.
- ➕ Deklarovať premenné so silnou typovou kontrolou a konvertovať typy — *Údajové typy a silná typová kontrola* · Programovanie, 3. r.

## Krátka ústna odpoveď

Kybernetická bezpečnosť chráni dôvernosť, integritu a dostupnosť. AAA znamená autentifikáciu, autorizáciu a účtovanie. Hrozby zahŕňajú phishing, sociálne inžinierstvo, malware, útoky na heslá, MitM a DoS/DDoS; malware môže byť vírus, červ, trójsky kôň alebo ransomware. Sieť zabezpečujem segmentáciou a firewallom, zariadenia aktualizáciami a MFA a dáta šifrovaním a zálohami. Premenná má typ, hodnotu a rozsah a pri bezpečnom programovaní sa jej vstup validuje.

Ochrana: aktualizácie, MFA, jedinečné heslá v správcovi hesiel, princíp najmenších oprávnení, firewall, segmentácia siete, antivírus/EDR a testované zálohy 3-2-1. Dáta pri prenose chráni TLS/VPN a pri uložení šifrovanie. Premenná v programe je pomenované miesto v pamäti s typom a hodnotou; vstupy treba validovať, aby sa predišlo chybám a útokom.

## Súvisiace poznámky (CCNA2)

[[M10 – LAN Security Concepts]] · [[M11 – Switch Security Configuration]] · [[M12 – WLAN Concepts]] — rozcestník [[CCNA2 – SRWE]]

## Pozri aj – CCNA3 ENSA

- [[ENSA 03 – Koncepty sieťovej bezpečnosti]]
- [[ENSA 04 – Koncepty ACL]]
- [[ENSA 08 – VPN a IPsec]]

## Kontrolné otázky

> [!question]- Čo je triáda CIA?
> Dôvernosť (údaje vidí len oprávnený), integrita (údaje nie sú neoprávnene
> zmenené), dostupnosť (služba funguje, keď ju treba).

> [!question]- Vysvetli AAA na príklade prihlásenia na router.
> Autentifikácia – router overí meno a heslo. Autorizácia – určí, ktoré
> príkazy smie používateľ zadať. Účtovanie – zaznamená, kedy sa prihlásil a čo
> zmenil.

> [!question]- Aký je rozdiel medzi vírusom, červom a trójskym koňom?
> Vírus sa pripája k súborom a šíri sa ich spustením. Červ sa šíri sieťou sám.
> Trójsky kôň sa tvári ako užitočný program a skrýva škodlivú funkciu.

> [!question]- Čo je ransomware a ako sa pred ním chrániť?
> Zašifruje dáta a žiada výkupné. Ochrana: zálohy 3-2-1 (aspoň jedna offline),
> aktualizácie, opatrnosť pri prílohách, najmenšie oprávnenia.

> [!question]- Ako zabezpečíš vzdialený prístup na Cisco zariadenie?
> Hostname, doménové meno, RSA kľúče, `ip ssh version 2`, lokálny používateľ
> so `secret`, na VTY linkách `transport input ssh` a `login local`.

> [!question]- Čo robí port security a aké má režimy porušenia?
> Obmedzí počet a konkrétne MAC adresy na porte. Režimy: protect, restrict,
> shutdown.

> [!question]- Porovnaj RADIUS a TACACS+.
> RADIUS: UDP, šifruje len heslo, spája autentifikáciu a autorizáciu.
> TACACS+: TCP 49, šifruje celú správu, oddeľuje všetky časti AAA.

> [!question]- Čo je premenná a čím je určená?
> Pomenované miesto v pamäti. Má typ, meno, hodnotu, rozsah platnosti a životnosť.

> [!question]- Aké kategórie sieťových útokov rozlišujeme?
> Prieskumné (ping sweep, skenovanie portov), útoky na prístup (heslá, MitM,
> zneužitie dôvery, buffer overflow) a DoS/DDoS (znefunkčnenie služby).

> [!question]- Ktorí aktéri hrozieb existujú?
> Amatéri (script kiddies), hacktivisti, organizovaný zločin, štátom
> podporovaní útočníci a insideri. Podľa zámeru white, gray a black hat.

> [!question]- Ako antivírus rozpozná malvér?
> Signatúrami (databáza známych vzoriek, treba aktualizovať), heuristikou
> (podozrivý kód), behaviorálnou analýzou (podozrivé správanie) a v sandboxe.
> Nález dá do karantény, vylieči alebo zmaže.

> [!question]- Čo je silné heslo a ako zabezpečíš konzolu routera?
> Aspoň 12 znakov, kombinácia znakov, nie slovníkové slovo, pre každú službu
> iné. `line console 0` → `password ...` → `login`; pre privilegovaný režim
> `enable secret`.

> [!question]- Ako funguje DHCP snooping a DAI?
> Snooping na nedôveryhodných portoch zahodí správy DHCP servera a vytvorí
> tabuľku väzieb MAC – IP – port. DAI podľa nej kontroluje ARP a zahodí
> podvrhnuté odpovede.

> [!question]- Aký je rozdiel medzi WPA2-Personal a WPA2-Enterprise?
> Personal používa jedno spoločné heslo (PSK). Enterprise overuje každého
> používateľa zvlášť cez 802.1X a RADIUS server. WEP sa nesmie používať.

> [!question]- Kam umiestniš štandardný a kam rozšírený ACL?
> Štandardný (len zdrojová IP) blízko cieľa, rozšírený (zdroj, cieľ, protokol,
> port) blízko zdroja. Na konci každého ACL je skryté `deny any`.

> [!question]- Čo poskytuje IPsec?
> Dôvernosť (AES), integritu (SHA/HMAC), autentifikáciu pôvodu (PSK alebo RSA),
> ochranu proti opakovaniu a výmenu kľúčov Diffie-Hellman.

> [!question]- Čo znamená, že C# je silne typový, a prečo použiť TryParse?
> Typ premennej je pevný a prekladač nepovolí nekompatibilné priradenie.
> `int.TryParse` pri neplatnom vstupe vráti `false` namiesto výnimky, preto
> vstup bezpečne overí.

## Súvisiace

- [[Kybernetická bezpečnosť – SOC a kariéra]] — SOC, SIEM, SOAR, kariéra
- [[Počítačové siete – TČOZ]] — sieťové základy
