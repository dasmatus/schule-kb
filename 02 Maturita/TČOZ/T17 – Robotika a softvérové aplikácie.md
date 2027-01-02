---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T17 – Robotika a softvérové aplikácie

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T17)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> ROBOTIKA A SOFTVÉROVÉ APLIKÁCIE – definujte Arduino a jeho časti, servomotory, robot, manipulátor, kinematická štruktúra, typy podvozkov, sieťová dokumentácia

## Arduino a jeho časti

Arduino je otvorená hardvérová a softvérová platforma založená na mikrokontroléri. Doska typicky obsahuje:

- mikrokontrolér s CPU, pamäťou programu a dát,
- digitálne vstupno-výstupné piny a analógové vstupy s A/D prevodníkom,
- PWM piny na približné analógové riadenie,
- USB rozhranie na programovanie a sériovú komunikáciu,
- napájací konektor, regulátor, reset a hodinový oscilátor,
- konektory pre rozširujúce moduly a stavové LED.

Program, nazývaný sketch, má v Arduino IDE zvyčajne tvar:

```cpp
void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);
  delay(500);
  digitalWrite(LED_BUILTIN, LOW);
  delay(500);
}
```

`setup()` sa vykoná raz po štarte a `loop()` sa opakuje. Pri reálnom zariadení treba okrem logiky riešiť prúdové limity pinov, spoločnú zem, odrušenie a samostatné napájanie výkonových členov.

## Servomotor

Servomotor je motor s prevodovkou a spätnou väzbou, ktorý udržiava požadovanú polohu. Bežné hobby servo prijíma periodický PWM signál; šírka impulzu určuje cieľový uhol v rozsahu určenom konkrétnym servom, často približne 0–180°. Frekvencia a impulzy nie sú univerzálne pre všetky modely, preto sa používa dokumentácia výrobcu.

Riadenie má uzavretú slučku: snímač zmeria polohu, regulátor porovná odchýlku a motor upraví pohyb. Servo potrebuje vhodné napájanie a pri rozbehu môže odoberať veľký prúd; napájanie z pinu mikrokontroléra môže dosku poškodiť.

## Robot a manipulátor

Robot je programovateľný stroj, ktorý vníma okolie, spracúva údaje a vykonáva pohyb alebo inú akciu. Základ tvorí mechanika, pohony, snímače, riadiaca jednotka, napájanie a program. Riadiaca slučka je `zmeraj → vypočítaj → vykonaj → over výsledok`.

**Manipulátor** je mechanická časť robota určená na polohovanie nástroja alebo úchop. Skladá sa z článkov, kĺbov, pohonov a koncového efektora, napríklad čeľustí, prísavky alebo zváračky. Počet nezávislých pohybov je počet stupňov voľnosti (DOF). Pri kinematike rozlišujeme priamu úlohu (z uhlov kĺbov vypočítať polohu) a inverznú úlohu (z požadovanej polohy určiť kĺby).

## Kinematická štruktúra

Manipulátor môže byť:

- **sériový** — články sú za sebou; veľký pracovný priestor, ale kumulácia vôlí a menšia tuhosť,
- **paralelný** — viac ramien podopiera efektor; vysoká tuhosť a rýchlosť, zložitejšie riadenie,
- **kartézsky** — lineárne osi X/Y/Z,
- **SCARA** — vhodný na rýchle rovinné montážne úlohy,
- **antropomorfný/artikulovaný** — rotačné kĺby podobné ramenu človeka.

Voľba závisí od presnosti, nosnosti, dosahu a tvaru pracovného priestoru.

## Typy podvozkov

- **dvojkolesový diferenciálny** — ľavé a pravé koleso majú nezávislé rýchlosti, otáčanie vzniká ich rozdielom,
- **štvorkolesový** — stabilnejší, môže mať diferenciálne alebo riadené kolesá,
- **pásový** — dobrá trakcia v nerovnom teréne, ale väčšie trenie,
- **omnidirekcionálny** — napríklad mecanum kolesá umožnia pohyb do strán, vyžadujú presné riadenie,
- **kráčajúci** — nohy prekonajú prekážky, ale mechanika a koordinácia sú zložité.

## Sieťová dokumentácia

Dokumentácia siete má opisovať skutočný aj plánovaný stav. Mala by obsahovať fyzickú schému káblov a portov, logickú topológiu, IP/VLAN adresný plán, názvy a sériové čísla zariadení, verzie firmvéru, mapu portov, konfigurácie, zálohy, kontakty a záznam zmien. Citlivé heslá sa do otvorenej dokumentácie neukladajú; používajú sa trezory a riadenie prístupu. Schéma a tabuľky musia byť pravidelne aktualizované po zmene zapojenia.

## Arduino Uno – parametre

| Parameter | Hodnota |
| --- | --- |
| mikrokontrolér | ATmega328P, 16 MHz |
| pamäť | 32 KB flash (program), 2 KB SRAM, 1 KB EEPROM |
| digitálne piny | 14 (z toho 6 PWM, označené `~`) |
| analógové vstupy | 6 (A0–A5), 10-bitový ADC |
| pracovné napätie | 5 V (napájanie 7–12 V cez konektor alebo USB) |
| prúd jedného pinu | odporúčané 20 mA, absolútne max. 40 mA |

Základné funkcie: `pinMode()`, `digitalWrite()`, `digitalRead()`,
`analogRead()`, `analogWrite()` (PWM), `delay()`, `millis()`,
`Serial.begin()`, `Serial.println()`.

## Motory v robotike

| Motor | Vlastnosti | Riadenie |
| --- | --- | --- |
| jednosmerný (DC) | rýchly, lacný, bez presnej polohy | H-mostík (napr. L298N), PWM na rýchlosť |
| krokový | presné kroky bez spätnej väzby | driver (A4988), impulzy = kroky |
| servomotor | presná poloha uhla so spätnou väzbou | PWM signál |

**Riadenie serva:** perióda 20 ms (50 Hz), šírka impulzu približne
**1 ms → 0°**, **1,5 ms → 90°**, **2 ms → 180°** (presne podľa výrobcu).
Servo obsahuje DC motor, prevodovku, potenciometer (snímač polohy) a
riadiacu elektroniku.

```cpp
#include <Servo.h>
Servo servo;

void setup() {
  servo.attach(9);          // signál serva na PWM pin 9
}

void loop() {
  for (int uhol = 0; uhol <= 180; uhol += 10) {
    servo.write(uhol);      // nastav uhol 0–180°
    delay(200);
  }
}
```

## Senzory robota

ultrazvukový snímač vzdialenosti (HC-SR04), infračervený snímač čiary,
gyroskop a akcelerometer (MPU-6050), enkodér otáčok kolesa, koncový spínač,
kamera.

## Typy kinematických štruktúr

| Štruktúra | Kĺby (T = posuvný, R = rotačný) | Pracovný priestor |
| --- | --- | --- |
| kartézska | TTT | kváder |
| cylindrická | RTT | valec |
| sférická | RRT | guľa |
| SCARA | RRT (zvislá os) | valcový, rýchla montáž v rovine |
| angulárna (antropomorfná) | RRR | guľový, najväčšia flexibilita |

Na ľubovoľnú polohu **a** natočenie nástroja v priestore treba **6 stupňov voľnosti**
(3 pre polohu, 3 pre orientáciu).

## Sieťová dokumentácia – adresná tabuľka

| Zariadenie | Rozhranie | IP adresa | Maska | Brána |
| --- | --- | --- | --- | --- |
| R1 | G0/0 | 192.168.10.1 | 255.255.255.0 | – |
| R1 | S0/0/0 | 10.0.0.1 | 255.255.255.252 | – |
| S1 | VLAN 99 | 192.168.99.2 | 255.255.255.0 | 192.168.99.1 |
| PC-A | NIC | 192.168.10.10 | 255.255.255.0 | 192.168.10.1 |

Ďalej: **fyzická topológia** (kde sú zariadenia, ktorý kábel do ktorého portu),
**logická topológia** (siete, VLAN, adresy), zoznam zariadení (model,
sériové číslo, verzia IOS), zálohy konfigurácií a **denník zmien**. Nástroje:
Packet Tracer, draw.io, Visio, NetBox.

## Doplnené z osnov

### Mikropočítač a mikrokontrolér

**Mikropočítač** je malý počítač postavený na mikroprocesore. **Mikrokontrolér** (MCU) je **jednočipový mikropočítač** – na jednom čipe má všetko potrebné na riadenie zariadenia:

```text
┌──────────────── mikrokontrolér ────────────────┐
│ CPU │ flash (program) │ SRAM (dáta) │ EEPROM    │
│ časovače, PWM │ A/D prevodník │ UART, I2C, SPI │
│ vstupno-výstupné porty (piny)                  │
└────────────────────────────────────────────────┘
```

- Architektúra je väčšinou **harvardská** – program je vo flash, premenné v SRAM, po oddelených zberniciach. AVR (ATmega328P v Arduine Uno) je 8-bitový RISC.
- Oproti procesoru v PC nepotrebuje externú RAM ani disk, má malú spotrebu a reaguje v reálnom čase, ale má malý výkon a pamäť (Uno: 32 KB flash, 2 KB SRAM).
- **Druhy:** Arduino Uno/Nano (ATmega328P), Arduino Mega (ATmega2560), ESP32 a ESP8266 (s Wi-Fi), Raspberry Pi Pico (RP2040), micro:bit, doska mCore robota mBot (založená na ATmega328P). Raspberry Pi (nie Pico) je jednodoskový počítač s Linuxom, nie mikrokontrolér.

### Grafické programovanie – mBlock a mBot

**mBlock** (Makeblock) je blokové prostredie založené na Scratchi. Program sa skladá z farebných blokov ako puzzle, takže sa nedajú urobiť syntaktické chyby; mBlock vie k blokom zobraziť aj ekvivalentný kód (Arduino C, Python). Program môže bežať v **živom režime** (riadený z PC cez kábel alebo Bluetooth) alebo sa **nahrá** do robota a beží samostatne.

**mBot** je vzdelávací 2WD robot: doska mCore, dva DC motory, ultrazvukový snímač vzdialenosti, snímač čiary, RGB LED, bzučiak, IR prijímač, tlačidlo a snímač svetla.

Príklad programu (bloky prepísané do textu):

```text
keď sa mBot spustí
opakuj stále
    ak  vzdialenosť ultrazvuku < 15 cm
        otoč doľava rýchlosťou 50 % na 0,5 s
    inak
        choď dopredu rýchlosťou 50 %
```

Podobne sa graficky programujú roboty ROBOBLOQ v prostredí MyQode.

### Riadenie DC motorov a podvozku 2WD/4WD

**PWM** (pulzne šírková modulácia) je obdĺžnikový signál so stálou frekvenciou, ktorému sa mení **strieda** (*duty cycle*):

$$D = \frac{t_{on}}{T} \cdot 100\ \%, \qquad U_{str} = D \cdot U_{max}$$

Pri 5 V a striede 60 % je stredné napätie 3 V a motor sa točí pomalšie. Arduino: `analogWrite(pin, 153)` – hodnota 0–255, teda 153/255 = 60 % (frekvencia asi 490 Hz). Na Une len piny `~3, 5, 6, 9, 10, 11`.

Motor sa nepripája priamo na pin (max. 20–40 mA), ale cez **H-mostík** (napr. L298N): vstupy IN1/IN2 určujú **smer** (prepólovaním motora), vstup EN dostáva PWM a určuje **rýchlosť**.

| Pohyb 2WD (diferenciálny) | Ľavý motor | Pravý motor |
| --- | --- | --- |
| dopredu | dopredu | dopredu, rovnako rýchlo |
| zatáčanie doprava | rýchlejšie | pomalšie |
| otáčanie na mieste | dopredu | dozadu |

Pri **4WD** sa obe kolesá na jednej strane riadia spolu (*skid steering*), robot má lepšiu trakciu, ale pri otáčaní kolesá šmýkajú. **Kráčajúci** robot sa riadi postupnosťou uhlov serv v nohách (krokový cyklus).

```cpp
const int ENA = 5, IN1 = 7, IN2 = 8;     // ľavý motor
const int ENB = 6, IN3 = 9, IN4 = 10;    // pravý motor
const int TRIG = 12, ECHO = 11;          // HC-SR04

void motor(int en, int a, int b, int rychlost) {   // -255 až 255
  digitalWrite(a, rychlost > 0);
  digitalWrite(b, rychlost < 0);
  analogWrite(en, abs(rychlost));
}

long vzdialenostCm() {
  digitalWrite(TRIG, HIGH); delayMicroseconds(10); digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;       // čas v µs / 58 ≈ cm
}

void setup() {
  int vystupy[] = {ENA, IN1, IN2, ENB, IN3, IN4, TRIG};
  for (int p : vystupy) pinMode(p, OUTPUT);
  pinMode(ECHO, INPUT);
}

void loop() {                            // obchádzanie prekážok
  if (vzdialenostCm() < 20) {
    motor(ENA, IN1, IN2, -150);          // otoč sa na mieste
    motor(ENB, IN3, IN4, 150);
    delay(300);
  } else {
    motor(ENA, IN1, IN2, 180);           // choď rovno
    motor(ENB, IN3, IN4, 180);
  }
}
```

Ultrazvukový snímač meria čas ozveny: zvuk ide tam aj späť rýchlosťou asi 343 m/s, preto $d = \frac{t \cdot 0{,}0343}{2}$ cm (t v µs), čo je približne $t / 58$.

**Sledovanie čiary** s dvoma IR snímačmi: oba na podklade → rovno; ľavý snímač vidí čiaru → zatoč doľava (spomaľ ľavý motor); pravý vidí čiaru → zatoč doprava.

### Rozdelenie, generácie a zákony robotiky

**Rozdelenie podľa použitia:**

- **priemyselné** – zváranie, lakovanie, montáž, paletizácia; pracujú za oplotením,
- **kolaboratívne** (coboty) – pracujú vedľa človeka, pri kontakte sa zastavia,
- **servisné** – zdravotnícke, upratovacie, logistické, v domácnosti,
- **mobilné** – kolesové, pásové, kráčajúce, lietajúce (drony), podvodné; humanoidné.

**Generácie robotov:**

1. **programovateľné** – opakujú naučený pohyb, okolie nevnímajú,
2. **adaptívne (senzorické)** – snímačmi vnímajú okolie a prispôsobia sa mu,
3. **inteligentné (kognitívne)** – rozpoznávajú, rozhodujú a učia sa pomocou umelej inteligencie.

**Zákony robotiky** (Isaac Asimov):

1. Robot nesmie ublížiť človeku ani svojou nečinnosťou dopustiť, aby mu bolo ublížené.
2. Robot musí poslúchnuť príkaz človeka, ak nie je v rozpore s prvým zákonom.
3. Robot musí chrániť sám seba, ak to nie je v rozpore s prvým alebo druhým zákonom.

**Výhody robotov:** presnosť a opakovateľnosť, nepretržitá prevádzka, práca v nebezpečnom prostredí. **Nevýhody:** vysoká počiatočná investícia (robot, periférie, programovanie, bezpečnostné oplotenie), údržba, nižšia flexibilita pri zmene výroby.

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ➕ Vysvetliť pojem mikropočítač, jeho architektúru a druhy — *Mikropočítač a mikrokontrolér* · Odborná prax (SOA), 2. r.
- ✅ Opísať Arduino, jeho časti, štruktúru a príkazy programu v Arduino IDE — *Arduino a jeho časti* · Odborná prax (SOA), 2. r.
- ➕ Popísať štruktúru a príkazy grafického programu mBlock (mBot) — *Grafické programovanie – mBlock a mBot* · Odborná prax (SOA), 2. r.
- ✅ Riadiť servomotory — *Motory v robotike* · Odborná prax (SOA), 2. r.
- ➕ Riadiť jednosmerné motory napätím a PWM a navrhnúť riadenie 2WD a 4WD robota — *Riadenie DC motorov a podvozku 2WD/4WD* · Odborná prax (SOA), 2. r.
- ✅ Definovať robot, robotiku a manipulátor — *Robot a manipulátor* · Robotika, 3. r.
- ➕ Opísať rozdelenie a generácie robotov, zákony robotiky, výhody a nevýhody — *Rozdelenie, generácie a zákony robotiky* · Robotika, 3. r.
- ✅ Definovať kinematiku, stupne voľnosti, posuvné a rotačné kĺby a súradnicové systémy — *Typy kinematických štruktúr* · Robotika, 3. r.
- ✅ Vysvetliť doprednú a inverznú kinematiku — *Robot a manipulátor* · Robotika, 3. r.
- ✅ Opísať technické vybavenie robota (senzory, akčné členy) — *Senzory robota* · Robotika, 3. r.
- ✅ Vysvetliť typy podvozkov mobilných robotov — *Typy podvozkov* · Robotika, 4. r.
- ✅ Navrhnúť a zdokumentovať sieť — *Sieťová dokumentácia – adresná tabuľka* · Sieťové technológie, 3. r.

## Krátka ústna odpoveď

Arduino je platforma s mikrokontrolérom, USB, napájaním, digitálnymi a analógovými pinmi, PWM a IDE; program používa `setup()` a opakovaný `loop()`. Servomotor vďaka PWM a spätnej väzbe nastavuje uhol. Robot je programovateľný stroj a manipulátor jeho kinematická časť s článkami, kĺbmi a efektorom. Podvozok môže byť kolesový, pásový, omnidirekcionálny alebo kráčajúci. Sieťová dokumentácia obsahuje fyzickú a logickú schému, adresy, porty, konfigurácie a zmeny.

## Pozri aj – CCNA3 ENSA

- [[ENSA 12 – Riešenie problémov v sieti]]

## Kontrolné otázky

> [!question]- Čo je Arduino a z čoho sa skladá?
> Otvorená platforma s mikrokontrolérom (Uno: ATmega328P). Má digitálne a
> analógové piny, PWM, USB, napájanie, regulátor, oscilátor, reset; programuje
> sa v Arduino IDE (C/C++).

> [!question]- Aká je štruktúra programu pre Arduino?
> `setup()` sa vykoná raz po štarte (nastavenie pinov, sériovej linky),
> `loop()` sa opakuje stále.

> [!question]- Ako funguje servomotor?
> DC motor s prevodovkou a potenciometrom. Riadi sa PWM – šírka impulzu (1–2 ms
> pri 50 Hz) určuje uhol, elektronika porovná skutočnú polohu s požadovanou.

> [!question]- Čo je robot a čo manipulátor?
> Robot je programovateľný stroj, ktorý sníma okolie, rozhoduje a koná.
> Manipulátor je jeho mechanická časť (články, kĺby, pohony, efektor) na
> polohovanie a úchop.

> [!question]- Čo sú stupne voľnosti?
> Počet nezávislých pohybov. Na úplné polohovanie a natočenie v priestore treba 6.

> [!question]- Aké kinematické štruktúry poznáš?
> Kartézska, cylindrická, sférická, SCARA, angulárna; sériová a paralelná.

> [!question]- Aké typy podvozkov poznáš?
> Diferenciálny dvojkolesový, štvorkolesový, pásový, omnidirekcionálny
> (mecanum), kráčajúci.

> [!question]- Čo obsahuje sieťová dokumentácia?
> Fyzickú a logickú topológiu, adresnú tabuľku, VLAN plán, mapu portov,
> inventár zariadení, konfigurácie a ich zálohy, denník zmien.

> [!question]- Čo je mikrokontrolér a čím sa líši od procesora v PC?
> Jednočipový mikropočítač: CPU, flash, SRAM, EEPROM, časovače, A/D prevodník a
> porty na jednom čipe. Nepotrebuje externú RAM ani disk, má malú spotrebu, ale
> malý výkon.

> [!question]- Čo je mBlock a mBot?
> mBlock je blokové prostredie (Scratch) na programovanie robotov, vie zobraziť
> aj kód. mBot je 2WD robot s doskou mCore, ultrazvukom, snímačom čiary a LED.

> [!question]- Ako sa riadi rýchlosť a smer DC motora?
> Rýchlosť striedou PWM (`analogWrite` 0–255, U = D · Umax), smer H-mostíkom
> (IN1/IN2 prepólujú motor). Motor sa nepripája priamo na pin.

> [!question]- Ako sa otáča 2WD robot na mieste?
> Jedno koleso ide dopredu a druhé dozadu (diferenciálny podvozok); pri
> zatáčaní sa točia rôznou rýchlosťou.

> [!question]- Aké generácie robotov poznáš?
> 1. programovateľné (opakujú pohyb), 2. adaptívne so snímačmi, 3. inteligentné
> s umelou inteligenciou.

> [!question]- Ako znejú zákony robotiky?
> Robot neublíži človeku; poslúchne človeka, ak to neodporuje 1. zákonu; chráni
> sám seba, ak to neodporuje 1. a 2. zákonu.
