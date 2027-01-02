---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T05 – Polovodiče

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T05)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> POLOVODIČE – rozdelenie materiálov z hľadiska elektrickej vodivosti, typy polovodičov, typy vodivosti, PN priechod, priebehy signálov po usmernení, usmerňovače, diódy, tyristory, triak, tranzistor

## Rozdelenie materiálov podľa elektrickej vodivosti

Podľa vodivosti rozlišujeme:

- **vodiče** — majú veľa voľných nosičov náboja, malý odpor a dobre vedú prúd; patria sem kovy,
- **izolanty** — elektróny sú silno viazané, vodivosť je veľmi malá; príkladom je sklo alebo plast,
- **polovodiče** — vodivosť leží medzi nimi a výrazne závisí od teploty, osvetlenia a prímesí; typické sú kremík a germánium.

Pri polovodiči sa so zvyšujúcou teplotou zvyšuje počet voľných nosičov, takže odpor má zvyčajne záporný teplotný koeficient. Vodivosť možno riadene meniť dopovaním.

## Typy polovodičov a typy vodivosti

Čistý polovodič je **vlastný (intrinzický)**. V kryštálovej mriežke vznikajú dvojice elektrón–diera. Pridaním prímesi vznikne **prímesový (extrinzický)** polovodič:

- pri type **N** sa pridáva donor s väčším počtom valenčných elektrónov; väčšinovými nosičmi sú elektróny,
- pri type **P** sa pridáva akceptor; vznikajú diery a tie sú väčšinovými nosičmi.

Elektróny aj diery sa pohybujú a vytvárajú prúd. Hovoríme teda o elektrónovej a dierovej vodivosti. Polovodičové súčiastky využívajú aj zmenu vodivosti pôsobením svetla alebo elektrického poľa.

## PN priechod

Spojením materiálu P a N vznikne PN priechod. Na rozhraní sa elektróny a diery rekombinujú a vytvorí sa ochudobnená oblasť bez voľných nosičov. V nej vzniká vnútorné elektrické pole a potenciálová bariéra.

- V **priepustnom smere** je P pripojené na kladný a N na záporný pól. Bariéra sa zmenší a po prekročení približného prahového napätia začne prúd výrazne rásť.
- V **závernom smere** sa ochudobnená oblasť rozšíri a tečie iba malý záverný prúd. Pri prekročení prierazného napätia môže prúd prudko narásť, preto treba prúd obmedziť alebo použiť súčiastku určenú na prieraz.

Voltampérová charakteristika diódy je nelineárna. Reálny prúd približne opisuje Shockleyho rovnica `I = Iₛ(e^(U/(nU_T)) - 1)`, na maturitnej úrovni je však podstatné rozlíšenie priepustného a záverného smeru.

## Usmerňovače a priebehy po usmernení

Usmerňovač mení striedavé napätie na jednosmerné, pulzujúce napätie:

- **jednocestný usmerňovač** prepustí iba jednu polvlnu; na výstupe sú kladné impulzy s frekvenciou siete,
- **dvojcestný stredovo odbočený** využije obe polvlny pomocou dvoch diód,
- **Graetzov mostík** používa štyri diódy; v každej polvlne vedú dve a polarita na záťaži ostáva rovnaká.

Pri sínusovom vstupe je po úplnom usmernení priebeh približne `|sin|`, teda frekvencia zvlnenia je dvojnásobná. Kondenzátor za usmerňovačom sa nabije k vrcholu a medzi vrcholmi sa vybíja do záťaže, čím zmenší zvlnenie. Približne platí `ΔU ≈ I_z/(f_z C)`, kde `f_z` je frekvencia zvlnenia. Za filtrom môže byť stabilizátor.

## Diódy

Dióda je dvojpólová súčiastka s PN priechodom. Typy a použitie:

- usmerňovacia dióda pre napájacie zdroje,
- signálová a rýchla dióda pre malé a rýchle prúdy,
- Zenerova dióda v závernom prieraze na stabilizáciu napätia,
- LED, ktorá pri priepustnom prúde vyžaruje svetlo,
- fotodióda, ktorá mení osvetlenie na prúd,
- Schottkyho dióda s malým priepustným úbytkom a rýchlym spínaním.

## Tyristor, triak a tranzistor

**Tyristor (SCR)** je riadený polovodičový spínač. Po privedení impulzu na hradlo sa pri priepustnom napätí otvorí a zostane vodivý, kým prúd neklesne pod prídržný prúd. Používa sa v regulátoroch výkonu a riadených usmerňovačoch.

**Triak** je obojsmerný riadený prvok pre striedavý prúd, funkčne podobný dvom antiparalelne zapojeným tyristorom. Fázovým riadením možno meniť výkon žiarovky alebo motora, pričom treba rešpektovať rušenie a bezpečné oddelenie od siete.

**Tranzistor** je trojpólová súčiastka na zosilňovanie a spínanie. BJT má emitor, bázu a kolektor; malý bázový prúd riadi väčší kolektorový prúd. MOSFET má gate, source a drain; gate riadi kanál elektrickým poľom a v ustálenom stave odoberá ideálne zanedbateľný prúd. Pri spínaní musí byť zohľadnené napätie, prúd, výkon a chladenie.

## Dôležité hodnoty

| Veličina | Hodnota |
| --- | --- |
| šírka zakázaného pásma kremíka (Si) | ≈ 1,12 eV |
| šírka zakázaného pásma germánia (Ge) | ≈ 0,66 eV |
| prahové napätie diódy Si | ≈ 0,6–0,7 V |
| prahové napätie diódy Ge | ≈ 0,2–0,3 V |
| Schottkyho dióda | ≈ 0,2–0,4 V |
| LED (podľa farby) | ≈ 1,8 V (červená) až 3,3 V (modrá, biela) |

Kremík a germánium majú **4 valenčné elektróny**. Pre typ **N** sa pridáva
prvok s 5 elektrónmi (**fosfor, arzén, antimón**), pre typ **P** prvok s 3
elektrónmi (**bór, gálium, indium**).

## Priebehy po usmernení

| Zapojenie | Počet diód | Frekvencia zvlnenia pri sieti 50 Hz | Vrchol na záťaži |
| --- | --- | --- | --- |
| jednocestné | 1 | 50 Hz | `Um − 0,7 V` |
| dvojcestné so stredným vývodom | 2 | 100 Hz | `Um − 0,7 V` |
| Graetzov mostík | 4 | 100 Hz | `Um − 1,4 V` (vedú 2 diódy) |

Postup napájacieho zdroja: **transformátor** (zníži napätie) →
**usmerňovač** → **filtračný kondenzátor** (vyhladí) → **stabilizátor**
(napr. 7805 alebo Zenerova dióda).

## Riešené príklady

**Zenerov stabilizátor:** vstup `12 V`, Zenerova dióda `5,1 V`, prúd `20 mA`.
Predradný rezistor `R = (12 − 5,1) / 0,02 = 345 Ω` → zvolím 330 Ω.

**Tranzistor NPN ako spínač relé:** relé potrebuje `Ic = 100 mA`, zosilnenie
`β = 100`, riadi sa z pinu `5 V`.

- najmenší prúd bázy `Ib = Ic / β = 1 mA`; s rezervou na istú saturáciu `≈ 3 mA`
- `R_B = (5 − 0,7) / 0,003 ≈ 1,4 kΩ` → zvolím 1,2 kΩ
- paralelne k cievke relé patrí **ochranná dióda** v závernom smere, ktorá
  zachytí napäťovú špičku pri vypnutí

## Režimy tranzistora

| Režim | Stav | Použitie |
| --- | --- | --- |
| nevodivý (*cut-off*) | bázou netečie prúd, `Ic ≈ 0` | spínač vypnutý |
| aktívny | `Ic = β · Ib` | zosilňovač |
| saturácia | tranzistor plne otvorený, `U_CE` malé | spínač zapnutý |

Typy: **bipolárne** NPN a PNP (riadené prúdom) a **unipolárne** JFET a
MOSFET (riadené napätím). V značke NPN šípka emitora smeruje **von**.

## Doplnené z osnov

### Súčiastky bez PN priechodu – termistor a varistor

Využívajú to, že odpor polovodičového materiálu sa mení s teplotou alebo
napätím.

- **Termistor NTC** (*negastor*): odpor s rastúcou teplotou **klesá**.
  Použitie: meranie teploty, obmedzenie nábehového prúdu zdroja.
- **Termistor PTC** (*pozistor*): odpor s teplotou **rastie**, nad určitou
  teplotou prudko. Použitie: vratná nadprúdová ochrana, samoregulačné ohrievanie.
- **Varistor (VDR):** odpor s rastúcim napätím prudko **klesá** (oxid
  zinočnatý ZnO). Zapája sa **paralelne** k chránenému zariadeniu: pri
  bežnom napätí nevedie, pri prepätí vedie a prepätie zvedie.

### Parametre a VACH diódy

**VACH** (voltampérová charakteristika) usmerňovacej diódy: v priepustnom
smere tečie prúd až po prahovom napätí (Si ≈ 0,7 V) a potom rýchlo rastie;
v závernom smere tečie len malý záverný prúd `I_R`, kým sa nedosiahne
prierazné napätie.

| Medzné parametre (nesmú sa prekročiť) | Prevádzkové parametre |
| --- | --- |
| `U_RRM` – max. opakovateľné špičkové záverné napätie | `U_F` – úbytok v priepustnom smere pri danom prúde |
| `I_F(AV)` – max. stredný priepustný prúd | `I_R` – záverný prúd |
| `I_FSM` – max. nárazový prúd (krátkodobo) | `t_rr` – zotavovacia doba pri prepnutí do záverného smeru |
| `P_tot` – max. stratový výkon, `ϑ_j` – max. teplota priechodu | `C_j` – kapacita priechodu |

Príklad: **1N4007** má `U_RRM = 1000 V`, `I_F(AV) = 1 A`, `I_FSM = 30 A`.

**Zenerova dióda** vo VACH: v závernom smere pri Zenerovom napätí `U_Z` sa
prúd výrazne mení, ale napätie ostáva takmer rovnaké (strmá časť
charakteristiky). Preto sa zapája **záverne** s predradným rezistorom
a napätie na záťaži paralelnej k dióde drží na `U_Z`; rezistor preberá rozdiel
napätí.

### Vysokofrekvenčné diódy

- **hrotová dióda** – veľmi malá plocha priechodu, malá kapacita; detekcia vf signálov,
- **Schottkyho dióda** – priechod kov–polovodič, vedú len väčšinové nosiče,
  takže sa veľmi rýchlo prepína a má malý úbytok (spínané zdroje),
- **kapacitná dióda (varikap)** – záverne polarizovaný priechod sa správa
  ako kondenzátor, jeho **kapacita s rastúcim záverným napätím klesá**;
  ladenie oscilátorov a prijímačov napätím,
- **PIN dióda** – medzi P a N je nedotovaná vrstva I; vo vf technike pracuje
  ako prúdom riadený odpor alebo spínač (atenuátory, prepínače antén),
- **tunelová dióda** – veľmi silno dopovaná, má oblasť záporného
  diferenciálneho odporu; mikrovlnné oscilátory.

### Tranzistorový jav a rovnice bipolárneho tranzistora

Tranzistory delíme na **bipolárne** (NPN, PNP; vedú elektróny aj diery,
riadené prúdom bázy) a **unipolárne** (JFET, MOSFET; vedie jeden druh
nosičov, riadené napätím).

**Tranzistorový jav (NPN):** emitor je silno dopovaný, báza veľmi tenká a
slabo dopovaná. Priechod B–E je v **priepustnom** smere, priechod B–C v
**závernom**. Elektróny z emitora prejdú do bázy, len malá časť sa tam
rekombinuje (to je prúd bázy), väčšina (asi 99 %) difunduje cez tenkú bázu a
pole záverného priechodu ich vtiahne do kolektora. Malý prúd bázy tak riadi
veľký prúd kolektora.

Rovnice:

- `I_E = I_B + I_C` (1. Kirchhoffov zákon pre tranzistor),
- `I_C = β · I_B` (prúdový zosilňovací činiteľ v zapojení SE, typicky 50 – 500),
- `I_C = α · I_E` (v zapojení SB, `α ≈ 0,98 – 0,995`),
- `β = α / (1 − α)`, `α = β / (β + 1)`.

Príklad: `I_B = 20 µA`, `β = 150` → `I_C = 3 mA`, `I_E = 3,02 mA`.

### Zapojenia SB, SE, SK a charakteristiky tranzistora

| Vlastnosť | **SE** (spoločný emitor) | **SB** (spoločná báza) | **SK** (spoločný kolektor, emitorový sledovač) |
| --- | --- | --- | --- |
| napäťové zosilnenie | veľké | veľké | ≈ 1 (trochu menej) |
| prúdové zosilnenie | veľké (`β`) | < 1 (`α`) | veľké (`β + 1`) |
| výkonové zosilnenie | najväčšie | stredné | malé |
| vstupný odpor | stredný | malý | veľký |
| výstupný odpor | stredný | veľký | malý |
| fáza výstupu | otočená o 180° | bez zmeny | bez zmeny |
| použitie | univerzálne zosilňovače | vf zosilňovače | impedančné prispôsobenie, oddeľovací stupeň |

**Charakteristiky v zapojení SE:**

- **vstupná** `I_B = f(U_BE)` pri stálom `U_CE` – podobá sa priepustnej VACH diódy,
- **výstupná** `I_C = f(U_CE)` pri stálom `I_B` – sústava kriviek, pre každý
  `I_B` jedna; pri malom `U_CE` je oblasť **saturácie**, potom takmer
  vodorovná **aktívna** oblasť (`I_C ≈ β · I_B`), pri `I_B = 0` **záverná** oblasť.

V zapojení SB je vstupná `I_E = f(U_EB)` a výstupná `I_C = f(U_CB)` pri stálom
`I_E`; krivky sú takmer vodorovné, lebo `I_C ≈ I_E`.

### Unipolárne tranzistory JFET a MOSFET

Vývody: **G** (gate, hradlo), **S** (source, emitor), **D** (drain, kolektor).
Riadi ich napätie `U_GS`, prúd hradla je takmer nulový (veľký vstupný odpor).

- **JFET:** kanál N medzi S a D, hradlo tvorí PN priechod. Záverné napätie
  na hradle rozširuje ochudobnenú oblasť a **zužuje kanál**; pri napätí
  zovretia `U_GS(off)` kanál zanikne. Bez napätia na hradle vedie
  (ochudobňovací typ).
- **MOSFET:** hradlo je od kanála izolované tenkou vrstvou SiO₂.
  - s **indukovaným kanálom** (obohacovací typ): bez napätia nevedie, kanál
    vznikne až pri `U_GS > U_th` (prahové napätie); najčastejší spínač,
  - so **zabudovaným kanálom** (ochudobňovací typ): vedie aj pri `U_GS = 0`.
- **MOSFET s plávajúcim hradlom:** pod riadiacim hradlom je izolované
  **plávajúce hradlo**; náboj na ňom zostane aj po vypnutí a zmení prahové
  napätie tranzistora. Takto si bunka pamätá bit – základ pamätí EPROM,
  EEPROM a **Flash** (USB kľúč, SSD).

**Hybridné (H) rovnice** – štvorpól pre malé signály, používajú sa najmä pri
bipolárnom tranzistore:

`u₁ = h₁₁ · i₁ + h₁₂ · u₂`, `i₂ = h₂₁ · i₁ + h₂₂ · u₂`

`h₁₁` – vstupný odpor [Ω], `h₁₂` – spätný napäťový prenos, `h₂₁` – prúdový
zosilňovací činiteľ (`h₂₁ₑ = β`), `h₂₂` – výstupná vodivosť [S].

**Admitančné (Y) rovnice** – používajú sa najmä pri unipolárnom tranzistore:

`i₁ = y₁₁ · u₁ + y₁₂ · u₂`, `i₂ = y₂₁ · u₁ + y₂₂ · u₂`

`y₂₁` je **strmosť** `S = ΔI_D / ΔU_GS` [mA/V] – o koľko sa zmení prúd
drainu pri zmene napätia hradla.

### Diak a integrované obvody

**Diak** je obojsmerný spínací prvok bez riadiacej elektródy. Nevedie, kým
napätie v ktoromkoľvek smere neprekročí **spínacie napätie** (typ DB3 asi
30 V), potom náhle zopne. Používa sa na **zapaľovanie triaku** vo fázovej
regulácii (stmievač: RC článok + diak + triak).

**Integrovaný obvod (IO)** má na jednom kremíkovom čipe tranzistory, diódy,
rezistory a ich prepojenia. Delíme ich na analógové (operačné zosilňovače,
stabilizátory) a číslicové (hradlá, procesory, pamäte). Najpoužívanejšia je
**planárna technológia** na kremíkovej doske (*wafer*): oxidácia povrchu →
fotolitografia (maska určí, kde sa leptá) → dopovanie difúziou alebo
iónovou implantáciou → metalizácia spojov → rozrezanie na čipy, zapuzdrenie.

### Trojfázový usmerňovač, násobiče napätia a filtre

- **Trojfázový mostíkový usmerňovač** má **6 diód** a využíva obe polvlny
  všetkých troch fáz: zvlnenie má `6 · 50 = 300 Hz` a je veľmi malé, takže
  stačí malý filter (priemyselné zdroje, nabíjačky, alternátor v aute).
  Jednocestný trojfázový usmerňovač (3 diódy a stredný vodič) má zvlnenie 150 Hz.
- **Zdvojovač napätia** (dve diódy a dva kondenzátory): kondenzátory sa
  nabíjajú v rôznych polvlnách a ich napätia sa sčítajú, naprázdno
  `U ≈ 2 · Um`. **Násobič** (kaskáda) pridáva ďalšie dvojice dióda –
  kondenzátor, každá pridá približne `Um`. Dáva vysoké napätie pri malom
  prúde (CRT obrazovky, laserové tlačiarne); pri záťaži napätie klesá.
- **Filtre v zdroji** sú dolné priepusti, ktoré prepustia jednosmernú zložku
  a potlačia zvlnenie: kondenzátorový (C), RC, LC (tlmivka v sérii,
  kondenzátor paralelne) a Π-filter (C–L–C). Druhy frekvenčných filtrov
  všeobecne: dolná priepusť, horná priepusť, pásmová priepusť, pásmová
  zádrž; medzná frekvencia RC článku `f_m = 1 / (2πRC)`.
- **Stabilizátory:** parametrický so Zenerovou diódou, integrované
  stabilizátory (7805 = +5 V, 7812 = +12 V, 7905 = −5 V) a impulzné
  (spínané) zdroje s vyššou účinnosťou.

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ opísať stavbu hmoty a rozdeliť látky podľa vodivosti — *Rozdelenie materiálov podľa elektrickej vodivosti* · Elektrotechnika, 1. r.
- ✅ vysvetliť vlastnú a nevlastnú vodivosť polovodičov — *Typy polovodičov a typy vodivosti*, *Dôležité hodnoty* · Elektronika, 2. r.
- ➕ uviesť polovodičové súčiastky bez PN priechodu (termistory, varistory) — *Súčiastky bez PN priechodu – termistor a varistor* · Elektronika, 2. r.
- ✅ vysvetliť javy v PN priechode a usmerňovací efekt — *PN priechod* · Elektronika, 2. r.
- ➕ vymenovať typy diód, uviesť medzné a prevádzkové parametre a nakresliť VACH usmerňovacej diódy — *Parametre a VACH diódy* (typy v *Diódy*) · Elektronika, 2. r.
- ➕ popísať Zenerovu diódu a princíp stabilizácie vo VACH — *Parametre a VACH diódy* (výpočet v *Riešené príklady*) · Elektronika, 2. r.
- ➕ charakterizovať vysokofrekvenčné diódy — *Vysokofrekvenčné diódy* · Elektronika, 2. r.
- ➕ uviesť rozdelenie tranzistorov, vysvetliť tranzistorový jav a napísať rovnice tranzistora — *Tranzistorový jav a rovnice bipolárneho tranzistora* · Elektronika, 2. r.
- ➕ nakresliť a vysvetliť VACH tranzistora v SB a SE a uviesť vlastnosti zapojení SB, SE, SK — *Zapojenia SB, SE, SK a charakteristiky tranzistora* · Elektronika, 2. r.
- ➕ popísať JFET a MOSFET (aj s plávajúcim hradlom) a napísať H a Y rovnice — *Unipolárne tranzistory JFET a MOSFET* · Elektronika, 2. r.
- ✅ popísať tyristor a triak a ich aplikácie — *Tyristor, triak a tranzistor* · Elektronika, 2. r.
- ➕ popísať diak a charakterizovať integrované obvody a technológiu ich výroby — *Diak a integrované obvody* · Elektronika, 2. r.
- ✅ nakresliť a vysvetliť jednofázové jednocestné a dvojcestné usmerňovače — *Usmerňovače a priebehy po usmernení*, *Priebehy po usmernení* · Elektronika, 2. r.
- ➕ uviesť príklad trojfázového usmerňovača a vysvetliť zdvojovače a násobiče napätia — *Trojfázový usmerňovač, násobiče napätia a filtre* · Elektronika, 2. r.; Elektrotechnické merania, 3. r.
- ➕ objasniť filtráciu, druhy frekvenčných filtrov a význam stabilizátorov — *Trojfázový usmerňovač, násobiče napätia a filtre* (kondenzátorový filter v *Usmerňovače a priebehy po usmernení*) · Elektronika, 2. r.

## Krátka ústna odpoveď

Polovodiče majú vodivosť medzi vodičmi a izolantmi a možno ju meniť dopovaním. Typ N vedie najmä elektrónmi, typ P dierami; ich spojením vznikne PN priechod. Dióda vedie v priepustnom smere, v závernom takmer nie, pričom diódy tvoria jednocestné, dvojcestné a mostíkové usmerňovače. Po usmernení dostaneme pulzujúce napätie a kondenzátor zmenší zvlnenie. Tyristor a triak sú riadené výkonové spínače a tranzistor sa používa ako zosilňovač alebo elektronický spínač.

Dióda usmerňuje; jednocestný usmerňovač využije jednu polvlnu, mostíkový obe. Filtračný kondenzátor vyhladzuje zvlnenie. Zenerova dióda stabilizuje napätie v závernom prieraze, LED mení energiu na svetlo. Tranzistor je spínač alebo zosilňovač (BJT: báza, kolektor, emitor; MOSFET: gate, drain, source). Tyristor sa po zapnutí drží vodivý, triak spína obe polarity striedavého prúdu.

## Kontrolné otázky

> [!question]- Ako rozdeľujeme materiály podľa vodivosti?
> Vodiče (kovy, veľa voľných elektrónov), izolanty (sklo, plast), polovodiče
> (Si, Ge) – vodivosť medzi nimi, rastie s teplotou a dopovaním.

> [!question]- Ako vznikne polovodič typu N a P?
> N: dopovanie 5-mocným prvkom (fosfor, arzén), väčšinové nosiče elektróny.
> P: 3-mocným prvkom (bór, gálium), väčšinové nosiče diery.

> [!question]- Čo sa deje na PN priechode v priepustnom a závernom smere?
> Priepustný (+ na P): bariéra sa zúži, nad ~0,7 V (Si) tečie prúd. Záverný:
> ochudobnená oblasť sa rozšíri, tečie len malý záverný prúd až po prieraz.

> [!question]- Porovnaj jednocestný a mostíkový usmerňovač.
> Jednocestný (1 dióda) prepustí jednu polvlnu, zvlnenie 50 Hz. Graetzov
> mostík (4 diódy) využije obe polvlny, zvlnenie 100 Hz, ľahšie sa filtruje.

> [!question]- Na čo slúži Zenerova dióda?
> Pracuje v závernom prieraze a drží stále napätie – stabilizácia napätia.

> [!question]- Aký je rozdiel medzi tyristorom a triakom?
> Tyristor vedie len jedným smerom a po zapálení hradlom ostane vodivý, kým
> prúd neklesne pod prídržný. Triak vedie oboma smermi – striedavý prúd
> (stmievače, regulácia motorov).

> [!question]- Ako funguje tranzistor ako spínač?
> Malý prúd bázy otvorí BJT do saturácie a záťaž napája prúd kolektorom.
> Napätie na gate otvorí MOSFET do lineárnej (odporovej) oblasti a prúd tečie
> cez drain. Bez riadenia je tranzistor zatvorený.

> [!question]- Aký je rozdiel medzi termistorom NTC, PTC a varistorom?
> NTC: odpor s teplotou klesá (meranie teploty). PTC: odpor s teplotou rastie
> (nadprúdová ochrana). Varistor: odpor klesá s napätím, chráni pred prepätím.

> [!question]- Vymenuj medzné a prevádzkové parametre diódy.
> Medzné: `U_RRM`, `I_F(AV)`, `I_FSM`, `P_tot`, max. teplota priechodu.
> Prevádzkové: úbytok `U_F`, záverný prúd `I_R`, zotavovacia doba `t_rr`,
> kapacita priechodu.

> [!question]- Ako vyzerá VACH Zenerovej diódy a prečo stabilizuje?
> V závernom smere pri `U_Z` je charakteristika takmer zvislá – prúd sa mení
> vo veľkom rozsahu, napätie skoro nie. S predradným rezistorom preto drží
> stále napätie na záťaži.

> [!question]- Ako funguje varikap a kde sa používa?
> Záverne polarizovaný PN priechod sa správa ako kondenzátor, ktorého kapacita
> klesá s rastúcim záverným napätím. Ladenie oscilátorov a prijímačov napätím.

> [!question]- Vysvetli tranzistorový jav.
> B–E je v priepustnom, B–C v závernom smere. Nosiče z emitora prejdú tenkou
> bázou, len malá časť sa rekombinuje (`I_B`), väčšinu vtiahne pole do
> kolektora (`I_C`). Platí `I_E = I_B + I_C`, `I_C = β·I_B`.

> [!question]- Ktoré zapojenie tranzistora otáča fázu a ktoré má zosilnenie napätia ≈ 1?
> SE otáča fázu o 180° a má najväčšie výkonové zosilnenie. SK (emitorový
> sledovač) má napäťové zosilnenie ≈ 1, veľký vstupný a malý výstupný odpor.

> [!question]- Aký je rozdiel medzi MOSFETom s indukovaným a so zabudovaným kanálom?
> S indukovaným kanálom bez napätia na hradle nevedie, kanál vznikne až pri
> `U_GS > U_th`. So zabudovaným kanálom vedie aj pri `U_GS = 0`.

> [!question]- Ako si pamätá bit tranzistor s plávajúcim hradlom?
> Na izolovanom plávajúcom hradle zostane náboj aj bez napájania a zmení
> prahové napätie tranzistora. Je to základ EEPROM a Flash pamätí.

> [!question]- Napíš H rovnice a význam h₂₁.
> `u₁ = h₁₁·i₁ + h₁₂·u₂`, `i₂ = h₂₁·i₁ + h₂₂·u₂`. `h₂₁` je prúdový
> zosilňovací činiteľ (v SE `h₂₁ₑ = β`).

> [!question]- Na čo slúži diak?
> Obojsmerný spínací prvok bez hradla, zopne pri spínacom napätí (asi 30 V).
> Zapaľuje triak vo fázovej regulácii (stmievač).

> [!question]- Aké zvlnenie má trojfázový mostíkový usmerňovač?
> Má 6 diód a zvlnenie `6 · 50 Hz = 300 Hz`, veľmi malé, preto stačí malý filter.

> [!question]- Ako funguje zdvojovač napätia?
> Dva kondenzátory sa nabíjajú v rôznych polvlnách a ich napätia sa sčítajú,
> naprázdno `≈ 2·Um`. Kaskáda (násobič) pridá s každou dvojicou dióda –
> kondenzátor ďalšie `Um`.
