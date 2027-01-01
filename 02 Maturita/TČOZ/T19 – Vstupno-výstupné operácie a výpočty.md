---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T19 – Vstupno-výstupné operácie a výpočty

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T19)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> ZÁKLADNÉ VSTUPNO-VÝSTUPNÉ OPERÁCIE A VÝPOČTY - objekty a metódy pri konzolovom vstupe, vstupy a výstupy v grafických rozhraniach, konverzie medzi reťazcami a číslami, operátory, matematické funkcie, zálohovanie dát, DHCPv6

## Konzolový vstup a výstup

V konzolovom programe je štandardný vstup textový prúd a štandardný výstup prúd výsledkov. V syntaxi podobnej C# objekt `Console` poskytuje:

```csharp
Console.Write("Zadaj vek: ");
string text = Console.ReadLine();
if (int.TryParse(text, out int vek) && vek >= 0)
    Console.WriteLine($"Vek: {vek}");
else
    Console.WriteLine("Neplatná hodnota.");
```

`ReadLine()` vráti reťazec alebo označenie konca vstupu, `Write` nevkladá nový riadok a `WriteLine` áno. `TryParse` umožní odmietnuť nesprávny formát bez pádu; pri `Parse` treba ošetriť výnimku.

## Vstupy a výstupy v grafickom rozhraní

GUI prijíma vstup z komponentov, ako sú textové pole, zaškrtávacie políčko, zoznam alebo výber dátumu. Výstup sa zobrazí v labeli, textovom poli, tabuľke, dialógu alebo grafe. Aplikácia je udalosťami riadená: kliknutie na tlačidlo vyvolá obsluhu, ktorá prečíta hodnoty, overí ich, vykoná výpočet a aktualizuje výstup. Validácia má používateľovi povedať, ktoré pole je chybné, nie iba potlačiť chybu.

## Konverzie medzi reťazcami a číslami

Text `"12.5"` treba premeniť na vhodný číselný typ podľa očakávaného rozsahu. Používame `int.Parse`/`TryParse`, `double.Parse`/`TryParse`, prípadne explicitný pretypovací operátor. Treba riešiť desatinný oddeľovač a kultúru, rozsah, prázdny vstup, znamienko a zaokrúhľovanie. Pri formátovaní opačným smerom určujeme počet desatinných miest a jednotky; interný výpočet nemá byť založený na zaokrúhlenom texte.

## Operátory a matematické funkcie

Základné aritmetické operátory sú `+`, `-`, `*`, `/` a `%`; používajú sa aj priradenie, porovnanie a logické spojenie podmienok. Pri celočíselnom delení `5 / 2` môže byť výsledkom `2`, preto treba zvoliť desatinný typ. Delenie nulou a pretečenie sú chyby.

Knižnice ponúkajú funkcie `sqrt(x)` (odmocnina), `pow(x,y)` (mocnina), `abs(x)` (absolútna hodnota), `min`/`max`, `round`, `floor`, `ceil` a goniometrické funkcie. Tie často používajú radiány, preto treba pri stupňoch previesť `rad = stupne·π/180`. Pri výpočtoch sa kontroluje platný definičný obor, napríklad odmocnina nezáporného čísla.

## Zálohovanie dát

Záloha je oddelená kópia dát určená na obnovu po chybe, vymazaní, poruche alebo útoku. **Plná** záloha kopíruje všetko, **inkrementálna** iba zmeny od poslednej zálohy a **diferenciálna** zmeny od poslednej plnej. Pravidlo 3-2-1 znamená tri kópie, na dvoch rôznych médiách a jednu mimo hlavného systému/offline. Zálohy treba šifrovať, chrániť pred ransomware, evidovať retenciu a pravidelne testovať obnovu; samotné vytvorenie súboru ešte nie je overená záloha.

## DHCPv6

DHCPv6 môže byť **stavový** (server prideľuje adresu a voľby) alebo **bezstavový** (adresu vytvorí SLAAC a DHCPv6 doplní napríklad DNS). Proces používa správy:

1. `Solicit` — klient hľadá server,
2. `Advertise` — server ponúkne parametre,
3. `Request` — klient vyberie ponuku,
4. `Reply` — server potvrdí pridelenie.

Používajú sa aj `Renew`, `Rebind`, `Release` a relay. IPv6 nemá broadcast; komunikácia využíva multicast, UDP 546 pre klienta a 547 pre server/relay. Router Advertisement príznakmi M/O informuje klienta, či má použiť DHCPv6 pre adresu alebo iné parametre.

## Vstup a výstup v GUI (WinForms)

```csharp
private void btnVypocitaj_Click(object sender, EventArgs e)
{
    if (double.TryParse(txtPolomer.Text, out double r) && r > 0)
    {
        double obsah = Math.PI * Math.Pow(r, 2);
        lblVysledok.Text = $"Obsah: {obsah:F2} cm²";
    }
    else
    {
        MessageBox.Show("Zadaj kladné číslo.", "Chyba",
                        MessageBoxButtons.OK, MessageBoxIcon.Warning);
    }
}
```

Vstup: `TextBox.Text`, `NumericUpDown.Value`, `CheckBox.Checked`,
`ComboBox.SelectedItem`. Výstup: `Label.Text`, `MessageBox.Show()`,
`ListBox.Items.Add()`.

## Konverzie – prehľad

| Smer | Spôsob | Pri chybe |
| --- | --- | --- |
| text → číslo | `int.Parse("42")` | výnimka `FormatException` |
| text → číslo | `int.TryParse(s, out int x)` | vráti `false` |
| text → číslo | `Convert.ToInt32(s)` | výnimka; `null` → 0 |
| číslo → text | `x.ToString()`, `$"{x}"` | – |
| desatinné → celé | `(int)3.9` | odreže → `3` |
| zaokrúhlenie | `Math.Round(3.5)` | `4` (pri .5 na párne: `Math.Round(2.5)` = `2`) |

Formátovanie: `x.ToString("F2")` → 2 desatinné miesta, `"N0"` → oddelené
tisícky, `"P"` → percentá. Slovenská kultúra používa **desatinnú čiarku**,
preto `double.Parse("12.5")` môže zlyhať; riešenie je
`CultureInfo.InvariantCulture`.

## Matematické funkcie (trieda Math)

| Volanie | Výsledok |
| --- | --- |
| `Math.Sqrt(16)` | 4 |
| `Math.Pow(2, 10)` | 1024 |
| `Math.Abs(-7)` | 7 |
| `Math.Max(3, 8)` / `Math.Min(3, 8)` | 8 / 3 |
| `Math.Floor(3.7)` / `Math.Ceiling(3.2)` | 3 / 4 |
| `Math.Sin(Math.PI / 2)` | 1 (uhol v radiánoch) |
| `Math.PI`, `Math.E` | konštanty |

Pri `int` môže nastať **pretečenie**: `int.MaxValue + 1` dá záporné číslo;
`checked { }` ho zachytí výnimkou.

## Zálohovanie – porovnanie

| Typ | Čo kopíruje | Záloha | Obnova |
| --- | --- | --- | --- |
| plná | všetko | najpomalšia, najviac miesta | najrýchlejšia (1 záloha) |
| inkrementálna | zmeny od **poslednej** zálohy | najrýchlejšia | najpomalšia (plná + všetky inkrementy) |
| diferenciálna | zmeny od **poslednej plnej** | stredná, rastie | plná + posledná diferenciálna |

- **RPO** – koľko dát najviac môžem stratiť (určuje, ako často zálohovať)
- **RTO** – za aký čas musí byť systém obnovený
- Záloha konfigurácie Cisco: `copy running-config startup-config`,
  `copy running-config tftp:`

## Konfigurácia DHCPv6 na routeri Cisco

| Spôsob | Príznaky v RA | Adresa z | DNS z |
| --- | --- | --- | --- |
| len SLAAC | A=1, O=0, M=0 | SLAAC | RA (RDNSS) |
| bezstavový DHCPv6 | A=1, O=1 | SLAAC | DHCPv6 |
| stavový DHCPv6 | M=1 | DHCPv6 | DHCPv6 |

```text
ipv6 unicast-routing
! bezstavový
ipv6 dhcp pool BEZSTAVOVY
 dns-server 2001:db8:acad:1::254
 domain-name skola.sk
interface g0/1
 ipv6 address 2001:db8:acad:1::1/64
 ipv6 nd other-config-flag
 ipv6 dhcp server BEZSTAVOVY
!
! stavový
ipv6 dhcp pool STAVOVY
 address prefix 2001:db8:acad:2::/64
 dns-server 2001:db8:acad:1::254
interface g0/2
 ipv6 address 2001:db8:acad:2::1/64
 ipv6 nd managed-config-flag
 ipv6 nd prefix default no-autoconfig
 ipv6 dhcp server STAVOVY
```

Kontrola: `show ipv6 dhcp pool`, `show ipv6 dhcp binding`.

## Doplnené z osnov

### Konzola v C++ – cin a cout

V C++ (1. ročník) sú konzolový vstup a výstup **objekty prúdov** z knižnice `<iostream>`: `cout` je výstupný prúd (`ostream`) a operátor `<<` doň vkladá hodnoty, `cin` je vstupný prúd (`istream`) a operátor `>>` z neho hodnoty vyberá do premenných.

```cpp
#include <iostream>
#include <cmath>
#include <string>
using namespace std;

int main()
{
    // výpis literálov: celé číslo, desatinné číslo, znak, reťazec, bool
    cout << 42 << " " << 3.14 << " " << 'A' << " " << "text" << " " << true << endl;
    // true sa vypíše ako 1; s cout << boolalpha sa vypíše true

    double r;
    cout << "Zadaj polomer: ";
    cin >> r;                         // číta po prvú bielu medzeru
    if (cin.fail()) { cout << "Neplatny vstup" << endl; return 1; }
    cout << "Obsah: " << 3.14159265 * pow(r, 2) << endl;

    string meno;
    cin.ignore();                     // zahodí '\n', ktorý ostal po cin >> r
    getline(cin, meno);               // celý riadok aj s medzerami
    cout << "Ahoj, " << meno << endl;
    return 0;
}
```

- `endl` = nový riadok a vyprázdnenie prúdu, `"\n"` = len nový riadok.
- Matematické funkcie sú v `<cmath>`: `sqrt`, `pow`, `fabs`, `sin` (radiány), `round`, `floor`, `ceil`.
- V C# zodpovedá `cout` → `Console.Write/WriteLine`, `cin` → `Console.ReadLine` + konverzia.

### Implicitné a explicitné konverzie

- **Implicitná (rozširujúca)** konverzia prebehne automaticky, keď nehrozí strata údajov: `int i = 5; long l = i; double d = i;`
- **Explicitná** konverzia (pretypovanie, *cast*) sa musí napísať, lebo môže stratiť údaje: `(int)3.99` → `3` (odreže desatinnú časť), `(byte)300` → `44` (300 − 256, pretečenie).
- `double d = 2.5; int x = d;` je **chyba prekladu** – zužujúca konverzia musí byť explicitná.
- Reťazec ↔ číslo nie je pretypovanie, ale prevod metódou (`Parse`, `TryParse`, `Convert`, `ToString`).

```csharp
int a = 7, b = 2;
Console.WriteLine(a / b);           // 3   – oba int → celočíselné delenie
Console.WriteLine(a / 2.0);         // 3,5 – 2.0 je double, a sa implicitne rozšíri
Console.WriteLine((double)a / b);   // 3,5 – explicitné pretypovanie pred delením
Console.WriteLine((double)(a / b)); // 3   – pretypuje sa až výsledok 3
```

V C++ sa explicitná konverzia píše `(int)x` alebo `static_cast<int>(x)`.

### Unárne a binárne operátory

- **Unárny** operátor má jeden operand: `-x`, `+x`, `!b`, `++i`, `i++`, `--i`, `i--`.
- **Binárny** operátor má dva operandy: aritmetické `+ - * / %`, relačné `< > <= >= == !=`, logické `&& ||`, priradenie `=` a zložené priradenia `+= -= *= /= %=`.
- **Ternárny** `podmienka ? a : b` je jediný s tromi operandmi.

Prefix a postfix:

```csharp
int a = 5;
int b = a++;   // b = 5, potom a = 6  (postfix: najprv použije, potom zvýši)
int c = ++a;   // a = 7, potom c = 7  (prefix: najprv zvýši, potom použije)
int s = 10;
s += 3;        // s = s + 3 → 13
int z = 17 % 5;   // zvyšok po delení → 2
```

Priorita (od najvyššej): unárne `! - ++ --` → `* / %` → `+ -` → `< > <= >=` → `== !=` → `&&` → `||` → `?:` → priradenia. Preto `2 + 3 * 4` = 14 a `(2 + 3) * 4` = 20. Pri pochybnosti sa používajú zátvorky.

### Náhodné čísla – trieda Random

Počítač generuje **pseudonáhodné** čísla algoritmom zo začiatočnej hodnoty (*seed*); rovnaký seed dá rovnakú postupnosť.

```csharp
Random rnd = new Random();               // jeden objekt pre celý program
int kocka = rnd.Next(1, 7);              // 1 až 6 – horná hranica sa NEzahŕňa
int i = rnd.Next(10);                    // 0 až 9
double d = rnd.NextDouble();             // 0,0 ≤ d < 1,0
double x = 5 + rnd.NextDouble() * 5;     // reálne číslo z intervalu <5; 10)
```

Celé číslo z intervalu `<a; b>`: `rnd.Next(a, b + 1)`. Objekt `Random` sa nemá vytvárať znova v každej iterácii cyklu – v staršom .NET Framework môžu rýchlo vytvorené objekty dostať rovnaký seed a vrátiť rovnaké čísla.

V C++ (1. ročník): `srand(time(0));` raz na začiatku (knižnice `<cstdlib>`, `<ctime>`), potom `rand() % 6 + 1` dá 1 až 6; všeobecne `rand() % (b - a + 1) + a` dá celé číslo z `<a; b>`.

### Princíp SLAAC

**SLAAC** (*Stateless Address Autoconfiguration*) – klient si vytvorí globálnu adresu (GUA) sám, bez servera, z informácií routera:

1. Rozhranie si vytvorí link-local adresu `fe80::/64` + identifikátor rozhrania.
2. Klient pošle **Router Solicitation** (RS, ICMPv6 typ 133) na `ff02::2` (všetky routery).
3. Router odpovie **Router Advertisement** (RA, ICMPv6 typ 134) na `ff02::1` (všetky uzly); RA posiela aj periodicky. Obsahuje prefix, dĺžku prefixu (/64), príznaky A/O/M a ako bránu svoju link-local adresu.
4. Klient spojí 64-bitový prefix a 64-bitový identifikátor rozhrania (**EUI-64** alebo náhodný) → GUA. Predvolená brána = LLA routera.
5. **DAD** (*Duplicate Address Detection*) – klient pošle Neighbor Solicitation na vlastnú novú adresu; ak nikto neodpovie, adresa je jedinečná.

EUI-64 z MAC `00:1A:2B:3C:4D:5E`: rozdeliť na polovice, vložiť `FFFE`, invertovať 7. bit prvého bajtu (`00` → `02`) → ID rozhrania `021a:2bff:fe3c:4d5e`.

Router posiela RA, len keď má `ipv6 unicast-routing`. Overenie: na PC `ipconfig /all` (adresa, brána), na routeri `show ipv6 interface g0/1` a `show ipv6 interface brief`, pri stavovom DHCPv6 `show ipv6 dhcp binding`.

### Záloha konfigurácie na TFTP server

**TFTP** (*Trivial FTP*) beží na UDP porte 69, nemá prihlasovanie ani šifrovanie, preto sa používa len v dôveryhodnej LAN na zálohu konfigurácií a obrazov IOS na centrálny server.

```text
R1# copy running-config tftp:
Address or name of remote host []? 192.168.10.100
Destination filename [r1-confg]? R1-zaloha.cfg
!!
R1# copy startup-config tftp:        ! záloha uloženej konfigurácie
R1# copy flash: tftp:                ! záloha obrazu IOS
! obnova
R1# copy tftp: running-config        ! zlúči sa s aktuálnou konfiguráciou
R1# copy tftp: startup-config        ! prepíše uloženú, prejaví sa po reload
```

Predpoklad: zariadenie pingne TFTP server a služba TFTP je zapnutá (v Packet Traceri Server → Services → TFTP → On). Lokálna záloha do NVRAM je `copy running-config startup-config`.

### Zálohovanie databázy – rollback a rollforward

Databáza okrem úplnej, rozdielovej a prírastkovej zálohy vedie **transakčný log** (žurnál) všetkých zmien.

- **Rollback** – vrátenie zmien transakcie, ktorá nebola potvrdená (`COMMIT`). Robí sa príkazom `ROLLBACK` alebo automaticky pri obnove po páde, aby v databáze neostali polovičné zmeny.
- **Rollforward** – po obnove zo zálohy sa z transakčného logu znova aplikujú potvrdené transakcie, ktoré prebehli po zálohe. Databáza sa tak dostane do stavu tesne pred poruchou (alebo k zvolenému času).

Postup obnovy: posledná úplná záloha → rozdielová alebo prírastkové zálohy → rollforward z logu → rollback nedokončených transakcií.

```sql
BEGIN TRANSACTION;
UPDATE ucet SET zostatok = zostatok - 100 WHERE id = 1;
UPDATE ucet SET zostatok = zostatok + 100 WHERE id = 2;
COMMIT;        -- pri chybe ROLLBACK; – nevykoná sa ani jeden UPDATE
```

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ Vykonávať vstupy a výstupy cez konzolu (objekt `Console`, validácia vstupu) — *Konzolový vstup a výstup* · Programovanie, 3. r.
- ➕ Používať objekty `cin` a `cout` v C++ a vypisovať literály — *Konzola v C++ – cin a cout* · Programovanie, 1. r.
- ✅ Spracovať vstupy a výstupy v grafickom rozhraní — *Vstup a výstup v GUI (WinForms)* · Programovanie, 2. r.
- ✅ Konvertovať reťazce na čísla a čísla na reťazce — *Konverzie – prehľad* · Programovanie, 3. r.
- ➕ Rozlišovať implicitné a explicitné konverzie medzi dátovými typmi — *Implicitné a explicitné konverzie* · Programovanie, 4. r.
- ➕ Používať unárne a binárne operátory a vyhodnocovať aritmetické výrazy — *Unárne a binárne operátory* · Programovanie, 3.–4. r.
- ✅ Používať matematické metódy triedy `Math` — *Matematické funkcie (trieda Math)* · Programovanie, 1. a 3. r.
- ➕ Generovať náhodné čísla z rôznych intervalov — *Náhodné čísla – trieda Random* · Programovanie, 1. a 3. r.
- ✅ Vysvetliť úplnú, rozdielovú a prírastkovú zálohu — *Zálohovanie – porovnanie* · Odborná prax [DAA], 3. r.
- ➕ Vysvetliť rollback a rollforward pri obnove databázy — *Zálohovanie databázy – rollback a rollforward* · Odborná prax [DAA], 3. r.
- ➕ Zálohovať konfiguráciu zariadení Cisco na TFTP server — *Záloha konfigurácie na TFTP server* · Odborná prax [CSI], 3. r.
- ➕ Vysvetliť princíp automatickej konfigurácie IPv6 pomocou SLAAC — *Princíp SLAAC* · Sieťové technológie, 3. r.
- ✅ Porovnať SLAAC, bezstavový a stavový DHCPv6, nakonfigurovať DHCPv6 a overiť adresovanie — *Konfigurácia DHCPv6 na routeri Cisco* · Sieťové technológie, 3. r.

## Krátka ústna odpoveď

Konzolový vstup číta text, napríklad cez `Console.ReadLine`, a výstup zapisuje `WriteLine`; hodnotu treba validovať cez `TryParse`. GUI používa textové polia a udalosti tlačidiel. Pri konverzii riešim formát, kultúru, rozsah a delenie nulou. Aritmetické operátory dopĺňajú funkcie `sqrt`, `pow` a `abs`. Zálohy chránim podľa 3-2-1 a testujem obnovu. DHCPv6 môže prideľovať adresu stavovo alebo iba dopĺňať SLAAC a používa Solicit–Advertise–Request–Reply.

## Súvisiace poznámky (CCNA2)

[[M08 – SLAAC and DHCPv6]] — rozcestník [[CCNA2 – SRWE]]

## Kontrolné otázky

> [!question]- Ako načítaš číslo z konzoly bezpečne?
> `string s = Console.ReadLine();` a `int.TryParse(s, out int x)` – pri
> neplatnom vstupe vráti `false` a program nespadne.

> [!question]- Aký je rozdiel medzi Parse, TryParse a Convert?
> Parse pri chybe vyhodí výnimku, TryParse vráti `false`, Convert vyhodí
> výnimku, ale `null` prevedie na 0.

> [!question]- Ako funguje vstup a výstup v GUI?
> Udalosťami: používateľ vyplní TextBox a klikne na tlačidlo, obsluha udalosti
> `Click` prečíta `Text`, overí a vypočíta, výsledok zapíše do `Label`.

> [!question]- Vymenuj matematické funkcie triedy Math.
> Sqrt, Pow, Abs, Round, Floor, Ceiling, Max, Min, Sin, Cos; konštanty PI a E.

> [!question]- Porovnaj plnú, inkrementálnu a diferenciálnu zálohu.
> Plná – všetko, rýchla obnova. Inkrementálna – zmeny od poslednej zálohy,
> rýchla záloha, pomalá obnova. Diferenciálna – zmeny od poslednej plnej,
> obnova = plná + posledná diferenciálna.

> [!question]- Čo je pravidlo 3-2-1?
> 3 kópie dát, na 2 rôznych médiách, 1 mimo pracoviska/offline.

> [!question]- Aký je rozdiel medzi stavovým a bezstavovým DHCPv6?
> Stavový (M=1) prideľuje adresu aj ďalšie parametre a eviduje ich. Bezstavový
> (O=1) – adresu si klient vytvorí cez SLAAC, DHCPv6 dodá len DNS a pod.

> [!question]- Aké správy používa DHCPv6?
> Solicit, Advertise, Request, Reply (a Renew, Rebind, Release); porty UDP 546/547.

> [!question]- Akú úlohu majú v C++ objekty cin a cout?
> `cout` je výstupný prúd, operátor `<<` doň vkladá hodnoty; `cin` je vstupný
> prúd, operátor `>>` z neho číta do premenných (po bielu medzeru). Celý riadok
> načíta `getline(cin, s)`.

> [!question]- Aký je rozdiel medzi implicitnou a explicitnou konverziou?
> Implicitná prebehne sama, keď nehrozí strata (`int` → `double`). Explicitnú
> (pretypovanie) treba napísať, lebo môže stratiť údaje: `(int)3.99` = 3.

> [!question]- Aký je rozdiel medzi a++ a ++a?
> Postfix `a++` najprv vráti pôvodnú hodnotu a potom zvýši, prefix `++a` najprv
> zvýši a vráti novú hodnotu. Oba sú unárne operátory.

> [!question]- Ako vygeneruješ v C# celé číslo od 1 do 6?
> `Random rnd = new Random(); int k = rnd.Next(1, 7);` – horná hranica sa
> nezahŕňa. Všeobecne `<a; b>` = `rnd.Next(a, b + 1)`.

> [!question]- Ako prebieha SLAAC?
> Klient pošle RS, router odpovie RA s prefixom /64. Klient k prefixu pridá
> 64-bitové ID rozhrania (EUI-64 alebo náhodné), overí jedinečnosť cez DAD a za
> bránu si dá link-local adresu routera.

> [!question]- Ako zálohuješ konfiguráciu routera na TFTP server?
> `copy running-config tftp:`, zadám IP servera a názov súboru. Obnova
> `copy tftp: running-config` (zlúči) alebo `copy tftp: startup-config`. TFTP
> beží na UDP 69 bez šifrovania.

> [!question]- Čo je rollback a rollforward?
> Rollback vráti zmeny nepotvrdenej transakcie. Rollforward po obnove zo zálohy
> znova aplikuje z transakčného logu potvrdené transakcie, ktoré prebehli po
> zálohe.
