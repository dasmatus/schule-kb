---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T21 – Jednoduché a zložené údajové typy

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T21)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> JEDNODUCHÉ A ZLOŽENÉ ÚDAJOVÉ TYPY - reťazce, klasické pole, vytvorenie poľa z hľadiska pamäte, úložiská údajov, kolekcie, kontajnery, DualStack

## Jednoduché údajové typy a reťazce

Jednoduchý (primitívny) typ reprezentuje jednu hodnotu a určuje jej veľkosť, rozsah a povolené operácie. Patria sem celé čísla, desatinné čísla, znak a logická hodnota `boolean`. Treba rozlišovať rozsah typu, pretečenie a presnosť desatinných čísel; peniaze sa preto často ukladajú ako celé najmenšie jednotky alebo desatinný typ s definovanou presnosťou.

**Reťazec** je postupnosť znakov. V moderných jazykoch môže byť uložený ako objekt s dĺžkou a kódovaním Unicode. Operácie sú dĺžka, indexovanie, spájanie, vyhľadanie podreťazca, porovnanie, nahradenie a rozdelenie. Reťazec je často nemenný, takže opakované spájanie v cykle môže vytvárať mnoho dočasných objektov; vhodný je builder alebo kolekcia. Pri vstupe treba rozlišovať prázdny reťazec, biele znaky a kódovanie.

## Klasické pole

Klasické pole je súvislý blok prvkov rovnakého typu, ku ktorým pristupujeme indexom. Pri nulovom indexovaní má pole dĺžky `n` platné indexy `0` až `n-1`; prístup mimo hraníc je chyba. Výhodou je `O(1)` prístup podľa indexu a dobrá lokalita v pamäti, nevýhodou pevná veľkosť a nákladné vloženie uprostred.

### Vytvorenie poľa z hľadiska pamäte

Pri vytvorení sa rezervuje súvislý priestor pre `n` prvkov a vypočíta sa adresa prvku približne `adresa(A[i]) = základ + i·veľkosť_prvku`. Statické pole môže byť súčasťou zásobníka alebo dátovej oblasti, dynamicky vytvorené pole býva na halde a premenná drží referenciu; presné umiestnenie závisí od jazyka a runtime. Inicializácia nastaví prvky na predvolené hodnoty alebo na zadané hodnoty. Pri veľkom poli treba sledovať pamäť a životnosť objektu.

## Úložiská údajov, kolekcie a kontajnery

Údaje môžu byť uložené v operačnej pamäti, v textových/binárnych súboroch, v relačnej alebo dokumentovej databáze, na blokovom úložisku alebo v objektovom úložisku. Rozhoduje sa podľa trvácnosti, objemu, rýchlosti, súbežného prístupu, zálohovania a konzistencie.

Kolekcie flexibilnejšie spravujú viac prvkov:

- zoznam (`List`) zachováva poradie a umožňuje duplicity,
- množina (`Set`) udržiava jedinečné prvky a rýchlo testuje členstvo,
- mapa/slovník (`Dictionary`, `Map`) spája kľúč s hodnotou,
- front (`Queue`) pracuje FIFO, zásobník (`Stack`) LIFO.

Kontajner môže znamenať dátovú štruktúru, ale v prevádzke aplikácií aj izolované prostredie s programom a závislosťami (napr. kontajnerová platforma). Význam treba vyvodiť z kontextu; v tejto téme ide o oba bežné významy.

## Dual Stack

Dual Stack prevádzkuje IPv4 aj IPv6 súčasne na rovnakom zariadení a rozhraní. DNS môže vrátiť `A` aj `AAAA`; hostiteľ sa pokúsi použiť IPv6 a pri zlyhaní môže použiť IPv4 podľa algoritmu operačného systému. Sieť preto potrebuje adresy, routing, firewall a monitorovanie pre oba protokoly. Dual Stack uľahčuje postupný prechod, ale dočasne zdvojuje konfiguráciu a bezpečnostné pravidlá.

## Jednoduché typy v C#

| Typ | Veľkosť | Rozsah / presnosť | Príklad |
| --- | --- | --- | --- |
| `byte` | 1 B | 0 až 255 | `byte oktet = 192;` |
| `short` | 2 B | −32 768 až 32 767 | |
| `int` | 4 B | ≈ ±2,1 miliardy | `int port = 443;` |
| `long` | 8 B | ≈ ±9,2·10¹⁸ | `long bajty = 5_000_000_000;` |
| `float` | 4 B | ~7 platných číslic | `float t = 21.5f;` |
| `double` | 8 B | ~15–16 platných číslic | `double pi = 3.14159;` |
| `decimal` | 16 B | 28–29 číslic, presný | `decimal cena = 19.99m;` (peniaze) |
| `char` | 2 B | jeden znak Unicode | `char c = 'A';` |
| `bool` | 1 B | `true` / `false` | `bool up = true;` |

`string` nie je jednoduchý typ – je to **referenčný** typ (objekt), ale
správa sa „hodnotovo“ (je nemenný).

## Reťazce v C#

```csharp
string ip = "192.168.10.37";
ip.Length;                    // 13
ip[0];                        // '1'
ip.Contains("10");            // true
ip.IndexOf('.');              // 3
ip.Substring(0, 7);           // "192.168"
ip.Replace(".", "-");         // "192-168-10-37"
string[] oktety = ip.Split('.');   // {"192","168","10","37"}
ip.ToUpper(); ip.Trim();      // veľké písmená, odstránenie medzier
string spojene = string.Join(":", oktety);

// veľa spájaní v cykle – StringBuilder namiesto +
var sb = new System.Text.StringBuilder();
for (int i = 0; i < 1000; i++) sb.Append(i).Append(',');
string vysledok = sb.ToString();
```

## Pole v pamäti

```csharp
int[] a = new int[4];          // 4 × 4 B = 16 B súvislej pamäte, prvky = 0
int[] b = { 5, 8, 2, 9 };      // inicializácia hodnotami
int[,] m = new int[2, 3];      // obdĺžnikové 2D pole
int[][] z = new int[3][];      // zubaté pole (pole polí)
```

```text
zásobník (stack)         halda (heap)
┌───────────┐            ┌────┬────┬────┬────┐
│ b ─────────────────────▶│ 5  │ 8  │ 2  │ 9  │
└───────────┘            └────┴────┴────┴────┘
                          adresa b[i] = začiatok + i · 4 B
```

Premenná `b` v zásobníku drží len **odkaz**; samotné prvky sú na **halde**.
Preto `int[] c = b;` neskopíruje pole – `c` a `b` ukazujú na to isté.

## Kolekcie v C#

```csharp
var zoznam = new List<string> { "R1", "R2" };
zoznam.Add("SW1"); zoznam.Remove("R2"); int pocet = zoznam.Count;

var mac = new Dictionary<string, int>();      // MAC → port
mac["00:1A:2B:3C:4D:5E"] = 3;
if (mac.TryGetValue("00:1A:2B:3C:4D:5E", out int port)) { /* port = 3 */ }

var front = new Queue<string>();              // FIFO – prvý dnu, prvý von
front.Enqueue("paket1"); front.Dequeue();

var zasobnik = new Stack<int>();              // LIFO – posledný dnu, prvý von
zasobnik.Push(1); zasobnik.Pop();

var unikatne = new HashSet<int> { 10, 20, 10 }; // {10, 20}
```

| | Pole | List |
| --- | --- | --- |
| veľkosť | pevná | mení sa podľa potreby |
| počet prvkov | `Length` | `Count` |
| pridanie | nedá sa | `Add`, `Insert` |

## Dual Stack na routeri Cisco

```text
ipv6 unicast-routing
interface g0/0
 ip address 192.168.10.1 255.255.255.0
 ipv6 address 2001:db8:acad:10::1/64
 ipv6 address fe80::1 link-local
 no shutdown
!
ip route 0.0.0.0 0.0.0.0 10.0.0.2
ipv6 route ::/0 2001:db8:acad:ff::2
```

Kontrola: `show ip interface brief` aj `show ipv6 interface brief`,
`ping` a `ping ipv6`.

## Doplnené z osnov

### Reťazec ako pole znakov

Reťazec je postupnosť znakov a ku každému znaku sa pristupuje indexom `0` až `Length − 1`. V C# je `string` nemenný: `s[0] = 'X'` je chyba prekladu, na úpravu sa reťazec prevedie na pole znakov.

```csharp
string slovo = "Packet Tracer";
int samohlasky = 0;
foreach (char c in slovo.ToLower())
    if ("aeiouy".Contains(c)) samohlasky++;      // 4

char[] znaky = slovo.ToCharArray();             // reťazec → pole znakov
Array.Reverse(znaky);
string obratene = new string(znaky);            // "recarT tekcaP"
```

Znak je v pamäti číslo (kód Unicode): `(int)'A'` = 65, `(char)66` = `'B'`, `'7' - '0'` = 7. Užitočné metódy: `char.IsDigit(c)`, `char.IsLetter(c)`, `char.ToUpper(c)`.

V C++ je klasický reťazec pole `char` ukončené nulovým znakom `'\0'`:

```cpp
char meno[] = "Ahoj";                  // 5 bajtov: 'A','h','o','j','\0'
for (int i = 0; meno[i] != '\0'; i++)  // prechod až po ukončovací znak
    cout << meno[i];
// strlen(meno) == 4 (<cstring>); pohodlnejší je std::string s; s[0], s.length()
```

### Vyhľadávanie v poli – hodnota, maximum, minimum

Pole sa napĺňa a prechádza cyklom `for` cez indexy `0` až `Length − 1`.

```csharp
int[] t = new int[5];
Random rnd = new Random();
for (int i = 0; i < t.Length; i++)
    t[i] = rnd.Next(-10, 41);                  // teploty -10 až 40

// lineárne vyhľadanie konkrétnej hodnoty
int hladane = 25, index = -1;                  // -1 = nenašlo sa
for (int i = 0; i < t.Length; i++)
    if (t[i] == hladane) { index = i; break; }

// maximum a minimum – začína sa PRVÝM prvkom, nie nulou
int max = t[0], min = t[0], iMax = 0;
for (int i = 1; i < t.Length; i++)
{
    if (t[i] > max) { max = t[i]; iMax = i; }
    if (t[i] < min) min = t[i];
}
```

Keby `max` začínal nulou, pri samých záporných hodnotách by bol výsledok zlý. Lineárne vyhľadávanie má zložitosť O(n), v zoradenom poli je rýchlejšie binárne O(log n). Hotové metódy: `Array.IndexOf(t, 25)`, `Array.Sort(t)`, s `using System.Linq;` aj `t.Max()`, `t.Min()`, `t.Sum()`.

### Statické a dynamické údajové typy, alokácia pamäte

- **Statický** zložený typ má veľkosť známu pri preklade a počas behu sa nemení, napríklad C++ `int a[10];` (na zásobníku, uvoľní sa sám na konci bloku).
- **Dynamický** typ dostáva pamäť počas behu z **voľného úložiska (haldy)** a jeho veľkosť sa môže určiť alebo meniť až za behu programu.

V C++ (2. ročník, „polia vo voľnom úložisku“) sa pamäť alokuje a uvoľňuje ručne:

```cpp
int n;
cin >> n;
int *p = new int[n];     // alokácia n prvkov na halde, p je ukazovateľ
p[0] = 5;
delete[] p;              // uvoľnenie – bez neho vzniká únik pamäte (memory leak)
p = nullptr;
```

V C# `new` tiež alokuje na halde, ale pamäť uvoľňuje **garbage collector (GC)**: priebežne hľadá objekty, na ktoré už nevedie žiadna referencia, a ich pamäť uvoľní. Programátor nepíše `delete`. Pole v C# má po vytvorení pevnú dĺžku (zvoliť ju možno za behu, `new int[n]`); dynamicky rastú kolekcie `List<T>` (v C++ `vector`). `Array.Resize(ref a, 10)` vytvorí nové pole a prvky skopíruje.

| | statické pole | dynamické pole / kolekcia |
| --- | --- | --- |
| veľkosť | určená pri preklade | za behu, môže rásť |
| pamäť | zásobník / dátová oblasť | halda (voľné úložisko) |
| uvoľnenie | automaticky | C++ `delete[]`, C# garbage collector |
| príklad | `int a[10];` | `new int[n]`, `vector<int>`, `List<int>` |

### Štruktúra (struct)

Štruktúra je zložený typ, ktorý zoskupí viac pomenovaných položiek **rôznych** typov (pole má prvky rovnakého typu).

```csharp
struct Bod
{
    public int X, Y;
    public Bod(int x, int y) { X = x; Y = y; }
    public double Vzdialenost() => Math.Sqrt(X * X + Y * Y);
}

Bod a = new Bod(3, 4);
Bod b = a;          // skopírujú sa HODNOTY
b.X = 10;           // a.X ostáva 3
Console.WriteLine(a.Vzdialenost());   // 5
```

| | `struct` | `class` |
| --- | --- | --- |
| druh typu | hodnotový | referenčný |
| uloženie | hodnota priamo v premennej | objekt na halde, premenná drží odkaz |
| priradenie | kópia hodnôt | kópia odkazu (oba ukazujú na ten istý objekt) |
| dedičnosť | nie | áno |
| použitie | malé údaje (bod, farba, dátum) | väčšie objekty so správaním |

V C++ je `struct` takmer to isté ako `class`, len členy sú predvolene verejné.

### Kontajnery STL v C++ (vector)

Štandardná knižnica šablón (STL) má hotové kontajnery. `vector` je dynamické pole, ktoré samo rastie.

```cpp
#include <vector>
#include <algorithm>
vector<int> v;                  // prázdny vektor
v.push_back(10);                // pridanie na koniec
v.push_back(30);
v.insert(v.begin() + 1, 20);    // {10, 20, 30}
cout << v.size() << " " << v[0] << " " << v.at(2);   // 3 10 30; at() kontroluje hranice
v.pop_back();                   // odstráni posledný → {10, 20}
for (int x : v) cout << x << " ";
sort(v.begin(), v.end());
int m = *max_element(v.begin(), v.end());
```

Ďalšie kontajnery: sekvenčné `list` (obojsmerný zoznam), `deque`; asociatívne `set` (jedinečné, zoradené prvky) a `map` (kľúč → hodnota, zoradené podľa kľúča); adaptéry `stack` (LIFO) a `queue` (FIFO). V C# zodpovedá `vector` → `List<T>`, `map` → `Dictionary<K,V>` (resp. `SortedDictionary`), `stack`/`queue` → `Stack<T>`/`Queue<T>`.

### Potreba IPv6, koexistencia a adresy GUA a LLA

- IPv4 má 32 bitov, teda asi 4,3 miliardy adries, a voľné adresy sa minuli; NAT je len obchádzka, ktorá narúša priamu komunikáciu koncových zariadení. IPv6 má 128 bitov (asi 3,4·10³⁸ adries).
- Koexistencia IPv4 a IPv6: **dual stack** (oba protokoly naraz, preferované riešenie), **tunelovanie** (IPv6 paket zapuzdrený v IPv4 cez IPv4 sieť), **preklad** (NAT64 – IPv6 hostiteľ komunikuje s IPv4 hostiteľom).

| | GUA | LLA |
| --- | --- | --- |
| prefix | `2000::/3` (začína 2 alebo 3) | `fe80::/10` |
| dosah | smerovateľná v internete | len lokálna linka, router ju nepreposiela |
| povinná | nie | áno, má ju každé IPv6 rozhranie |
| vznik | ručne, SLAAC, stavový DHCPv6 | automaticky (EUI-64 / náhodne) alebo ručne |
| použitie | bežná komunikácia | Neighbor Discovery, predvolená brána, susedstvá smerovacích protokolov |

Na PC v dual stacku sa nastaví IPv4 adresa, maska a brána a k tomu IPv6 GUA, prefix /64 a ako brána link-local adresa routera (napr. `fe80::1`).

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ Charakterizovať a deklarovať základné údajové typy — *Jednoduché typy v C#* · Programovanie, 1. a 3. r.
- ✅ Deklarovať reťazce a používať metódy na prácu s reťazcami — *Reťazce v C#* · Programovanie, 3.–4. r.
- ➕ Pracovať s reťazcom ako s poľom znakov — *Reťazec ako pole znakov* · Programovanie, 1. a 4. r.
- ✅ Charakterizovať pole, odlíšiť ho od obyčajnej premennej, deklarovať ho, vytvoriť a naplniť — *Klasické pole*, *Pole v pamäti* · Programovanie, 1. r.
- ➕ Vyhľadať v poli konkrétnu hodnotu, maximum a minimum — *Vyhľadávanie v poli – hodnota, maximum, minimum* · Programovanie, 1.–2. r.
- ➕ Vysvetliť rozdiel medzi statickými a dynamickými údajovými typmi, alokáciu a uvoľnenie pamäte a garbage collector — *Statické a dynamické údajové typy, alokácia pamäte* · Programovanie, 2.–4. r.
- ➕ Deklarovať a používať štruktúry — *Štruktúra (struct)* · Programovanie, 3. r.
- ✅ Vytvárať a používať generické kolekcie — *Kolekcie v C#* · Programovanie, 3. r.
- ➕ Pracovať s kontajnerom `vector` a poznať ďalšie kontajnery — *Kontajnery STL v C++ (vector)* · Programovanie, 2. r.
- ✅ Poznať úložiská údajov a vhodne ich voliť — *Úložiská údajov, kolekcie a kontajnery* · Programovanie, 4. r.
- ✅ Nakonfigurovať IPv4 a IPv6 adresu na rozhraní (dual stack) — *Dual Stack na routeri Cisco* · Sieťové technológie, 2. r.
- ➕ Zdôvodniť potrebu IPv6 a porovnať GUA a LLA — *Potreba IPv6, koexistencia a adresy GUA a LLA* · Sieťové technológie, 2. r.

## Krátka ústna odpoveď

Jednoduché typy uchovávajú jednu hodnotu, reťazec je postupnosť znakov a klasické pole je súvislý blok rovnakých prvkov s indexom od nuly. Pri vytvorení poľa sa rezervuje súvislá pamäť a treba kontrolovať hranice. Kolekcie zahŕňajú zoznam, množinu, mapu, front a zásobník; úložisko môže byť pamäť, súbor alebo databáza. Dual Stack znamená súčasnú prevádzku IPv4 a IPv6.

## Súvisiace poznámky (CCNA2)

[[M01 – Basic Device Configuration]] · [[M15 – IP Static Routing]] — rozcestník [[CCNA2 – SRWE]]

## Kontrolné otázky

> [!question]- Aké jednoduché údajové typy poznáš v C#?
> Celočíselné byte, short, int, long; desatinné float, double, decimal; char;
> bool. Líšia sa veľkosťou a rozsahom.

> [!question]- Prečo sa na peniaze používa decimal a nie double?
> double je binárne desatinné číslo a niektoré hodnoty (0,1) neuloží presne.
> decimal je desiatkový a presný na 28 číslic.

> [!question]- Aké operácie s reťazcom poznáš?
> Length, indexovanie, Contains, IndexOf, Substring, Replace, Split, Join,
> ToUpper, Trim, porovnanie, spájanie (+, StringBuilder).

> [!question]- Ako vzniká pole v pamäti?
> Pri `new` sa na halde vyhradí súvislý blok pre n prvkov rovnakej veľkosti,
> prvky dostanú predvolenú hodnotu; premenná drží odkaz. Adresa prvku =
> začiatok + index · veľkosť prvku.

> [!question]- Aký je rozdiel medzi poľom a kolekciou List?
> Pole má pevnú veľkosť, List rastie podľa potreby a má metódy Add, Remove,
> Insert.

> [!question]- Vysvetli FIFO a LIFO.
> FIFO – front (Queue): prvý vložený ide prvý von. LIFO – zásobník (Stack):
> posledný vložený ide prvý von.

> [!question]- Kedy použiješ Dictionary?
> Keď potrebuješ rýchlo nájsť hodnotu podľa kľúča (MAC → port, meno → IP).

> [!question]- Čo je Dual Stack?
> Súčasná prevádzka IPv4 a IPv6 na tom istom zariadení a rozhraní – postupný
> prechod na IPv6.

> [!question]- Ako pracuješ s reťazcom ako s poľom znakov?
> Znak čítam indexom `s[i]` alebo `foreach (char c in s)`. V C# je string
> nemenný, preto ho na úpravu prevediem `ToCharArray()` a späť `new string(pole)`.
> V C++ je reťazec pole `char` ukončené znakom `'\0'`.

> [!question]- Ako nájdeš maximum v poli?
> `max = t[0]`, potom cyklom od indexu 1 porovnávam `if (t[i] > max) max = t[i];`.
> Začínam prvým prvkom, nie nulou, aby to fungovalo aj pre záporné čísla.

> [!question]- Aký je rozdiel medzi statickým a dynamickým poľom?
> Statické má veľkosť pri preklade a uvoľní sa samo. Dynamické dostane pamäť za
> behu z haldy (`new`); v C++ ho uvoľní `delete[]`, v C# garbage collector.

> [!question]- Čo robí garbage collector?
> Automaticky uvoľňuje pamäť objektov na halde, na ktoré už nevedie žiadna
> referencia; programátor v C# nepíše delete.

> [!question]- Aký je rozdiel medzi struct a class v C#?
> struct je hodnotový typ – priradením sa skopírujú hodnoty, nededí sa. class je
> referenčný – priradením sa skopíruje odkaz na ten istý objekt na halde.

> [!question]- Čo je vector v C++?
> Kontajner STL – dynamické pole, ktoré samo rastie: `push_back`, `pop_back`,
> `size`, `at`, `insert`. Zodpovedá `List<T>` v C#.

> [!question]- Aký je rozdiel medzi GUA a LLA?
> GUA (2000::/3) je smerovateľná v internete. LLA (fe80::/10) platí len na
> linke, má ju povinne každé IPv6 rozhranie a router ju používa ako bránu.
