---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T02 – Digitalizácia signálu a spracovanie informácií

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T02)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> DIGITALIZÁCIA SIGNÁLU A SPRACOVANIE INFORMÁCIÍ – porovnanie rôznych druhov signálov, časovače

## Úvod: signál a digitalizácia

Signál je fyzikálna veličina, ktorá nesie informáciu, napríklad napätie, prúd, zvukový tlak alebo intenzita svetla. Pri digitalizácii sa spojitý priebeh zmení na postupnosť čísel vhodnú na spracovanie procesorom. Základné kroky sú vzorkovanie v čase, kvantovanie amplitúdy a binárne kódovanie.

## Porovnanie druhov signálov

- **Analógový signál** je spojitý v čase aj v amplitúde. Môže nadobúdať nekonečne veľa hodnôt a jeho rušenie sa so signálom často sčíta.
- **Digitálny signál** používa diskrétne časové vzorky a konečný počet úrovní. Pri prenose možno úrovne obnoviť, preto je odolnejší voči postupnému šumu, ale vyžaduje prevodníky a vhodnú vzorkovaciu frekvenciu.
- **Periodický signál** sa opakuje s periódou `T`, pričom frekvencia je `f = 1/T`; neperiodický signál túto pravidelnosť nemá.
- **Spojitý a diskrétny čas** opisuje, či je hodnota definovaná v každom okamihu alebo iba v okamihoch vzorkovania. Digitálny systém je zvyčajne diskrétny v čase i amplitúde.
- Signál môže byť jednosmerný alebo striedavý, základný (*baseband*) alebo modulovaný na nosnú frekvenciu.

Pri digitalizácii musí byť vzorkovacia frekvencia podľa Nyquistovho pravidla aspoň dvojnásobkom najvyššej prenášanej frekvencie:

`fₛ ≥ 2·fmax`.

Pred vzorkovač sa preto dáva antialiasingový dolnopriepustný filter. Kvantovanie rozdelí rozsah na `L = 2ⁿ` úrovní pri `n` bitoch. Väčší počet bitov zmenšuje kvantizačný krok a chybu, ale zväčšuje objem dát. Pri jednom kanáli bez kompresie je približná bitová rýchlosť `Rb = fₛ · n`.

## Časovače

Časovač je obvod alebo programový prvok, ktorý odmeriava čas od hodinového signálu, vyvolá udalosť po uplynutí intervalu alebo vytvára periodický priebeh. **Čítač** zvyšuje alebo znižuje hodnotu podľa impulzov, kým časovač zvyčajne počíta impulzy interných hodín.

Typické hardvérové funkcie časovača v mikrokontroléri sú:

1. nastavenie zdroja hodín a deličky (*prescaler*),
2. načítanie počiatočnej hodnoty alebo nastavenie porovnávacieho registra,
3. počítanie do pretečenia alebo zhody,
4. vyvolanie prerušenia, jednorazovej udalosti alebo zmeny výstupu,
5. opätovné nastavenie pri periodickej činnosti.

Ak je frekvencia časovača `fclk` a delička `p`, interval jedného tiknutia je `p/fclk`. Pri počte `N` tikov je približný interval `t = N·p/fclk`. Časovač môže vytvoriť aj PWM: pomer času v logickej jednotke k perióde je strieda (*duty cycle*). PWM sa používa napríklad na reguláciu jasu LED alebo rýchlosti motora.

Softvérové `delay` iba zablokuje program a počas čakania často nevykonáva inú prácu. Prerušením riadený časovač umožní súbežne obsluhovať vstupy a komunikáciu. Pri návrhu treba riešiť pretečenie čítača, presnosť oscilátora a súťaž o spoločné premenné.

### Jednoduchý príklad

```text
nastav časovač na 1 ms
pri prerušení:
    zvýš systémový_čas
    ak systémový_čas mod 1000 = 0:
        nastav príznak_každú_sekundu
```

## Parametre a tvary signálov

| Parameter | Význam | Jednotka |
| --- | --- | --- |
| amplitúda | najväčšia odchýlka od strednej hodnoty | V |
| perióda `T` | čas jedného opakovania | s |
| frekvencia `f = 1/T` | počet periód za sekundu | Hz |
| fáza | posun priebehu v čase | ° alebo rad |
| strieda (*duty cycle*) | podiel času v log. 1 k perióde | % |

Základné tvary: **sínusový** (sieťové napätie 230 V, 50 Hz), **obdĺžnikový**
(hodinový signál, PWM), **trojuholníkový** a **pílový** (časová základňa
osciloskopu). Pri sieťovom napätí je `230 V` efektívna hodnota; amplitúda je
`230 · √2 ≈ 325 V`.

## A/D a D/A prevodníky

**A/D prevodník (ADC)** mení napätie na číslo, **D/A prevodník (DAC)** číslo
späť na napätie.

| Typ ADC | Princíp | Vlastnosti |
| --- | --- | --- |
| paralelný (*flash*) | `2ⁿ − 1` komparátorov naraz | najrýchlejší, drahý, málo bitov |
| postupná aproximácia (SAR) | porovnáva bit po bite od najvyššieho | stredná rýchlosť, mikrokontroléry |
| sigma-delta | rýchle 1-bitové vzorkovanie a filtrácia | vysoká presnosť, audio |

DAC sa často robí ako **rezistorová sieť R-2R**.

**Kvantizačný krok** (rozlíšenie): `Q = U_rozsah / 2ⁿ`.
Pre 10-bitový ADC a rozsah 5 V: `Q = 5 / 1024 ≈ 4,88 mV`. Hodnota ADC 512
zodpovedá približne `512 · 4,88 mV ≈ 2,5 V`. Každý ďalší bit zlepší odstup
signálu od kvantizačného šumu asi o **6 dB**.

## Výpočet objemu dát

Audio CD: `fₛ = 44,1 kHz`, `n = 16 bitov`, 2 kanály (stereo).

- bitová rýchlosť: `44 100 · 16 · 2 = 1 411 200 b/s ≈ 1,41 Mb/s`
- jedna minúta: `1 411 200 · 60 / 8 ≈ 10,6 MB`

Preto sa používa **kompresia**: bezstratová (FLAC, ZIP, PNG) dáta presne
obnoví, stratová (MP3, JPEG, H.264) odstráni časť informácie, ktorú človek
nevníma.

## Výpočet časovača

Mikrokontrolér s `fclk = 16 MHz` a deličkou `p = 64`:

- frekvencia tikov `16 000 000 / 64 = 250 000 Hz`, jeden tik trvá `4 µs`
- na interval `1 ms` treba `N = 0,001 · 250 000 = 250` tikov

**Obvod 555** je klasický hardvérový časovač:

- monostabilný režim (jeden impulz): `t ≈ 1,1 · R · C`
- astabilný režim (oscilátor): `f ≈ 1,44 / ((R1 + 2·R2) · C)`

## Časovač v programe (C#)

```csharp
// WinForms: Timer vyvolá udalosť Tick každých 1000 ms
var timer = new System.Windows.Forms.Timer();
timer.Interval = 1000;
timer.Tick += (s, e) => labelCas.Text = DateTime.Now.ToString("HH:mm:ss");
timer.Start();
```

Na Arduine sa namiesto blokujúceho `delay()` používa `millis()`: program si
zapamätá čas poslednej akcie a v cykle kontroluje, či už uplynul interval.

## Doplnené z osnov

### Údaj, informácia a kódovanie rôznych typov informácie

- **Údaj (dáta)** je zaznamenaný fakt bez výkladu, napr. číslo `23`.
- **Informácia** je údaj, ktorý má pre príjemcu význam a zmenšuje jeho
  neurčitosť („v izbe je 23 °C“). Jednotkou množstva informácie je **bit**.
- **Kódovanie** je dohodnuté priradenie znakov alebo hodnôt k bitovým
  kombináciám (verejné pravidlo, nie tajomstvo). **Digitalizácia** je prevod
  spojitej veličiny na čísla.

| Typ informácie | Ako sa kóduje | Príklad |
| --- | --- | --- |
| text | každý znak má číslo v kódovej tabuľke | ASCII (7 bitov, 128 znakov): `A = 65 = 41₁₆`; Unicode/UTF-8 (1 – 4 bajty, `á` má 2 bajty) |
| číslo | binárne, dvojkový doplnok, pohyblivá čiarka | `−5` → `11111011` |
| rastrový obraz | mriežka pixelov, každý má farbu (RGB) | 24-bitová farba = 3 × 8 bitov ≈ 16,7 mil. farieb |
| vektorový obraz | geometrické objekty (čiary, krivky) | SVG, CAD výkres; zväčšenie bez straty kvality |
| zvuk | vzorkovanie a kvantovanie | CD: 44,1 kHz, 16 bitov |
| video | postupnosť obrázkov + zvuk | 25 snímok/s |

**Objem rastrového obrázka** = šírka × výška × farebná hĺbka:
`1920 · 1080 · 24 b = 6 220 800 B ≈ 6,2 MB` (bez kompresie).

### Kompresia dát – princíp

Kompresia odstraňuje nadbytočnosť (redundanciu) dát.

- **RLE** (*run-length encoding*): opakujúce sa znaky sa zapíšu počtom,
  `AAAABBBCC` → `4A3B2C` (9 znakov → 6). Vhodné pre obrázky s plochami jednej farby.
- **Huffmanovo kódovanie:** častejšie znaky dostanú kratší bitový kód,
  zriedkavé dlhší (základ ZIP, JPEG).
- **Kompresný pomer** = pôvodná veľkosť / skomprimovaná veľkosť.
- Bezstratovú kompresiu používajú archivačné programy (7-Zip, WinRAR,
  vstavaný ZIP vo Windows; formáty `.zip`, `.7z`, `.rar`), stratovú formáty
  médií (JPEG, MP3, H.264).

### Šifrovanie a jednoduché šifry

**Šifrovanie** mení čitateľný text (*plaintext*) pomocou **kľúča** na
nečitateľný (*ciphertext*); bez kľúča sa nedá prečítať. Kódovanie (ASCII,
Base64) nie je šifrovanie, lebo pravidlo je verejné.

- **Caesarova šifra** posúva každé písmeno o `k` pozícií v abecede; pri
  `k = 3`: `AHOJ` → `DKRM`. Dešifrovanie posúva späť. Je ľahko prelomiteľná
  (len 25 kľúčov, frekvenčná analýza).
- **Symetrické šifrovanie** (AES): rovnaký kľúč na zašifrovanie aj dešifrovanie.
- **Asymetrické šifrovanie** (RSA): verejný kľúč šifruje, súkromný dešifruje.

```csharp
static string Caesar(string text, int k)
{
    var sb = new System.Text.StringBuilder();
    foreach (char c in text.ToUpper())
        sb.Append(c >= 'A' && c <= 'Z' ? (char)('A' + (c - 'A' + k + 26) % 26) : c);
    return sb.ToString();
}
// Caesar("AHOJ", 3) == "DKRM", Caesar("DKRM", -3) == "AHOJ"
```

### Modulácie a PCM

**Modulácia** je zmena parametra vysokofrekvenčnej **nosnej** vlny podľa
prenášaného (modulačného) signálu; **demodulácia** v prijímači signál spätne
získa. Umožňuje prenos rádiom (anténa primeraných rozmerov), viac kanálov na
rôznych frekvenciách a vyššiu odolnosť voči rušeniu.

| Skupina | Typy | Čo sa mení |
| --- | --- | --- |
| analógové | AM, FM, PM | amplitúda, frekvencia, fáza spojitej nosnej |
| číslicové (kľúčovanie) | ASK, FSK, PSK, QAM | amplitúda, frekvencia, fáza podľa bitov; QAM mení amplitúdu aj fázu (Wi-Fi, DVB) |
| impulzové | PAM, PWM, PPM, PCM | amplitúda, šírka, poloha impulzov; PCM prenáša čísla |

**PCM** (*pulzná kódová modulácia*) je digitalizácia v praxi: vzorkovanie →
kvantovanie → binárne kódovanie. Telefónny kanál: `fₛ = 8 kHz`, `8 bitov`
→ `8 000 · 8 = 64 kb/s`.

### Digitalizácia obrazu a digitálna televízia

Obrazový signál sa rozloží na **jas** `Y` a dve farebné rozdielové zložky
(`Cb`, `Cr`), tie sa vzorkujú, kvantujú a kódujú. Nekomprimované HD video
(`1920 × 1080`, 24 bitov, 25 snímok/s) má
`6 220 800 B · 8 · 25 ≈ 1,24 Gb/s`, preto sa komprimuje (MPEG-2, H.264/AVC,
H.265/HEVC) – posielajú sa hlavne zmeny medzi snímkami.

**Digitálna TV (DVB)**: pozemná DVB-T/DVB-T2, satelitná DVB-S, káblová
DVB-C. V jednom kanáli (**multiplexe**) sa prenáša viac programov naraz.
Pri slabom signále sa obraz nezašumí ako pri analógovej TV, ale rozpadne
na štvorčeky alebo vypadne.

### Hodnoty striedavého signálu a ich meranie

Pre sínusové napätie `u = Um · sin(ωt)`, `ω = 2πf`:

| Hodnota | Vzťah | Pri 230 V siete |
| --- | --- | --- |
| okamžitá `u` | hodnota v danom čase | mení sa |
| maximálna (amplitúda) `Um` | vrchol | ≈ 325 V |
| efektívna `U` | `Um / √2 ≈ 0,707·Um` (rovnaký tepelný účinok ako DC) | 230 V |
| stredná (za polperiódu) `Us` | `2·Um / π ≈ 0,637·Um` (za celú periódu je 0) | ≈ 207 V |

**Fázor** je otáčajúci sa vektor s dĺžkou amplitúdy (alebo efektívnej hodnoty)
a uhlom rovným fáze; fázory umožňujú sčítať striedavé napätia graficky.
Multimeter v režime AC ukazuje efektívnu hodnotu (presne pre nesínusový
priebeh len prístroj *True RMS*). Na osciloskope: `T = počet dielikov ·
čas/dielik`, napr. `4 · 5 ms = 20 ms` → `f = 1/T = 50 Hz`.

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ vysvetliť princíp digitalizácie (vzorkovanie, kvantovanie, kódovanie) — *Úvod: signál a digitalizácia*, *Porovnanie druhov signálov* · PC architektúra, 2. r.
- ✅ rozlíšiť analógové a číslicové prístroje, vysvetliť význam A/D prevodníka a rozlíšenie — *A/D a D/A prevodníky* · Elektrotechnické merania, 3. r.
- ➕ vysvetliť pojmy údaj, informácia, kódovanie a princípy kódovania rôznych typov informácie — *Údaj, informácia a kódovanie rôznych typov informácie* · PC architektúra, 2. r.
- ➕ vysvetliť princíp komprimácie dát a použiť komprimačný program — *Kompresia dát – princíp* (stratová/bezstratová v *Výpočet objemu dát*) · PC architektúra, 2. r.
- ➕ vysvetliť pojem šifrovanie a použiť jednoduché šifry — *Šifrovanie a jednoduché šifry* · PC architektúra, 2. r.
- ➕ vysvetliť význam modulácie a demodulácie, analógové, číslicové a impulzové modulácie a PCM — *Modulácie a PCM* · Elektronika, 3. r.
- ➕ vysvetliť digitalizáciu obrazových signálov a popísať digitálnu televíziu — *Digitalizácia obrazu a digitálna televízia* · Elektronika, 3. r.; PC architektúra, 2. r.
- ➕ vysvetliť okamžitú, maximálnu, efektívnu, strednú a fázorovú hodnotu a určiť frekvenciu signálu — *Hodnoty striedavého signálu a ich meranie* · Elektrotechnické merania, 3. r.
- ✅ uviesť príklady IO na generovanie signálov (časovač 555) — *Výpočet časovača* · Elektronika, 3. r.
- ✅ používať komponent timer v aplikácii — *Časovač v programe (C#)* · Programovanie, 2. r.
- ✅ riadiť jas LED a jednosmerné motory pomocou PWM — *Časovače* · Odborná prax [SOA], 2. r.

## Krátka ústna odpoveď

Analógový signál je spojitý, digitálny používa vzorky a konečné úrovne. Digitalizácia zahŕňa vzorkovanie, kvantovanie a kódovanie; podľa Nyquista musí byť `fₛ` najmenej dvojnásobná oproti najvyššej frekvencii. Časovač počíta impulzy hodín a po nastavenom počte tikov vyvolá udalosť, prerušenie alebo PWM. Dôležité je správne nastaviť frekvenciu, deličku, interval, pretečenie a neblokovať zbytočne celý program.

## Kontrolné otázky

> [!question]- Porovnaj analógový a digitálny signál.
> Analógový je spojitý v čase aj amplitúde a šum sa k nemu pripočíta natrvalo.
> Digitálny má diskrétne vzorky a konečný počet úrovní, dá sa obnoviť a
> spracovať procesorom, ale potrebuje prevodníky.

> [!question]- Aké sú kroky digitalizácie?
> Vzorkovanie (v čase), kvantovanie (amplitúda na úrovne) a kódovanie (do
> binárnych čísel).

> [!question]- Čo hovorí Nyquistova veta?
> Vzorkovacia frekvencia musí byť aspoň dvojnásobok najvyššej frekvencie
> signálu, `fₛ ≥ 2·fmax`; inak vznikne aliasing.

> [!question]- Aké je rozlíšenie 10-bitového ADC s rozsahom 5 V?
> `5 / 1024 ≈ 4,88 mV`.

> [!question]- Koľko dát zaberie minúta CD zvuku?
> `44 100 · 16 · 2 · 60 / 8 ≈ 10,6 MB`.

> [!question]- Čo je PWM a na čo sa používa?
> Obdĺžnikový signál s meniteľnou striedou. Stredná hodnota napätia závisí od
> striedy, takže sa ním reguluje jas LED alebo otáčky motora.

> [!question]- Prečo je lepší časovač s prerušením ako delay?
> `delay` zablokuje celý program. Prerušenie (alebo kontrola `millis()`)
> umožní medzitým obsluhovať vstupy a komunikáciu.

> [!question]- Koľko tikov treba na 1 ms pri 16 MHz a deličke 64?
> Tik trvá 4 µs, teda 250 tikov.

> [!question]- Aký je rozdiel medzi údajom a informáciou?
> Údaj je zaznamenaný fakt bez výkladu (`23`). Informácia je údaj, ktorý má
> pre príjemcu význam a zmenšuje jeho neurčitosť („v izbe je 23 °C“).

> [!question]- Koľko zaberie nekomprimovaný obrázok 1920 × 1080 v 24-bitovej farbe?
> `1920 · 1080 · 3 B = 6 220 800 B ≈ 6,2 MB`.

> [!question]- Ako funguje kompresia RLE?
> Opakujúce sa znaky nahradí počtom a znakom: `AAAABBBCC` → `4A3B2C`.
> Je bezstratová, vhodná na plochy jednej farby.

> [!question]- Zašifruj AHOJ Caesarovou šifrou s posunom 3. Prečo nie je bezpečná?
> `DKRM`. Má len 25 možných kľúčov a zachováva početnosť písmen, takže sa dá
> prelomiť skúšaním alebo frekvenčnou analýzou.

> [!question]- Čo je modulácia a aké poznáš skupiny?
> Zmena amplitúdy, frekvencie alebo fázy nosnej podľa prenášaného signálu.
> Analógové (AM, FM, PM), číslicové (ASK, FSK, PSK, QAM) a impulzové (PAM,
> PWM, PPM, PCM).

> [!question]- Akú bitovú rýchlosť má PCM telefónny kanál?
> `8 kHz · 8 bitov = 64 kb/s`.

> [!question]- Prečo musí digitálna televízia komprimovať obraz?
> Nekomprimované HD video má asi 1,24 Gb/s. Kompresia MPEG-2/H.264/H.265
> ho zmenší tak, že sa do jedného multiplexu zmestí viac programov.

> [!question]- Aký je vzťah medzi efektívnou, maximálnou a strednou hodnotou sínusového napätia?
> `U = Um/√2 ≈ 0,707·Um`, stredná hodnota za polperiódu `Us = 2·Um/π ≈ 0,637·Um`.
> Pri 230 V je `Um ≈ 325 V`.
