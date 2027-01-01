---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T23 – Súbory – zápis a čítanie

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T23)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> SÚBORY - ZÁPIS A ČÍTANIE - typy súborov, serializácia a deserializácia objektov

## Typy súborov

Súbor je pomenovaná postupnosť dát uložená v súborovom systéme. **Textový súbor** obsahuje znaky v určitom kódovaní, napríklad UTF-8; človek ho môže čítať a upravovať. **Binárny súbor** obsahuje bajty v štruktúre určenej programom, napríklad obrázok, zvuk alebo kompilovaný program. Ďalšie členenie je podľa formátu: CSV tabuľka, JSON/XML štruktúrované údaje, log, konfigurácia, archív alebo databázový súbor.

Formát určuje, ako sa bajty interpretujú. Pri prenose treba riešiť kódovanie, endianitu, verziu formátu a prípadnú kontrolu integrity. Prípona je iba pomôcka, nie dôkaz skutočného obsahu.

## Zápis a čítanie

Bezpečný pracovný postup je:

1. overiť cestu a oprávnenie,
2. otvoriť súbor v správnom režime,
3. čítať po riadkoch, blokoch alebo celej dĺžke,
4. validovať a spracovať obsah,
5. zápis dokončiť a zdroj korektne zavrieť.

Pri zápise rozlišujeme vytvorenie alebo prepísanie (`create/overwrite`) a pripojenie na koniec (`append`). Pri dôležitom súbore je bezpečnejšie zapísať do dočasného názvu v rovnakom súborovom systéme, overiť a potom vykonať atomické premenovanie; tým sa obmedzí poškodenie pri výpadku. Cesty treba skladať pomocou knižnice, nie nekontrolovaným spájaním vstupu používateľa.

Program musí ošetriť neexistujúci súbor, nedostatok oprávnení, plný disk, zámok iným procesom, nesprávne kódovanie a chybný formát. `using`/automatické spravovanie zdrojov alebo `try/finally` zabezpečí zatvorenie aj pri výnimke. Pri veľkých súboroch je vhodné streamovanie, aby sa celý obsah nemusel načítať do pamäte.

## Serializácia objektov

**Serializácia** prevádza objekt v pamäti na reprezentáciu vhodnú na uloženie alebo prenos. Ukladajú sa hodnoty a podľa formátu aj názvy vlastností a typové informácie. JSON je čitateľný a vhodný na výmenu, XML podporuje značky a schémy, binárny formát býva menší alebo rýchlejší, ale závisí od implementácie.

Príklad JSON reprezentácie objektu:

```json
{"meno":"Eva","vek":18,"aktivny":true}
```

**Deserializácia** načíta reprezentáciu, overí jej štruktúru a vytvorí objekt. Treba kontrolovať povinné polia, rozsah, verziu a typy; neznáme polia možno ignorovať alebo odmietnuť podľa politiky. Deserializácia nedôveryhodného vstupu sa nesmie používať na spustenie ľubovoľného kódu. Nebezpečné univerzálne binárne deserializéry sú rizikové; bezpečnejší je obmedzený dátový formát s validáciou.

## Textový súbor v C#

```csharp
using System.IO;

string cesta = Path.Combine("data", "zariadenia.txt");

// zápis – prepíše súbor (append: true pripája na koniec)
using (StreamWriter sw = new StreamWriter(cesta, append: false))
{
    sw.WriteLine("R1;192.168.10.1");
    sw.WriteLine("SW1;192.168.10.2");
}   // using súbor zavrie aj pri výnimke

// čítanie po riadkoch
using (StreamReader sr = new StreamReader(cesta))
{
    string riadok;
    while ((riadok = sr.ReadLine()) != null)
    {
        string[] casti = riadok.Split(';');
        Console.WriteLine($"{casti[0]} má IP {casti[1]}");
    }
}

// skrátené statické metódy triedy File
File.WriteAllText(cesta, "obsah");
File.AppendAllText(cesta, "ďalší riadok\n");
string[] riadky = File.ReadAllLines(cesta);
bool existuje = File.Exists(cesta);
```

## Ošetrenie chýb

```csharp
try
{
    string text = File.ReadAllText("konfig.txt");
}
catch (FileNotFoundException)        { Console.WriteLine("Súbor neexistuje."); }
catch (UnauthorizedAccessException)  { Console.WriteLine("Nemáš oprávnenie."); }
catch (IOException ex)               { Console.WriteLine("Chyba: " + ex.Message); }
```

## Binárny súbor

```csharp
using (var bw = new BinaryWriter(File.Open("data.bin", FileMode.Create)))
{
    bw.Write(42);          // int – 4 bajty
    bw.Write(3.14);        // double – 8 bajtov
    bw.Write("R1");        // reťazec s dĺžkou
}
using (var br = new BinaryReader(File.Open("data.bin", FileMode.Open)))
{
    int a = br.ReadInt32();
    double b = br.ReadDouble();
    string c = br.ReadString();   // čítať treba v rovnakom poradí ako zápis
}
```

| Režim `FileMode` | Význam |
| --- | --- |
| `Create` | vytvorí nový, existujúci prepíše |
| `CreateNew` | vytvorí nový, ak existuje → výnimka |
| `Open` | otvorí existujúci, ak neexistuje → výnimka |
| `OpenOrCreate` | otvorí alebo vytvorí |
| `Append` | otvorí a zapisuje na koniec |

## Serializácia do JSON a XML v C#

```csharp
using System.Text.Json;

public class Zariadenie
{
    public string Meno { get; set; }
    public string Ip { get; set; }
    public int Porty { get; set; }
}

var r = new Zariadenie { Meno = "R1", Ip = "192.168.10.1", Porty = 4 };

// serializácia: objekt → text
string json = JsonSerializer.Serialize(r);
// {"Meno":"R1","Ip":"192.168.10.1","Porty":4}
File.WriteAllText("r1.json", json);

// deserializácia: text → objekt
Zariadenie nacitany = JsonSerializer.Deserialize<Zariadenie>(
    File.ReadAllText("r1.json"));
```

XML: `new XmlSerializer(typeof(Zariadenie))` a metódy `Serialize(stream, objekt)`
/ `Deserialize(stream)`. Trieda musí byť `public` a mať konštruktor bez parametrov.

| Formát | Čitateľný | Veľkosť | Použitie |
| --- | --- | --- | --- |
| JSON | áno | malá | web API, konfigurácie |
| XML | áno | väčšia (značky) | staršie systémy, dokumenty, schémy |
| CSV | áno | najmenšia pre tabuľky | export do Excelu |
| binárny | nie | najmenšia | rýchle ukladanie, hry |

## Doplnené z osnov

### Súbory v C++ – fstream a vyprázdnenie prúdu

V C++ sa súbor prepojí s programom cez objekty prúdov z `<fstream>`: `ofstream` (výstup do súboru), `ifstream` (vstup zo súboru), `fstream` (oboje).

```cpp
#include <fstream>
#include <iostream>
#include <string>
using namespace std;

int main()
{
    ofstream out("body.txt");           // otvorenie na výstup (prepíše); ios::app = pripájanie
    if (!out) { cout << "Subor sa neotvoril"; return 1; }
    out << "Jana 45" << endl << "Peter 38" << endl;
    out.close();

    ifstream in("body.txt");            // otvorenie na vstup
    string meno; int body;
    while (in >> meno >> body)          // čítaj, kým sa darí (na konci súboru je false)
        cout << meno << ": " << body << endl;
    in.close();
    return 0;
}
```

- Režimy: `ios::out`, `ios::in`, `ios::app` (pripájanie), `ios::binary`; celý riadok číta `getline(in, riadok)`.
- Binárny zápis a čítanie: `out.write(reinterpret_cast<char*>(&x), sizeof(x));` a `in.read(reinterpret_cast<char*>(&x), sizeof(x));` so súborom otvoreným s `ios::binary`.

**Vyprázdnenie výstupného prúdu.** Zapisované údaje idú najprv do vyrovnávacej pamäte (buffra) a na disk sa dostanú, až keď sa buffer zaplní, pri `flush`, pri `endl` (nový riadok + vyprázdnenie) alebo pri zatvorení súboru. V C++ `out.flush();`, v C# `sw.Flush();` – blok `using` alebo `Close()` vyprázdni prúd automaticky. Bez toho môžu pri páde programu posledné údaje chýbať.

**Vyčistenie vstupného prúdu.** Po chybnom vstupe ostane `cin` v chybovom stave a zlé znaky v prúde: `cin.clear();` zruší chybový stav a `cin.ignore(1000, '\n');` zahodí zvyšok riadku.

### Prenos údajov súbor ↔ pole ↔ kolekcia

```csharp
// súbor → pole (počet riadkov poznám až po načítaní)
string[] riadky = File.ReadAllLines("cisla.txt");
int[] cisla = new int[riadky.Length];
for (int i = 0; i < riadky.Length; i++)
    cisla[i] = int.Parse(riadky[i]);

// pole → kolekcia → spracovanie
List<int> zoznam = new List<int>(cisla);
zoznam.RemoveAll(x => x < 0);           // odstráni záporné
zoznam.Sort();

// kolekcia → súbor
File.WriteAllLines("zoradene.txt", zoznam.ConvertAll(x => x.ToString()));

// riadky CSV → zoznam objektov (trieda Zariadenie z ukážky vyššie)
var zariadenia = new List<Zariadenie>();
foreach (string r in File.ReadLines("zariadenia.csv"))
{
    string[] c = r.Split(';');
    zariadenia.Add(new Zariadenie { Meno = c[0], Ip = c[1], Porty = int.Parse(c[2]) });
}
```

Pole sa hodí, keď poznám počet údajov vopred; keď nie, číta sa do `List<T>` a pole sa dá získať `zoznam.ToArray()`. V C++ (2. ročník) to isté robí cyklus `while (in >> x) v.push_back(x);` do `vector`.

### Súbory a priečinky na úrovni OS

```csharp
Directory.CreateDirectory("zalohy");                    // vytvorí aj vnorené priečinky
bool je = Directory.Exists("zalohy");
string[] txt = Directory.GetFiles("data", "*.txt");      // súbory podľa masky
string[] podpriecinky = Directory.GetDirectories("data");
File.Copy("data/a.txt", "zalohy/a.txt", overwrite: true);
File.Move("data/b.txt", "data/archiv_b.txt");           // presun alebo premenovanie
File.Delete("data/stary.txt");
Directory.Delete("tmp", recursive: true);               // aj s obsahom

var info = new FileInfo("data/a.txt");
Console.WriteLine($"{info.Name} {info.Length} B {info.LastWriteTime}");
Path.GetExtension("a.txt");                  // ".txt"
Path.GetFileNameWithoutExtension("a.txt");   // "a"
```

Relatívna cesta sa počíta od pracovného priečinka programu, absolútna začína koreňom (`C:\…`, `/…`). Operáciu môžu zakázať prístupové práva súborového systému (NTFS, práva rwx v Linuxe) → `UnauthorizedAccessException`.

### Databáza ako úložisko

Databáza ukladá štruktúrované údaje do tabuliek a program s ňou komunikuje cez SQL a knižnicu (ADO.NET). Oproti súboru zvláda súbežný prístup viacerých používateľov, transakcie, rýchle vyhľadávanie dopytmi a kontrolu integrity.

```csharp
using Microsoft.Data.Sqlite;               // NuGet balík Microsoft.Data.Sqlite

using var conn = new SqliteConnection("Data Source=siet.db");
conn.Open();

var cmd = conn.CreateCommand();
cmd.CommandText = "CREATE TABLE IF NOT EXISTS zariadenie (meno TEXT, ip TEXT)";
cmd.ExecuteNonQuery();

cmd.CommandText = "INSERT INTO zariadenie VALUES ($meno, $ip)";
cmd.Parameters.AddWithValue("$meno", "R1");
cmd.Parameters.AddWithValue("$ip", "192.168.10.1");
cmd.ExecuteNonQuery();                       // zápis

cmd.Parameters.Clear();
cmd.CommandText = "SELECT meno, ip FROM zariadenie";
using var reader = cmd.ExecuteReader();      // čítanie
while (reader.Read())
    Console.WriteLine($"{reader.GetString(0)} – {reader.GetString(1)}");
```

- `ExecuteNonQuery` – INSERT, UPDATE, DELETE (vráti počet zmenených riadkov), `ExecuteReader` – SELECT, `ExecuteScalar` – jedna hodnota (napr. `COUNT(*)`).
- Hodnoty sa odovzdávajú **parametrami**, nie spájaním reťazcov – ochrana proti SQL injection.
- Pre MS SQL Server je postup rovnaký s triedami `SqlConnection` a `SqlCommand`.

### Súborová aplikácia s GUI

```csharp
private void btnOtvor_Click(object sender, EventArgs e)
{
    using var dlg = new OpenFileDialog { Filter = "Textové súbory|*.txt|Všetky súbory|*.*" };
    if (dlg.ShowDialog() == DialogResult.OK)
    {
        try { txtObsah.Text = File.ReadAllText(dlg.FileName); }
        catch (IOException ex) { MessageBox.Show(ex.Message, "Chyba"); }
    }
}

private void btnUloz_Click(object sender, EventArgs e)
{
    using var dlg = new SaveFileDialog { Filter = "Textové súbory|*.txt", DefaultExt = "txt" };
    if (dlg.ShowDialog() == DialogResult.OK)
        File.WriteAllText(dlg.FileName, txtObsah.Text);
}
```

`txtObsah` má `Multiline = true`. Riadky súboru sa dajú zobraziť v zozname `lstRiadky.Items.AddRange(File.ReadAllLines(cesta));`, zoznam objektov v tabuľke `dgv.DataSource = zariadenia;`. Priečinok vyberie `FolderBrowserDialog`.

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ Rozlišovať binárne a znakové (textové) súbory — *Typy súborov* · Programovanie, 2. r.
- ➕ Prepojiť súbor s programom v C++, otvoriť ho na vstup a výstup, čítať, zapisovať a zatvoriť — *Súbory v C++ – fstream a vyprázdnenie prúdu* · Programovanie, 1.–2. r.
- ➕ Čítať a vyprázdniť I/O prúd — *Súbory v C++ – fstream a vyprázdnenie prúdu* · Programovanie, 2.–3. r.
- ✅ Zapisovať a čítať znakové súbory objektovým prístupom — *Textový súbor v C#* · Programovanie, 3. r.
- ✅ Zapisovať a čítať binárne súbory — *Binárny súbor* · Programovanie, 3. r.
- ➕ Presúvať údaje medzi súbormi, poľami a kolekciami — *Prenos údajov súbor ↔ pole ↔ kolekcia* · Programovanie, 2. a 4. r.
- ✅ Konvertovať objekt na prúd bajtov a prúd bajtov na objekt (serializácia, deserializácia) — *Serializácia objektov*, *Serializácia do JSON a XML v C#* · Programovanie, 4. r.
- ✅ Zapisovať a čítať súbory rôznych formátov (CSV, JSON, XML) — *Serializácia do JSON a XML v C#* · Programovanie, 4. r.
- ➕ Manipulovať so súbormi a priečinkami na úrovni operačného systému — *Súbory a priečinky na úrovni OS* · Programovanie, 4. r.; Odborná prax [OSY], 4. r.
- ➕ Zapisovať a čítať údaje z databázy — *Databáza ako úložisko* · Programovanie, 4. r.
- ➕ Vytvoriť grafické rozhranie na prácu so súbormi — *Súborová aplikácia s GUI* · Programovanie, 4. r.
- ✅ Správne používať výnimky pri práci so súbormi — *Ošetrenie chýb* · Programovanie, 4. r.

## Krátka ústna odpoveď

Súbor je pomenovaná postupnosť dát; môže byť textový alebo binárny, prípadne JSON, XML, CSV či iný štruktúrovaný formát. Pri čítaní a zápise ho otvorím v správnom režime, spracujem, korektne zavriem a ošetrím neexistenciu, práva, plný disk a chybný formát. Serializácia uloží objekt do JSON/XML alebo binárnej reprezentácie a deserializácia ho obnoví; nedôveryhodný vstup vždy validujem a nepoužívam nebezpečnú binárnu deserializáciu.

## Kontrolné otázky

> [!question]- Aký je rozdiel medzi textovým a binárnym súborom?
> Textový obsahuje znaky v kódovaní (UTF-8), dá sa čítať v editore. Binárny
> obsahuje bajty v štruktúre programu (obrázky, exe), je menší a rýchlejší.

> [!question]- Ako zapíšeš a prečítaš textový súbor v C#?
> Zápis `StreamWriter` + `WriteLine` alebo `File.WriteAllText`. Čítanie
> `StreamReader` + `ReadLine` v cykle alebo `File.ReadAllLines`. Všetko v `using`.

> [!question]- Prečo sa používa blok using?
> Automaticky zavrie súbor (uvoľní zdroj) aj pri výnimke.

> [!question]- Aké chyby môžu nastať pri práci so súborom?
> Súbor neexistuje, chýba oprávnenie, plný disk, súbor je zamknutý iným
> procesom, zlé kódovanie alebo formát.

> [!question]- Aký je rozdiel medzi prepísaním a pripojením (append)?
> Prepísanie zmaže pôvodný obsah, append zapisuje na koniec existujúceho súboru.

> [!question]- Čo je serializácia a deserializácia?
> Serializácia – prevod objektu na reťazec bajtov/textu (JSON, XML) na
> uloženie alebo prenos. Deserializácia – opačný prevod späť na objekt.

> [!question]- Aké formáty serializácie poznáš?
> JSON, XML, CSV, binárny.

> [!question]- Prečo je deserializácia nedôveryhodných dát nebezpečná?
> Útočník môže podvrhnúť dáta, ktoré vytvoria nečakané objekty alebo spustia
> kód. Treba používať bezpečné formáty (JSON) a údaje validovať.

> [!question]- Ako zapíšeš a prečítaš súbor v C++?
> `ofstream out("a.txt"); out << x; out.close();` a
> `ifstream in("a.txt"); while (in >> x) { … } in.close();` (knižnica
> `<fstream>`), pred prácou overím `if (!out)`.

> [!question]- Čo znamená vyprázdniť výstupný prúd?
> Zapísať obsah vyrovnávacej pamäte (buffra) na disk: `flush()`, `endl` alebo
> zatvorenie súboru (v C# `Flush()`, `using`). Inak môžu pri páde chýbať údaje.

> [!question]- Ako prenesieš čísla zo súboru do poľa a do kolekcie?
> `File.ReadAllLines` → pole reťazcov, v cykle `int.Parse` do poľa `int[]`;
> `new List<int>(pole)` vytvorí kolekciu, `File.WriteAllLines` ju zapíše späť.

> [!question]- Ktoré triedy používaš na prácu so súbormi a priečinkami v OS?
> `Directory` (CreateDirectory, GetFiles, Exists, Delete), `File` (Copy, Move,
> Delete, Exists), `FileInfo` (Name, Length) a `Path` (Combine, GetExtension).

> [!question]- Ako zapíšeš a prečítaš údaje z databázy v C#?
> Otvorím spojenie (`SqliteConnection`/`SqlConnection`), príkaz s parametrami
> vykonám `ExecuteNonQuery` (INSERT) a čítam `ExecuteReader` s cyklom
> `while (reader.Read())`.

> [!question]- Ako vyberie používateľ súbor v GUI aplikácii?
> Dialógom `OpenFileDialog`/`SaveFileDialog`: nastavím `Filter`, ak
> `ShowDialog()` vráti `DialogResult.OK`, súbor je v `FileName`.
