---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T14 – Architektúra počítača a operačné systémy

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T14)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> ARCHITEKTÚRA POČÍTAČA A OPERAČNÉ SYSTÉMY – základné komponenty PC, operačné systémy, blokové schémy rôznych architektúr počítača, druhy pamätí v počítači, aplikačné programy, druhy adries IPv6, objektovo orientované programovanie – trieda, objekt, ...

## Základné komponenty počítača

Osobný počítač tvoria najmä:

- **CPU** — riadiaca jednotka načítava a dekóduje inštrukcie, ALU vykonáva aritmetické a logické operácie, registre držia malé množstvo okamžitých údajov a cache zrýchľuje prístup k často používaným dátam,
- **základná doska** — prepája komponenty, obsahuje čipset, sloty, zbernice, firmware UEFI a konektory,
- **RAM** — pracovná, rýchla a spravidla volatilná pamäť,
- **úložisko** — SSD alebo HDD pre trvalé programy a dáta,
- **GPU** — vykonáva grafické a paralelné výpočty,
- **zdroj (PSU)** — mení sieťové napätie na stabilné jednosmerné napätia,
- vstupno-výstupné zariadenia, sieťový adaptér a chladiaci systém.

## Architektúry a blokové schémy

Vo **von Neumannovej architektúre** sú program aj dáta v spoločnej pamäti a komunikujú s CPU po spoločnej zbernici. Jednoduchá bloková schéma je `CPU ↔ zbernica ↔ pamäť + vstup/výstup`. Výhodou je flexibilita, nevýhodou zdieľaná cesta a takzvané von Neumannovo hrdlo.

V **harvardskej architektúre** sú programová a dátová pamäť oddelené a môžu mať samostatné zbernice. Modifikovaná Harvardova architektúra kombinuje princípy; používa sa v mnohých procesoroch s oddelenými cache pre inštrukcie a dáta. Pri návrhu blokovej schémy treba označiť CPU, pamäť, zbernice, radiče a I/O, nie iba jednotlivé periférie.

## Druhy pamätí

Hierarchia od najrýchlejšej po pomalšiu je približne registre → cache → RAM → SSD/HDD. Registre a cache sú malé a volatilné, RAM po vypnutí stráca obsah. ROM, EEPROM a flash sú nevolatilné; firmware sa uchová aj bez napájania. SSD používa flash bez mechanických častí, HDD magnetické platne a hlavičky. Pri pamäti posudzujeme kapacitu, latenciu, priepustnosť, cenu a volatilitu.

## Operačné systémy a aplikačné programy

Operačný systém spravuje procesy a vlákna, virtuálnu pamäť, súborový systém, ovládače, používateľov, oprávnenia, sieť a bezpečnosť. Poskytuje služby, ktoré aplikácia využíva cez API. Poznáme desktopové, serverové, mobilné, embedded a real-time operačné systémy; rozdiel je v účele a požiadavkách na odozvu.

Aplikačný program rieši konkrétnu úlohu používateľa, napríklad kancelársky editor, prehliadač, databázový klient, CAD alebo vývojové prostredie. Nie je to to isté ako ovládač či jadro operačného systému.

## Druhy adries IPv6

IPv6 používa 128-bitové adresy. **Global unicast** je verejne smerovateľná, **link-local** `fe80::/10` platí iba na lokálnom linku a **unique local** `fc00::/7` je určená pre interné použitie. **Multicast** začína `ff00::/8` a nahrádza broadcast. **Anycast** priraďuje rovnakú adresu viacerým uzlom a smerovanie vyberie najbližší. `::1` je loopback a `::` je neurčená adresa.

## OOP: trieda a objekt

V objektovo orientovanom programovaní je **trieda** predloha so stavom a správaním; **objekt** je konkrétna inštancia. Atribúty uchovávajú stav a metódy definujú správanie. Zapuzdrenie obmedzuje priamy prístup, abstrakcia ukazuje podstatné vlastnosti, dedičnosť zdieľa spoločný základ a polymorfizmus umožňuje rovnaké rozhranie s rôznou implementáciou.

## Bloková schéma a zbernice

```text
          ┌───────────────────────┐
          │          CPU          │
          │ riadiaca jednotka,    │
          │ ALU, registre, cache  │
          └───────────┬───────────┘
                      │  dátová + adresová + riadiaca zbernica
      ┌───────────────┼────────────────┐
┌─────┴─────┐   ┌─────┴─────┐   ┌──────┴──────┐
│  pamäť    │   │  vstup    │   │  výstup     │
│  RAM, ROM │   │ klávesnica│   │ monitor     │
└───────────┘   └───────────┘   └─────────────┘
```

| Zbernica | Smer | Čo prenáša |
| --- | --- | --- |
| **dátová** | obojsmerne | samotné dáta a inštrukcie |
| **adresová** | z CPU | adresu pamäťového miesta alebo zariadenia |
| **riadiaca** | obojsmerne | signály čítaj/zapíš, hodiny, prerušenia |

Šírka adresovej zbernice určuje adresovateľnú pamäť: **32 bitov → 2³² B = 4 GB**,
preto 32-bitové systémy nevyužijú viac než 4 GB RAM.

## Cyklus procesora

1. **Fetch** – načítanie inštrukcie z pamäte na adrese v **programovom čítači (PC)**
2. **Decode** – riadiaca jednotka inštrukciu dekóduje
3. **Execute** – ALU ju vykoná
4. (**Write back**) – výsledok sa zapíše do registra alebo pamäte, PC sa posunie

Výkon zvyšuje frekvencia, počet jadier, veľkosť cache a **pipelining**
(prekrývanie fáz viacerých inštrukcií).

## CISC a RISC

| | CISC | RISC |
| --- | --- | --- |
| inštrukcie | veľa zložitých, rôznej dĺžky | málo jednoduchých, rovnakej dĺžky |
| príklad | x86 (Intel, AMD) | ARM (mobily, Apple M), RISC-V |
| spotreba | vyššia | nižšia |

## Druhy pamätí – prehľad

| Pamäť | Volatilná | Rýchlosť | Použitie |
| --- | --- | --- | --- |
| registre | áno | najvyššia | operandy v CPU |
| cache L1/L2/L3 (SRAM) | áno | veľmi vysoká | kópie často používaných dát |
| RAM (DRAM, DDR4/DDR5) | áno | vysoká | bežiace programy |
| ROM / flash (UEFI) | nie | nízka | firmvér |
| SSD (flash, NVMe) | nie | stredná | trvalé úložisko |
| HDD | nie | nízka | lacná veľká kapacita |

Podrobnosti o moduloch, kanáloch a ECC: [[Pamäť, adaptérové karty a rozširujúce sloty]].

## Operačné systémy – príklady a funkcie

| Typ | Príklady |
| --- | --- |
| desktopové | Windows 11, macOS, Linux (Ubuntu, Fedora) |
| serverové | Windows Server, Linux (Debian, RHEL) |
| mobilné | Android, iOS |
| sieťové / embedded | Cisco IOS, firmvér routerov, RTOS v mikrokontroléroch |

**Spustenie PC:** zapnutie → **POST** (test hardvéru) → **UEFI/BIOS** nájde
zavádzač → **bootloader** (napr. Windows Boot Manager, GRUB) → **jadro OS** →
služby → prihlásenie.

- **Proces** = spustený program s vlastnou pamäťou; **vlákno** = časť procesu,
  vlákna zdieľajú pamäť procesu.
- **Súborové systémy:** NTFS (Windows), FAT32 (max. súbor 4 GB), exFAT
  (USB kľúče), ext4 (Linux), APFS (macOS).
- **Softvér:** systémový (OS, ovládače, utility) vs. aplikačný (kancelária,
  prehliadač, hry).

## Trieda a objekt v C#

```csharp
class Pocitac
{
    public string Nazov;
    public int RamGB;

    public void Vypis()
    {
        Console.WriteLine($"{Nazov}: {RamGB} GB RAM");
    }
}

Pocitac pc1 = new Pocitac();      // objekt (inštancia) triedy
pc1.Nazov = "Učebňa 12";
pc1.RamGB = 16;
pc1.Vypis();                      // Učebňa 12: 16 GB RAM
```

Trieda je **predloha** (ako výkres), objekt je **konkrétny výrobok** podľa nej.
Z jednej triedy môže vzniknúť veľa objektov s rôznymi hodnotami atribútov.

## Doplnené z osnov

### Čipset – severný a južný mostík

**Čipset** je súbor obvodov na základnej doske, ktorý prepája procesor s ostatnými časťami. Klasicky mal dva čipy:

```text
           CPU
            │  FSB (systémová zbernica)
   ┌────────┴────────┐
   │ severný mostík  │── RAM (radič pamäte)
   │ (northbridge)   │── grafika AGP / PCIe x16
   └────────┬────────┘
   ┌────────┴────────┐
   │ južný mostík    │── SATA/PATA disky, USB, zvuk, LAN,
   │ (southbridge)   │── PCI sloty, čip BIOS/UEFI
   └─────────────────┘
```

- **severný mostík** – rýchle časti: radič operačnej pamäte, grafická zbernica, spojenie s CPU,
- **južný mostík** – pomalšie vstupy a výstupy: disky, USB, zvuk, sieť, rozširujúce sloty, firmvér.

**Dnes** sú radič pamäte a linky PCIe pre grafiku **priamo v procesore** – severný mostík sa „presťahoval“ do CPU. Na doske zostáva jeden čip (Intel **PCH** – *Platform Controller Hub*, pri AMD čipset), ktorý plní úlohu južného mostíka a s CPU je spojený zbernicou DMI (Intel) alebo PCIe linkami (AMD).

### Kapacity a obmedzenia pamätí

Približné hodnoty v bežnom súčasnom PC:

| Pamäť | Typická kapacita | Prístup | Obmedzenie |
| --- | --- | --- | --- |
| registre | desiatky registrov po 64 b | 1 takt | veľmi malá kapacita |
| cache L1 | desiatky KB na jadro | jednotky taktov | drahá SRAM |
| cache L2 / L3 | stovky KB – jednotky MB / jednotky – desiatky MB | desiatky taktov | zdieľaná L3 medzi jadrami |
| RAM (DDR4/DDR5) | 8 – 64 GB | desiatky ns | volatilná, DRAM treba obnovovať (refresh) |
| flash UEFI | jednotky – desiatky MB | pomalá | len firmvér |
| SSD (NVMe) | 256 GB – 4 TB | desiatky µs, GB/s | obmedzený počet zápisov do buniek |
| HDD | 1 – 20 TB | jednotky ms (mechanika) | pomalý náhodný prístup, citlivý na otrasy |

Ďalšie obmedzenia: 32-bitový systém adresuje najviac 4 GB, FAT32 neuloží súbor nad 4 GB, rýchlejšia pamäť je menšia a drahšia na bajt.

### Virtuálna pamäť a stránkovanie

**Virtuálna pamäť** dáva každému procesu vlastný súvislý **virtuálny adresný priestor**, ktorý nemusí celý ležať v RAM. Jednotka **MMU** v procesore prekladá virtuálne adresy na fyzické podľa **tabuľky stránok**, ktorú spravuje OS.

- **Stránkovanie** – pamäť sa delí na rovnako veľké **stránky** (typicky 4 KiB), RAM na rovnako veľké **rámce**. Stránka môže byť v ľubovoľnom rámci alebo odložená na disku.
- **Výpadok stránky** (*page fault*) – proces siahne na stránku, ktorá nie je v RAM; OS ju načíta z disku (**pagefile.sys** vo Windows, **swap** v Linuxe). Ak je RAM plná, vyhodí inú stránku, napr. najdlhšie nepoužitú (LRU).
- **Segmentácia** – delenie pamäte na logické úseky rôznej dĺžky (kód, dáta, zásobník); adresa = segment + posun.

Príklad: pri stránke 4 KiB = 2¹² B tvorí posun dolných 12 bitov adresy. Virtuálna adresa `0x3A7F` → stránka `0x3`, posun `0xA7F`. Ak tabuľka stránok hovorí, že stránka 3 je v rámci 8, fyzická adresa je `0x8A7F`.

Výhody: programy môžu byť väčšie ako RAM, procesy sú navzájom izolované. Nevýhoda: disk je o rády pomalší, pri nedostatku RAM systém neustále presúva stránky (*thrashing*) a spomalí sa.

### Architektúra OS – jadro, shell, BIOS

```text
používateľ
   │
aplikácie  (prehliadač, Word, hra)
   │
shell / GUI  (cmd, PowerShell, bash, Prieskumník)
   │  systémové volania
jadro OS  (procesy, pamäť, súbory, ovládače)
   │
firmvér BIOS/UEFI
   │
hardvér
```

- **BIOS/UEFI** – firmvér na doske: otestuje hardvér (POST), ponúkne nastavenia (Setup), nájde zavádzač a odovzdá riadenie OS. Za behu OS ovláda hardvér vlastnými ovládačmi, nie cez BIOS.
- **Jadro** (*kernel*) – beží v privilegovanom režime, plánuje procesy, spravuje pamäť, súbory a zariadenia. Linux má monolitické jadro s modulmi, Windows a macOS hybridné.
- **Systémové volanie** (*system call*) – žiadosť aplikácie z používateľského režimu o službu jadra, napr. otvoriť súbor, vytvoriť proces (Linux `open`, `read`, `fork`; Windows cez WinAPI `CreateFile`).
- **Shell** – rozhranie medzi používateľom a jadrom. **CLI** (cmd, PowerShell, bash) je rýchle, dá sa skriptovať a používať na diaľku; **GUI** je intuitívne, ale náročnejšie na prostriedky.

Získanie informácií o systéme:

| Úloha | cmd (Windows) | PowerShell | Linux |
| --- | --- | --- | --- |
| obsah priečinka | `dir` | `Get-ChildItem` | `ls -l` |
| info o systéme | `systeminfo` | `Get-ComputerInfo` | `uname -a` |
| bežiace procesy | `tasklist` | `Get-Process` | `ps aux`, `top` |
| ukončenie procesu | `taskkill /PID 1234` | `Stop-Process -Id 1234` | `kill 1234` |
| sieťové nastavenia | `ipconfig /all` | `Get-NetIPAddress` | `ip a` |

### Multitasking, multiuser a procesy

- **Jednoúlohový** OS (MS-DOS) vykonáva naraz jeden program. **Viacúlohový** (*multitasking*) strieda procesy na procesore po krátkych časových kvantách, takže sa zdá, že bežia súčasne. **Preemptívny** multitasking (Windows, Linux) procesu procesor odoberie sám, **kooperatívny** (staré Windows 3.x) čaká, kým ho program uvoľní.
- **Multiuser** OS dovolí prácu viacerých používateľov súčasne, každý s vlastným účtom, súbormi a právami (Linux server, Windows Server).
- **Proces** prechádza stavmi:

```text
nový → pripravený ⇄ bežiaci → ukončený
           ↑            ↓
           └─ čakajúci ←┘   (čaká na I/O, napr. čítanie z disku)
```

Bežiaci proces sa vráti do stavu *pripravený*, keď mu uplynie kvantum; do stavu *čakajúci* prejde pri čakaní na I/O. **Plánovač** vyberá z pripravených procesov, napr. FCFS (v poradí príchodu), Round Robin (každý dostane kvantum dookola) alebo podľa priority.

**Uviaznutie** (*deadlock*) nastane, keď procesy navzájom čakajú na prostriedky, ktoré drží ten druhý. Podmienky: vzájomné vylúčenie, drž a čakaj, nemožnosť odobrať prostriedok, kruhové čakanie.

### Bezpečnostné programy a malvér

| Malvér | Ako škodí |
| --- | --- |
| **vírus** | pripojí sa k súboru, šíri sa jeho spustením, poškodí dáta |
| **červ** | šíri sa sieťou sám cez zraniteľnosti |
| **trójsky kôň** | tvári sa ako užitočný program, otvorí útočníkovi prístup |
| **ransomvér** | zašifruje dáta a žiada výkupné |
| **spyware, keylogger** | kradne heslá a osobné údaje |

Škody: strata alebo zašifrovanie dát, únik hesiel, spomalenie PC, zneužitie počítača v botnete.

**Antivírus** hľadá malvér podľa **signatúr** (vzorky známych škodcov – databázu treba stále aktualizovať) a **heuristikou** či analýzou správania (podozrivá činnosť aj neznámeho programu). **Rezidentný štít** kontroluje súbory pri otvorení, **skenovanie na požiadanie** prejde disk; nález sa presunie do **karantény**. Príklad: Microsoft Defender.

Ďalšie bezpečnostné programy a opatrenia: firewall, aktualizácie OS, zálohovanie, správca hesiel. **Autentifikácia** overí, kto si (heslo, MFA), **autorizácia** určí, čo smieš (práva k súborom, bežný účet namiesto administrátora).

### Virtualizácia a kontajnery

- **Hypervízor** spúšťa virtuálne stroje (VM), každý s vlastným OS. **Typ 1** beží priamo na hardvéri (VMware ESXi, Hyper-V, KVM), **typ 2** ako aplikácia v hostiteľskom OS (VirtualBox, VMware Workstation).
- **Kontajner** (Docker) nemá vlastné jadro – zdieľa jadro hostiteľa a izoluje len procesy, súbory a sieť aplikácie. Je menší a štartuje za sekundy, ale nespustí iný OS, než aký má hostiteľ (linuxový kontajner potrebuje linuxové jadro).
- Konsolidácia mnohých serverov do VM na jednom fyzickom stroji šetrí energiu dátových centier.

### Štruktúra GUA a vytvorenie LLA

**GUA** (*global unicast*, `2000::/3`) má tri časti:

```text
2001:0db8:acad    0001         0000:0000:0000:0010
globálny prefix   subnet ID    interface ID
(48 b, od ISP)    (16 b)       (64 b)
```

Zápis sa skracuje: vynechajú sa úvodné nuly v každom hextete a **jedna** súvislá skupina nulových hextetov sa nahradí `::`. Teda `2001:0db8:acad:0001:0000:0000:0000:0010` = `2001:db8:acad:1::10/64`.

**LLA** (`fe80::/10`) má každé IPv6 rozhranie, platí len na linke, router ju neposiela ďalej. Používa sa pre Neighbor Discovery a ako predvolená brána hostiteľov.

| | GUA | LLA |
| --- | --- | --- |
| platnosť | celý internet | len lokálna linka |
| povinná | nie | áno, na každom IPv6 rozhraní |
| dynamicky | SLAAC alebo DHCPv6 | zariadenie si ju vytvorí samo |

Dynamicky si hostiteľ vytvorí interface ID **náhodne** alebo metódou **EUI-64**: MAC sa rozdelí na polovice, do stredu sa vloží `FFFE` a invertuje sa 7. bit. MAC `00:1A:2B:3C:4D:5E` → `021A:2BFF:FE3C:4D5E` → LLA `fe80::21a:2bff:fe3c:4d5e`.

Statická konfigurácia na routeri:

```text
ipv6 unicast-routing
interface GigabitEthernet0/0
 ipv6 address 2001:db8:acad:1::1/64
 ipv6 address fe80::1 link-local
 no shutdown
```

Na PC sa zadá adresa, prefix `/64` a brána (spravidla LLA routera `fe80::1`). Overenie: `show ipv6 interface brief`, na PC `ipconfig`.

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ Vymenovať časti počítača von Neumannovho typu a ich funkcie — *Základné komponenty počítača* · PC architektúra, 2. r.
- ✅ Porovnať von Neumannovu a harvardskú architektúru a čítať blokové schémy, vysvetliť zbernice — *Architektúry a blokové schémy*, *Bloková schéma a zbernice* · PC architektúra, 2. r.
- ➕ Definovať úlohu severného a južného mostíka — *Čipset – severný a južný mostík* · PC architektúra, 2. r.
- ✅ Objasniť cyklus fetch-decode-execute, pipeline a paralelizmus — *Cyklus procesora* · PC architektúra, 2. r.
- ✅ Porovnať CISC a RISC (ARM vs. x86) — *CISC a RISC* · PC architektúra, 2. r.
- ✅ Popísať hierarchiu pamätí (registre, cache, RAM, ROM) — *Druhy pamätí – prehľad* · PC architektúra, 2. r.
- ➕ Popísať približné kapacity pamätí a obmedzenia ich použitia — *Kapacity a obmedzenia pamätí* · PC architektúra, 2. r.
- ➕ Vysvetliť virtuálnu pamäť, stránkovanie a segmentáciu — *Virtuálna pamäť a stránkovanie* · Odborná prax (OSY), 4. r.
- ✅ Vysvetliť funkcie OS a porovnať súborové systémy FAT, NTFS, ext — *Operačné systémy – príklady a funkcie* · Odborná prax (OSY), 4. r.
- ➕ Popísať architektúru OS (jadro, shell, systémové volania), postavenie BIOS a získať informácie o systéme v príkazovom riadku — *Architektúra OS – jadro, shell, BIOS* · Odborná prax (OSY), 4. r.
- ➕ Popísať multitasking, multiuser, proces a jeho životný cyklus — *Multitasking, multiuser a procesy* · PC architektúra, 2. r.
- ✅ Vymenovať druhy aplikačných programov — *Operačné systémy a aplikačné programy* · PC architektúra, 2. r.
- ➕ Definovať bezpečnostné programy, vysvetliť škody vírusov a princíp antivírusu — *Bezpečnostné programy a malvér* · PC architektúra, 2. r.
- ➕ Charakterizovať virtualizáciu, hypervízor a kontajnery — *Virtualizácia a kontajnery* · Odborná prax (OSY), 4. r.
- ✅ Definovať IPv6 unicast, anycast a multicast — *Druhy adries IPv6* · Sieťové technológie, 2. r.
- ➕ Konfigurovať GUA, porovnať GUA a LLA a vysvetliť ich dynamické adresovanie — *Štruktúra GUA a vytvorenie LLA* · Sieťové technológie, 2. r.
- ✅ Charakterizovať OOP, deklarovať triedu a vytvoriť objekt — *Trieda a objekt v C#* · Programovanie, 3. r.

## Krátka ústna odpoveď

PC sa skladá z CPU, základnej dosky, RAM, úložiska, zdroja, GPU, sieťového a I/O hardvéru. Von Neumannova architektúra zdieľa pamäť programu a dát, Harvardova ich oddeľuje; pamäťová hierarchia ide od registrov cez cache a RAM po SSD/HDD. OS spravuje procesy, pamäť, súbory, ovládače a bezpečnosť, aplikácie využívajú jeho služby. IPv6 pozná global unicast, link-local, unique local, multicast a anycast. OOP používa triedy, objekty, atribúty a metódy.

## Súvisiace poznámky

- Hardvér: [[Elektrická bezpečnosť a hardvér PC]] · [[Pamäť, adaptérové karty a rozširujúce sloty]] · [[Pamäte]] · [[Základná doska]]
- CCNA2: [[M08 – SLAAC and DHCPv6]] — rozcestník [[CCNA2 – SRWE]]

## Kontrolné otázky

> [!question]- Z akých komponentov sa skladá PC?
> CPU, základná doska (čipset, UEFI, sloty), RAM, úložisko SSD/HDD, zdroj, GPU,
> sieťová karta, chladenie, vstupno-výstupné zariadenia.

> [!question]- Porovnaj von Neumannovu a harvardskú architektúru.
> Von Neumann: spoločná pamäť a zbernica pre program aj dáta, flexibilná, ale
> úzke hrdlo. Harvard: oddelená pamäť programu a dát, súčasný prístup,
> mikrokontroléry a cache L1.

> [!question]- Aké zbernice poznáš a čo prenášajú?
> Dátová (dáta), adresová (adresy, z CPU), riadiaca (riadiace signály).

> [!question]- Opíš cyklus vykonania inštrukcie.
> Fetch (načítanie podľa programového čítača), decode (dekódovanie), execute
> (vykonanie v ALU), zápis výsledku.

> [!question]- Zoraď pamäte podľa rýchlosti.
> Registre → cache → RAM → SSD → HDD. Rýchlejšie sú menšie a drahšie.

> [!question]- Aké funkcie má operačný systém?
> Správa procesov, pamäte, súborov, zariadení (ovládače), používateľov a
> oprávnení, siete a bezpečnosti; poskytuje rozhranie (GUI/CLI, API).

> [!question]- Aký je rozdiel medzi triedou a objektom?
> Trieda je predloha (atribúty a metódy), objekt je konkrétna inštancia
> vytvorená cez `new`.

> [!question]- Aké typy IPv6 adries poznáš?
> Global unicast, link-local `fe80::/10`, unique local `fc00::/7`, multicast
> `ff00::/8`, anycast, loopback `::1`.

> [!question]- Akú úlohu mal severný a južný mostík a ako je to dnes?
> Severný: radič RAM a grafika (rýchle časti), južný: disky, USB, zvuk, sieť,
> sloty. Dnes je radič pamäte a PCIe pre grafiku v CPU, na doske zostal jeden
> čip (PCH).

> [!question]- Aké približné kapacity majú jednotlivé pamäte?
> Cache L1 desiatky KB, L3 jednotky až desiatky MB, RAM 8–64 GB, SSD stovky GB
> až jednotky TB, HDD jednotky až desiatky TB.

> [!question]- Čo je virtuálna pamäť a stránkovanie?
> Každý proces má vlastný virtuálny adresný priestor, MMU ho prekladá na
> fyzické adresy. Pamäť je rozdelená na stránky (4 KiB); chýbajúcu stránku
> (page fault) OS načíta z disku (pagefile, swap).

> [!question]- Čo je jadro, shell a systémové volanie?
> Jadro je privilegovaná časť OS (procesy, pamäť, ovládače). Shell je rozhranie
> pre používateľa (CLI alebo GUI). Systémové volanie je žiadosť aplikácie o
> službu jadra.

> [!question]- Kde je BIOS/UEFI v štruktúre používateľ – OS – hardvér?
> Medzi hardvérom a OS: otestuje HW (POST), nájde zavádzač a odovzdá riadenie
> jadru OS.

> [!question]- Aký je rozdiel medzi jednoúlohovým, viacúlohovým a multiuser OS?
> Jednoúlohový spúšťa naraz jeden program, viacúlohový strieda procesy po
> kvantách, multiuser dovolí naraz viac používateľov s vlastnými právami.

> [!question]- Akými stavmi prechádza proces?
> Nový, pripravený, bežiaci, čakajúci (na I/O), ukončený.

> [!question]- Ako funguje antivírus?
> Porovnáva súbory so signatúrami známeho malvéru (treba aktualizácie) a
> heuristikou sleduje podozrivé správanie; rezidentný štít kontroluje pri
> otvorení, nález ide do karantény.

> [!question]- Aký je rozdiel medzi virtuálnym strojom a kontajnerom?
> VM má vlastný OS a beží na hypervízore. Kontajner zdieľa jadro hostiteľa a
> izoluje len aplikáciu – je menší a štartuje rýchlejšie.

> [!question]- Z čoho sa skladá GUA a čím sa líši od LLA?
> Globálny smerovací prefix (/48), subnet ID (16 b), interface ID (64 b). GUA je
> smerovateľná v internete, LLA `fe80::/10` platí len na linke a má ju každé
> IPv6 rozhranie.

> [!question]- Ako vznikne interface ID metódou EUI-64?
> MAC sa rozdelí na polovice, vloží sa `FFFE` a invertuje sa 7. bit, napr.
> `00:1A:2B:3C:4D:5E` → `021A:2BFF:FE3C:4D5E`.
