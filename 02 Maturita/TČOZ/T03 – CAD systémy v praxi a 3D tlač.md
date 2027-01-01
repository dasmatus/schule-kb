---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T03 – CAD systémy v praxi a 3D tlač

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T03)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> CAD SYSTÉMY V PRAXI A 3D TLAČ – nastavenie 3D tlače, 3D tlačiareň ako stroj, proces tlače, softvér pre 3D tlač, prvky R, L, C v jednosmernom a striedavom obvode

## CAD a miesto 3D tlače v návrhu

CAD (*Computer-Aided Design*) je počítačom podporované navrhovanie. V 2D vzniká technický výkres s rozmermi a toleranciami, v 3D parametrický alebo polygonálny model. Návrh musí mať správne jednotky, mierku, uzavreté plochy a primeranú orientáciu, aby bol použiteľný na výrobu.

Typický postup je:

1. vytvoriť alebo importovať model v CAD programe,
2. skontrolovať rozmery, hrúbku stien, otvory a kolízie,
3. exportovať napríklad do `STL` alebo `3MF`,
4. otvoriť model v sliceri, nastaviť tlač a vytvoriť `G-code`,
5. preniesť kód do tlačiarne, vykonať kontrolu a vytlačiť skúšobnú vrstvu.

## 3D tlačiareň ako stroj

FDM/FFF tlačiareň možno chápať ako číslicovo riadený stroj. Jej hlavné časti sú:

- rám a mechanické vedenia osí `X`, `Y`, `Z`,
- krokové motory, remene alebo skrutky a koncové spínače,
- extrudér, ktorý podáva filament, a hotend s vyhrievanou dýzou,
- tlačová podložka, často vyhrievaná,
- riadiaca doska s mikrokontrolérom, ovládačmi motorov a teplotnými snímačmi,
- napájací zdroj, displej alebo sieťové rozhranie a bezpečnostné prvky.

Pohyb je riadený príkazmi G-code, napríklad `G1 X50 Y30 F1200` znamená lineárny presun na súradnice s určenou rýchlosťou. Presnosť ovplyvňuje tuhosť rámu, kalibrácia krokov na milimeter, vôľa, teplota a rovinnosť podložky.

## Nastavenie 3D tlače

Pred tlačou treba nastaviť najmä:

- **materiál a teplotu** dýzy/podložky podľa odporúčania výrobcu filamentu,
- **výšku vrstvy**; menšia vrstva zlepší povrch, ale predĺži tlač,
- počet obvodov a hrúbku stien,
- hustotu a typ výplne, ktorá ovplyvní pevnosť, hmotnosť a čas,
- rýchlosť, zrýchlenie a retraction na obmedzenie nitkovania,
- podpory pre previsy a orientáciu modelu,
- priľnavosť k podložke, napríklad brim, raft alebo vhodný povrch,
- chladenie a minimálny čas vrstvy.

Nastavenie musí byť kompromisom medzi kvalitou, pevnosťou, časom a spotrebou. Pri diagnostike je užitočná skúšobná kocka alebo teplotná veža; nevhodná teplota môže spôsobiť slabé spojenie vrstiev, deformáciu alebo upchatie dýzy.

## Proces tlače

Slicer model najprv nareže na vrstvy, vytvorí obrysy, výplň, podpory a pohyby. Po homingu sa tlačiareň zahreje, vyrovná podložku a vytlačí prvú vrstvu. Každá ďalšia vrstva vzniká nanesením materiálu podľa dráhy v G-code. Po skončení sa nechá podložka vychladnúť a výrobok sa bezpečne oddelí; odstránia sa podpory a prípadne sa vykoná brúsenie či iná úprava.

## Softvér pre 3D tlač

Rozlišujeme:

- CAD modelár (parametrické diely, zostavy, výkresy),
- mesh editor na opravu polygonálnych sietí,
- **slicer**, ktorý mení model na vrstvy a G-code,
- firmware v tlačiarni, ktorý interpretuje G-code a riadi motory, ohrievače a snímače,
- monitorovací alebo riadiaci softvér na posielanie úloh a sledovanie teploty.

`STL` nesie hlavne geometriu trojuholníkovej siete, `3MF` môže uchovať aj jednotky a nastavenia a G-code je postup príkazov stroja. STL preto nie je priamo program pre tlačiareň.

## Prvky R, L a C v jednosmernom a striedavom obvode

Rezistor `R` obmedzuje prúd a v ideálnom jednosmernom obvode platí Ohmov zákon `U = R·I`. Výkon je `P = U·I = I²R = U²/R`. Indukčnosť `L` sa bráni zmene prúdu; pri ustálenom DC sa ideálna cievka správa približne ako skrat. Kapacita `C` sa bráni zmene napätia; po nabití sa v ustálenom DC správa približne ako rozpojený obvod.

Pri sínusovom AC majú reaktancie veľkosti

- `X_L = 2πfL` — s frekvenciou rastie,
- `X_C = 1/(2πfC)` — s frekvenciou klesá.

V sériovom RLC obvode možno impedanciu zapísať `Z = R + j(X_L - X_C)`. Rezonancia nastane približne pri `f₀ = 1/(2π√(LC))`, keď sa induktívna a kapacitná reaktancia vyrušia. V riadiacej elektronike 3D tlačiarne sa R, L a C uplatňujú v ohreve, filtrovaní napájania, motoroch a potláčaní rušenia.

## Technológie 3D tlače a materiály

| Technológia | Princíp | Použitie |
| --- | --- | --- |
| **FDM/FFF** | tavenie a nanášanie filamentu | najlacnejšia, prototypy, škola |
| **SLA/MSLA** | vytvrdzovanie živice UV svetlom | jemné detaily, figúrky, zubné modely |
| **SLS** | spekanie prášku laserom | pevné funkčné diely bez podpôr |

| Filament | Dýza | Podložka | Vlastnosti |
| --- | --- | --- | --- |
| PLA | 190–220 °C | 50–60 °C | najľahšia tlač, krehkejší, nevydrží teplo |
| PETG | 230–250 °C | 70–80 °C | húževnatý, odolný voči vode |
| ABS | 230–260 °C | 90–110 °C | odolný teplu, deformuje sa, výpary – uzavretá komora |
| TPU | 210–230 °C | 40–60 °C | pružný, tlačí sa pomaly |

Teploty sú orientačné, presné hodnoty udáva výrobca filamentu.

## Softvér – príklady

- **CAD:** Fusion 360, SolidWorks, Autodesk Inventor, FreeCAD, Tinkercad (pre začiatočníkov), AutoCAD (2D výkresy)
- **Slicer:** PrusaSlicer, Ultimaker Cura, OrcaSlicer, Bambu Studio
- **Firmvér tlačiarne:** Marlin, Klipper

## Základné príkazy G-code

| Príkaz | Význam |
| --- | --- |
| `G28` | návrat osí do východiskovej polohy (homing) |
| `G0` / `G1` | presun bez tlače / lineárny pohyb s tlačou |
| `G90` / `G91` | absolútne / relatívne súradnice |
| `M104 S210` / `M109 S210` | nastav teplotu dýzy / nastav a počkaj |
| `M140 S60` / `M190 S60` | nastav teplotu podložky / nastav a počkaj |
| `M106` / `M107` | zapni / vypni ventilátor chladenia |

## Radenie R, L, C

| | Sériovo | Paralelne |
| --- | --- | --- |
| **R** a **L** | `R = R1 + R2` | `1/R = 1/R1 + 1/R2` |
| **C** | `1/C = 1/C1 + 1/C2` | `C = C1 + C2` |

Kondenzátory sa teda sčítavajú opačne ako rezistory.

## Správanie v striedavom obvode

| Prvok | Fáza prúdu voči napätiu | Odpor pri DC | Pri raste `f` |
| --- | --- | --- | --- |
| R | vo fáze | `R` | nemení sa |
| L | prúd **zaostáva** o 90° | ≈ 0 (skrat) | `X_L` rastie |
| C | prúd **predbieha** o 90° | ∞ (rozpojené) | `X_C` klesá |

Pomôcka **CIVIL**: pri **C** je **I** pred **V** (napätím), pri **L** je
**V** pred **I**.

- **Energia:** kondenzátor `W = ½ · C · U²`, cievka `W = ½ · L · I²`
- **Časová konštanta:** RC článok `τ = R · C`, RL článok `τ = L / R`.
  Za `τ` sa kondenzátor nabije na **63 %**, prakticky úplne za `5τ`.
- **Veľkosť impedancie** sériového RLC: `|Z| = √(R² + (X_L − X_C)²)`

### Riešený príklad

`f = 50 Hz`, `R = 10 Ω`, `L = 0,1 H`, `C = 100 µF`, sériové zapojenie:

- `X_L = 2π · 50 · 0,1 ≈ 31,4 Ω`
- `X_C = 1 / (2π · 50 · 0,0001) ≈ 31,8 Ω`
- `|Z| = √(10² + (31,4 − 31,8)²) ≈ 10 Ω` — obvod je takmer v rezonancii,
  reaktancie sa skoro vyrušia a prúd obmedzuje hlavne `R`.

## Doplnené z osnov

### Modelovanie v Autodesk Inventor / Fusion 360

1. **Náčrt (2D Sketch)** na rovine: čiary, kružnice, oblúky. Tvar sa určí
   **geometrickými väzbami** (rovnobežnosť, kolmosť, zhodnosť, sústrednosť…)
   a **kótami**; plne určený náčrt sa pri zmene kóty správne prekreslí.
2. **3D prvky** z náčrtu: vysunutie (*Extrude*), rotácia (*Revolve*),
   ťahanie po krivke (*Sweep*), prechod medzi profilmi (*Loft*), otvor
   (*Hole*), zaoblenie (*Fillet*), skosenie (*Chamfer*), škrupina (*Shell*),
   pole a zrkadlenie (*Pattern*, *Mirror*).
3. **Prehliadač (Model Browser)** ukazuje strom prvkov v poradí vzniku;
   model je **parametrický**, prvok sa dá kedykoľvek upraviť.
4. **Zostava** (Inventor `.iam`, súčiastka `.ipt`, výkres `.idw`/`.dwg`)
   spája súčiastky **väzbami**: zhoda/proti sebe (*Mate*), uhol (*Angle*),
   dotyk (*Tangent*), vloženie čapu do otvoru (*Insert*); vo Fusion 360 sa
   používajú *Joints*.
5. **Kontrola kolízií** (*Inspect → Analyze Interference*) ukáže, kde sa
   súčiastky prekrývajú, ešte pred tlačou.
6. **Export na tlač:** *Export → STL* (alebo 3MF), jednotky **mm**, vyššie
   rozlíšenie siete, aby oblúky neboli hranaté.

### Technický výkres ako predloha modelu

Model sa často kreslí podľa 2D výkresu, preto treba výkres vedieť čítať:

- **formáty** radu A: A4 `210 × 297 mm`, A3 `297 × 420 mm`, A0 `841 × 1189 mm` (1 m²),
- **mierky:** skutočná `1:1`, zmenšenia `1:2, 1:5, 1:10`, zväčšenia `2:1, 5:1`;
  na výkrese sú vždy skutočné rozmery,
- **čiary:** hrubá plná – viditeľné hrany; tenká plná – kótovacie a pomocné
  čiary, šrafy; tenká čiarkovaná – neviditeľné hrany; tenká bodkočiarkovaná –
  osi a stredy otvorov,
- **pravouhlé premietanie v 1. kvadrante** (európska metóda): hlavný pohľad
  je nárys, **pôdorys** je pod ním, **bokorys zľava** je vpravo od nárysu,
- **rez** ukáže vnútro súčiastky; rovina rezu sa označí (A–A) a rezná
  plocha sa šrafuje tenkými čiarami pod 45°,
- **kótovanie:** kótovacia čiara so šípkami, pomocné kótovacie čiary, kótovacie
  číslo v **mm bez jednotky**; `⌀` priemer, `R` polomer. Funkčné kótovanie
  vychádza z rozmerov dôležitých pre funkciu, technologické z postupu výroby.

### Prenos G-code do tlačiarne

| Spôsob | Ako | Poznámka |
| --- | --- | --- |
| SD karta / USB kľúč | slicer uloží `.gcode`, karta sa vloží do tlačiarne | najčastejšie, tlač nezávisí od PC |
| USB kábel | PC posiela príkazy cez virtuálny sériový port (slicer, Pronterface) | PC musí byť zapnuté celý čas |
| sieť (Wi-Fi, Ethernet) | OctoPrint na Raspberry Pi, PrusaLink/PrusaConnect, cloud výrobcu | vzdialené spustenie, kamera, sledovanie teplôt |

Pred odoslaním treba skontrolovať, že G-code je vytvorený pre **rovnaký
model tlačiarne a priemer dýzy** a správny materiál.

### Kalibrácia, údržba a chyby tlače

- **Vyrovnanie podložky:** ručne skrutkami (papier medzi dýzou a podložkou
  musí ľahko drhnúť) alebo automaticky snímačom (mapa podložky, `G29`).
- **Z-offset** nastaví výšku prvej vrstvy; príliš vysoko → neprilne, príliš
  nízko → dýza drhne a materiál nevychádza.
- **Príprava:** podložka sa odmastí izopropylalkoholom, filament sa
  skladuje v suchu; údržba: čistenie dýzy, mazanie vedení, napnutie remeňov.

| Chyba | Príčina | Náprava |
| --- | --- | --- |
| odlepenie rohov (*warping*) | zmršťovanie pri chladnutí, slabá priľnavosť | vyhrievaná podložka, brim, odmastenie, uzavretá komora (ABS) |
| nitkovanie (*stringing*) | materiál vyteká pri presunoch | retraction, nižšia teplota |
| podextrúzia (medzery, slabé steny) | upchatá dýza, nízka teplota, vlhký filament | vyčistiť dýzu, zvýšiť teplotu, vysušiť filament |
| rozšírená prvá vrstva (*elephant foot*) | dýza príliš nízko, horúca podložka | upraviť Z-offset, znížiť teplotu podložky |
| posun vrstiev (*layer shift*) | uvoľnený remeň, kolízia, vysoká rýchlosť | napnúť remene, znížiť rýchlosť |

### BOZP pri 3D tlači

Dýza má 190 – 260 °C a podložka do 110 °C – nedotýkať sa počas tlače ani
hneď po nej. Pohyblivé osi môžu privrieť prsty. Tlačiareň sa nenecháva dlho
bez dozoru (riziko požiaru), miestnosť sa vetrá (výpary ABS, jemné častice).
Výtlačok sa odoberá špachtľou smerom od tela, pri údržbe sa tlačiareň
odpojí zo siete. Pri živicovej tlači (SLA) sa nosia rukavice a okuliare.

### Rezistor, kondenzátor a cievka – výpočet z parametrov

**Rezistor:** odpor vodiča `R = ρ · l / S` (ρ medi ≈ 0,0178 Ω·mm²/m),
teplotná závislosť `R_ϑ = R₂₀ · (1 + α·Δϑ)` (α medi ≈ 0,0039 K⁻¹),
vodivosť `G = 1/R` [S]. Medený vodič 100 m, 1,5 mm²:
`R = 0,0178 · 100 / 1,5 ≈ 1,19 Ω`; pri 70 °C `1,19 · (1 + 0,0039 · 50) ≈ 1,42 Ω`.

**Kondenzátor:** `C = Q / U`, doskový `C = ε₀ · εᵣ · S / d`,
`ε₀ = 8,854 · 10⁻¹² F/m`. Pre `S = 1 cm²`, `d = 0,1 mm`, `εᵣ = 5`:
`C = 8,854·10⁻¹² · 5 · 10⁻⁴ / 10⁻⁴ ≈ 44 pF`. Dielektrikum sa v poli
**polarizuje**, preto zväčšuje kapacitu `εᵣ`-krát.

**Cievka:** `L = μ₀ · μᵣ · N² · S / l`, `μ₀ = 4π · 10⁻⁷ H/m`. Vzduchová
cievka `N = 100`, `S = 1 cm²`, `l = 5 cm`:
`L = 4π·10⁻⁷ · 10⁴ · 10⁻⁴ / 0,05 ≈ 25 µH`. Pri zmene prúdu sa indukuje
napätie `u = −L · Δi/Δt` (indukčný zákon `u = −N · ΔΦ/Δt`, znamienko
podľa Lenzovho pravidla). Vzájomná indukčnosť dvoch cievok `M = k · √(L₁ · L₂)`.

### Výkon v striedavom obvode s R, L, C

Pri fázovom posune `φ` medzi napätím a prúdom:

- činný výkon `P = U · I · cos φ` [W] – mení sa na teplo/prácu,
- jalový výkon `Q = U · I · sin φ` [var] – energia sa prelieva medzi zdrojom a L, C,
- zdanlivý výkon `S = U · I` [VA], `S² = P² + Q²`, **účinník** `cos φ = P / S`.

Ideálny R: `φ = 0`, len činný výkon. Ideálna L alebo C: `φ = ±90°`, `P = 0`.
Príklad: `230 V`, `2 A`, `cos φ = 0,8` → `S = 460 VA`, `P = 368 W`, `Q = 276 var`.
Činný výkon meria **wattmeter** (prúdová cievka v sérii, napäťová paralelne).

### Meranie R, L, C

- **Priamo:** ohmmetrom, multimetrom s funkciou kapacity.
- **V-A metóda** `R = U / I`: pri **malých odporoch** je voltmeter priamo na
  rezistore (chybu robí prúd voltmetra), pri **veľkých odporoch** je
  ampérmeter priamo v sérii s rezistorom (chybu robí úbytok na ampérmetri).
- **Wheatstonov mostík:** dve vetvy `R1–R2` a `R3–Rx`, medzi stredmi
  galvanometer. Vyvážený (galvanometer ukazuje 0), keď `R1/R2 = R3/Rx`,
  teda `Rx = R2 · R3 / R1`.
- **C striedavou V-A metódou:** `X_C = U/I`, `C = 1 / (2πf · X_C)`.
- **L striedavou V-A metódou:** `Z = U/I`, odpor vinutia `R` sa zmeria
  jednosmerne, `X_L = √(Z² − R²)`, `L = X_L / (2πf)`.
  Príklad pri 50 Hz: `10 V`, `0,1 A` → `Z = 100 Ω`; `R = 60 Ω` →
  `X_L = 80 Ω` → `L = 80 / 314 ≈ 0,25 H`.

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ opísať hlavné princípy 3D tlače — *CAD a miesto 3D tlače v návrhu*, *Technológie 3D tlače a materiály* · Odborná prax [3DP], 2. r.
- ✅ charakterizovať časti školských 3D tlačiarní — *3D tlačiareň ako stroj* · Odborná prax [3DP], 2. r.
- ✅ vysvetliť pojem slicer, konfigurovať tlačové profily a vygenerovať `.gcode` — *Softvér pre 3D tlač*, *Nastavenie 3D tlače*, *Základné príkazy G-code* · Odborná prax [3DP], 2. r.
- ➕ používať nástroje CAD (náčrt, prvky, prehliadač súčastí, väzby v zostave, kontrola kolízií, export) — *Modelovanie v Autodesk Inventor / Fusion 360* · Odborná prax [3DP], 2. r.
- ➕ vyhotoviť 3D model podľa 2D predlohy: formáty, mierky, čiary, pravouhlé premietanie, rezy, kótovanie — *Technický výkres ako predloha modelu* · Technické kreslenie, 1. r.; Odborná prax [CTK], 1. r.
- ➕ charakterizovať prenos informácií medzi PC a 3D tlačiarňou a preniesť `.gcode` — *Prenos G-code do tlačiarne* · Odborná prax [3DP], 2. r.
- ➕ kalibrovať stôl a výšku trysky, upraviť profil podľa chýb a vykonať údržbu — *Kalibrácia, údržba a chyby tlače* · Odborná prax [3DP], 2. r.
- ➕ dodržiavať BOZP pri práci s 3D tlačiarňou — *BOZP pri 3D tlači* · Odborná prax [3DP], 2. r.
- ➕ charakterizovať rezistor, kondenzátor a cievku a vypočítať R, C, L z parametrov — *Rezistor, kondenzátor a cievka – výpočet z parametrov* · Elektrotechnika, 1. r.
- ✅ vypočítať výslednú kapacitu a odpor sériového a paralelného spojenia — *Radenie R, L, C* · Elektrotechnika, 1. r.
- ✅ vypočítať energiu elektrostatického a magnetického poľa — *Správanie v striedavom obvode* · Elektrotechnika, 1. r.
- ✅ navrhnúť rezonančný LC obvod (Thomsonov vzorec) — *Prvky R, L a C v jednosmernom a striedavom obvode*, *Riešený príklad* · Elektrotechnické merania, 3. r.
- ➕ zmerať činný striedavý výkon a vysvetliť P, Q, S a účinník — *Výkon v striedavom obvode s R, L, C* · Elektrotechnické merania, 3. r.
- ➕ zmerať R, C, L priamo, V-A metódou a Wheatstonovým mostíkom — *Meranie R, L, C* · Elektrotechnické merania, 3. r.

## Krátka ústna odpoveď

CAD vytvára model a slicer ho rozdelí na vrstvy a preloží do G-code. 3D tlačiareň je číslicovo riadený stroj s rámom, osami, krokovými motormi, extrudérom, hotendom, podložkou, snímačmi a riadiacou doskou. Kvalitu určujú teploty, výška vrstvy, rýchlosť, výplň, podpory a priľnavosť. V elektrickej časti treba rozumieť správaniu rezistora, cievky a kondenzátora v DC aj AC; platia vzťahy pre Ohmov zákon, reaktancie a RLC rezonanciu.

## Kontrolné otázky

> [!question]- Opíš postup od nápadu po výtlačok.
> Model v CAD → kontrola → export do STL/3MF → slicer (nastavenie, vrstvy) →
> G-code → tlačiareň (homing, ohrev, prvá vrstva) → dokončenie a úprava.

> [!question]- Z akých častí sa skladá FDM tlačiareň?
> Rám s osami X/Y/Z, krokové motory, extrudér, hotend s dýzou, vyhrievaná
> podložka, riadiaca doska so snímačmi, zdroj, displej.

> [!question]- Ktoré parametre nastavuješ v sliceri?
> Materiál a teploty, výšku vrstvy, steny, výplň, rýchlosť, retraction,
> podpory, priľnavosť (brim, raft), chladenie.

> [!question]- Aký je rozdiel medzi STL a G-code?
> STL je len geometria (trojuholníková sieť). G-code je postupnosť príkazov
> pre stroj, vznikne v sliceri.

> [!question]- Ako sa správa cievka a kondenzátor v jednosmernom obvode?
> Ideálna cievka v ustálenom stave ako skrat, nabitý kondenzátor ako rozpojený
> obvod.

> [!question]- Ako závisí reaktancia cievky a kondenzátora od frekvencie?
> `X_L = 2πfL` s frekvenciou rastie, `X_C = 1/(2πfC)` klesá.

> [!question]- Ako vypočítaš celkovú kapacitu dvoch kondenzátorov paralelne a sériovo?
> Paralelne `C = C1 + C2`, sériovo `1/C = 1/C1 + 1/C2`.

> [!question]- Kedy nastane rezonancia RLC obvodu?
> Keď `X_L = X_C`, pri `f₀ = 1 / (2π√(LC))`.

> [!question]- Ako vznikne v Inventore súčiastka a ako sa spoja súčiastky do zostavy?
> Najprv plne určený 2D náčrt s väzbami a kótami, potom 3D prvky (vysunutie,
> rotácia, otvor, zaoblenie). Súčiastky sa v zostave spoja väzbami (Mate,
> Angle, Insert) a skontroluje sa kolízia.

> [!question]- Kde je pôdorys a bokorys pri premietaní v 1. kvadrante?
> Pôdorys je pod nárysom, bokorys zľava je vpravo od nárysu. Kóty sa píšu
> v mm bez jednotky.

> [!question]- Akými spôsobmi sa dostane G-code do tlačiarne?
> SD kartou alebo USB kľúčom, USB káblom z PC (sériový port) alebo sieťou
> (OctoPrint, PrusaLink, cloud výrobcu).

> [!question]- Čo je Z-offset a ako sa prejaví zlé nastavenie?
> Výška dýzy nad podložkou pri prvej vrstve. Príliš vysoko: vrstva neprilne.
> Príliš nízko: dýza drhne, materiál nevychádza, vznikne elephant foot.

> [!question]- Čo spôsobuje warping a ako mu predísť?
> Zmršťovanie materiálu pri chladnutí odlepí rohy. Pomôže vyhrievaná a
> odmastená podložka, brim a pri ABS uzavretá komora.

> [!question]- Na čo treba dávať pozor pri práci s 3D tlačiarňou (BOZP)?
> Horúca dýza a podložka, pohyblivé osi, riziko požiaru (nenechávať bez
> dozoru), výpary – vetrať, pri údržbe odpojiť zo siete.

> [!question]- Ako závisí odpor vodiča od rozmerov a teploty?
> `R = ρ·l/S`, rastie s dĺžkou a klesá s prierezom. Pri kovoch rastie
> s teplotou: `R_ϑ = R₂₀·(1 + α·Δϑ)`.

> [!question]- Od čoho závisí kapacita kondenzátora a indukčnosť cievky?
> `C = ε₀·εᵣ·S/d` (plocha dosiek, vzdialenosť, dielektrikum).
> `L = μ₀·μᵣ·N²·S/l` (počet závitov na druhú, prierez, dĺžka, jadro).

> [!question]- Aký je rozdiel medzi činným, jalovým a zdanlivým výkonom?
> Činný `P = UI·cos φ` [W] sa spotrebuje, jalový `Q = UI·sin φ` [var] sa
> prelieva medzi zdrojom a L, C, zdanlivý `S = UI` [VA]; `S² = P² + Q²`.

> [!question]- Ako zmeriaš indukčnosť cievky V-A metódou?
> Pri striedavom prúde `Z = U/I`, odpor vinutia `R` zmeriam jednosmerne
> (ohmmetrom), potom `X_L = √(Z² − R²)` a `L = X_L/(2πf)`.

> [!question]- Kedy je Wheatstonov mostík vyvážený?
> Keď galvanometer ukazuje nulu, `R1/R2 = R3/Rx`, z toho `Rx = R2·R3/R1`.
