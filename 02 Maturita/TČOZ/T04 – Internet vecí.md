---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T04 – Internet vecí

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T04)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> INTERNET VECÍ – architektúra, hardvér, komponenty, programátorské rozhranie, softvér IoT, Ohmov zákon, Kirchhofove zákony

## Definícia a architektúra internetu vecí

Internet vecí (IoT) prepája fyzické objekty, senzory, akčné členy a softvérové služby cez komunikačné siete. Zariadenie meria stav prostredia, odošle údaj na spracovanie a podľa výsledku môže vykonať akciu. Architektúra sa v praxi delí na vrstvy:

1. **zariadenie/snímacia vrstva** — senzor, akčný člen a mikrokontrolér,
2. **prístupová sieť** — Ethernet, Wi-Fi, Bluetooth LE, Zigbee, LoRaWAN alebo mobilná sieť,
3. **brána a edge** — preklad protokolov, lokálne filtrovanie a reakcia s malým oneskorením,
4. **platforma/cloud** — príjem správ, databáza, analýza, pravidlá a správa zariadení,
5. **aplikácia** — dashboard, mobilná aplikácia alebo automatizované rozhranie.

Bezpečnosť, identita zariadenia, aktualizácie a správa kľúčov prechádzajú všetkými vrstvami. Nie každé IoT riešenie musí používať cloud; pri citlivých alebo časovo kritických úlohách sa časť spracovania ponechá lokálne.

## Hardvér a komponenty

Typické IoT zariadenie obsahuje:

- mikrokontrolér alebo jednodoskový počítač,
- digitálne snímače a analógové snímače s A/D prevodníkom,
- akčné členy, napríklad relé, LED, ventil alebo motor,
- GPIO piny, PWM, komunikačné rozhrania UART, I²C alebo SPI,
- pamäť programu a dát, prípadne RTC hodiny,
- komunikačný modul a anténu,
- napájanie, menič, batériu a obvod na úsporný režim,
- puzdro a ochranu pred prostredím.

Pri voľbe hardvéru sa posudzuje spotreba, dosah, priepustnosť, latencia, presnosť merania, rozsah teplôt a možnosť aktualizácie firmvéru.

## Programátorské rozhranie a softvér IoT

Na úrovni mikrokontroléra je programátorské rozhranie API alebo knižnica, ktorá poskytuje funkcie na čítanie GPIO/ADC, zápis PWM, komunikáciu a časovanie. Na úrovni siete ide o aplikačné API, napríklad REST/HTTP alebo publikovanie a odber správ cez MQTT. MQTT používa brokera a témy, čo je vhodné pre malé správy a prerušované pripojenie.

Softvérový zásobník tvoria:

- bootloader a firmware s inicializáciou a hlavnou slučkou,
- ovládače snímačov a komunikačného modulu,
- protokolová vrstva a autentifikácia,
- gateway/broker a služba na ukladanie časových radov,
- dashboard, pravidlá automatizácie a logovanie,
- bezpečné OTA aktualizácie.

Príklad logiky je: zmerať teplotu každých 10 sekúnd, hodnotu overiť proti rozsahu, publikovať ju na `dom/izba/teplota` a pri prekročení limitu zapnúť ventilátor. Do správ sa nemajú ukladať heslá ani tajné kľúče v otvorenom tvare.

## Ohmov zákon a výkon

Pre rezistor platí

`U = R·I`, `I = U/R`, `R = U/I`.

Výkon možno vypočítať ako `P = U·I = I²R = U²/R`. Ak je LED napájaná z `5 V`, má úbytok `2 V` a požadovaný prúd `10 mA`, sériový rezistor je približne

`R = (5 - 2)/0,01 = 300 Ω`.

Zvolí sa najbližšia vhodná normalizovaná hodnota a overí sa jeho výkonové zaťaženie. V IoT je výpočet dôležitý aj pre dimenzovanie batérie a regulátora.

## Kirchhoffove zákony

**Prvý Kirchhoffov zákon** pre uzol vyjadruje zachovanie náboja: súčet prúdov vtekajúcich do uzla sa rovná súčtu prúdov vytekajúcich. Algebraicky `ΣI = 0`.

**Druhý Kirchhoffov zákon** pre uzavretú slučku vyjadruje súčet napätí: `ΣU = 0`, teda zdrojové napätie sa rovná súčtu úbytkov na prvkoch. Pomocou oboch zákonov možno vypočítať prúdy v rozvetvenom obvode a skontrolovať, či elektrická časť zariadenia neprekračuje limity.

## Platformy a komunikačné technológie

| Platforma | Čo to je | Typické použitie |
| --- | --- | --- |
| **Arduino** (Uno, Nano) | mikrokontrolér bez OS, program v C/C++ | snímače, riadenie motorov, výučba |
| **ESP32 / ESP8266** | mikrokontrolér s Wi-Fi (ESP32 aj Bluetooth) | lacné sieťové IoT zariadenia |
| **Raspberry Pi** | jednodoskový počítač s Linuxom | brána, server, kamera, dashboard |

| Technológia | Dosah | Spotreba | Rýchlosť | Použitie |
| --- | --- | --- | --- | --- |
| Wi-Fi | desiatky m | vysoká | vysoká | domáce zariadenia, kamery |
| Bluetooth LE | ~10 m | veľmi nízka | nízka | nositeľná elektronika |
| Zigbee | ~10–100 m, sieť mesh | nízka | nízka | inteligentná domácnosť |
| LoRaWAN | km | veľmi nízka | veľmi nízka | poľnohospodárstvo, odpočty |
| NB-IoT / LTE-M | km (mobilná sieť) | nízka | nízka | merače, sledovanie |

**MQTT** funguje na princípe *publish/subscribe*: zariadenie publikuje správu
do témy (`dom/izba/teplota`), **broker** (napr. Mosquitto) ju doručí všetkým
odberateľom tej témy. Štandardný port je **1883**, so šifrovaním TLS **8883**.

## Príklad programu (Arduino)

```cpp
const int SENZOR = A0;      // analógový snímač teploty
const int VENTILATOR = 7;   // relé ventilátora

void setup() {
  pinMode(VENTILATOR, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int hodnota = analogRead(SENZOR);          // 0 až 1023
  float napatie = hodnota * 5.0 / 1023.0;
  float teplota = napatie * 100.0;           // LM35: 10 mV/°C
  Serial.println(teplota);
  digitalWrite(VENTILATOR, teplota > 30 ? HIGH : LOW);
  delay(1000);
}
```

`setup()` sa vykoná raz po štarte, `loop()` sa opakuje stále dokola.

## Delič napätia

`U_výst = U_vst · R2 / (R1 + R2)`

Pri `5 V` a `R1 = R2 = 10 kΩ` je na výstupe `2,5 V`. Takto sa pripája
napr. fotorezistor alebo termistor k analógovému vstupu. **Pull-up rezistor**
(napr. 10 kΩ k napájaniu) drží vstup tlačidla v definovanom stave `1`, kým
tlačidlo nie je stlačené.

## Riešený príklad – Kirchhoffove zákony

Zdroj `12 V`, `R1 = 100 Ω` v sérii s paralelnou dvojicou `R2 = R3 = 200 Ω`.

1. `R23 = (200 · 200) / (200 + 200) = 100 Ω`
2. `R = R1 + R23 = 200 Ω`, `I = 12 / 200 = 0,06 A = 60 mA`
3. `U1 = 100 · 0,06 = 6 V`, `U23 = 100 · 0,06 = 6 V`
4. `I2 = I3 = 6 / 200 = 30 mA`

Kontrola: **1. KZ** v uzle `60 mA = 30 mA + 30 mA`, **2. KZ** v slučke
`12 V = 6 V + 6 V`.

## Výdrž batérie

`t = kapacita / priemerný prúd`. Batéria `2000 mAh` pri priemernom odbere
`20 mA` vydrží asi `100 h`. Preto IoT zariadenia väčšinu času **spia**
(*deep sleep*, odber v µA) a prebudia sa len na meranie a odoslanie.

## Doplnené z osnov

### Referenčný model IoT (Cisco, 7 úrovní)

| Úroveň | Názov | Čo sa tu deje |
| --- | --- | --- |
| 1 | fyzické zariadenia a riadiace jednotky | snímače, akčné členy, mikrokontroléry – „veci“ |
| 2 | konektivita | prenos údajov: Wi-Fi, BLE, Zigbee, LoRaWAN, Ethernet, brány |
| 3 | edge (fog) computing | prvé spracovanie blízko zariadenia: filtrovanie, prevod formátov, okamžitá reakcia |
| 4 | akumulácia dát | ukladanie údajov v pohybe do úložiska (databáza, súbory) |
| 5 | abstrakcia dát | zjednotenie a indexovanie údajov z rôznych zdrojov |
| 6 | aplikácia | dashboardy, analýzy, riadiace a mobilné aplikácie |
| 7 | spolupráca a procesy | ľudia a firemné procesy, ktoré na základe údajov konajú |

Hlavná myšlienka: údaje tečú zdola nahor (od snímača k človeku), riadenie
zhora nadol. Príklady IoT zariadení: inteligentný termostat, žiarovka,
zásuvka, meteostanica, inteligentný elektromer, kamera, nositeľný náramok,
snímač parkovacieho miesta.

### Mikropočítač a jeho architektúra

**Mikropočítač (mikrokontrolér, MCU)** má na jednom čipe procesor, pamäť
programu, pamäť dát a vstupno-výstupné obvody. Typicky používa **harvardskú
architektúru** (oddelená pamäť programu a dát). Druhy: Arduino (AVR),
ESP32, STM32, Raspberry Pi Pico (RP2040), micro:bit; Raspberry Pi je už
jednodoskový počítač s operačným systémom.

Arduino Uno – mikrokontrolér **ATmega328P** (8-bitový AVR):

| Časť | Hodnota a úloha |
| --- | --- |
| Flash | 32 KB – program (časť zaberá bootloader) |
| SRAM | 2 KB – premenné za behu |
| EEPROM | 1 KB – údaje, ktoré prežijú vypnutie |
| takt | 16 MHz |
| digitálne piny | 14 (6 s PWM: 3, 5, 6, 9, 10, 11) |
| analógové vstupy | 6 (A0 – A5), 10-bitový A/D prevodník (0 – 1023) |
| periférie | časovače, UART, I²C, SPI, prerušenia |
| prúd pinu | odporúčane do 20 mA (absolútne max. 40 mA) |

Program sa píše v **Arduino IDE** (C/C++) alebo graficky v **mBlock**
(blokové programovanie, napr. robot mBot); **sériový monitor** zobrazuje
výpisy `Serial.println()`.

### Ovládanie akčných členov z Arduina

- **LED a jas:** `analogWrite(pin, 0..255)` vytvorí PWM; RGB LED má tri
  kanály (R, G, B), plynulým menením troch PWM hodnôt sa farby prelínajú.
- **Servomotor:** knižnica `Servo`, `servo.write(90)` nastaví uhol
  0 – 180°; riadiaci signál je impulz 1 – 2 ms každých 20 ms.
- **Jednosmerný motor:** nikdy nie priamo z pinu (príliš veľký prúd), ale
  cez **H-mostík** (L298N, L293D): vstupy `IN1/IN2` určujú smer, PWM na
  `EN` rýchlosť.
- **Krokový motor:** cez driver; unipolárny (28BYJ-48 s ULN2003), bipolárny
  (A4988, DRV8825 – signály STEP a DIR).
- **Relé a cievky:** cez tranzistor s ochrannou diódou alebo hotový modul.
- **Bzučiak:** aktívny sa len zapne, pasívny potrebuje frekvenciu `tone(pin, 1000)`.
- **Displeje:** sedemsegmentovka (segment = LED, cez rezistory), LCD 16×2
  cez I²C prevodník (knižnica `LiquidCrystal_I2C`).
- **Posuvný register 74HC595** rozšíri výstupy: 3 piny (dáta, hodiny,
  latch) ovládajú 8 výstupov, `shiftOut(dataPin, clockPin, MSBFIRST, hodnota)`.

```cpp
#include <Servo.h>
Servo s;
void setup() { s.attach(9); pinMode(5, OUTPUT); }
void loop() {
  s.write(0);   analogWrite(5, 64);   // servo 0°, LED 25 % jasu
  delay(1000);
  s.write(180); analogWrite(5, 255);  // servo 180°, LED naplno
  delay(1000);
}
```

### Snímače a ich čítanie

| Snímač | Princíp | Čítanie |
| --- | --- | --- |
| ultrazvukový HC-SR04 | meria čas odrazu zvuku | `pulseIn`, vzdialenosť `cm = t[µs] · 0,0343 / 2` |
| DHT11 / DHT22 | teplota a vlhkosť, digitálny výstup | knižnica `DHT` |
| snímač čiary (IR, TCRT5000) | čierna plocha odráža menej IR svetla | `digitalRead` / `analogRead` |
| koncový spínač, tlačidlo | kontakt | `pinMode(pin, INPUT_PULLUP)`, stlačené = `LOW` |
| IR prijímač (diaľkové ovládanie) | dekóduje kódy z ovládača | knižnica `IRremote` |
| analógový snímač (termistor, fotorezistor) | delič napätia | `analogRead` 0 – 1023 |

```cpp
const int TRIG = 9, ECHO = 10;
void setup() { pinMode(TRIG, OUTPUT); pinMode(ECHO, INPUT); Serial.begin(9600); }
void loop() {
  digitalWrite(TRIG, HIGH); delayMicroseconds(10); digitalWrite(TRIG, LOW);
  long t = pulseIn(ECHO, HIGH);       // trvanie ozveny v µs
  Serial.println(t * 0.0343 / 2);     // vzdialenosť v cm
  delay(200);
}
```

### Metóda slučkových prúdov

Obvod: vľavo zdroj `U1 = 10 V` a `R1 = 2 Ω`, vpravo zdroj `U2 = 4 V` a
`R2 = 2 Ω`, v strednej (spoločnej) vetve `R3 = 4 Ω`; oba zdroje majú kladný
pól hore. Zvolím slučkové prúdy `Ia` (ľavá slučka) a `Ib` (pravá slučka),
oba v smere hodinových ručičiek. Na spoločnom rezistore pôsobia oba prúdy
proti sebe.

1. slučka a: `Ia·(R1 + R3) − Ib·R3 = U1` → `6·Ia − 4·Ib = 10`
2. slučka b: `Ib·(R2 + R3) − Ia·R3 = −U2` (U2 pôsobí proti smeru `Ib`) → `6·Ib − 4·Ia = −4`
3. riešenie sústavy: `Ib = 0,8 A`, `Ia = 2,2 A`
4. prúdy vetvami: `I1 = Ia = 2,2 A`, `I2 = Ib = 0,8 A`, `I3 = Ia − Ib = 1,4 A`

Kontrola 1. KZ: `2,2 = 0,8 + 1,4`. Kontrola 2. KZ v ľavej slučke:
`2 · 2,2 + 4 · 1,4 = 10 V`. Zdroj U2 prúd prijíma, teda sa nabíja (napr.
akumulátor). Metóda šetrí rovnice: namiesto rovnice pre každú vetvu je len
jedna rovnica pre každú slučku.

### Spájanie zdrojov

| Spojenie | Napätie | Prúd / kapacita | Vnútorný odpor |
| --- | --- | --- | --- |
| sériové | `U = U1 + U2 + …` | ako jeden článok | `Ri = Ri1 + Ri2 + …` |
| paralelné (len rovnaké zdroje) | ako jeden článok | sčítajú sa | `Ri / n` |
| sériovo-paralelné | zväčší napätie aj kapacitu | | |

Svorkové napätie zaťaženého zdroja je `U = U₀ − Ri · I`, preto pri väčšom
odbere klesá. Príklad: 4 články AA po 1,5 V v sérii = 6 V; dva Li-ion
články 3,7 V / 2000 mAh v sérii = 7,4 V / 2000 mAh, paralelne = 3,7 V / 4000 mAh.

### Elektrická práca, výkon a účinnosť

- práca `W = P · t` [J = W·s], v praxi `kWh` (`1 kWh = 3,6 MJ`),
- účinnosť `η = P₂ / P₁ · 100 %` (výstupný / príkon), straty `P₁ − P₂` idú do tepla.

Príklad: lineárny stabilizátor zníži 9 V na 5 V pri 100 mA:
`P₁ = 9 · 0,1 = 0,9 W`, `P₂ = 5 · 0,1 = 0,5 W`, `η ≈ 56 %`, na teplo ide
0,4 W. Preto batériové IoT zariadenia používajú spínané meniče (účinnosť
okolo 90 %). Zariadenie s 0,5 W za deň spotrebuje `0,5 · 24 = 12 Wh`.

### Overenie Ohmovho a Kirchhoffových zákonov meraním

- **Ampérmeter** sa zapája **do série** (má malý odpor), **voltmeter
  paralelne** k meranému prvku (má veľký odpor).
- **Ohmov zákon:** pri rôznych napätiach sa meria prúd; VA charakteristika
  `I = f(U)` lineárneho rezistora je **priamka cez počiatok**, jej sklon je
  vodivosť `G = I/U = 1/R`.
- **1. KZ:** ampérmetrami v uzle sa overí, že súčet prúdov vetiev = prúd
  pred rozvetvením; **2. KZ:** súčet úbytkov voltmetrom = napätie zdroja.
- **Zaťažený delič:** záťaž `Rz` je paralelne k `R2`, takže
  `U₂ = U · (R2‖Rz) / (R1 + R2‖Rz)`. Pre `U = 12 V`, `R1 = R2 = Rz = 10 kΩ`:
  `R2‖Rz = 5 kΩ`, `U₂ = 12 · 5 / 15 = 4 V` (naprázdno 6 V). Delič je
  „tuhý“, keď `Rz` je aspoň 10-krát väčší ako `R2`.

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ definovať pojem IoT a uviesť príklady zariadení — *Definícia a architektúra internetu vecí* · Sieťové technológie, 1. r.
- ➕ vysvetliť a popísať referenčný model IoT — *Referenčný model IoT (Cisco, 7 úrovní)* · Sieťové technológie, 1. r.
- ➕ vysvetliť pojem mikropočítač, jeho druhy a architektúru — *Mikropočítač a jeho architektúra* · Odborná prax [SOA], 2. r.
- ✅ poznať štruktúru programu v Arduino IDE a sledovať program cez sériový monitor — *Príklad programu (Arduino)* · Odborná prax [SOA], 2. r.
- ➕ riadiť LED, RGB LED, displeje, bzučiaky, relé, servomotory, DC a krokové motory a posuvné registre — *Ovládanie akčných členov z Arduina* · Odborná prax [SOA], 2. r.
- ➕ pracovať s modulmi snímačov (teplota a vlhkosť, koncové polohy, čiara, ultrazvuk, IR) — *Snímače a ich čítanie* · Odborná prax [SOA], 2. r.
- ✅ definovať Ohmov zákon a použiť ho pri výpočte U, I, R — *Ohmov zákon a výkon* · Elektrotechnika, 1. r.
- ✅ slovne a vzťahom definovať 1. a 2. Kirchhoffov zákon a vypočítať odpor sériového, paralelného a zmiešaného spojenia — *Kirchhoffove zákony*, *Riešený príklad – Kirchhoffove zákony* · Elektrotechnika, 1. r.
- ➕ vypočítať prúdy v obvode s viacerými zdrojmi metódou slučkových prúdov — *Metóda slučkových prúdov* · Elektrotechnika, 1. r.
- ➕ charakterizovať sériové, paralelné a sériovo-paralelné spojenie zdrojov — *Spájanie zdrojov* · Elektrotechnika, 1. r.; Elektrotechnické merania, 3. r.
- ➕ definovať a vypočítať elektrickú prácu, výkon a účinnosť — *Elektrická práca, výkon a účinnosť* (výkon v *Ohmov zákon a výkon*) · Elektrotechnika, 1. r.
- ✅ vypočítať a navrhnúť odporový delič napätia — *Delič napätia* · Elektronika, 2. r.
- ➕ experimentálne overiť Ohmov a Kirchhoffove zákony, správne zapojiť A a V, zmerať zaťažený delič — *Overenie Ohmovho a Kirchhoffových zákonov meraním* · Elektrotechnické merania, 3. r.

## Krátka ústna odpoveď

IoT spája senzory, mikrokontrolér, komunikačnú sieť, bránu alebo cloud a používateľskú aplikáciu. Hardvér tvoria snímače, akčné členy, GPIO/ADC/PWM, pamäť, komunikácia a napájanie; softvér tvoria firmware, API, MQTT/HTTP, broker, databáza a dashboard. Pri návrhu používam Ohmov zákon a výkonové vzťahy a pri zložitejších obvodoch Kirchhoffove zákony. Dôležitá je aj autentifikácia, šifrovanie a bezpečná aktualizácia.

Hardvér Arduina obsahuje mikrokontrolér, digitálne a analógové piny, napájanie a rozhrania UART/I2C/SPI. API je rozhranie, cez ktoré aplikácie komunikujú; IoT softvér spracúva dáta, vizualizuje ich a riadi zariadenie. Pri návrhu treba riešiť aktualizácie, silné heslá, šifrovanie a minimálne oprávnenia.

Ohmov zákon: `U = R·I`. Kirchhoffov prúdový zákon: súčet prúdov do uzla je nulový; napäťový zákon: algebraický súčet napätí v slučke je nulový.

## Kontrolné otázky

> [!question]- Opíš vrstvy architektúry IoT.
> Zariadenie (senzory, akčné členy, MCU) → prístupová sieť (Wi-Fi, BLE, Zigbee,
> LoRaWAN) → brána/edge → platforma/cloud (databáza, analýza) → aplikácia
> (dashboard). Bezpečnosť prechádza všetkými.

> [!question]- Aký je rozdiel medzi Arduinom a Raspberry Pi?
> Arduino je mikrokontrolér bez OS, ktorý vykonáva jeden program. Raspberry Pi
> je počítač s Linuxom, zvládne viac úloh naraz a sieťové služby.

> [!question]- Ako funguje MQTT?
> Publish/subscribe: klient publikuje správu do témy, broker ju pošle
> odberateľom. Je úsporný, vhodný pre malé správy a nestabilné pripojenie.

> [!question]- Vypočítaj rezistor pre LED (5 V, úbytok 2 V, 10 mA).
> `R = (5 − 2) / 0,01 = 300 Ω`, zvolím najbližšiu vyššiu normalizovanú hodnotu (330 Ω).

> [!question]- Vyslov oba Kirchhoffove zákony.
> 1. KZ: súčet prúdov vtekajúcich do uzla = súčet vytekajúcich (`ΣI = 0`).
> 2. KZ: v uzavretej slučke je súčet napätí nulový, napätie zdroja = súčet úbytkov.

> [!question]- Na čo slúžia rozhrania GPIO, ADC, PWM, I²C, SPI a UART?
> GPIO – digitálne vstupy/výstupy; ADC – meranie analógového napätia; PWM –
> regulácia výkonu; I²C, SPI, UART – sériová komunikácia so snímačmi a modulmi.

> [!question]- Aké bezpečnostné riziká má IoT a ako sa im bráni?
> Predvolené heslá, nešifrovaná komunikácia, neaktualizovaný firmvér.
> Obrana: vlastné silné heslá, TLS, bezpečné OTA aktualizácie, oddelená sieť
> (VLAN) pre IoT, minimálne oprávnenia.

> [!question]- Vymenuj úrovne referenčného modelu IoT.
> 1 fyzické zariadenia, 2 konektivita, 3 edge (fog) computing, 4 akumulácia
> dát, 5 abstrakcia dát, 6 aplikácia, 7 spolupráca a procesy.

> [!question]- Čo obsahuje mikrokontrolér ATmega328P v Arduine Uno?
> 8-bitový AVR procesor 16 MHz, 32 KB Flash na program, 2 KB SRAM, 1 KB
> EEPROM, 14 digitálnych pinov (6 PWM), 6 analógových vstupov s 10-bitovým ADC,
> časovače a rozhrania UART, I²C, SPI.

> [!question]- Prečo sa motor nepripája priamo na pin Arduina a čo sa použije?
> Pin dá len okolo 20 mA a motor potrebuje stovky mA a vytvára napäťové
> špičky. Použije sa H-mostík (L298N): smer cez IN1/IN2, rýchlosť PWM na EN.

> [!question]- Ako ultrazvukový snímač HC-SR04 meria vzdialenosť?
> Vyšle zvukový impulz a meria čas ozveny `t`. Zvuk ide tam aj späť, preto
> `vzdialenosť = t · 343 m/s / 2`, v cm `t[µs] · 0,0343 / 2`.

> [!question]- Ako postupuješ pri metóde slučkových prúdov?
> Zvolím slučkové prúdy v nezávislých slučkách, pre každú napíšem 2. KZ
> (na spoločnom rezistore odčítam susedný prúd), vyriešim sústavu a prúd
> spoločnej vetvy je rozdiel slučkových prúdov.

> [!question]- Ako sa zmení napätie a kapacita pri sériovom a paralelnom spojení článkov?
> Sériovo sa napätia sčítajú, kapacita (mAh) ostane. Paralelne ostane
> napätie a kapacity sa sčítajú; paralelne sa spájajú len rovnaké zdroje.

> [!question]- Aká je účinnosť stabilizátora 9 V → 5 V pri 100 mA?
> `η = P₂/P₁ = (5 · 0,1)/(9 · 0,1) ≈ 56 %`, 0,4 W sa zmení na teplo.

> [!question]- Ako zapojíš ampérmeter a voltmeter a ako vyzerá VA charakteristika rezistora?
> Ampérmeter do série, voltmeter paralelne. Charakteristika `I = f(U)`
> lineárneho rezistora je priamka cez počiatok so sklonom `G = 1/R`.

> [!question]- Prečo klesne napätie deliča po pripojení záťaže?
> Záťaž je paralelne k `R2`, výsledný dolný odpor `R2‖Rz` je menší, takže
> výstupné napätie klesne. Malý vplyv má, ak `Rz ≥ 10 · R2`.
