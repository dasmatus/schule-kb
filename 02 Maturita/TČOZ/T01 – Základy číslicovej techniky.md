---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T01 – Základy číslicovej techniky

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T01)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> ZÁKLADY ČÍSLICOVEJ TECHNIKY – binárny kód, kombinačné a sekvenčné logické obvody, klopné obvody, číselné sústavy

## Úvod a význam číslicovej techniky

Číslicová technika spracúva informácie v diskrétnych stavoch. V praxi sa najčastejšie používajú dva logické stavy: `0` a `1`. Fyzicky ich môže reprezentovať napríklad nízke a vysoké napätie, pričom presné napäťové úrovne závisia od použitej logickej rodiny. **Bit** je najmenšia jednotka informácie, osem bitov tvorí bajt. Z takýchto bitov sa skladajú kódy, pamäte, procesory aj komunikačné rámce.

## Binárny kód

Binárny kód priraďuje údajom postupnosti núl a jednotiek. Treba rozlišovať hodnotu bitového čísla od kódu, ktorý iba reprezentuje inú informáciu:

- čisté binárne číslo vyjadruje číselnú hodnotu v sústave so základom 2,
- **BCD** kóduje každú desiatkovú číslicu samostatne štyrmi bitmi; číslo `59` je `0101 1001`, nie binárny zápis `111011`,
- znakové kódy, napríklad ASCII alebo Unicode, priraďujú bitové hodnoty znakom,
- pri prenose a ukladaní sa môžu pridávať kontrolné bity na odhalenie alebo opravu chyby.

Pri digitálnych obvodoch logické operácie realizujú hradlá. Základné hradlá sú AND, OR a NOT; často sa používajú aj XOR, NAND a NOR. NAND a NOR sú univerzálne, pretože pomocou jedného typu hradla možno zostaviť ľubovoľnú logickú funkciu.

## Číselné sústavy a prevody

V pozičnej sústave so základom `b` má číslica na pozícii `i` váhu `b^i`. Pre celé číslo platí

$$ N = aₙ·bⁿ + aₙ₋₁·bⁿ⁻¹ + ... + a₁·b + a₀ $$.

Najčastejšie sústavy sú binárna (2), osmičková (8), desiatková (10) a šestnástková (16), v ktorej číslice 10 až 15 zapisujeme `A` až `F`.

Príklady:

- `10110₂ = 1·16 + 0·8 + 1·4 + 1·2 + 0·1 = 22₁₀`,
- `3A₁₆ = 3·16 + 10 = 58₁₀`,
- desiatkové číslo na binárne prevedieme opakovaným delením dvoma a zapisovaním zvyškov zdola nahor,
- binárne číslo na šestnástkové rozdelíme sprava do štvoríc bitov; `0011 1010₂ = 3A₁₆`,
- zlomková časť sa prevádza opakovaným násobením základom; `0,01₂ = 0·2⁻¹ + 1·2⁻² = 0,25₁₀`.

Pri zápise so znamienkom sa používa napríklad dvojkový doplnok. Pri `n` bitoch je rozsah `-2ⁿ⁻¹` až `2ⁿ⁻¹ - 1`; pri pretečení sa výsledok nezmestí do prideleného počtu bitov.

## Kombinačné logické obvody

Výstup kombinačného obvodu závisí iba od aktuálnej kombinácie vstupov, nie od minulosti. Správanie sa opisuje pravdivostnou tabuľkou, logickým výrazom alebo schémou hradiel. Príklady:

- **sčítačka** sčíta bity; úplná sčítačka má vstupy `A`, `B`, `Cin` a výstupy súčet `S` a prenos `Cout`,
- **dekodér** prevedie binárny kód na aktiváciu jedného z výstupov,
- **enkodér** vykonáva opačný smer prevodu,
- **multiplexor** vyberie jeden z viacerých vstupov podľa riadiacich bitov,
- **demultiplexor** vedie jeden vstup na vybraný výstup,
- komparátor porovnáva dve binárne hodnoty.

Napríklad pre AND platí `Y = A · B`, takže výstup je `1` iba vtedy, keď sú `A` aj `B` rovné `1`. Kombinačné obvody nemajú pamäťový prvok ani hodinový signál.

## Sekvenčné logické obvody

Pri sekvenčnom obvode závisí výstup od aktuálnych vstupov aj od predchádzajúceho stavu. Obsahuje pamäť a často pracuje so synchronizačným hodinovým signálom. Stav sa môže meniť:

- synchrónne na nábežnej alebo zostupnej hrane hodinového signálu,
- asynchrónne okamžite po zmene riadiaceho vstupu,
- pomocou spätných väzieb, ktoré uchovávajú informáciu.

Medzi sekvenčné obvody patria registre, čítače, posuvné registre a klopné obvody. Pri návrhu treba zohľadniť čas nastavenia (*setup time*), čas podržania (*hold time*) a oneskorenie šírenia.

## Klopné obvody

Klopný obvod (*flip-flop*) uchováva jeden bit. Základné typy možno opísať takto:

| Typ | Funkcia pri aktívnej hrane hodín |
|---|---|
| SR | `S` nastaví `Q=1`, `R` vynuluje `Q=0`; zakázaná kombinácia závisí od realizácie |
| D | na ďalšej hrane sa do `Q` uloží hodnota `D`, teda `Q(next)=D` |
| JK | `J=1,K=0` nastaví, `J=0,K=1` vynuluje, `J=K=1` preklopí stav |
| T | pri `T=0` stav drží, pri `T=1` sa preklopí |

D-klopný obvod je vhodný do registrov, T-klopné obvody do čítačov a JK obvod odstraňuje zakázaný stav klasického SR obvodu. Viac klopných obvodov vytvorí register; kaskádou možno vytvoriť binárny čítač. Hranou riadený obvod treba odlíšiť od transparentnej západky, ktorá môže sledovať vstup počas aktívnej úrovne hodín.

## Riešené príklady prevodov

**Desiatková → binárna** (delenie dvoma, zvyšky čítame zdola nahor), číslo `45`:

| Delenie | Podiel | Zvyšok |
| --- | --- | --- |
| 45 : 2 | 22 | 1 |
| 22 : 2 | 11 | 0 |
| 11 : 2 | 5 | 1 |
| 5 : 2 | 2 | 1 |
| 2 : 2 | 1 | 0 |
| 1 : 2 | 0 | 1 |

`45₁₀ = 101101₂`. Kontrola: `32 + 8 + 4 + 1 = 45`.

- **Binárna → osmičková:** trojice bitov sprava, `101 101₂ = 55₈` (`5·8 + 5 = 45`).
- **Binárna → šestnástková:** štvorice sprava, `0010 1101₂ = 2D₁₆` (`2·16 + 13 = 45`).
- **Binárne sčítanie:** `1011 + 0110 = 10001` (11 + 6 = 17). Pravidlá: `0+0=0`, `0+1=1`, `1+1=10` (zapíšem 0, prenos 1), `1+1+1=11`.
- **Dvojkový doplnok** čísla `−5` v 8 bitoch: `00000101` → invertujem `11111010` → pripočítam 1 → `11111011`.

## Logické hradlá a Booleova algebra

| A | B | AND | OR | NAND | NOR | XOR |
| --- | --- | --- | --- | --- | --- | --- |
| 0 | 0 | 0 | 0 | 1 | 1 | 0 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 |

NOT má jeden vstup a výstup neguje (`Y = ¬A`).

Pravidlá na zjednodušovanie výrazov:

- `A + 0 = A`, `A · 1 = A`, `A + 1 = 1`, `A · 0 = 0`
- `A + A = A`, `A · A = A`, `A + ¬A = 1`, `A · ¬A = 0`
- **De Morganove zákony:** `¬(A · B) = ¬A + ¬B` a `¬(A + B) = ¬A · ¬B`
- príklad: `A·B + A·¬B = A·(B + ¬B) = A·1 = A`

Na grafické zjednodušenie funkcie 3–4 premenných slúži **Karnaughova mapa**:
susedné jednotky sa združujú do skupín po 1, 2, 4 alebo 8 a z každej skupiny
ostanú len premenné, ktoré sa v nej nemenia.

## Sčítačky

- **Polovičná sčítačka:** `S = A ⊕ B`, `C = A · B` (nepočíta s prenosom zo
  zvyšku čísla).
- **Úplná sčítačka:** `S = A ⊕ B ⊕ Cin`, `Cout = A·B + Cin·(A ⊕ B)`.
  Zreťazením `n` úplných sčítačiek vznikne `n`-bitová sčítačka.

## Čítače a registre

- `n` klopných obvodov tvorí čítač, ktorý napočíta `0` až `2ⁿ − 1`
  (3 klopné obvody → 0 až 7, čítač modulo 8).
- **Asynchrónny čítač:** výstup jedného klopného obvodu taktuje ďalší; je
  jednoduchý, ale oneskorenia sa sčítavajú.
- **Synchrónny čítač:** všetky klopné obvody majú spoločné hodiny, je rýchlejší.
- **Posuvný register** posúva bity o jednu pozíciu na každú hranu hodín;
  používa sa pri sériovo-paralelnom prevode (napr. UART, SPI).
- Základný **SR obvod z hradiel NOR** má zakázaný stav `S = R = 1`; pri
  hradlách NAND sú vstupy aktívne v nule.

## Doplnené z osnov

### Minimalizácia Karnaughovou mapou – riešený príklad

Funkcia troch premenných `f(A, B, C)` má jednotky v mintermoch 1, 3, 6, 7
(`001`, `011`, `110`, `111`). Stĺpce mapy sa zapisujú v **Grayovom kóde**
(`00, 01, 11, 10`), aby sa susedné políčka líšili v jednom bite:

| A \ BC | 00 | 01 | 11 | 10 |
| --- | --- | --- | --- | --- |
| **0** | 0 | 1 | 1 | 0 |
| **1** | 0 | 0 | 1 | 1 |

- skupina `m1, m3` (A = 0, C = 1, B sa mení) → `¬A·C`
- skupina `m7, m6` (A = 1, B = 1, C sa mení) → `A·B`
- výsledok: `f = ¬A·C + A·B`

Algebrická kontrola: `¬A¬BC + ¬ABC + ABC + AB¬C = ¬AC(¬B + B) + AB(C + ¬C) = ¬AC + AB`.
Pravidlá: skupiny majú 1, 2, 4 alebo 8 políčok, sú čo najväčšie, môžu sa
prekrývať a mapa sa „zatáča“ cez okraje (prvý a posledný stĺpec susedia).
Postup návrhu: slovné zadanie → pravdivostná tabuľka → Karnaughova mapa →
minimálny výraz → schéma z hradiel.

### Realizácia logických obvodov, TTL a CMOS

- **Kontaktové** logické obvody používajú spínače alebo kontakty relé:
  AND = kontakty **v sérii**, OR = kontakty **paralelne**, NOT = rozpínací kontakt.
  Sú pomalé a opotrebúvajú sa.
- **Bezkontaktné** obvody sú polovodičové (hradlá v integrovaných obvodoch),
  rýchle a bez mechanického opotrebenia. Delíme ich na kombinačné a sekvenčné.

| | **TTL** (séria 74xx, 74LS) | **CMOS** (séria 4000, 74HC) |
| --- | --- | --- |
| prvky | bipolárne tranzistory | komplementárne MOSFET (N a P) |
| napájanie | 5 V ± 5 % | 4000: 3 – 15 V, 74HC: 2 – 6 V |
| úrovne vstupu | log. 0 ≤ 0,8 V, log. 1 ≥ 2,0 V | približne pod 30 % / nad 70 % napájania |
| spotreba | vyššia, aj v kľude | v kľude takmer nulová, rastie s frekvenciou |
| poznámka | nezapojený vstup sa správa ako log. 1 | citlivé na statickú elektrinu, nepoužitý vstup sa nesmie nechať voľný |

Príklad logického IO: **7400** obsahuje štyri dvojvstupové hradlá NAND.

### Dekodéry, prevodníky kódu a multiplexory

**Dekodér 2 → 4** aktivuje práve jeden výstup podľa binárnej adresy:
`Y0 = ¬A1·¬A0`, `Y1 = ¬A1·A0`, `Y2 = A1·¬A0`, `Y3 = A1·A0`.
Integrovaný dekodér 3 → 8 je **74138**; používa sa napr. na výber pamäte alebo
periférie podľa adresy.

**Prevodník kódu** mení jeden kód na iný, napr. **BCD → 7-segment** (7447 pre
displej so spoločnou anódou, výstupy aktívne v nule; CD4511 pre spoločnú
katódu). Zo 4 bitov BCD vytvorí 7 signálov `a` až `g`; číslica `1` rozsvieti
segmenty `b` a `c`.

**Multiplexor 4 : 1** má dátové vstupy `D0` až `D3` a adresu `S1 S0`:

`Y = ¬S1·¬S0·D0 + ¬S1·S0·D1 + S1·¬S0·D2 + S1·S0·D3`

Pri `n` adresových bitoch vyberá z `2ⁿ` vstupov (74151 je 8 : 1).
**Demultiplexor** vedie jeden vstup na výstup vybraný adresou; zapojením
dekodéra s povoľovacím vstupom ako dátovým vstupom vznikne DX.

### Aritmeticko-logická jednotka (ALU)

ALU je kombinačný obvod, ktorý podľa riadiacich vstupov vykoná s dvoma
operandmi zvolenú operáciu. Je základnou časťou procesora.

- **aritmetické operácie:** sčítanie (reťaz úplných sčítačiek), odčítanie
  cez dvojkový doplnok `A − B = A + ¬B + 1`, inkrement, dekrement,
- **logické operácie:** AND, OR, XOR, NOT po bitoch, posuny,
- **príznaky (flags):** `Z` – výsledok je nula, `C` – prenos z najvyššieho
  bitu, `N/S` – záporný výsledok, `V` – pretečenie pri čísle so znamienkom.

Príklad: 4-bitová ALU `5 − 3` = `0101 + 1100 + 1 = 1 0010` → výsledok `0010`
(2), prenos sa zahodí. Klasický integrovaný obvod je 4-bitová ALU **74181**.

### Klopný obvod RS z hradiel NOR a NAND

Dve hradlá so spätnou väzbou (výstup jedného na vstup druhého) si pamätajú bit.

| S | R | Q (z hradiel **NOR**) |
| --- | --- | --- |
| 0 | 0 | pamätá predchádzajúci stav |
| 1 | 0 | 1 (nastavenie) |
| 0 | 1 | 0 (nulovanie) |
| 1 | 1 | zakázaný stav (`Q = ¬Q = 0`) |

Pri hradlách **NAND** sú vstupy aktívne v nule (`¬S`, `¬R`): `¬S = ¬R = 1`
drží stav, `¬S = 0` nastaví `Q = 1`, `¬R = 0` vynuluje a `¬S = ¬R = 0` je
zakázaný stav (`Q = ¬Q = 1`). Takýto obvod je **nesynchronizovaný**
(reaguje hneď); doplnením hodinového vstupu vznikne **synchronizovaný** RS
obvod, ktorý mení stav len pri aktívnom hodinovom signáli.

### Dekadický čítač a integrované sekvenčné obvody

**Asynchrónny binárny čítač** je reťaz klopných obvodov T (alebo JK s
`J = K = 1`); každý ďalší dostáva hodiny z výstupu predchádzajúceho, takže
každý stupeň delí frekvenciu dvoma.

**Dekadický čítač** počíta modulo 10 (`0000` až `1001`). Potrebuje 4 klopné
obvody; keď by dosiahol `1010` (10), hradlo NAND zachytí `Q3 = Q1 = 1` a
asynchrónne čítač vynuluje. Používa sa s dekodérom pre displeje.

Bežné integrované SLO: **7474** (2× D klopný obvod), **7476** (2× JK),
**7490** (dekadický čítač), **7493** (4-bitový binárny čítač), **74164** a
**74HC595** (posuvné registre sériový vstup → paralelný výstup).

### Astabilný, monostabilný a bistabilný klopný obvod

| Typ | Stabilné stavy | Činnosť | Použitie |
| --- | --- | --- | --- |
| **astabilný** | žiadny | sám sa preklápa, generuje obdĺžnik | blikač, generátor hodín |
| **monostabilný** | jeden | po spúšťacom impulze prejde na čas `t` do nestabilného stavu a vráti sa | časovanie, oneskorenie |
| **bistabilný** | dva | stav mení len vstupný impulz | pamäť bitu (RS, D, JK) |

**Astabilný klopný obvod s dvoma tranzistormi:** kolektor každého tranzistora
je cez kondenzátor spojený s bázou druhého. Vždy vedie jeden tranzistor;
kondenzátor sa cez bázový rezistor nabíja, až otvorí druhý tranzistor, a
stavy sa vymenia. Perióda `T ≈ 0,69·(R1·C1 + R2·C2)`, pri symetrickom
zapojení `T ≈ 1,4·R·C`. LED v kolektoroch blikajú striedavo.

**NE555** – vývody: 1 GND, 2 TRIG (spúšťanie, prah ⅓ Ucc), 3 OUT, 4 RESET,
5 CONT, 6 THRES (prah ⅔ Ucc), 7 DISCH (vybíjanie), 8 Ucc. V astabilnom
zapojení `t_H = 0,693·(R1 + R2)·C`, `t_L = 0,693·R2·C`,
`f ≈ 1,44 / ((R1 + 2·R2)·C)`. **Blikač:** `R1 = 1 kΩ`, `R2 = 68 kΩ`,
`C = 10 µF` → `f ≈ 1,44 / (137 000 · 0,00001) ≈ 1,05 Hz`.

**Schmittov klopný obvod** má dve prahové úrovne (hysteréziu): zapne pri
vyššom prahu, vypne pri nižšom. Mení pomaly sa meniaci alebo zašumený signál
na čistý obdĺžnik (napr. 74HC14, ošetrenie tlačidla).

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ definovať algebru logiky, logickú funkciu a základné zákony Booleovej algebry — *Logické hradlá a Booleova algebra* · Elektronika, 2. r.
- ✅ aplikovať pravdivostnú tabuľku ako formu zápisu logickej funkcie — *Logické hradlá a Booleova algebra* · Elektronika, 2. r.
- ➕ vysvetliť a aplikovať minimalizáciu logických funkcií algebricky a Karnaughovou mapou — *Minimalizácia Karnaughovou mapou – riešený príklad* · Elektronika, 2. r.
- ➕ poznať typy logických obvodov (kontaktové, bezkontaktné) a charakterizovať TTL a CMOS — *Realizácia logických obvodov, TTL a CMOS* · Elektronika, 2. r.
- ✅ vymenovať kódy výpočtovej techniky a počítať v binárnom kóde — *Binárny kód*, *Riešené príklady prevodov* · Elektronika, 2. r.
- ✅ prevádzať medzi desiatkovou, dvojkovou, šestnástkovou sústavou a BCD, zdôvodniť použitie binárneho a hexadecimálneho kódu — *Číselné sústavy a prevody* · Elektronika, 2. r.; Sieťové technológie, 1. r.; Programovanie, 1. r.
- ➕ popísať funkciu prevodníkov kódu, dekodérov, multiplexorov a demultiplexorov — *Dekodéry, prevodníky kódu a multiplexory* · Elektronika, 2. r.
- ➕ popísať sčítačku a základné funkcie ALU — *Aritmeticko-logická jednotka (ALU)* (sčítačka v *Sčítačky*) · Elektronika, 2. r.; PC architektúra, 2. r.
- ✅ charakterizovať synchronizované a nesynchronizované preklápacie obvody a klopné obvody RS, D, JK — *Sekvenčné logické obvody*, *Klopné obvody* · Elektronika, 2. r.
- ➕ vysvetliť klopný obvod RS zostavený z hradiel NAND a NOR — *Klopný obvod RS z hradiel NOR a NAND* · Elektronika, 2. r.
- ➕ vysvetliť asynchrónny binárny a dekadický čítač, posuvné registre a integrované SLO — *Dekadický čítač a integrované sekvenčné obvody* (posuvný register v *Čítače a registre*) · Elektronika, 2. r.
- ➕ charakterizovať astabilné, monostabilné a bistabilné preklápacie obvody, Schmittov obvod, astabilný obvod s dvoma tranzistormi a NE555 — *Astabilný, monostabilný a bistabilný klopný obvod* · Elektronika, 3. r.; Odborná prax [CEL], 1. r.

## Krátka ústna odpoveď

Číslicová technika pracuje s diskrétnymi bitmi a binárnymi kódmi. Čísla možno prevádzať medzi binárnou, osmičkovou, desiatkovou a šestnástkovou sústavou pomocou pozičných váh. Kombinačné obvody, napríklad sčítačky a multiplexory, nemajú pamäť a výstup určujú iba aktuálne vstupy. Sekvenčné obvody pamäť majú a používajú hodinový signál; ich základom sú SR, D, JK a T klopné obvody, z ktorých sa skladajú registre a čítače.

## Kontrolné otázky

> [!question]- Preveď 45₁₀ do dvojkovej, osmičkovej a šestnástkovej sústavy.
> `101101₂`, `55₈`, `2D₁₆`.

> [!question]- Aký je rozdiel medzi kombinačným a sekvenčným obvodom?
> Výstup kombinačného obvodu závisí len od aktuálnych vstupov, nemá pamäť ani
> hodiny (sčítačka, multiplexor). Sekvenčný obvod má pamäť, výstup závisí aj od
> predchádzajúceho stavu (klopné obvody, čítače, registre).

> [!question]- Prečo sú NAND a NOR univerzálne hradlá?
> Z jedného typu (len NAND alebo len NOR) sa dá poskladať ľubovoľná logická
> funkcia vrátane NOT, AND a OR.

> [!question]- Napíš De Morganove zákony.
> `¬(A·B) = ¬A + ¬B` a `¬(A+B) = ¬A · ¬B`.

> [!question]- Ako sa správa JK klopný obvod pri J = K = 1?
> Na každú aktívnu hranu hodín preklopí výstup na opačnú hodnotu.

> [!question]- Čo je BCD a ako zapíšeš 59?
> Každá desiatková číslica sa kóduje štyrmi bitmi: `0101 1001`.

> [!question]- Ako zapíšeš −5 v 8-bitovom dvojkovom doplnku?
> `00000101` → invertovať `11111010` → +1 → `11111011`.

> [!question]- Koľko stavov má čítač z 3 klopných obvodov?
> `2³ = 8` stavov, počíta 0 až 7.

> [!question]- Zjednoduš Karnaughovou mapou funkciu s jednotkami v mintermoch 1, 3, 6, 7.
> Skupina `m1, m3` dá `¬A·C`, skupina `m6, m7` dá `A·B`.
> Výsledok `f = ¬A·C + A·B`.

> [!question]- Porovnaj technológie TTL a CMOS.
> TTL: bipolárne tranzistory, napájanie 5 V, vyššia kľudová spotreba. CMOS:
> komplementárne MOSFET, široký rozsah napájania, v kľude takmer nulová
> spotreba, citlivé na statickú elektrinu.

> [!question]- Čo robí dekodér a čo multiplexor?
> Dekodér podľa binárnej adresy aktivuje jeden z `2ⁿ` výstupov. Multiplexor
> podľa adresy prepojí jeden z `2ⁿ` dátových vstupov na jediný výstup.

> [!question]- Aké operácie vykonáva ALU a čo sú príznaky?
> Aritmetické (sčítanie, odčítanie cez dvojkový doplnok) a logické (AND, OR,
> XOR, NOT, posuny). Príznaky Z, C, N, V opisujú výsledok (nula, prenos,
> záporné číslo, pretečenie).

> [!question]- Kedy je klopný obvod RS z hradiel NOR v zakázanom stave?
> Pri `S = R = 1`, oba výstupy sú 0. Pri NAND verzii sú vstupy aktívne
> v nule a zakázané je `¬S = ¬R = 0`.

> [!question]- Ako dekadický čítač vie, že sa má vynulovať?
> Pri stave `1010` (10) hradlo NAND zachytí `Q3 = Q1 = 1` a asynchrónne
> vynuluje všetky klopné obvody, takže čítač počíta 0 až 9.

> [!question]- Aký je rozdiel medzi astabilným, monostabilným a bistabilným obvodom?
> Astabilný nemá stabilný stav a sám kmitá (blikač). Monostabilný má jeden
> stabilný stav, po impulze sa na čas `t` preklopí a vráti. Bistabilný má dva
> stabilné stavy a pamätá si bit.

> [!question]- Akú frekvenciu má blikač s NE555 (R1 = 1 kΩ, R2 = 68 kΩ, C = 10 µF)?
> `f ≈ 1,44 / ((R1 + 2·R2)·C) = 1,44 / (137 kΩ · 10 µF) ≈ 1,05 Hz`.
