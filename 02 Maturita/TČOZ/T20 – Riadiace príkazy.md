---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T20 – Riadiace príkazy

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T20)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> RIADIACE PRÍKAZY – PODMIENENÉ PRÍKAZY, PREPÍNAČ, CYKLY - relačné a logické operátory, podmienené výrazy, cykly, MLS – funkcia, konfigurácia

## Relačné a logické operátory

Relačné operátory porovnávajú hodnoty: `<`, `>`, `<=`, `>=`, `==` a `!=`. Výsledkom je `true` alebo `false`. Logické operátory sú AND `&&`, OR `||` a NOT `!`. Pri `&&` a `||` sa často používa skrátené vyhodnocovanie, preto možno najprv overiť, že referencia nie je prázdna. Zátvorkami sa podmienka sprehľadní.

Pravdivostne platí: `true && true` je `true`, OR je `true`, ak je pravdivá aspoň jedna časť, a `!true` je `false`. Pozor na rozdiel medzi priradením `=` a porovnaním `==`, ktorý sa podľa jazyka prejaví chybou alebo nesprávnym výsledkom.

## Podmienené výrazy a príkazy

`if` vykoná blok, ak je podmienka pravdivá; `if/else` vyberie jednu z dvoch vetiev a `else if` umožní viac postupne testovaných prípadov:

```text
ak teplota > 80:
    vypni_zariadenie()
inak ak teplota < 0:
    upozorni_na_mraz()
inak:
    pokračuj()
```

`switch`/`case` je vhodný pri jednej hodnote a viacerých pevných možnostiach, napríklad pri voľbe menu. Treba ošetriť `default` a v jazykoch s implicitným priechodom použiť `break` alebo explicitný návrat.

## Cykly

- `for` sa hodí, keď poznáme počet opakovaní alebo prechádzame indexy,
- `while` testuje podmienku pred prvým vykonaním, takže telo sa nemusí vykonať ani raz,
- `do-while` testuje až na konci, preto sa telo vykoná aspoň raz,
- `foreach` prechádza prvky kolekcie bez manuálneho indexu.

Každý cyklus potrebuje inicializáciu, podmienku a zmenu riadiacej premennej. `break` cyklus ukončí a `continue` preskočí zvyšok aktuálnej iterácie. Pri čítaní vstupu je bezpečné mať aj limit počtu pokusov alebo podmienku pre koniec súboru.

## MLS – funkcia a konfigurácia

Skratka **MLS** v tomto okruhu sa interpretuje ako *multilayer switching*, teda prepínanie na L2 a routovanie na L3 v jednom zariadení. Keďže PDF uvádza iba „MLS – funkcia, konfigurácia“, presná syntax závisí od výrobcu; príklad je v štýle Cisco IOS:

```text
ip routing
vlan 10
vlan 20
interface Vlan10
 ip address 192.168.10.1 255.255.255.0
 no shutdown
interface Vlan20
 ip address 192.168.20.1 255.255.255.0
 no shutdown
show ip route
```

SVI (*Switched Virtual Interface*) je logické L3 rozhranie VLAN. Hostitelia používajú jeho adresu ako predvolenú bránu a MLS smeruje medzi VLAN hardvérovo/softvérovo podľa platformy. Treba nastaviť access/trunk porty, zapnúť routovanie a overiť stav SVI aj routovaciu tabuľku.

## Riadiace príkazy v C#

```csharp
// if – else if – else
int body = 78;
if (body >= 90)       Console.WriteLine("výborný");
else if (body >= 75)  Console.WriteLine("chválitebný");
else                  Console.WriteLine("treba sa zlepšiť");

// ternárny operátor – podmienený výraz
string stav = body >= 50 ? "prospel" : "neprospel";

// switch
int den = 6;
switch (den)
{
    case 6:
    case 7:
        Console.WriteLine("víkend");
        break;
    default:
        Console.WriteLine("pracovný deň");
        break;
}

// switch výraz (C# 8+)
int vlan = 20;
string nazov = vlan switch
{
    10 => "UCITELIA",
    20 => "ZIACI",
    _  => "INA"
};
```

## Cykly v C#

```csharp
for (int i = 1; i <= 5; i++)          // 1 2 3 4 5
    Console.Write(i + " ");

int n = 100;
while (n > 1) n /= 2;                 // 100 50 25 12 6 3 1

int volba;
do {
    Console.Write("Zadaj 1–3: ");
} while (!int.TryParse(Console.ReadLine(), out volba) || volba < 1 || volba > 3);

string[] vlany = { "10", "20", "99" };
foreach (string v in vlany)
{
    if (v == "99") continue;          // preskoč správcovskú VLAN
    Console.WriteLine(v);
}

for (int i = 2; i < 100; i++)
{
    if (i % 7 == 0) { Console.WriteLine(i); break; }   // prvý násobok 7 → 7
}
```

**Trasovacia tabuľka** pre `int s = 0; for (int i = 1; i <= 3; i++) s += i;`

| i | podmienka `i <= 3` | s |
| --- | --- | --- |
| 1 | true | 1 |
| 2 | true | 3 |
| 3 | true | 6 |
| 4 | false | koniec, `s = 6` |

## MLS – doplnenie

- **SVI** funguje (`up/up`), len ak VLAN existuje, aspoň jeden port vo VLAN
  je aktívny (alebo trunk ju prenáša) a SVI má `no shutdown`.
- **Routovaný port** – fyzický port L3 switcha zmenený na port routera:

```text
interface g0/1
 no switchport
 ip address 10.0.0.1 255.255.255.252
```

| | Router | L3 switch (MLS) |
| --- | --- | --- |
| počet portov | málo | veľa |
| smerovanie | softvérovo, pomalšie | hardvérovo (ASIC), rýchle |
| WAN rozhrania, NAT, VPN | áno | obmedzene |
| použitie | okraj siete, WAN | distribučná vrstva, inter-VLAN |

V Packet Traceri smeruje napr. **3560/3650**; switch 2960 je len L2.

## Doplnené z osnov

### Vnorené cykly

Vnorený cyklus je cyklus v tele iného cyklu. Vnútorný cyklus prebehne celý pri **každej** iterácii vonkajšieho, takže telo sa vykoná `n · m`-krát.

```csharp
for (int r = 1; r <= 3; r++)            // vonkajší – riadky
{
    for (int s = 1; s <= 4; s++)        // vnútorný – stĺpce
        Console.Write($"{r * s,4}");
    Console.WriteLine();
}
//    1   2   3   4
//    2   4   6   8
//    3   6   9  12
```

`break` vo vnútornom cykle ukončí **iba vnútorný** cyklus. Na opustenie oboch sa použije príznak (bool) alebo sa cykly dajú do metódy a ukončia cez `return`:

```csharp
bool najdene = false;
for (int i = 0; i < 10 && !najdene; i++)
    for (int j = 0; j < 10; j++)
        if (i * j == 42) { Console.WriteLine($"{i}·{j}"); najdene = true; break; }   // 6·7
```

Typické použitie: prechod 2D poľa (riadky × stĺpce), tabuľky, kreslenie obrazcov z hviezdičiek, triedenie (bubble sort).

### Metódy smerovania medzi VLAN

Každá VLAN je samostatná broadcastová doména a samostatná IP podsieť, preto hostitelia z rôznych VLAN sa bez zariadenia L3 nedohovoria. Inter-VLAN routing sa robí tromi spôsobmi:

| Metóda | Ako funguje | Výhody | Nevýhody |
| --- | --- | --- | --- |
| legacy (klasická) | router má pre každú VLAN samostatné fyzické rozhranie pripojené do access portu | jednoduchá | veľa portov a káblov, neškáluje |
| router-on-a-stick | jeden trunk do routera, pre každú VLAN subrozhranie s 802.1Q | stačí jeden port routera | jedna linka je úzke hrdlo, smeruje softvér routera |
| L3 switch (MLS) so SVI | `ip routing` + `interface vlan X` na prepínači | najrýchlejšia (hardvér), škálovateľná | drahšie zariadenie |

Router-on-a-stick pre porovnanie:

```text
interface g0/0
 no shutdown
interface g0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.0
interface g0/0.20
 encapsulation dot1Q 20
 ip address 192.168.20.1 255.255.255.0
! na prepínači port k routeru: switchport mode trunk
```

### Overenie a typické chyby na MLS

```text
show vlan brief                      ! existujú VLAN, sú porty v správnej VLAN?
show interfaces trunk                ! je trunk aktívny a povoľuje VLAN?
show ip interface brief              ! sú SVI up/up a majú správnu IP?
show ip route                        ! sú siete VLAN ako C (connected)?
show running-config | include ip routing
```

Typické chyby:

- chýba `ip routing` – prepínač medzi VLAN nesmeruje (SVI vlastnej VLAN pingnem, inú VLAN nie),
- VLAN nie je vytvorená alebo v nej nie je aktívny port – SVI je `down`,
- SVI má `shutdown`,
- PC má zlú predvolenú bránu – musí to byť IP SVI jeho VLAN,
- port je v zlej VLAN alebo trunk danú VLAN nepovoľuje.

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ Vytvárať a vyhodnocovať relačné a logické výrazy — *Relačné a logické operátory* · Programovanie, 1. r.
- ✅ Používať a správne štruktúrovať `if – else` a ternárny operátor — *Riadiace príkazy v C#* · Programovanie, 1. a 4. r.
- ✅ Používať príkaz `switch` na viacnásobné vetvenie — *Riadiace príkazy v C#* · Programovanie, 1. a 3. r.
- ✅ Správne použiť cykly `while`, `do while` a `for` — *Cykly v C#* · Programovanie, 3.–4. r.
- ✅ Použiť `foreach` na prechod všetkými prvkami kolekcie — *Cykly v C#* · Programovanie, 3. r.
- ✅ Ukončiť alebo prerušiť iteráciu príkazmi `break` a `continue` — *Cykly v C#* · Programovanie, 1. r.
- ➕ Vnárať cykly do seba — *Vnorené cykly* · Programovanie, 1. r.
- ➕ Vysvetliť potrebu komunikácie medzi VLAN a porovnať metódy Inter-VLAN routingu — *Metódy smerovania medzi VLAN* · Sieťové technológie, 3. r.
- ✅ Implementovať Inter-VLAN routing na multilayer switchi — *MLS – funkcia a konfigurácia* · Odborná prax [CSI], 3. r.
- ➕ Overiť a diagnostikovať chyby VLAN, trunkov a smerovania medzi VLAN — *Overenie a typické chyby na MLS* · Sieťové technológie, 3. r.

## Krátka ústna odpoveď

Relačné operátory porovnávajú hodnoty a logické operátory tvoria zložené podmienky. `if/else` vetví program, `switch` vyberá z pevných možností a `for`, `while`, `do-while` a `foreach` opakujú kód; cyklus musí mať ukončenie. MLS je multilayer switch, ktorý prepína na L2 a smeruje medzi VLAN pomocou SVI a `ip routing`. Konkrétna konfigurácia závisí od výrobcu.

## Súvisiace poznámky (CCNA2)

[[M04 – Inter-VLAN Routing]] — rozcestník [[CCNA2 – SRWE]]

## Kontrolné otázky

> [!question]- Aké relačné a logické operátory poznáš?
> Relačné: `<`, `>`, `<=`, `>=`, `==`, `!=`. Logické: `&&` (a), `||` (alebo),
> `!` (negácia).

> [!question]- Kedy použiješ if a kedy switch?
> if pre rozsahy a zložené podmienky, switch pre jednu premennú s pevnými
> hodnotami (menu, kódy).

> [!question]- Čo je podmienený (ternárny) výraz?
> `podmienka ? hodnota1 : hodnota2` – vráti prvú hodnotu, ak podmienka platí,
> inak druhú.

> [!question]- Aký je rozdiel medzi while a do-while?
> while testuje pred telom (nemusí sa vykonať ani raz), do-while po tele
> (vykoná sa aspoň raz).

> [!question]- Kedy použiješ for a kedy foreach?
> for pri známom počte opakovaní alebo keď treba index, foreach na prechod
> všetkými prvkami kolekcie.

> [!question]- Čo robí break a continue?
> break ukončí celý cyklus (alebo case v switchi), continue preskočí zvyšok
> aktuálnej iterácie.

> [!question]- Čo je MLS a ako nakonfiguruješ smerovanie medzi VLAN?
> Multilayer switch – prepína na L2 aj smeruje na L3. `ip routing`, vytvoriť
> VLAN, `interface vlan X` s IP adresou a `no shutdown`; hostitelia majú SVI
> ako bránu.

> [!question]- Čo je routovaný port?
> Fyzický port L3 switcha s `no switchport`, ktorý má IP adresu ako port routera.

> [!question]- Koľkokrát sa vykoná telo vnoreného cyklu?
> Vnútorný cyklus prebehne celý pri každej iterácii vonkajšieho, teda n · m-krát
> (vonkajší 3×, vnútorný 4× → 12×).

> [!question]- Čo ukončí break vo vnorenom cykle?
> Len vnútorný cyklus. Na opustenie oboch treba príznak v podmienke vonkajšieho
> cyklu alebo `return` z metódy.

> [!question]- Aké metódy Inter-VLAN routingu poznáš?
> Legacy (fyzické rozhranie routera pre každú VLAN), router-on-a-stick (trunk
> a subrozhrania s `encapsulation dot1Q`) a L3 switch so SVI a `ip routing`.

> [!question]- Prečo nefunguje komunikácia medzi VLAN na L3 switchi?
> Chýba `ip routing`, VLAN neexistuje alebo nemá aktívny port (SVI down), SVI má
> `shutdown`, PC má zlú bránu alebo trunk VLAN nepovoľuje.
