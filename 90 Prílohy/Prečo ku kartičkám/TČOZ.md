---
tags: [kartičky]
---
# Prečo – TČOZ

Vysvetlenia, ktoré ukáže [krabica](/karticky) po odpovedi. Každý riadok patrí jednej kartičke podľa `^id` na konci. Text uprav, ako chceš, `^id` nechaj. Keď v poznámke zmeníš otázku alebo pojem, kartička dostane nové id a zostavenie webu vypíše, ktorej vysvetlenie chýba.

## T01 – Základy číslicovej techniky

- **Preveď 45₁₀ do dvojkovej, osmičkovej a šestnástkovej sústavy.** 45 = 32 + 8 + 4 + 1, preto 101101. Osmičková sústava berie bity po troch (101|101 = 5, 5) a šestnástková po štyroch sprava (10|1101 = 2, D). ^T01-x2czk0
- **Aký je rozdiel medzi kombinačným a sekvenčným obvodom?** Sčítačka dá pre 2 + 3 vždy 5, bez ohľadu na minulosť. Čítač na ten istý hodinový impulz odpovie raz 4 a raz 5, lebo závisí od uloženého stavu. ^T01-1fqlida
- **Prečo sú NAND a NOR univerzálne hradlá?** NOT vznikne spojením oboch vstupov NAND, lebo ¬(A·A) = ¬A. AND je NAND a za ním NOT, OR vyplýva z De Morgana: A + B = ¬(¬A·¬B). Vo výrobe potom stačí jeden typ hradla. ^T01-1jnem0k
- **Napíš De Morganove zákony.** Negácia celého výrazu zneguje každú premennú a vymení · za +. Príklad: neplatí „prší a fúka“ práve vtedy, keď neprší alebo nefúka. ^T01-6hjddt
- **Ako sa správa JK klopný obvod pri J = K = 1?** JK tak využíva kombináciu, ktorá je pri RS zakázaná. Výstup sa zmení raz za periódu hodín, takže má polovičnú frekvenciu, a preto sa z týchto obvodov skladajú deličky a čítače. ^T01-hq8mz
- **Čo je BCD a ako zapíšeš 59?** 5 = 0101 a 9 = 1001. Čisto dvojkovo je 59 = 111011, stačí 6 bitov namiesto 8, ale BCD sa ľahko zobrazuje, lebo každá štvorica bitov riadi jednu číslicu displeja. ^T01-1r9j8y1
- **Ako zapíšeš −5 v 8-bitovom dvojkovom doplnku?** Overenie: 00000101 + 11111011 = 1 00000000 a deviaty bit sa zahodí, výsledok je 0. Vďaka tomu vie tá istá sčítačka aj odčítať. ^T01-uqcy9o
- **Koľko stavov má čítač z 3 klopných obvodov?** Každý klopný obvod uloží jeden bit, takže pridaním ďalšieho sa počet stavov zdvojnásobí. Najvyššie číslo je 7 a nie 8, lebo jeden zo stavov je nula. ^T01-lpx0l5
- **Zjednoduš Karnaughovou mapou funkciu s jednotkami v mintermoch 1, 3, 6, 7.** V m1 (001) a m3 (011) sa mení len B, preto vypadne a ostane ¬A·C. V m6 (110) a m7 (111) sa mení len C, ostane A·B. Skupina m3, m7 (B·C) je zbytočná, jej jednotky sú už pokryté. ^T01-lukpuo
- **Porovnaj technológie TTL a CMOS.** V hradle CMOS je v pokoji vždy jeden z dvojice tranzistorov zatvorený, preto ním prúd takmer netečie. Spotreba rastie s frekvenciou, lebo každé prepnutie nabíja a vybíja kapacity. ^T01-oyp6r2
- **Čo robí dekodér a čo multiplexor?** S 3 adresnými bitmi vyberá dekodér jeden z 8 výstupov, napríklad pamäťový čip, a multiplexor jeden z 8 vstupov. Dekodér dáta neprenáša, multiplexor áno; opakom multiplexora je demultiplexor. ^T01-macm3s
- **Aké operácie vykonáva ALU a čo sú príznaky?** Podľa príznakov sa procesor rozhoduje pri podmienených skokoch: porovnanie A == B je odčítanie a test, či Z = 1. C platí pre čísla bez znamienka, V pre čísla so znamienkom. ^T01-1do9lta
- **Kedy je klopný obvod RS z hradiel NOR v zakázanom stave?** Výstupy Q a ¬Q majú byť opačné, no pri tejto kombinácii sú rovnaké. Keď sa oba vstupy naraz uvoľnia, nedá sa predpovedať, do ktorého stavu obvod prejde. ^T01-wzrae9
- **Ako dekadický čítač vie, že sa má vynulovať?** Štyri klopné obvody by počítali do 15. Kombinácia Q3 = Q1 = 1 sa pri počítaní od nuly prvýkrát objaví práve pri 10, preto stačí sledovať dva bity. Stav 10 trvá len krátky okamih. ^T01-1xwafo8
- **Aký je rozdiel medzi astabilným, monostabilným a bistabilným obvodom?** Príklady: astabilný je blikač, monostabilný schodiskový automat, ktorý po stlačení svieti určitý čas, a bistabilný klopný obvod RS. Obvod NE555 sa dá zapojiť všetkými tromi spôsobmi. ^T01-1rxulqb
- **Akú frekvenciu má blikač s NE555 (R1 = 1 kΩ, R2 = 68 kΩ, C = 10 µF)?** R1 + 2·R2 = 1 + 136 = 137 kΩ, krát 10 µF je 1,37 s a 1,44 : 1,37 ≈ 1,05. R2 je tam dvakrát, lebo kondenzátor sa cezeň nabíja aj vybíja, cez R1 sa len nabíja. ^T01-fxebtq

## T02 – Digitalizácia signálu a spracovanie informácií

- **Porovnaj analógový a digitálny signál.** Digitálny prijímač rozlišuje len 0 a 1, takže malý šum ignoruje a bit vyšle znova čistý. Analógový zosilňovač nevie, čo je signál a čo šum, preto zosilní oboje. ^T02-11o75r4
- **Aké sú kroky digitalizácie?** Pri vzorkovaní vzniká aliasing, ak je pomalé, pri kvantovaní chyba zaokrúhlením na najbližšiu úroveň. Kódovanie už nič nestráca, len zapíše číslo úrovne v bitoch. ^T02-naxbgj
- **Čo hovorí Nyquistova veta?** Na zachytenie kmitu treba aspoň dve vzorky, z menšieho počtu vyjde falošný nižší tón. Ľudské ucho počuje do 20 kHz, preto CD používa 44,1 kHz. ^T02-12ksgyg
- **Aké je rozlíšenie 10-bitového ADC s rozsahom 5 V?** 10 bitov dáva 2¹⁰ = 1024 úrovní a na ne sa rozdelí 5 V. Zmenu menšiu ako 4,88 mV prevodník nemusí zaznamenať, 12-bitový by mal krok asi 1,22 mV. ^T02-xfyag3
- **Koľko dát zaberie minúta CD zvuku?** Násobí sa vzorkovacia frekvencia, 16 bitov na vzorku, 2 kanály stereo a 60 sekúnd, delenie 8 mení bity na bajty: 10 584 000 B. MP3 so 128 kb/s zaberie za minútu len asi 1 MB. ^T02-5jmq3o
- **Čo je PWM a na čo sa používa?** Pri 5 V a striede 25 % je stredná hodnota 1,25 V. Spínač je vždy buď úplne zapnutý, alebo vypnutý, preto sa na ňom stráca málo energie, na rozdiel od regulácie rezistorom. ^T02-13tke6n
- **Prečo je lepší časovač s prerušením ako delay?** Pri delay(1000) si program stlačenie tlačidla počas tej sekundy nevšimne. Časovač odmeriava čas v hardvéri nezávisle od programu a procesor preruší len vtedy, keď čas uplynie. ^T02-8mcvtg
- **Koľko tikov treba na 1 ms pri 16 MHz a deličke 64?** 16 MHz : 64 = 250 000 tikov za sekundu, za milisekundu teda 250. V režime CTC sa do porovnávacieho registra zapíše 249, lebo počítadlo začína od nuly. ^T02-arlao0
- **Aký je rozdiel medzi údajom a informáciou?** To isté číslo 23 môže byť teplota, vek alebo číslo dverí, význam mu dá až kontext. Neurčitosť zmenší len vtedy, ak to príjemca ešte nevedel. ^T02-lf1m6k
- **Koľko zaberie nekomprimovaný obrázok 1920 × 1080 v 24-bitovej farbe?** 24 bitov sú 3 bajty, po jednom na červenú, zelenú a modrú, a pixelov je 2 073 600. JPEG ten istý obrázok zmenší zvyčajne na niekoľko stoviek kB, ale stratovo. ^T02-1sgczs7
- **Ako funguje kompresia RLE?** Zisk vzniká len z opakovania: text ABC by sa predĺžil na 1A1B1C. Fotografia má susedné pixely takmer vždy odlišné, preto sa na ňu RLE nehodí. ^T02-em5553
- **Zašifruj AHOJ Caesarovou šifrou s posunom 3. Prečo nie je bezpečná?** Každé písmeno sa posunie o tri: A→D, H→K, O→R, J→M. Rovnaké písmeno sa vždy zašifruje rovnako, preto najčastejší znak v texte prezradí posun. ^T02-su4rnn
- **Čo je modulácia a aké poznáš skupiny?** Hlas má nízku frekvenciu a potreboval by obrovskú anténu, preto sa prenáša na vysokofrekvenčnej nosnej. Rôzne nosné zároveň dovolia, aby viac staníc vysielalo naraz. ^T02-1uawtsk
- **Akú bitovú rýchlosť má PCM telefónny kanál?** Telefónny hlas sa obmedzuje na 3,4 kHz, takže podľa Nyquista stačí vzorkovať 8 000-krát za sekundu. Krát 8 bitov je 64 000 b/s, čo je aj kapacita jedného B-kanála ISDN. ^T02-ijbryi
- **Prečo musí digitálna televízia komprimovať obraz?** 1920 × 1080 × 24 bitov × 25 snímok ≈ 1,24 Gb/s, multiplex DVB-T2 prenesie rádovo desiatky Mb/s. Kompresia využíva, že susedné snímky sú takmer rovnaké, a prenáša hlavne zmeny. ^T02-12aqwrr
- **Aký je vzťah medzi efektívnou, maximálnou a strednou hodnotou sínusového napätia?** Efektívna hodnota je jednosmerné napätie, ktoré by na rezistore vytvorilo rovnaké teplo, preto ju ukazuje voltmeter. Izolácia však musí vydržať maximum: 230 · √2 ≈ 325 V. ^T02-1exir8l

## T03 – CAD systémy v praxi a 3D tlač

- **Opíš postup od nápadu po výtlačok.** Tlačiareň nerozumie modelu, len príkazom na pohyb, preto je medzi nimi slicer. Kontrola pred exportom hľadá diery v sieti a príliš tenké steny, ktoré by sa nevytlačili. ^T03-1f4wdtx
- **Z akých častí sa skladá FDM tlačiareň?** Krokové motory sa točia o presný uhol, takže doska pozná polohu dýzy bez merania. Extrudér tlačí filament, hotend ho roztaví a snímač teploty udržiava nastavenú hodnotu. ^T03-1uop5im
- **Ktoré parametre nastavuješ v sliceri?** Každý parameter je kompromis: nižšia vrstva dá hladší povrch, ale tlač trvá dlhšie, hustejšia výplň pridá pevnosť aj spotrebu materiálu. Retraction vtiahne filament pri presune, aby dýza neťahala vlákna. ^T03-cbd8tt
- **Aký je rozdiel medzi STL a G-code?** Jedno STL sa dá vytlačiť na ktorejkoľvek tlačiarni, G-code len na tej, pre ktorú bol pripravený, lebo obsahuje teploty, rýchlosti a rozmery. Príkaz `G1 X10 Y20` posunie dýzu na dané miesto. ^T03-1iii6ij
- **Ako sa správa cievka a kondenzátor v jednosmernom obvode?** Cievka reaguje na zmenu prúdu a kondenzátor na zmenu napätia, v ustálenom jednosmernom obvode sa nemení nič. V okamihu zapnutia je to opačne: cievka prúd brzdí a nenabitý kondenzátor sa správa ako skrat. ^T03-1ima6ln
- **Ako závisí reaktancia cievky a kondenzátora od frekvencie?** Rýchlejšia zmena prúdu indukuje v cievke väčšie protinapätie. Kondenzátor sa pri vyššej frekvencii nestihne nabiť, preto kladie menší odpor. Využívajú to filtre výšok a basov v reproduktoroch. ^T03-1wc1yl3
- **Ako vypočítaš celkovú kapacitu dvoch kondenzátorov paralelne a sériovo?** Je to opačne ako pri rezistoroch. Paralelne sa plocha dosiek sčíta, sériovo sa akoby zväčší ich vzdialenosť. Dva kondenzátory 10 µF dajú paralelne 20 µF a sériovo 5 µF. ^T03-11af5xb
- **Kedy nastane rezonancia RLC obvodu?** Napätia na L a C sú vtedy rovnako veľké a opačné, takže sa zrušia. V sériovom obvode ostane len R, impedancia je najmenšia a prúd najväčší, čo sa využíva pri ladení rádia. ^T03-1rzrvxp
- **Ako vznikne v Inventore súčiastka a ako sa spoja súčiastky do zostavy?** Plne určený náčrt sa pri zmene jednej kóty prepočíta predvídateľne, neurčený sa môže zdeformovať. Mate priloží plochy, Angle nastaví uhol a Insert vloží napríklad skrutku do diery, os aj plochu naraz. ^T03-b0axuw
- **Kde je pôdorys a bokorys pri premietaní v 1. kvadrante?** Predmet leží medzi pozorovateľom a priemetňou, preto sa pohľad zhora premietne dole a pohľad zľava doprava. V americkom premietaní (3. kvadrant) je to opačne, pôdorys je nad nárysom. ^T03-5yhlvo
- **Akými spôsobmi sa dostane G-code do tlačiarne?** Pri tlači zo SD karty číta súbor sama tlačiareň, takže počítač možno vypnúť. Pri USB kábli posiela príkazy počítač a ak zaspí alebo sa kábel vypojí, tlač sa zastaví. ^T03-q5wcdh
- **Čo je Z-offset a ako sa prejaví zlé nastavenie?** Vrstva sa má do podložky mierne vtlačiť, aby držala. Elephant foot je rozšírený spodok výtlačku, ktorý vznikne, keď sa prvé vrstvy roztlačia do strán. ^T03-6xuqmf
- **Čo spôsobuje warping a ako mu predísť?** Horné vrstvy sa pri chladnutí skracujú a ťahajú spodné k stredu, najviac v rohoch. ABS sa zmršťuje viac ako PLA, preto potrebuje teplú komoru; brim zväčší plochu, ktorou diel drží. ^T03-hx7bnb
- **Na čo treba dávať pozor pri práci s 3D tlačiarňou (BOZP)?** Dýza má okolo 200 °C aj viac a po vypnutí chladne niekoľko minút. Uvoľnený termistor môže spôsobiť nekontrolované prehrievanie, preto sa tlač nenecháva bez dozoru. ABS uvoľňuje škodlivý styrén. ^T03-irize2
- **Ako závisí odpor vodiča od rozmerov a teploty?** Dlhším vodičom prechádzajú elektróny viac zrážkami, širší im dáva viac miesta. Pri zahriatí atómy kovu kmitajú silnejšie a zrážok pribudne. Pri polovodičoch odpor s teplotou, naopak, klesá. ^T03-gmod1e
- **Od čoho závisí kapacita kondenzátora a indukčnosť cievky?** Väčšia plocha uloží viac náboja a menšia vzdialenosť zosilní príťažlivosť medzi doskami. N je na druhú, lebo viac závitov vytvorí silnejšie pole a to zároveň pretína viac závitov: dvojnásobok N dá štvornásobnú L. ^T03-k3v5vv
- **Aký je rozdiel medzi činným, jalovým a zdanlivým výkonom?** Jalový výkon prácu nekoná, ale jeho prúd zaťažuje vedenie, preto sa pri motoroch kompenzuje kondenzátorom. Pri rezistore je cos φ = 1, takže P = S a Q = 0. ^T03-718m7i
- **Ako zmeriaš indukčnosť cievky V-A metódou?** Pri jednosmernom prúde je X_L nulová, preto sa vtedy odmeria len R. R a X_L sú fázovo posunuté o 90°, takže sa sčítavajú podľa Pytagorovej vety Z² = R² + X_L², nie obyčajne. ^T03-23x5wz
- **Kedy je Wheatstonov mostík vyvážený?** Nula znamená, že oba deliče majú v strede rovnaké napätie a galvanometrom nič netečie. Výsledok preto nezávisí od napätia zdroja a metóda je presnejšia než výpočet z U a I. ^T03-zczkzz

## T04 – Internet vecí

- **Opíš vrstvy architektúry IoT.** Príklad: teplomer v skleníku → LoRaWAN → brána → databáza → graf v mobile. Edge spracuje údaje blízko zdroja, takže reaguje rýchlo aj pri výpadku internetu a do cloudu pošle menej dát. ^T04-vf0jjy
- **Aký je rozdiel medzi Arduinom a Raspberry Pi?** Arduino reaguje na signál v mikrosekundách, má malú spotrebu a program beží hneď po zapnutí. Pri Raspberry Pi môže Linux program na chvíľu pozastaviť, zato zvládne kameru, databázu či web server. ^T04-jmr5a3
- **Ako funguje MQTT?** Snímač nemusí poznať príjemcov, pozná len broker, takže sa odberatelia dajú pridať bez zmeny v snímači. Téma vyzerá napríklad `dom/kuchyna/teplota`. HTTP sa naopak musí pýtať opakovane. ^T04-1ut049t
- **Vypočítaj rezistor pre LED (5 V, úbytok 2 V, 10 mA).** LED si nechá 2 V, zvyšné 3 V musia zostať na rezistore a podľa Ohmovho zákona R = 3 : 0,01. Vyššia hodnota je bezpečná, prúd klesne na asi 9 mA; nižšia by ho zvýšila. ^T04-tlf39o
- **Vyslov oba Kirchhoffove zákony.** Prvý (prúdový) vyplýva zo zachovania náboja: v uzle sa nemôže hromadiť. Druhý (napäťový) zo zachovania energie: 9 V zdroj s dvoma rovnakými rezistormi v sérii dá na každý 4,5 V. ^T04-kjnqcu
- **Na čo slúžia rozhrania GPIO, ADC, PWM, I²C, SPI a UART?** Sériové zbernice sa líšia vodičmi: I²C má dva (SDA, SCL) a zariadenia rozlišuje adresou, SPI má štyri a je rýchlejšie, UART spája dve zariadenia bez spoločných hodín, preto musia mať rovnakú rýchlosť. ^T04-1xsxkue
- **Aké bezpečnostné riziká má IoT a ako sa im bráni?** Botnet Mirai v roku 2016 ovládol kamery a routery len skúšaním predvolených hesiel. VLAN zabezpečí, že z napadnutej žiarovky sa útočník nedostane priamo k počítačom. ^T04-mh6avl
- **Vymenuj úrovne referenčného modelu IoT.** Úrovne 1 až 3 pracujú s dátami v pohybe, od úrovne 4 sú uložené a dajú sa opakovane čítať. Abstrakcia zjednotí formáty z rôznych zdrojov, aby s nimi aplikácia vedela pracovať rovnako. ^T04-1o0jhlx
- **Čo obsahuje mikrokontrolér ATmega328P v Arduine Uno?** Flash si program pamätá aj po vypnutí, SRAM drží premenné len počas behu a EEPROM slúži na trvalé nastavenia. Na 2 KB SRAM sa často naráža pri dlhých textoch a poliach. ^T04-o657i1
- **Prečo sa motor nepripája priamo na pin Arduina a čo sa použije?** Vinutie motora je cievka a pri vypnutí prúdu na nej vznikne vysoké napätie, ktoré by čip zničilo; pohltia ho ochranné diódy. H-mostík má štyri spínače, ktoré vedia prúd motorom otočiť. ^T04-1dktci9
- **Ako ultrazvukový snímač HC-SR04 meria vzdialenosť?** 343 m/s je 0,0343 cm za mikrosekundu. Pre t = 1000 µs vychádza 1000 · 0,0343 : 2 = 17,15 cm. Rýchlosť zvuku závisí od teploty, preto je presnejšie meranie s teplomerom. ^T04-1xz3jfp
- **Ako postupuješ pri metóde slučkových prúdov?** Metóda šetrí rovnice: tri vetvy s dvoma slučkami potrebujú len dve namiesto troch. 1. KZ je splnený automaticky, lebo slučkový prúd do uzla vteká aj z neho vyteká. Záporný výsledok znamená opačný smer. ^T04-10ubkhy
- **Ako sa zmení napätie a kapacita pri sériovom a paralelnom spojení článkov?** Dva články 1,5 V a 2000 mAh dajú sériovo 3 V a 2000 mAh, paralelne 1,5 V a 4000 mAh; energia je rovnaká. Pri rôznom napätí by silnejší článok v paralelnom spojení nabíjal slabší. ^T04-svcpz7
- **Aká je účinnosť stabilizátora 9 V → 5 V pri 100 mA?** Lineárny stabilizátor prepúšťa rovnaký prúd na vstupe aj výstupe, preto je účinnosť vlastne 5 : 9. Rozdiel 4 V × 0,1 A = 0,4 W je teplo. Spínaný menič máva účinnosť okolo 90 %. ^T04-3l1dns
- **Ako zapojíš ampérmeter a voltmeter a ako vyzerá VA charakteristika rezistora?** Ampérmeter má malý vnútorný odpor, aby prúd neovplyvnil, a pri paralelnom zapojení by spôsobil skrat. Voltmeter má odpor veľký, aby ním tieklo čo najmenej. Žiarovka má charakteristiku zakrivenú, lebo sa zahrieva. ^T04-1pcplmj
- **Prečo klesne napätie deliča po pripojení záťaže?** Príklad: 10 V, R1 = R2 = 1 kΩ dáva 5 V. Záťaž 1 kΩ zmení dolnú časť na 500 Ω a výstup klesne na 3,33 V. Delič preto nie je vhodný na napájanie, len na signál. ^T04-lnhkzd

## T05 – Polovodiče

- **Ako rozdeľujeme materiály podľa vodivosti?** Rozhoduje šírka zakázaného pásu: pri kovoch nie je, pri kremíku má asi 1,1 eV a pri izolantoch niekoľko eV. Teplo v polovodiči uvoľní elektróny z väzieb, preto lepšie vedie. ^T05-11ysz82
- **Ako vznikne polovodič typu N a P?** Kremík má štyri väzbové elektróny. Piaty elektrón fosforu nemá väzbu a uvoľní sa, pri bóre jeden chýba a vznikne diera. Materiál ako celok ostáva elektricky neutrálny. ^T05-tayxtc
- **Čo sa deje na PN priechode v priepustnom a závernom smere?** Na rozhraní sa elektróny a diery spoja a vznikne oblasť bez voľných nosičov. Priepustné napätie k nej nosiče tlačí, záverné ich odťahuje. Preto dióda vedie len jedným smerom. ^T05-xpqm7p
- **Porovnaj jednocestný a mostíkový usmerňovač.** Pri 100 Hz sú medzery medzi impulzmi polovičné, takže sa kondenzátor vybije menej. Nevýhodou mostíka je dvojnásobný úbytok, lebo prúd tečie vždy cez dve diódy, teda asi 1,4 V. ^T05-1mlia77
- **Na čo slúži Zenerova dióda?** Bežnú diódu by prieraz bez obmedzenia prúdu zničil, Zenerova je naň vyrobená. Zapája sa opačne ako usmerňovacia, katódou na plus, a vždy s predradným rezistorom. ^T05-189yxnw
- **Aký je rozdiel medzi tyristorom a triakom?** Triak sa správa ako dva tyristory zapojené antiparalelne. V striedavom obvode sa vypne sám pri každom prechode prúdu nulou, preto ho treba v každej polvlne znova zapáliť. ^T05-16pi1rk
- **Ako funguje tranzistor ako spínač?** Zapnutý má malý úbytok a vypnutý takmer nulový prúd, preto sa málo zahrieva. Do saturácie sa otvára len BJT; MOSFET ako spínač pracuje v lineárnej (odporovej) oblasti s malým odporom a záťaž sa zapája k elektróde drain. ^T05-1wd3qbm
- **Aký je rozdiel medzi termistorom NTC, PTC a varistorom?** V NTC sa teplom uvoľnia ďalšie nosiče. Pri PTC nadprúd súčiastku zahreje, jej odpor prudko stúpne a prúd obmedzí. Varistor sa pri prepätí otvorí a zvedie ho mimo zariadenia. ^T05-capva8
- **Vymenuj medzné a prevádzkové parametre diódy.** Medzné sa nesmú prekročiť ani krátko, inak sa dióda zničí, prevádzkové opisujú bežné správanie. Pre 230 V siete treba U_RRM nad 325 V, lebo to je maximum, preto sa berie napríklad 1N4007 s 1000 V. ^T05-v5rw96
- **Ako vyzerá VACH Zenerovej diódy a prečo stabilizuje?** Keď vstupné napätie stúpne, dióda odoberie väčší prúd, na predradnom rezistore vznikne väčší úbytok a prebytok ostane na ňom. Bez rezistora by prúd rástol až do zničenia diódy. ^T05-1t1ceb3
- **Ako funguje varikap a kde sa používa?** Ochudobnená oblasť bez nosičov funguje ako dielektrikum. Vyššie záverné napätie ju rozšíri, vzdialenosť „dosiek“ d vzrastie a podľa C = ε·S/d kapacita klesne. ^T05-1zh14m
- **Vysvetli tranzistorový jav.** Báza je tenká a slabo dopovaná, takže sa v nej nosiče nestihnú rekombinovať. Pri β = 100 riadi prúd bázy 0,1 mA kolektorový prúd 10 mA, na tom je založené zosilnenie. ^T05-jsxemi
- **Ktoré zapojenie tranzistora otáča fázu a ktoré má zosilnenie napätia ≈ 1?** V SE väčší prúd bázy zvýši I_C aj úbytok na kolektorovom rezistore, takže výstup klesne, keď vstup stúpa. V SK výstup z emitora kopíruje bázu, len je o asi 0,7 V nižší. ^T05-1k9b8dr
- **Aký je rozdiel medzi MOSFETom s indukovaným a so zabudovaným kanálom?** Indukovaný kanál musí pole hradla najprv vytvoriť pritiahnutím nosičov, zabudovaný vznikol už pri výrobe a záporné napätie na hradle (pri N kanáli) ho zužuje. V spínačoch sa používa prvý typ, lebo je bez riadenia vypnutý. ^T05-i6kl5c
- **Ako si pamätá bit tranzistor s plávajúcim hradlom?** Náboj sa cez tenký oxid dostane tunelovaním pri vyššom napätí a potom nemá kadiaľ odísť. Každý zápis oxid trochu poškodí, preto má Flash obmedzený počet prepisov. ^T05-uk7w1i
- **Napíš H rovnice a význam h₂₁.** Index 21 znamená vplyv vstupu (1) na výstup (2): h₂₁ = i₂/i₁ pri u₂ = 0, teda koľkokrát je výstupný prúd väčší. h₁₁ je vstupný odpor a h₂₂ výstupná vodivosť. ^T05-1xzwyej
- **Na čo slúži diak?** Cez potenciometer sa nabíja kondenzátor a keď dosiahne spínacie napätie, diak naraz pustí impulz do hradla triaku. Väčší odpor nabíjanie spomalí, triak zopne neskôr a žiarovka svieti menej. ^T05-tgkd8a
- **Aké zvlnenie má trojfázový mostíkový usmerňovač?** Tri fázy sú posunuté o 120° a mostík z každej využije obe polvlny, čo je 6 impulzov za periódu. Napätie ani bez filtra neklesne k nule, na rozdiel od jednofázového. ^T05-qbwqqo
- **Ako funguje zdvojovač napätia?** Kondenzátory sú voči záťaži v sérii, preto sa ich napätia sčítajú. Energia tým nepribudne: pri dvojnásobnom napätí možno odoberať menší prúd a pod záťažou napätie rýchlo klesá. ^T05-14aqu52

## T06 – Komunikačné modely

- **Vymenuj vrstvy OSI a TCP/IP a ich vzájomný vzťah.** OSI je teoretický model na vysvetľovanie a hľadanie chýb, TCP/IP je to, čo sa naozaj používa. TCP/IP vrstvy 5 až 7 zlučuje, lebo relácie a formát dát si rieši priamo aplikácia, napríklad HTTP. ^T06-csbwnz
- **Ako sa volá PDU na jednotlivých vrstvách?** PDU má iný názov, lebo na každej vrstve pribudne iná hlavička: segment má porty, paket IP adresy, rámec MAC adresy. Podľa názvu hneď vieš, na ktorej vrstve sa problém rieši. ^T06-1dqx8gl
- **Čo je zapuzdrenie?** Vrstva obsah z vyššej vrstvy nečíta, len ho prenáša, preto sa dá Wi-Fi vymeniť za Ethernet bez zmeny webu. Router rozbalí len rámec a pre ďalšiu linku vytvorí nový. ^T06-ipsvgi
- **Porovnaj TCP a UDP a uveď príklady použitia.** TCP stratený segment pošle znova, čo pri súbore treba, ale pri hovore by oneskorené slovo prišlo neskoro. DNS je na UDP preto, že jedna otázka a odpoveď nestoja za nadviazanie spojenia. ^T06-18rka7q
- **Ktoré zariadenie pracuje na ktorej vrstve?** Vrstvu určuje adresa, podľa ktorej sa zariadenie rozhoduje: hub nečíta žiadnu, switch MAC a router IP. L3 switch smeruje medzi VLAN v hardvéri, preto je v LAN rýchlejší než bežný router. ^T06-o0upgz
- **Na čo slúži pole TTL?** Využíva to traceroute: pošle paket s TTL 1, potom 2, 3 a podľa routerov, ktoré vrátia ICMP Time Exceeded, zistí cestu. IPv6 má rovnaké pole s názvom Hop Limit. ^T06-acl455
- **Aké vlastnosti má mať algoritmus?** Hromadnosť znamená, že postup platí pre celú skupinu úloh, nie iba pre 2 + 3. Rezultatívnosť, že vždy vráti výsledok, hoci aj „riešenie neexistuje“. Nekonečný cyklus porušuje konečnosť. ^T06-1dnfdli
- **Čo je protokol a čo určuje?** Bez spoločných pravidiel by príjemca nevedel, kde správa začína a čo znamenajú jej bity. Otvorený štandard zaručí, že notebook jedného výrobcu komunikuje s routerom iného. ^T06-h0iwmi
- **Ako príjemca ethernetového rámca zistí, aký paket nesie?** Rovnakým káblom chodia rôzne protokoly, preto musí byť v rámci uvedené, komu dáta odovzdať. IP paket má na to isté pole Protokol (6 = TCP, 17 = UDP) a segment číslo portu. ^T06-hv7zpr
- **Aké sú hlavné rozdiely medzi hlavičkou IPv4 a IPv6?** Kontrolný súčet by musel každý router prepočítať, lebo sa mení TTL, a chyby aj tak kontroluje linková vrstva a TCP či UDP. Pevná dĺžka hlavičky tiež zrýchľuje jej spracovanie. ^T06-1dmu7cs
- **Čo je soketový pár?** Keď máš otvorené dve karty s tým istým serverom, obe idú na port 443, ale líšia sa zdrojovým portom. Podľa neho systém odovzdá odpoveď správnemu spojeniu. ^T06-1r00oqc
- **Prečo má hlavička UDP len 8 B a TCP aspoň 20 B?** UDP má 4 polia po 2 B, spolu 8 B. TCP musí vedieť, čo už prišlo a v akom poradí, a okno hovorí, koľko dát môže odosielateľ poslať, kým dostane potvrdenie. ^T06-d7kg39
- **Aké sú etapy algoritmizácie?** Chyba v analýze je najdrahšia, lebo sa prenesie do všetkých ďalších krokov. Preklad odhalí len chyby v zápise, logickú chybu, napríklad zlý vzorec, nájde až testovanie. ^T06-vso1kr
- **Akú zložitosť má hľadanie maxima v poli a prečo?** Maximum môže byť na ktoromkoľvek mieste, preto sa žiadny prvok nedá vynechať, stačí však n − 1 porovnaní. V zoradenom poli je na kraji, takže tam je to O(1). ^T06-1hab52y

## T07 – Kybernetická bezpečnosť

- **Čo je triáda CIA?** Rôzne útoky porušujú rôznu časť: ukradnutá databáza dôvernosť, zmenená známka integritu, DDoS dostupnosť. Opatrenia si môžu konkurovať, prísnejšie overovanie napríklad sťažuje dostupnosť. ^T07-1gja76f
- **Vysvetli AAA na príklade prihlásenia na router.** Autentifikácia odpovedá „kto si“, autorizácia „čo smieš“ a účtovanie „čo si urobil“. Poradie sa nedá zmeniť, lebo práva možno prideliť až overenej osobe. ^T07-oi6h49
- **Aký je rozdiel medzi vírusom, červom a trójskym koňom?** Rozdiel je v šírení: vírus potrebuje hostiteľský súbor a človeka, červ zneužije zraniteľnosť bez pomoci. Trójsky kôň sa sám nekopíruje, obeť si ho nainštaluje, napríklad ako crack hry. ^T07-1cw5hv1
- **Čo je ransomware a ako sa pred ním chrániť?** 3-2-1 znamená tri kópie na dvoch druhoch médií a jednu mimo miesta. Offline kópia je potrebná, lebo ransomware zašifruje aj pripojené disky a sieťové priečinky. Zaplatenie obnovu dát nezaručí. ^T07-1ehyrnv
- **Ako zabezpečíš vzdialený prístup na Cisco zariadenie?** Telnet posiela heslo v čitateľnej podobe, SSH ho šifruje. Hostname a doména sú potrebné, lebo sa z nich tvorí názov RSA kľúča, a `transport input ssh` Telnet vypne. ^T07-kg1lua
- **Čo robí port security a aké má režimy porušenia?** Bráni zahlteniu tabuľky MAC adries a pripojeniu cudzieho počítača. Protect rámce len ticho zahodí, restrict to navyše zaznamená, predvolený shutdown port vypne (err-disabled) a treba ho znova zapnúť. ^T07-bin1px
- **Porovnaj RADIUS a TACACS+.** Oddelená autorizácia pri TACACS+ umožní povoľovať jednotlivé príkazy, preto sa hodí na správu zariadení. RADIUS je otvorený štandard používaný pre Wi-Fi a VPN. TACACS+ nešifruje len svoju hlavičku. ^T07-17ysdsj
- **Čo je premenná a čím je určená?** Typ určí, koľko pamäte premenná zaberie a čo sa s ňou smie robiť, `int` má v C# 4 bajty. Premenná vytvorená vnútri cyklu za jeho zátvorkou už neexistuje. Od konštanty sa líši tým, že sa jej hodnota mení. ^T07-rzlgh2
- **Aké kategórie sieťových útokov rozlišujeme?** Často nasledujú po sebe: prieskum nájde otvorený port, potom príde útok na prístup. DoS dáta neukradne, len zahltí server; pri DDoS útočí naraz veľa zariadení, preto nestačí zablokovať jednu adresu. ^T07-1tci4v7
- **Ktorí aktéri hrozieb existujú?** Líšia sa motívom: hacktivista chce presadiť názor, zločin peniaze, štát špionáž. Insider je nebezpečný tým, že prístup už má. White hat testuje so súhlasom, gray hat bez neho, ale nie s cieľom škodiť. ^T07-1dncfw2
- **Ako antivírus rozpozná malvér?** Signatúra nájde len známy malvér, na nový (zero-day) treba sledovať správanie, napríklad že program hromadne šifruje súbory. Heuristika sa preto občas pomýli a označí aj neškodný program. ^T07-zs86ec
- **Čo je silné heslo a ako zabezpečíš konzolu routera?** Každý znak navyše vynásobí počet možností, preto dĺžka pomáha viac než jeden špeciálny znak. Príkaz `login` zapne kontrolu hesla, bez neho sa router naň neopýta. `enable secret` ukladá len hash. ^T07-1jhvb0v
- **Ako funguje DHCP snooping a DAI?** Falošný DHCP server by obetiam podstrčil vlastnú adresu ako bránu a čítal ich prenos. ARP odpovede nikto neoveruje, preto DAI porovná dvojicu MAC – IP s tým, čo naozaj pridelil DHCP server. ^T07-xvb2ty
- **Aký je rozdiel medzi WPA2-Personal a WPA2-Enterprise?** Keď z firmy odíde zamestnanec, pri Personal treba zmeniť heslo na všetkých zariadeniach, pri Enterprise stačí zrušiť jeho účet. WEP sa dá pre chyby v používaní šifry RC4 prelomiť za niekoľko minút. ^T07-sqgb2c
- **Kam umiestniš štandardný a kam rozšírený ACL?** Štandardný nepozná cieľ, takže pri zdroji by odrezal počítač od všetkých sietí. Rozšírený vyberie presnú komunikáciu, preto ju zahodí hneď na začiatku a zbytočne nezaťaží linky. ^T07-dyls6t
- **Čo poskytuje IPsec?** IPsec pracuje na sieťovej vrstve, preto chráni všetky aplikácie bez ich úpravy, TLS len jednu. Diffie-Hellman vytvorí spoločný kľúč aj cez odpočúvanú linku, lebo samotný kľúč sa po nej neposiela. ^T07-o50988
- **Čo znamená, že C# je silne typový, a prečo použiť TryParse?** Priradenie `int x = "5";` sa ani nepreloží, text treba previesť. int.Parse by pri vstupe „abc“ vyhodil FormatException a program by spadol, TryParse vráti false a číslo uloží do parametra `out`. ^T07-14pll1m

## T08 – IP protokoly

- **Aký je rozdiel medzi IPv4 a IPv6?** IPv4 zapisuje štyri bajty desiatkovo, 128 bitov by tak malo 16 čísel, preto IPv6 používa osem hexadecimálnych skupín. Broadcast zaťažuje všetky zariadenia, multicast osloví len tie, ktoré o správu majú záujem. ^T08-51az7v
- **Urč sieť, broadcast a rozsah hostí pre 192.168.10.37/27.** /27 necháva 5 bitov hostom, blok má teda 32 adries a siete začínajú .0, .32, .64. Číslo 37 leží medzi 32 a 63; prvá adresa je sieť, posledná broadcast. ^T08-75txwi
- **Ako skrátiš IPv6 adresu a aké sú pravidlá?** 2001:0db8:0000:0000:0000:0000:0000:0001 sa skráti na 2001:db8::1. Pri dvoch :: by sa nedalo zistiť, koľko nulových skupín patrí na ktoré miesto. Koncové nuly v skupine sa vynechať nesmú. ^T08-ii3xx7
- **Vymenuj súkromné rozsahy IPv4.** V internete sa nesmerujú, takže ich môže používať každá domácnosť naraz a von ide cez NAT. Pozor na 172.16.0.0/12: končí pri 172.31.255.255, takže 172.32.0.1 je už verejná. ^T08-1utduzr
- **Aké typy adries IPv6 poznáš?** Typ spoznáš podľa začiatku: 2 alebo 3 je verejná adresa, fe80 linková, fc či fd miestna a ff multicast. Anycast vlastný rozsah nemá, je to bežná adresa pridelená viacerým zariadeniam a paket ide k najbližšiemu. ^T08-dx9v71
- **Čo vyjadruje prefix a maska?** Zariadenie urobí AND adresy s maskou a dostane adresu siete: 192.168.1.37 pri /24 patrí do 192.168.1.0. Podľa toho zistí, či je cieľ v jeho sieti, alebo treba ísť cez bránu. ^T08-1j0j83g
- **Ako vznikne identifikátor rozhrania metódou EUI-64?** MAC má 48 bitov a identifikátor 64, preto sa dopĺňa 16 bitov FFFE. MAC 00:1A:2B:3C:4D:5E dá 021A:2BFF:FE3C:4D5E. Adresa tak prezrádza zariadenie, preto dnes systémy často volia náhodný identifikátor. ^T08-5d9s1m
- **Koľko použiteľných hostí má podsieť /26?** 32 − 26 = 6 bitov ostane hostom, čo je 64 adries. Dve sa odpočítajú, lebo samé nuly v hostiteľskej časti označujú sieť a samé jednotky broadcast. ^T08-gu8xcn
- **Prečo bolo potrebné zaviesť IPv6?** 32 bitov dáva 2³² ≈ 4,3 miliardy, čo je menej ako jedna adresa na človeka. Pri NAT sa zvonka nedá priamo spojiť so zariadením vnútri, čo komplikuje napríklad hry, hovory či vlastný server. ^T08-1lfvnqg
- **Rozdeľ 192.168.1.0/24 na 4 podsiete.** 4 podsiete = 2², preto sa prefix predĺži o 2 bity na /26. Každá má 256 : 4 = 64 adries, z toho 62 pre hostí. Posledný bajt masky je 256 − 64 = 192. ^T08-csp5xe
- **Porovnaj GUA a LLA.** LLA si rozhranie vytvorí samo bez servera, preto funguje aj hneď po zapnutí. Používajú ju susedia na linke: predvolená brána v IPv6 je zvyčajne LLA routera. Rovnaká LLA môže byť na rôznych linkách. ^T08-ppv077
- **Ako môže host dostať IPv6 adresu dynamicky?** V správe RA sú príznaky, ktoré zariadeniu určia postup. Bezstavový DHCPv6 si nepamätá, kto má akú adresu, stavový áno. Predvolenú bránu zariadenie zistí vždy z RA, DHCPv6 ju neposiela. ^T08-4o0k8b
- **Čo v IPv6 nahrádza ARP?** ARP Request ruší broadcastom celú sieť, správu NS prijme prakticky len hľadané zariadenie, lebo multicast adresa vzniká z posledných 24 bitov jeho IP. NDP beží ako súčasť ICMPv6. ^T08-1qke7a7
- **Koľko podsietí /64 získaš z prefixu /48?** 64 − 48 = 16 bitov, teda jedna celá skupina hexadecimálnych číslic (0000 až ffff). V adrese 2001:db8:acad:1 je to štvrtá skupina. Hostiteľom ostane 64 bitov, čo vyžaduje SLAAC. ^T08-13xxaj
- **Aký je rozdiel medzi statickým NAT, dynamickým NAT a PAT?** Domáci router používa PAT: dva počítače idú von s jednou IP, ale s rôznymi portmi, a podľa nich sa odpoveď vráti správnemu. Pri dynamickom NAT musí mať každý naraz pripojený vlastnú verejnú adresu. ^T08-erlxlx
- **Ako overíš, že NAT funguje?** Dynamické preklady vznikajú až pri prenose, preto je tabuľka prázdna, kým niekto z vnútra nepošle napríklad ping. Najčastejšia chyba je vymenené alebo chýbajúce inside a outside. ^T08-1k5atyp

## T09 – Siete LAN, WAN, VLAN

- **Aký je rozdiel medzi LAN a WAN?** Rozhoduje najmä to, kto sieť vlastní: kábel v škole si položí škola, linku medzi mestami si prenajme od operátora a platí za ňu pravidelne. Najväčšia WAN je internet. ^T09-157gkpi
- **Porovnaj hviezdicovú a mesh topológiu.** Pri hviezde vypadnutý kábel odpojí jeden počítač, vypadnutý switch všetky. Plná mesh s n uzlami potrebuje n·(n − 1)/2 spojov, pri 10 uzloch 45, preto sa používa medzi smerovačmi, nie pre počítače. ^T09-bfye81
- **Čo je intranet a extranet?** Obe používajú rovnaké technológie ako web, líšia sa tým, koho pustia dnu. Príklad extranetu: dodávateľ sa prihlási a vidí stav zásob, ale nie mzdy či interné dokumenty. ^T09-3gb9ms
- **Čo je konvergovaná sieť a čo potrebuje?** Predtým mala firma samostatné rozvody pre telefóny, počítače a televíziu, jedna sieť je lacnejšia. Stiahnutie súboru môže sekundu počkať, hlas nie, preto mu QoS dá prednosť. Jitter je kolísanie oneskorenia. ^T09-qc5kb1
- **Aké vlastnosti má mať spoľahlivá sieť?** Odolnosť zabezpečia náhradné cesty, takže po výpadku linky ide prenos inokadiaľ. Škálovateľnosť znamená, že pridanie používateľov nezhorší sieť tým pôvodným a netreba ju stavať odznova. ^T09-1vpdocu
- **Opíš hierarchický model siete.** Rozdelenie obmedzí následky chyby: porucha prístupového switcha odpojí jedno poschodie, nie budovu. Jadro nerobí filtrovanie, aby nič nespomaľovalo prenos. V malej sieti sa jadro a distribúcia zlučujú. ^T09-1227syd
- **Čo vypíše 7 / 2 a 7 % 2 v C#?** Oba operandy sú `int`, preto sa desatinná časť odreže, nezaokrúhľuje. Na výsledok 3,5 treba aspoň jeden desatinný operand: `7 / 2.0`. Kontrola: 3 · 2 + 1 = 7. ^T09-10o5xjj
- **Ako dlho trvá prenos 1 GB pri 100 Mb/s?** Súbory sa merajú v bajtoch, siete v bitoch, preto 1 GB = 8 Gb = 8 000 Mb. V praxi to trvá dlhšie, lebo časť kapacity zaberú hlavičky a potvrdenia. ^T09-1ib266b
- **Aké sú súčasné trendy v sieťach?** Pri BYOD si ľudia nosia vlastné zariadenia, ktoré firma nespravuje, preto rastú nároky na zabezpečenie. SDN oddeľuje riadenie siete od prenosu dát, takže sa zariadenia nastavujú naraz z jedného miesta. ^T09-1w574mr
- **Aký je rozdiel medzi šírkou pásma a priepustnosťou?** Na linke 100 Mb/s môžeš namerať priepustnosť 94 Mb/s, lebo časť prenosu tvoria hlavičky rámcov a paketov. Na ceste cez viac liniek určuje priepustnosť tá najpomalšia. ^T09-e7wle1
- **Čo je fyzická a logická topológia?** Nemusia sa zhodovať: počítače v jednom switchi tvoria fyzicky hviezdu, ale cez VLAN môžu patriť do dvoch oddelených sietí. Pri vadnom kábli treba fyzickú schému, pri zlej IP adrese logickú. ^T09-zuwosn
- **Aký je rozdiel medzi half-duplex a full-duplex?** Hub a Wi-Fi zdieľajú jedno médium, preto môže naraz vysielať len jeden. Pri switchi má zariadenie na vysielanie a príjem oddelené cesty. Nezhoda duplexu na dvoch koncoch linky spôsobí pomalú sieť a chyby. ^T09-d5o1vt
- **Aké typy WAN pripojení poznáš?** Prenajatá linka má zaručenú kapacitu, ale je drahá. Internet je lacnejší, no cudzie siete po ceste by dáta mohli čítať, preto ich VPN šifruje. Satelit na geostacionárnej dráhe má oneskorenie okolo 600 ms. ^T09-1jqfatm
- **Aké typy VLAN poznáš?** Natívna VLAN prenáša na trunku rámce bez značky 802.1Q. Z bezpečnostných dôvodov sa správa ani používatelia nenechávajú vo VLAN 1, lebo do nej predvolene patria všetky porty. Hlasová má vlastnú prioritu. ^T09-1fcl3h5
- **Aké požiadavky má hlas na sieť a ako ich QoS splní?** Stratený hlasový paket sa neposiela znova, lebo by prišiel neskoro, a pri väčšom oneskorení si ľudia skáču do reči. Obmedzenie LLQ bráni, aby hlas úplne vytlačil ostatné dáta. ^T09-z104qv
- **Ako v C# vypočítaš počet hostí pre prefix /26?** 32 − 26 = 6 a 2⁶ − 2 = 62. Znak ^ v C# nie je mocnina, ale XOR, preto treba Math.Pow. Výsledok do celého čísla prevedieš `(int)Math.Pow(...)`, bez pretypovania sa priradenie nepreloží. ^T09-rxjap1

## T10 – Hardvér počítačových sietí

- **Aké typy sieťových adaptérov poznáš?** Každý adaptér má vlastnú MAC aj IP, preto má notebook s káblom a Wi-Fi naraz dve adresy. Loopback 127.0.0.1 žiadny hardvér nemá a slúži na skúšku, či funguje samotný TCP/IP. ^T10-r8z73z
- **Ako vyzerá MAC adresa a čo vyjadruje OUI?** Jedna hexadecimálna číslica sú 4 bity, preto 12 číslic = 48 bitov. V príklade je OUI 00:1A:2B. MAC má platiť jedinečne na svete, IP adresa sa naopak mení podľa siete, do ktorej sa pripojíš. ^T10-35no3n
- **Ako funguje ARP?** Aplikácia pozná IP, ale rámec sa v LAN doručuje podľa MAC. Broadcast je nutný, lebo vlastník adresy ešte nie je známy. Do inej siete broadcast neprejde, preto rámec ide na MAC brány. Tabuľku ukáže `arp -a`. ^T10-cs78zg
- **Kedy použiješ priamy a kedy krížený kábel?** Vysielací pár jednej strany musí viesť na prijímací pár druhej. PC a router vysielajú na rovnakých pinoch, preto potrebujú krížený. Novšie porty s Auto-MDIX si to vymenia samy, takže stačí priamy. ^T10-8rcx5r
- **Aké je poradie farieb pri T568B?** T568A má vymenený oranžový a zelený pár. Rovnaká norma na oboch koncoch dá priamy kábel, A na jednom a B na druhom krížený. Farba na prenos vplyv nemá, ale vodiče jedného signálu musia ležať v tom istom skrútenom páre. ^T10-15siodr
- **Aký je rozdiel medzi hubom a switchom?** Pri hube zariadenia zdieľajú jednu kolíznu doménu, pri switchi má každý port vlastnú. Kým switch cieľovú MAC nepozná, pošle rámec na všetky porty okrem zdrojového, teda dočasne ako hub. ^T10-1p1px1y
- **Čo je skrátené vyhodnocovanie pri && a ||?** V podmienke `s != null && s.Length > 0` sa pri null druhá časť preskočí, inak by vznikla NullReferenceException. Preto záleží na poradí. Jednoduché & a | vyhodnotia vždy obe strany. ^T10-c73vby
- **Aké optické konektory poznáš a ktorá optika je na dlhé vzdialenosti?** Singlemode má jadro okolo 9 µm, svetlo ním ide jedinou cestou a impulz sa nerozmaže. V multimode (50 alebo 62,5 µm) idú lúče rôzne dlhými cestami, prídu v rôznom čase, a to obmedzuje vzdialenosť. ^T10-zjy2lu
- **Kedy použiješ STP namiesto UTP?** Pole motora v kábli indukuje napätie, ktoré skreslí dáta, a tienenie ho odvedie do zeme. Neuzemnené môže rušenie naopak zachytávať ako anténa. V bežnej kancelárii stačí UTP, lebo je lacnejší a ohybnejší. ^T10-dtltni
- **Ktoré adresy sa menia, keď paket prechádza routerom?** MAC platí len na jednej linke a určuje najbližší skok, IP určuje začiatok a koniec celej cesty. Router zníži aj TTL. NAT na domácom routeri mení zdrojovú IP zo súkromnej na verejnú. ^T10-1rgbohw
- **Ako vyzerá broadcastová MAC adresa a kedy sa používa?** Je to 48 jednotiek, teda každý bit adresy je 1. Pri DHCP Discover zariadenie nepozná adresu servera, preto osloví všetkých. Router takýto rámec do inej siete neprepustí. ^T10-i3g36g
- **Čo vráti ping < 100 ? "OK" : "pomalé" pre ping = 120?** Je to skrátený zápis if/else, ktorý vracia hodnotu, takže sa dá priradiť do premennej. Hranica 100 podmienku tiež nesplní, lebo < je ostrá nerovnosť, a výsledok by bol „pomalé“. ^T10-s6l4sv

## T11 – Smerovanie a smerovacie protokoly

- **Čo robí router a čím sa líši routing od forwardingu?** Tabuľka vzniká dopredu a mení sa zriedka, ale forwarding prebieha pri každom pakete: router prečíta cieľovú IP, nájde riadok v tabuľke a paket pošle von. Preto musí byť forwarding veľmi rýchly. ^T11-15a1j55
- **Čo obsahuje záznam v routovacej tabuľke?** Prefix povie, pre ktoré cieľové adresy riadok platí, a next hop, kam paket odovzdať. AD a metrika rozhodli, prečo sa do tabuľky dostala práve táto trasa a nie iná do tej istej siete. ^T11-15tzo28
- **Podľa čoho router vyberá trasu?** Dlhší prefix opisuje menšiu, teda presnejšiu skupinu adries. Pre cieľ 10.1.1.5 vyhrá 10.1.1.0/24 nad 10.0.0.0/8, aj keby mala trasa /8 nižšiu AD. ^T11-1r5axw2
- **Aký je rozdiel medzi statickým a dynamickým smerovaním?** Dynamický protokol si so susedmi stále vymieňa správy a pri zmene prepočíta cesty, čo stojí CPU, pamäť a šírku pásma. Pri statickej trase sa neposiela nič, preto sa hodí do malej siete s jedným východom. ^T11-bhx1iz
- **Čo je plávajúca statická trasa?** Do tabuľky sa dostane len trasa s najnižšou AD. Statická má bežne AD 1, takže ako záloha za OSPF (110) musí dostať viac, napr. `ip route 10.0.0.0 255.0.0.0 192.168.1.2 120`. ^T11-1aiwmdg
- **Porovnaj RIP a OSPF.** RIP pozná len počet skokov od suseda, preto pošle dáta radšej cez jednu pomalú linku než cez dve rýchle. OSPF má v každom routeri mapu celej oblasti a počíta s rýchlosťou liniek. ^T11-1wgvdei
- **Ako nakonfiguruješ predvolenú trasu?** Maska 0.0.0.0 nepožaduje zhodu ani jedného bitu, takže trasa vyhovuje každej adrese. Prefix /0 je však najkratší možný, preto sa použije, až keď nesedí nič presnejšie. ^T11-opi7tg
- **Kedy použiješ if-else a kedy switch?** Vetva `case` porovnáva s konkrétnou hodnotou, napr. číslo položky v menu. Podmienka ako `vek >= 18 && vek < 65` má veľa vyhovujúcich hodnôt, preto sa píše cez if. ^T11-a5f6l
- **Ako uložíš konfiguráciu routera a prečo?** Zmeny z príkazového riadka platia hneď, ale zapisujú sa len do RAM, ktorá bez napájania stratí obsah. NVRAM si ho udrží aj po vypnutí, preto treba konfiguráciu skopírovať. ^T11-wmj1im
- **Aké typy rozhraní má smerovač?** Fyzické rozhranie závisí od kábla, logické vytvorí softvér. Loopback preto nespadne, kým beží router, a hodí sa ako stabilné router ID. ^T11-1yx22rs
- **Ako nastavíš predvolenú bránu na switchi a načo ju potrebuje?** Switch na L2 prepína rámce podľa MAC a IP na to nepotrebuje. Vlastnú IP má len pre SSH či ping a bez brány by nevedel odpovedať správcovi z inej siete. Počítače majú svoju bránu nastavenú zvlášť. ^T11-eog4ok
- **Ako funguje HSRP?** Hostiteľ má nastavenú len jednu bránu a sám by ju pri poruche nezmenil. Virtuálna IP aj virtuálna MAC prejdú na druhý router, takže na počítačoch netreba nič meniť. ^T11-1dk71xa
- **Aké pakety používa OSPF a kedy sú susedia v stave Full?** Hello nájde susedov, DBD pošle zoznam záznamov, LSR si vypýta chýbajúce, LSU ich doručí a LSAck potvrdí. Na sieti s DR zostanú routery, ktoré nie sú DR ani BDR, medzi sebou v stave 2-Way. ^T11-9o8y3q
- **Ako sa určí router ID v OSPF?** Loopback má prednosť, lebo nespadne s káblom, a ID má zostať stále rovnaké. Zmena ID sa pri bežiacom OSPF prejaví až po reštarte procesu príkazom `clear ip ospf process`. ^T11-l8s156
- **Aký je rozdiel medzi while a do-while?** Pri čítaní vstupu treba hodnotu najprv získať a až potom posúdiť, preto sedí do-while. Pri čítaní súboru sa hodí while, lebo súbor môže byť prázdny. ^T11-112lfnr

## T12 – Diagnostika sietí

- **Aký postup zvolíš, keď PC nemá internet?** Každý krok overí jednu časť cesty, takže prvý neúspešný ukáže miesto chyby. Ak ide ping na 8.8.8.8, ale nie na meno, linka funguje a chyba je v DNS. ^T12-m11ybn
- **Aké metódy riešenia problémov poznáš?** Metódy sa líšia tým, kde začneš: zdola nahor káblom, zhora nadol aplikáciou, rozdeľ a panuj v strede, napr. pingom na bránu. Úspešný ping vylúči chyby na vrstvách 1 až 3 po bránu. ^T12-1jv5lw4
- **Čo znamená adresa 169.254.x.x?** S touto adresou sa dá komunikovať len v rámci vlastnej siete, lebo routery ju neprenášajú a brána chýba. Príčinou býva kábel, zlá VLAN, nedostupný DHCP server alebo vyčerpaný pool. ^T12-3gufvx
- **Na čo slúži ping, traceroute a nslookup?** Ping povie len to, či cieľ odpovedá. Traceroute ukáže, za ktorým routerom sa cesta končí, a nslookup oddelí chybu DNS od chyby spojenia. ^T12-2mr82h
- **Ktoré príkazy show použiješ na switchi a routeri?** `show ip route` patrí na router alebo L3 switch, `show vlan brief` a `show mac address-table` na switch. Najrýchlejší začiatok je `show ip interface brief`, lebo hneď vidno vypnuté rozhranie. ^T12-4wksa8
- **Porovnaj symetrické a asymetrické šifrovanie.** TLS použije asymetrickú kryptografiu iba na začiatku, na overenie servera a dohodnutie spoločného kľúča. Samotné dáta potom šifruje rýchlym AES. ^T12-1q0rzu4
- **Aký je rozdiel medzi šifrovaním a hashom?** Pri prihlásení sa z hesla znova vypočíta hash a porovná s uloženým, takže server pôvodné heslo nepotrebuje poznať. Zmena jediného znaku súboru zmení celý hash. ^T12-1tfo5rp
- **Čo je pole a aké má vlastnosti?** Prvky ležia v pamäti za sebou a sú rovnako veľké, preto sa adresa ktoréhokoľvek vypočíta z indexu. Pole s 5 prvkami má indexy 0 až 4 a `t[5]` vyhodí v C# `IndexOutOfRangeException`. ^T12-141zrlg
- **Aký je rozdiel medzi running-config a startup-config?** Oddelenie má výhodu: ak neuloženou zmenou niečo pokazíš, reštart vráti poslednú uloženú konfiguráciu. Naopak dobrá, ale neuložená zmena sa pri výpadku prúdu stratí. ^T12-1j5qqdx
- **Ako zálohuješ konfiguráciu routera na TFTP server?** Kópia mimo routera zostane aj po jeho poruche. Obnova do running-config nahrané príkazy zlúči s existujúcimi, takže riadky, ktoré v zálohe nie sú, v konfigurácii zostanú. ^T12-5bl68v
- **Na akom princípe funguje traceroute?** TTL má pôvodne zabrániť, aby paket krúžil v slučke donekonečna, lebo ho každý router zníži o 1. Traceroute toto správanie využije; hviezdičky znamenajú, že router na danom skoku neodpovedal. ^T12-1agvh1
- **Aké správy ICMP poznáš?** ICMP neprenáša používateľské dáta, ale hlásenia o stave siete. V IPv6 má viac práce, lebo dvojica NS a NA nahrádza protokol ARP a RS s RA slúžia na zistenie routera a prefixu. ^T12-jb5qbw
- **Na čo slúži CDP a prečo ho niekde vypínaš?** CDP pracuje na L2, preto uvidí suseda aj vtedy, keď ešte nemá správne nastavenú IP. Útočník by z neho zistil verziu IOS a mohol by hľadať jej známe chyby. Otvorenou obdobou je LLDP. ^T12-7y25zv
- **Aký je rozdiel medzi SNMPv2c a SNMPv3?** Community string funguje ako heslo, takže kto prevádzku v2c odpočúva, prečíta ho a môže zariadenie sledovať alebo meniť. Trap pošle agent bez vyzvania, bežné údaje si vyžiada manažér cez Get. ^T12-1429ro9
- **Ako funguje Cézarova šifra a prečo je slabá?** Posun každé písmeno nahradí vždy tým istým, takže najčastejšie písmeno textu zostane najčastejším aj v šifre. Z neho sa dá odhadnúť k bez skúšania všetkých možností. ^T12-1xlje9x
- **Ako nájdeš konkrétnu hodnotu v poli?** V neusporiadanom poli treba pozrieť prvky po jednom, v najhoršom prípade všetkých n. Výsledok −1 sa nedá zameniť s platným indexom, lebo indexy sa začínajú nulou. ^T12-dt03es

## T13 – Komunikácia na vrstve L2

- **Ako switch spracuje rámec s neznámou cieľovou MAC?** Switch sa učí zo zdrojových adries, takže zariadenie, ktoré ešte nič neposlalo, nepozná. Záznam v tabuľke po čase bez prevádzky vyprší (na Cisco predvolene 300 s) a učí sa znova. ^T13-1n0e1ex
- **Porovnaj CSMA/CD a CSMA/CA.** Wi-Fi stanica pri vysielaní nepočuje cudzí slabší signál a niektoré stanice ani nemá v dosahu, preto kolíziu zistiť nevie. Na dnešných full-duplex linkách kolízie nevznikajú, takže CSMA/CD netreba. ^T13-1spk93m
- **Aké spôsoby preposielania rámcov má switch?** FCS je až na konci rámca, preto ho vie skontrolovať len switch, ktorý čaká na celý rámec. Hranica 64 B je najmenšia platná dĺžka a kolízne zvyšky bývajú kratšie. ^T13-hdoxgh
- **Aký je rozdiel medzi access a trunk portom?** Tag povie druhému switchu, do ktorej VLAN rámec patrí. Bežný počítač ho nečaká, preto access port pošle rámec bez tagu a VLAN určí nastavenie portu. ^T13-1yr6mey
- **Prečo je potrebný STP a ako funguje?** Ethernetový rámec nemá TTL ako IP paket, takže v slučke by broadcast obiehal bez konca a kópie by pribúdali. Zablokovaný port zostáva ako záloha a pri výpadku linky sa otvorí. ^T13-e4d3k
- **Koľko kolíznych a broadcastových domén má switch s 24 portami a jednou VLAN?** Každý port switcha je samostatný segment, preto 24 kolíznych domén. Broadcast však prejde na všetky porty VLAN; po rozdelení na 2 VLAN by boli broadcastové domény dve. ^T13-1hek51v
- **Z čoho sa skladá ethernetový rámec?** Cieľová MAC je prvá, aby switch mohol rozhodovať hneď. Kratšie dáta sa doplnia na 46 B, lebo rámec musí mať aspoň 64 B: 14 B hlavička + 46 B + 4 B FCS. ^T13-1ezew7u
- **Čo je metóda a čím sa líši metóda typu void?** `void` sa hodí, keď metóda niečo vykoná, napr. vypíše text. Ak treba s výsledkom ďalej počítať, musí ho vrátiť: `int s = Sucet(2, 3);` by s metódou `void` nešlo preložiť. ^T13-yx42vy
- **Z čoho sa skladá MAC adresa?** Jedna hex číslica sú 4 bity, preto 48 : 4 = 12 číslic. Rozdelenie zaručí jedinečnosť: IEEE nedá rovnaké OUI dvom výrobcom a výrobca si čísluje vlastné kusy. ^T13-ajd1vy
- **Ako z MAC adresy spoznáš unicast a multicast?** Pri hex zápise stačí druhá číslica prvého bajtu: párna je unicast, nepárna multicast. Napr. 01:00:5E… je multicast IPv4, lebo 01 sa v dvojkovej sústave končí jednotkou. ^T13-o63exo
- **Aké topológie poznáš a čím sa líši fyzická a logická topológia?** Môžu sa líšiť: hub so zapojenými počítačmi je fyzicky hviezda, ale logicky zbernica, lebo každý rámec dostanú všetci. Čím viac spojov (mesh), tým väčšia odolnosť, ale aj cena. ^T13-kqj8qt
- **Čo je preťaženie metódy a čo je prototyp funkcie?** Prekladač C++ číta súbor zhora nadol, preto musí o funkcii vedieť skôr, než ju niekto zavolá. C# si najprv prejde celú triedu, takže prototyp nepotrebuje a na poradí metód nezáleží. ^T13-g7an0x

## T14 – Architektúra počítača a operačné systémy

- **Z akých komponentov sa skladá PC?** Základná doska určuje, čo sa dá spojiť: CPU musí sedieť do jej pätice a RAM musí byť správneho typu (DDR4 do slotu DDR5 nejde). GPU môže byť aj súčasťou procesora. ^T14-wgb8fn
- **Porovnaj von Neumannovu a harvardskú architektúru.** Pri spoločnej zbernici CPU nemôže naraz čítať inštrukciu aj dáta, preto čaká. Bežný PC je kombinácia: hlavnú RAM má spoločnú, ale cache L1 rozdelenú na inštrukčnú a dátovú. ^T14-htjwsw
- **Aké zbernice poznáš a čo prenášajú?** Šírka adresovej zbernice obmedzuje, koľko pamäte CPU osloví: 32 bitov dá 2³² adries, teda 4 GiB. Riadiaca zbernica povie, či sa na danej adrese číta alebo zapisuje. ^T14-14m06e1
- **Opíš cyklus vykonania inštrukcie.** Čítač po načítaní ukazuje na ďalšiu inštrukciu; skok v programe len zapíše doň inú adresu. Moderné CPU fázy prekrývajú (pipelining): kým jednu inštrukciu vykonáva, ďalšiu už dekóduje. ^T14-1lzszjm
- **Zoraď pamäte podľa rýchlosti.** Programy často používajú tie isté alebo susedné dáta, preto stačí mať malú časť v rýchlej cache. HDD je najpomalší, lebo čaká na mechanický pohyb hlavy a otočenie platne. ^T14-1243w5a
- **Aké funkcie má operačný systém?** Aplikácia vďaka OS nemusí poznať konkrétny disk či kartu, len zavolá API a prácu s hardvérom vykoná ovládač. OS zároveň bráni, aby jeden program čítal pamäť druhého. ^T14-h0a906
- **Aký je rozdiel medzi triedou a objektom?** Z jednej triedy vznikne ľubovoľne veľa objektov a každý má vlastné hodnoty: `r1` a `r2` sú typu `Router`, ale majú iný názov. Metódy sú pre všetky napísané len raz. ^T14-x0o05o
- **Aké typy IPv6 adries poznáš?** IPv6 nemá broadcast, jeho úlohu prebral multicast, napr. ff02::1 pre všetky uzly na linke. Unique local je obdobou privátnych adries IPv4. ^T14-1q1sdbn
- **Akú úlohu mal severný a južný mostík a ako je to dnes?** Radič pamäte sa presunul do CPU, aby údaje z RAM nemuseli ísť cez ďalší čip, čo skrátilo oneskorenie. Na pomalšie zariadenia ako USB a SATA oddelený čip stačí. ^T14-1sd1kog
- **Aké približné kapacity majú jednotlivé pamäte?** Kapacita rastie opačne ako rýchlosť a cena za bajt. Cache je z pamäte SRAM, ktorá potrebuje na bit viac tranzistorov než DRAM v operačnej pamäti, preto je malá a drahá. ^T14-1ahxxrt
- **Čo je virtuálna pamäť a stránkovanie?** Oddelené priestory chránia procesy navzájom: tá istá virtuálna adresa vedie v každom na iné miesto v RAM. Keď RAM nestačí a stránky sa stále presúvajú na disk, počítač sa veľmi spomalí. ^T14-1jtay84
- **Čo je jadro, shell a systémové volanie?** Aplikácia beží v používateľskom režime a na disk nesmie siahnuť priamo, preto o otvorenie súboru požiada jadro. Shell (Bash, PowerShell) je tiež len program, dá sa vymeniť bez zmeny jadra. ^T14-1x92gi1
- **Kde je BIOS/UEFI v štruktúre používateľ – OS – hardvér?** Po zapnutí je RAM prázdna, preto CPU začne programom z čipu na doske, ktorý až potom načíta OS z disku. UEFI oproti BIOS-u štartuje z diskov GPT a podporuje Secure Boot. ^T14-14f7mrf
- **Aký je rozdiel medzi jednoúlohovým, viacúlohovým a multiuser OS?** Na jednom jadre beží v danej chvíli jeden proces, súbežnosť vzniká rýchlym striedaním. MS-DOS bol jednoúlohový, Windows je viacúlohový a linuxový server je príkladom multiuser OS. ^T14-x3qxaw
- **Akými stavmi prechádza proces?** Z bežiaceho stavu sa proces vráti medzi pripravené, keď mu vyprší kvantum. Do čakajúceho prejde, keď čaká na disk či sieť, a po dokončení ide do pripravených, nie rovno na CPU. ^T14-182b21v
- **Ako funguje antivírus?** Signatúra nájde len malvér, ktorý už niekto rozobral. Heuristika zachytí aj nový, napr. program hromadne šifrujúci súbory, ale častejšie hlási aj neškodný program. ^T14-1lputh4
- **Aký je rozdiel medzi virtuálnym strojom a kontajnerom?** Kontajner nemusí štartovať celý OS, len proces. Spoločné jadro však znamená slabšiu izoláciu a to, že linuxový kontajner potrebuje linuxové jadro; na Windows ho dodá malý virtuálny stroj. ^T14-1ssgz8e
- **Z čoho sa skladá GUA a čím sa líši od LLA?** Časti dajú spolu 48 + 16 + 64 = 128 bitov a 16 bitov na podsiete stačí na 65 536 sietí /64. LLA sa môže opakovať na rôznych linkách, preto ju router ďalej neposiela. ^T14-19c6pqd
- **Ako vznikne interface ID metódou EUI-64?** MAC má 48 bitov a ID rozhrania 64, chýbajúcich 16 doplní FFFE. Prvý bajt 00 je 00000000, po otočení 7. bitu 00000010, teda 02. ^T14-15zis4t

## T15 – Virtuálne siete VLAN

- **Čo je VLAN a aké má výhody?** Bez VLAN by oddelenie učiteľov a žiakov vyžadovalo dva switche. S VLAN stačí nastaviť port a prevádzka medzi skupinami musí ísť cez router, kde sa dá filtrovať pomocou ACL. ^T15-5hh6x7
- **Aké typy VLAN poznáš?** Názvy hovoria o použití, technicky je to stále VLAN s číslom. Hlasová má prednosť, lebo telefonát neznesie oneskorenie, a v natívnej idú po trunku rámce bez tagu. ^T15-1fcl3h5
- **Čo platí pre VLAN 1?** Keďže je na každom Cisco switchi rovnaká, útočník vopred vie, kam po pripojení k nenastavenému portu patrí. Aj CDP a VTP používajú VLAN 1, preto sa používatelia presúvajú do iných. ^T15-fnkq3n
- **Ako priradíš port do VLAN?** VLAN sa najprv vytvorí a potom sa do nej zaradí port. Režim access je nastavený napevno preto, aby sa port nedohodol na trunku, ak niekto pripojí vlastný switch. ^T15-1ecuv8i
- **Aké spôsoby inter-VLAN routingu poznáš?** Pri starom spôsobe sa rýchlo minú porty routera, pri router-on-a-stick ide všetko cez jednu linku tam aj späť. L3 switch smeruje hardvérovo vo vnútri, preto je najrýchlejší. ^T15-rpb2d3
- **Čo je konštruktor?** Vďaka nemu objekt nikdy nezačne bez povinných údajov: `new Router("R1")` musí dostať názov. Ak v C# nenapíšeš žiadny, prekladač pridá prázdny konštruktor bez parametrov. ^T15-1djyntt
- **Na čo slúžia gettery a settery?** Pri verejnom atribúte by ktokoľvek mohol zapísať `vek = -5`. Setter takú hodnotu odmietne a bez settera je atribút zvonka len na čítanie. V C# sa zapisujú ako vlastnosť s `get` a `set`. ^T15-1wp1sjz
- **Z čoho sa skladá tag 802.1Q?** 12 bitov dáva 2¹² = 4096 čísel, ale 0 a 4095 sú vyhradené, preto zostane 1 až 4094. Hodnota 0x8100 stojí na mieste EtherType, takže zariadenie spozná, že rámec je označený. ^T15-fkitlz
- **Čo sa stane, keď sa na koncoch trunku nezhoduje native VLAN?** Rámec bez tagu nenesie číslo VLAN, takže prijímajúci switch ho zaradí podľa vlastného nastavenia. Ak je na jednej strane natívna 1 a na druhej 99, spoja sa dve VLAN, ktoré mali byť oddelené. ^T15-nz5let
- **Prečo nefunguje router-on-a-stick, hoci subrozhrania sú správne?** Subrozhranie existuje len nad fyzickým rozhraním, a to je na routeri Cisco predvolene vypnuté. Na access porte by zas prešla len jedna VLAN a tagované rámce ostatných by sa zahodili. ^T15-1xf5q39
- **Čo je preťaženie konštruktora a deštruktor?** Deštruktor je len jeden, lebo nemá parametre, takže sa preťažiť nedá. V C# nevieš, kedy ho garbage collector spustí, preto sa súbory a spojenia zatvárajú cez `using` a `Dispose`. ^T15-120l9vk

## T16 – Protokol DHCP

- **Čo všetko prideľuje DHCP klientovi?** IP a maska stačia len na komunikáciu vo vlastnej sieti, brána otvorí cestu von a DNS umožní používať mená. Doba prenájmu zaručí, že sa adresa odpojeného zariadenia vráti do poolu. ^T16-ckgfww
- **Opíš proces DORA.** Klient ešte nemá IP, preto vysiela broadcastom. Aj Request je broadcast: ak ponúklo adresu viac serverov, ostatné sa tak dozvedia, že ich ponuku klient neprijal. ^T16-4thvwq
- **Ktoré porty používa DHCPv4?** Klient má pevný port 68, lebo odpoveď môže prísť broadcastom a musí ju spoznať, aj keď ešte nemá adresu. UDP preto, že TCP spojenie bez IP adresy nadviazať nejde. ^T16-1iiv7r2
- **Na čo slúži ip helper-address?** Router broadcast ďalej neposiela, preto by musel byť DHCP server v každej sieti. Relay do správy doplní adresu svojho rozhrania a server podľa nej vyberie správny pool. Príkaz patrí na rozhranie pri klientoch. ^T16-1894qih
- **Ako nakonfiguruješ DHCP server na routeri Cisco?** Najprv sa vylúčia adresy routera, serverov a tlačiarní, aby ich DHCP nepridelil niekomu inému. `default-router` je brána pre klientov a musí ležať v sieti z príkazu `network`. ^T16-1xgkqwu
- **Ako prebieha preklad mena v DNS?** Rekurzívne znamená „vráť mi hotový výsledok“, iteratívne „povedz mi, koho sa mám opýtať ďalej“. Vďaka cache sa pri ďalšej otázke do uplynutia TTL celá cesta neopakuje. ^T16-3fvwne
- **Aké DNS záznamy poznáš?** A vedie z mena na IPv4, AAAA na IPv6 a PTR opačne z IP na meno. CNAME je iné meno pre to isté, MX určuje poštový server domény a NS jej autoritatívne servery. ^T16-9cqbpx
- **Vysvetli modifikátory public, private a protected.** Atribúty bývajú private, aby sa dali meniť len cez metódy s kontrolou. Ak má k nim pristupovať aj potomok, napr. `Router` k údajom triedy `Zariadenie`, použije sa protected. ^T16-jnj4ig
- **Čo znamenajú príznaky A, O a M v Router Advertisement?** Bezstavový server si nepamätá, kto má akú adresu, lebo ju neprideľoval. Pri M = 1 sa na O nehľadí, keďže stavový server pošle aj DNS. A = 1 funguje len s prefixom /64. ^T16-1u7q20y
- **Odkiaľ dostane IPv6 hostiteľ predvolenú bránu?** V IPv4 posiela bránu DHCP ako voľbu 3, v DHCPv6 taká voľba nie je. Link-local adresa stačí, lebo brána musí byť na tej istej linke, a nezmení sa ani pri zmene globálneho prefixu. ^T16-yw2yqw
- **Čo je DHCP spoofing a ako sa proti nemu chrániť?** Klient prijme prvú vhodnú ponuku a pravosť servera neoverí. Snooping zahodí Offer a Ack z portov, kde sú len používatelia; trusted je iba port k pravému serveru a linky medzi switchmi. ^T16-unkpts

## T17 – Robotika a softvérové aplikácie

- **Čo je Arduino a z čoho sa skladá?** Mikrokontrolér číta snímače na vstupoch a podľa programu zapína výstupy. Uno pracuje s 5 V a jeho PWM vytvára priemernú hodnotu rýchlym zapínaním, skutočné plynulé napätie z pinu nevychádza. ^T17-a4uaj
- **Aká je štruktúra programu pre Arduino?** Na mikrokontroléri nebeží OS, do ktorého by sa program vrátil, preto musí bežať stále. `pinMode` stačí nastaviť raz, ale tlačidlo treba čítať znova a znova. ^T17-u5710c
- **Ako funguje servomotor?** Pri 50 Hz príde impulz každých 20 ms; asi 1,5 ms zodpovedá stredu. Od DC motora sa líši tým, že sa netočí dookola, ale nastaví uhol a drží ho vďaka spätnej väzbe z potenciometra. ^T17-1mwucrt
- **Čo je robot a čo manipulátor?** Rozdiel je v rozhodovaní: ručne ovládané rameno je manipulátor, ale nie robot. Robotom sa stane, keď ho riadi program, ktorý vie na údaje zo snímačov reagovať. ^T17-gryfk
- **Čo sú stupne voľnosti?** Šesť preto, že sú tri posuny (x, y, z) a tri otočenia okolo týchto osí. Tri stupne stačia na to, aby efektor prišiel na miesto, ďalšie tri ho natočia správnym smerom. ^T17-d95y3q
- **Aké kinematické štruktúry poznáš?** Názov vychádza z toho, či sú prvé tri kĺby posuvné alebo otočné: kartézska má tri posuvné, angulárna tri otočné. Pri paralelnej drží efektor viac ramien naraz, preto je tuhá a rýchla. ^T17-190wa7f
- **Aké typy podvozkov poznáš?** Voľba závisí od terénu: pás rozloží hmotnosť na väčšiu plochu, preto sa hodí na mäkký povrch. Mecanum koleso má šikmé valčeky, takže robot vie ísť aj do strany bez otočenia. ^T17-z3k1m6
- **Čo obsahuje sieťová dokumentácia?** Fyzická topológia ukáže, ktorý kábel vedie kam, logická IP adresy a VLAN. Pri poruche tak netreba sieť znova mapovať a denník zmien ukáže, čo sa tesne pred ňou zmenilo. ^T17-1q3yt72
- **Čo je mikrokontrolér a čím sa líši od procesora v PC?** Procesor v PC je len CPU s cache a bez RAM a disku nič nespustí. Mikrokontrolér má program vo flash na čipe, preto začne pracovať hneď po zapnutí a stačí mu aj batéria. ^T17-z71zsu
- **Čo je mBlock a mBot?** Bloky do seba zapadnú len tam, kde to dáva zmysel, takže nevznikne syntaktická chyba. Doska mCore je kompatibilná s Arduinom, preto sa dajú bloky preložiť na kód Arduina. ^T17-7kwnhk
- **Ako sa riadi rýchlosť a smer DC motora?** Pin Arduina dá len desiatky mA a motor potrebuje viac, preto prúd spína budič, napr. L298N. Príklad: `analogWrite(pin, 128)` je strieda asi 50 %, čiže pri 6 V priemerne okolo 3 V. ^T17-8th4ky
- **Ako sa otáča 2WD robot na mieste?** Ak majú kolesá rovnakú rýchlosť opačným smerom, ich posuny sa vyrušia a zostane len otáčanie okolo stredu nápravy. Keď jedno koleso stojí, robot sa otáča okolo neho. ^T17-9krus6
- **Aké generácie robotov poznáš?** Prvá generácia (v odpovedi pri nej chýba číslo 1) opakuje pohyb aj vtedy, keď súčiastka chýba. Druhá to snímačom zistí a prispôsobí sa, tretia si postup volí sama podľa cieľa. ^T17-mz7jv2
- **Ako znejú zákony robotiky?** Zákony majú poradie, aby bolo jasné, čo platí pri rozpore: príkaz ublížiť človeku robot odmietne, lebo prvý zákon je nad druhým. Zaviedol ich spisovateľ Isaac Asimov v poviedkach. ^T17-imi7yp

## T18 – Algoritmy, vývojové diagramy a VLSM

- **Čo je algoritmus a aké má vlastnosti?** Hromadnosť znamená, že postup rieši celú skupinu úloh, nie jednu: sčíta ľubovoľné dve čísla, nielen 2 + 3. Nekonečný cyklus porušuje konečnosť a krok „pridaj trochu soli“ jednoznačnosť. ^T18-dmvx3p
- **Aké značky má vývojový diagram?** Tvar povie typ kroku bez čítania textu. Z kosoštvorca vychádzajú dve vetvy (áno, nie), z obdĺžnika len jedna šípka; cyklus vznikne, keď sa šípka vráti späť nad podmienku. ^T18-1bv0zdu
- **Prečo je redundancia na L2 problém a ako sa rieši?** Záložná linka je potrebná pre prípad poruchy, ale rámec na L2 nemá TTL, takže v kruhu nikdy nezanikne. Switch navyše vidí tú istú MAC raz na jednom a raz na druhom porte. ^T18-17vz6ey
- **Čo je EtherChannel a aké má výhody?** STP by z dvoch liniek medzi tými istými switchmi jednu zablokoval, zväzok však vidí ako jeden port. Jedno spojenie ide po jednej linke, preto sa súčet rýchlostí prejaví až pri viacerých. ^T18-88hf9x
- **Ktoré kombinácie režimov LACP a PAgP vytvoria kanál?** Active a desirable vyjednávanie začínajú, passive a auto iba odpovedajú, takže dve odpovedajúce strany kanál nevytvoria. LACP je štandard IEEE, PAgP je protokol firmy Cisco a navzájom sa nedohodnú. ^T18-2ojqqp
- **Čo musia mať porty v EtherChannel zhodné?** Switch pracuje so zväzkom ako s jedným portom, takže rámec môže odísť ktoroukoľvek linkou. Ak by jedna mala inú VLAN alebo rýchlosť, výsledok by závisel od náhodne vybranej linky. ^T18-cv60o1
- **Opíš postup VLSM.** Od najväčšej preto, že veľký blok musí začínať na násobku svojej veľkosti; keby sa najprv rozdali malé, vznikli by medzery. Číslo −2 je za adresu siete a broadcast. ^T18-bub0ff
- **Aký prefix zvolíš pre 50 hostí?** Pri /26 zostáva 32 − 26 = 6 hostiteľských bitov, teda 2⁶ − 2 = 62 adries. Pri /27 je to 5 bitov a 2⁵ − 2 = 30, čo na 50 zariadení nestačí. ^T18-o5kwix
- **Aké sú etapy algoritmizácie?** Ladenie hľadá príčinu chyby, o ktorej už vieš, testovanie overuje, či program dáva správne výsledky aj pre krajné vstupy. Chyba v rozbore sa opravuje najdrahšie, lebo sa mení všetko po nej. ^T18-vso1kr
- **Čo je zložitosť algoritmu? Porovnaj lineárne a binárne vyhľadávanie.** Binárne každým porovnaním zahodí polovicu poľa a 2¹⁰ = 1024, preto pri 1000 prvkoch stačí 10 krokov. V neusporiadanom poli nefunguje, lebo z porovnania nevieš, ktorú polovicu zahodiť. ^T18-42as47
- **Ako sa volí root bridge a aké role majú porty?** Ak sa priorita nemení, všade je 32768 a rozhodne najnižšia MAC, často najstarší switch. Preto správca zníži prioritu výkonnému switchu, napr. `spanning-tree vlan 1 priority 4096`. ^T18-wnffj8
- **Aké stavy portov má STP a RSTP?** V listening a learning port ešte neprenáša dáta, aby nevznikla slučka, kým sa switche nedohodnú na strome; každý stav trvá 15 s. RSTP zlúčil disabled, blocking a listening do discarding a zmenu si dohodne za pár sekúnd. ^T18-1nb4hkx
- **Prečo je port v EtherChannel v stave suspended?** Switch radšej port z kanála vyradí, než by posielal rámce linkou s iným nastavením. Vo výpise ho spoznáš podľa písmena `s`, kým funkčný člen má `P`; nastavenia preto meň na rozhraní port-channel. ^T18-1gh76v4
- **Akú masku nastavíš na rozhraní linky medzi routermi s prefixom /30?** Prefix /30 nechá 2 hostiteľské bity, teda 4 adresy: sieť, dve pre routery a broadcast. Posledný bajt masky je 256 − 4 = 252. Prefix /24 by na linke s dvoma zariadeniami premrhal 252 adries. ^T18-fytixc

## T19 – Vstupno-výstupné operácie a výpočty

- **Ako načítaš číslo z konzoly bezpečne?** `ReadLine` vráti vždy text, lebo používateľ môže napísať čokoľvek, aj „abc“. Výsledok `TryParse` patrí do podmienky, napr. do cyklu, ktorý sa pýta dovtedy, kým nedostane číslo. ^T19-1n1rz8c
- **Aký je rozdiel medzi Parse, TryParse a Convert?** `Parse` sa hodí na údaje, ktoré majú byť vždy správne, `TryParse` na vstup od človeka. `Convert` vie prevádzať aj iné typy než text, napr. `Convert.ToInt32(3.7)` zaokrúhli na 4. ^T19-1n7avm1
- **Ako funguje vstup a výstup v GUI?** Konzola čaká na riadok v poradí, ktoré určí program; v okne poradie určuje používateľ. `Text` je aj pri čísle reťazec, preto ho treba previesť a výsledok zapísať cez `ToString()`. ^T19-1xl17ri
- **Vymenuj matematické funkcie triedy Math.** Sú statické, preto sa volajú `Math.Sqrt(16)` bez vytvárania objektu. `Sin` a `Cos` čakajú uhol v radiánoch: 90° sa zapíše ako `90 * Math.PI / 180`. ^T19-17uhpom
- **Porovnaj plnú, inkrementálnu a diferenciálnu zálohu.** Plná v nedeľu, porucha vo štvrtok ráno: inkrementálna obnova potrebuje nedeľu a všetky zálohy od pondelka do stredy, diferenciálna len nedeľu a stredu. Diferenciálna preto každým dňom rastie. ^T19-1eo0xzq
- **Čo je pravidlo 3-2-1?** Každé číslo rieši iné riziko: viac kópií poruchu disku, rôzne médiá spoločnú chybu jedného typu a kópia inde požiar či krádež. Odpojenú kópiu nezašifruje ani ransomvér. RAID zálohu nenahrádza. ^T19-fyys9s
- **Aký je rozdiel medzi stavovým a bezstavovým DHCPv6?** Stavový znamená, že server si vedie zoznam, ktorý klient má akú adresu, takže ju vie správca dohľadať. Predvolenú bránu ani jeden neposiela, tá príde v RA od routera. ^T19-1fga823
- **Aké správy používa DHCPv6?** Solicit zodpovedá správe Discover, Advertise Offer a Reply Ack z DHCPv4. Klient počúva na 546, server na 547 a namiesto broadcastu sa Solicit posiela na multicast ff02::1:2. ^T19-8bto2z
- **Akú úlohu majú v C++ objekty cin a cout?** Smer šípok ukazuje, kam údaje tečú: `cout << x` z premennej von, `cin >> x` do premennej. Pri vstupe „Ján Novák“ uloží `cin >> meno` len „Ján“, preto je na celý riadok `getline`. ^T19-1prndqz
- **Aký je rozdiel medzi implicitnou a explicitnou konverziou?** Do `double` sa zmestí každý `int`, opačne to neplatí. Pretypovanie desatinnú časť odreže, nezaokrúhli; na zaokrúhlenie slúži `Math.Round(3.99)`, ktoré dá 4. ^T19-1b5cy3g
- **Aký je rozdiel medzi a++ a ++a?** Ak a = 5, po `b = a++` je b = 5 a a = 6, po `b = ++a` sú obe 6. Keď príkaz stojí sám, napr. v hlavičke cyklu for, na poradí nezáleží. ^T19-1jgkxfl
- **Ako vygeneruješ v C# celé číslo od 1 do 6?** Horná hranica sa nezahŕňa, preto by `Next(1, 6)` šestku nikdy nedalo. Objekt `Random` stačí vytvoriť raz pred cyklom a potom len volať `Next`. ^T19-eorvbs
- **Ako prebieha SLAAC?** Prefix /64 nechá presne 64 bitov na ID rozhrania, preto iná dĺžka nefunguje. Keďže adresy nikto neeviduje, klient sám cez DAD overí, či vygenerovanú adresu už niekto na linke nemá. ^T19-xj2k1l
- **Ako zálohuješ konfiguráciu routera na TFTP server?** Zlúčenie pridá riadky k bežiacej konfigurácii a starší príkaz navyše nezmaže. Čistú obnovu dá kópia do startup-config a `reload`. Konfigurácia obsahuje heslá, preto je bezpečnejší prenos cez SCP. ^T19-5bl68v
- **Čo je rollback a rollforward?** Príklad: prevod odpísal peniaze z účtu A a spadol pred pripísaním na B, rollback vráti stav pred prevodom. Rollforward ide opačným smerom, záložný stav posunie bližšie k chvíli poruchy. ^T19-1ys6o6u

## T20 – Riadiace príkazy

- **Aké relačné a logické operátory poznáš?** Relačný operátor porovná hodnoty a dá `bool`, logický takéto výsledky spája: `x > 0 && x < 10`. Pri `&&` sa druhá časť nevyhodnotí, ak je prvá nepravdivá. Jedno `=` neporovnáva, ale priraďuje. ^T20-1u19xmm
- **Kedy použiješ if a kedy switch?** V `switch` sa hodnota vyhodnotí raz a každý prípad je na prvý pohľad oddelený. V C# musí `case` s príkazmi končiť napr. `break` a na neznámu hodnotu slúži `default`. ^T20-t5wrq7
- **Čo je podmienený (ternárny) výraz?** Na rozdiel od `if` je to výraz, takže má hodnotu a dá sa priradiť: `string s = vek >= 18 ? "dospelý" : "dieťa";`. Je ternárny preto, že má tri operandy. ^T20-18v292d
- **Aký je rozdiel medzi while a do-while?** Ak podmienka neplatí hneď na začiatku, while telo preskočí a do-while ho raz vykoná. Hodí sa napr. na menu, ktoré treba najprv zobraziť a až potom zistiť, či používateľ zvolil koniec. ^T20-112lfnr
- **Kedy použiješ for a kedy foreach?** `foreach` nepotrebuje počítať hranice, takže nehrozí index mimo poľa. Prvok v ňom však nejde prepísať, preto sa na zmenu hodnôt poľa použije `for` a `t[i] = 0`. ^T20-1cqdarj
- **Čo robí break a continue?** Pri cykle od 1 do 5 s podmienkou `i == 3` vypíše `break` čísla 1, 2 a `continue` čísla 1, 2, 4, 5. Break sa hodí po nájdení hľadaného prvku, lebo ďalej už netreba hľadať. ^T20-p30ghr
- **Čo je MLS a ako nakonfiguruješ smerovanie medzi VLAN?** SVI je virtuálne rozhranie switcha vo VLAN, preto nepotrebuje kábel ani port. Bez príkazu `ip routing` sa switch správa ako L2 a pakety medzi VLAN neprenesie, hoci adresy má správne. ^T20-5mzgff
- **Čo je routovaný port?** `no switchport` vypne prepínanie, takže port nepatrí do žiadnej VLAN. Od SVI sa líši tým, že IP patrí jednému fyzickému portu, nie celej VLAN; hodí sa na linku k routeru. ^T20-nw3mpd
- **Koľkokrát sa vykoná telo vnoreného cyklu?** Násobenie platí len vtedy, keď počet vnútorných opakovaní nezávisí od vonkajšieho. Pri poli s 1000 riadkami a 1000 stĺpcami je to už milión krokov, preto sú vnorené cykly pomalé. ^T20-jn4hda
- **Čo ukončí break vo vnorenom cykle?** Break patrí vždy k najbližšiemu cyklu, v ktorom stojí. Vonkajší preto pokračuje ďalšou iteráciou a vnútorný sa spustí odznova. Príznak: `for (int i = 0; i < n && !nasiel; i++)`. ^T20-ujaaer
- **Aké metódy Inter-VLAN routingu poznáš?** Smerovanie treba preto, že každá VLAN je iná IP sieť a L2 switch medzi nimi rámce neprenesie. Prvé dve metódy potrebujú router, tretia zvládne všetko v jednom zariadení. ^T20-q20qct
- **Prečo nefunguje komunikácia medzi VLAN na L3 switchi?** SVI sa zapne, len ak jej VLAN existuje a má aspoň jeden aktívny port, inak v `show ip interface brief` vidno down. Či switch smeruje, ukáže `show ip route`: majú tam byť siete všetkých VLAN. ^T20-1a9vhdb

## T21 – Jednoduché a zložené údajové typy

- **Aké jednoduché údajové typy poznáš v C#?** Väčší rozsah stojí viac pamäte: `byte` má 1 B a hodnoty 0 až 255, `int` 4 B a asi ±2,1 miliardy. Pri prekročení rozsahu hodnota bez hlásenia pretečie na opačný koniec. ^T21-m28bii
- **Prečo sa na peniaze používa decimal a nie double?** V dvojkovej sústave je 0,1 nekonečný rozvoj, preto `0.1 + 0.2 == 0.3` dá pri `double` false. Decimal však má menší rozsah a počíta pomalšie, takže na fyziku a grafiku zostáva double. ^T21-7z9co5
- **Aké operácie s reťazcom poznáš?** Reťazec sa v C# nemení, metódy vracajú nový: samotné `s.ToUpper();` nič neurobí, treba `s = s.ToUpper();`. Preto sa na spájanie v dlhom cykle používa `StringBuilder`. ^T21-1tnzqjl
- **Ako vzniká pole v pamäti?** Vďaka rovnakej veľkosti prvkov trvá prístup k t[0] aj t[999] rovnako. Pri `int` (4 B) leží t[3] o 12 B za začiatkom. Zo vzorca vidno aj to, prečo sa index začína nulou. ^T21-1vlkjpv
- **Aký je rozdiel medzi poľom a kolekciou List?** List má vo vnútri tiež pole; keď sa zaplní, vytvorí väčšie a prvky doň skopíruje. Dĺžka poľa je `Length`, počet prvkov Listu `Count`. ^T21-1qc1eji
- **Vysvetli FIFO a LIFO.** Tlačové úlohy čakajú ako FIFO, aby boli vybavené v poradí. Krok Späť v editore je LIFO, lebo sa vracia najnovšia zmena; rovnako fungujú aj návraty z volaných metód. ^T21-1q1aura
- **Kedy použiješ Dictionary?** Z kľúča sa vypočíta hash, ktorý ukáže priamo miesto hodnoty, preto netreba prechádzať všetky prvky ako v Liste. Kľúč sa nesmie opakovať a jeho existenciu overí `ContainsKey`. ^T21-wirf3k
- **Čo je Dual Stack?** IPv4 a IPv6 nie sú kompatibilné, zariadenie s jedným protokolom priamo nehovorí s tým druhým. S oboma sa vyberie ten, ktorý podporuje cieľ. Inou cestou je tunelovanie alebo preklad NAT64. ^T21-12in7t9
- **Ako pracuješ s reťazcom ako s poľom znakov?** Zápis `s[0] = 'X'` v C# prekladač odmietne, lebo tá istá inštancia reťazca môže byť použitá na viacerých miestach. Znak '\0' v C++ povie funkciám, kde text končí, preto pole potrebuje o jedno miesto viac. ^T21-1cw2r93
- **Ako nájdeš maximum v poli?** Pri poli −5, −2, −9 by začiatok s nulou dal výsledok 0, ktorý v poli vôbec nie je. Pre minimum stačí otočiť znamienko na `<`. Prázdne pole treba overiť vopred. ^T21-733b20
- **Aký je rozdiel medzi statickým a dynamickým poľom?** V C++ je `int t[10];` statické a `int* p = new int[n];` dynamické, n môže zadať používateľ. Ak sa zabudne na `delete[]`, pamäť zostane obsadená do konca programu (memory leak). ^T21-1dpirqv
- **Čo robí garbage collector?** Zabráni zabudnutému aj dvojitému uvoľneniu, čo sú časté chyby v C++. Čas spustenia si volí sám a stará sa len o pamäť; súbory a spojenia treba zavrieť cez `using`. ^T21-1rl6oaq
- **Aký je rozdiel medzi struct a class v C#?** Po `b = a; b.x = 5;` má pri `struct` pôvodné a.x starú hodnotu, pri `class` tiež 5, lebo obe premenné ukazujú na jeden objekt. Struct je napr. `DateTime`, class napr. `List`. ^T21-ucssmu
- **Čo je vector v C++?** Pamäť uvoľní sám pri zániku, takže netreba `delete[]`. Rozdiel v prístupe: `v[10]` hranice nekontroluje, kým `v.at(10)` pri chybnom indexe vyhodí výnimku. ^T21-15fwbcl
- **Aký je rozdiel medzi GUA a LLA?** GUA je obdobou verejnej IPv4 adresy, preto pri IPv6 netreba NAT. LLA si rozhranie vytvorí samo ešte pred pridelením GUA, takže cez ňu môže osloviť router. Pri pingu na LLA treba určiť aj rozhranie. ^T21-1895o4d

## T22 – Funkcie a metódy

- **Aký je rozdiel medzi funkciou a metódou?** V C++ môže `main()` stáť mimo tried, v C# musí byť `Main` v triede (alebo ho tam doplní prekladač). Metóda sa volá cez objekt či triedu, napr. `r.Zapni()`, a vidí jej atribúty. ^T22-4ip3gy
- **Aký je rozdiel medzi parametrom a argumentom?** V `int Sucet(int a, int b)` sú a, b parametre, v `Sucet(3, x)` sú 3 a x argumenty. Názov premennej x preto nemusí byť rovnaký ako názov parametra, záleží na poradí a type. ^T22-1dzmi9k
- **Čo je preťaženie metód?** Volanie `Obsah(5);` neukazuje, aký výsledok čakáš, preto by podľa návratového typu prekladač nevedel vybrať. Príkladom je `Console.WriteLine`, ktoré má verzie pre int, string, bool a ďalšie. ^T22-brdywe
- **Aký je rozdiel medzi odovzdaním hodnotou a referenciou?** Pri `ref` musí mať premenná hodnotu už pred volaním, pri `out` ju musí priradiť metóda, ako v `TryParse`. Pri poli sa kopíruje odkaz, preto metóda zmení jeho prvky aj bez ref. ^T22-1km7sfj
- **Aký je rozdiel medzi statickou a nestatickou metódou?** Bez objektu neexistujú jeho atribúty, preto s nimi statická metóda priamo nepracuje. `Math.Sqrt` je statická, lebo si nič nepamätá; `r1.Vypis()` musí vedieť, ktorý router má vypísať. ^T22-1o44zxr
- **Ako OSPF vyberá najlepšiu cestu?** Keďže všetky routery v oblasti počítajú z rovnakej mapy, ich cesty si neodporujú a nevznikne slučka. Dve rýchle linky s cenou 1 + 1 vyhrajú nad jednou pomalou s cenou 64. ^T22-ao0j8v
- **Ako sa volí DR a BDR?** DR znižuje počet susedstiev: pri 5 routeroch je 10 dvojíc, ale všetci sa synchronizujú len s DR a BDR. Voľba sa neopakuje, takže neskôr pripojený router s vyššou prioritou DR nepreberie. ^T22-1xx5xq8
- **Ako sa určuje router ID?** ID má tvar IPv4 adresy, ale je to len názov routera a nemusí byť dostupné. Dva routery s rovnakým ID susedstvo nevytvoria, preto je najbezpečnejšie nastaviť ho ručne, napr. `router-id 1.1.1.1`. ^T22-1esb21t
- **Aké výhody a nevýhody má procedurálne programovanie?** Pri globálnych premenných môže údaj zmeniť ktorákoľvek funkcia a ťažko sa zistí, ktorá spôsobila chybu. OOP spojí údaje s metódami, ktoré ich smú meniť, takže miest na hľadanie je menej. ^T22-shrn9n
- **Čo je prototyp funkcie v C++?** Prekladač tak skontroluje počet a typ argumentov ešte predtým, ako uvidí telo. Prototypy bývajú v hlavičkovom súbore `.h` a telá v `.cpp`, aby funkciu mohli používať viaceré súbory. ^T22-eqbo62
- **Ako sa počíta cena (cost) v OSPF?** Pri 100 Mb/s vyjde 1, pri 10 Mb/s 10. Pri 1 Gb/s by bolo 0,1, no zaokrúhli sa na 1, takže gigabit a FastEthernet vyzerajú rovnako; preto sa mení `auto-cost reference-bandwidth`. ^T22-137314m
- **Čo znamená v smerovacej tabuľke záznam O 192.168.3.0/24 [110/66] via 10.0.0.2?** Písmeno O označuje OSPF, C by bola priamo pripojená sieť a S statická trasa. V zátvorke je najprv dôveryhodnosť zdroja (AD), potom cena cesty, napr. 64 za sériovú linku a dvakrát 1 za rýchle. ^T22-1acvdgy

## T23 – Súbory – zápis a čítanie

- **Aký je rozdiel medzi textovým a binárnym súborom?** Číslo 1000000 zaberie v texte 7 bajtov, binárne ako `int` len 4 a netreba ho prevádzať. Binárny súbor však prečíta len program, ktorý pozná jeho štruktúru, v editore vidno nezmyselné znaky. ^T23-4enxb5
- **Ako zapíšeš a prečítaš textový súbor v C#?** `ReadLine` číta po riadkoch a na konci súboru vráti `null`, čím sa cyklus skončí. `ReadAllLines` načíta naraz všetko do pamäte, preto sa pri veľmi veľkom súbore hodí radšej `StreamReader`. ^T23-1yaoi6h
- **Prečo sa používa blok using?** Bez neho by výnimka preskočila riadok s `Close()`, súbor by zostal zamknutý a časť textu v bufferi nezapísaná. Prekladač z `using` urobí try a finally, kde zavolá `Dispose()`. ^T23-77551v
- **Aké chyby môžu nastať pri práci so súborom?** Tieto chyby nezávisia od správnosti kódu, preto sa nedajú vylúčiť pri preklade. `File.Exists` nestačí, lebo súbor môže medzitým zmiznúť; treba aj try-catch, napr. na `FileNotFoundException`. ^T23-1bylb9c
- **Aký je rozdiel medzi prepísaním a pripojením (append)?** V C# o tom rozhoduje druhý parameter: `new StreamWriter("log.txt", true)` pripája, bez neho sa prepisuje. Append sa hodí na denník udalostí, prepísanie na uloženie aktuálneho stavu. ^T23-ox0v5n
- **Čo je serializácia a deserializácia?** Objekt v pamäti obsahuje odkazy, ktoré platia len v bežiacom programe, preto sa nedá uložiť priamo. Z `{"Meno":"R1","Porty":4}` vie objekt zostaviť aj program v inom jazyku. ^T23-yj6oyf
- **Aké formáty serializácie poznáš?** JSON je krátky a bežný vo webových API, XML má značky a dá sa kontrolovať schémou. CSV zvládne len jednoduchú tabuľku bez vnorených objektov, binárny je malý, ale človek ho neprečíta. ^T23-18q19hn
- **Prečo je deserializácia nedôveryhodných dát nebezpečná?** Niektoré formáty, napr. staré `BinaryFormatter` v C#, si v dátach nesú aj názov typu, ktorý sa má vytvoriť, takže o ňom rozhoduje odosielateľ. Pri JSON-e určí typ program príjemcu. ^T23-nn3oui
- **Ako zapíšeš a prečítaš súbor v C++?** Podmienka `while (in >> x)` prestane platiť na konci súboru alebo pri údaji zlého typu. Operátory sú rovnaké ako pri `cout` a `cin`, len prúd vedie do súboru namiesto na obrazovku. ^T23-s5w16d
- **Čo znamená vyprázdniť výstupný prúd?** Zápis na disk je pomalý, preto sa malé kúsky najprv zbierajú v RAM a zapíšu naraz. `endl` vyprázdni buffer po každom riadku, takže v dlhom cykle je `'\n'` rýchlejšie. ^T23-gjx0gq
- **Ako prenesieš čísla zo súboru do poľa a do kolekcie?** Zo súboru príde vždy text, preto treba každý riadok previesť, inak by `"5" + "3"` dalo 53. Pole má veľkosť podľa počtu riadkov, do Listu sa dajú ďalšie čísla pridávať. ^T23-1ipnj0d
- **Ktoré triedy používaš na prácu so súbormi a priečinkami v OS?** `File` a `Directory` sú statické, stačí im cesta, kým `FileInfo` je objekt jedného súboru. `Path.Combine` doplní správne lomky, takže cesta funguje vo Windows aj v Linuxe. ^T23-1czuues
- **Ako zapíšeš a prečítaš údaje z databázy v C#?** Parameter `@meno` sa posiela oddelene od príkazu, takže text používateľa sa nikdy nevykoná ako SQL, čo bráni SQL injection. `ExecuteNonQuery` vráti počet zmenených riadkov. ^T23-1gmw76s
- **Ako vyberie používateľ súbor v GUI aplikácii?** Dialóg súbor sám neotvorí ani neuloží, vráti len cestu; čítanie potom urobí napr. `File.ReadAllText`. Ak používateľ stlačí Zrušiť, výsledok nie je `OK` a program nemá pokračovať. ^T23-1rpq4i2

## T24 – Objektovo orientované programovanie

- **Vymenuj a vysvetli štyri piliere OOP.** Polymorfizmus na príklade: zoznam `Zariadenie` obsahuje routery aj switche a `z.Vypis()` spustí pri každom jeho vlastnú verziu. Zapuzdrenie skrýva údaje, abstrakcia vyberá, ktoré vôbec potrebujeme. ^T24-ebjt7j
- **Aké prístupové modifikátory poznáš?** `internal` povoľuje prístup v celom projekte (zostave), ale nie z iného. Bez modifikátora je člen triedy v C# `private` a samotná trieda `internal`. ^T24-feethp
- **Aký je rozdiel medzi statickým a nestatickým členom?** Statický `Pocet` zvýšený v konštruktore ukáže, koľko objektov vzniklo; nestatický by mal v každom objekte hodnotu 1. Statická metóda k nestatickým atribútom priamo nepristúpi. ^T24-4rq2d4
- **Ako funguje dedičnosť v C#?** Bez `virtual` v rodičovi sa metóda prepísať nedá, čím rodič určuje, čo smie potomok zmeniť. Dedenie má vyjadrovať vzťah „je“: router je zariadenie. Rodičov konštruktor sa volá cez `: base(...)`. ^T24-pti7nz
- **Aký je rozdiel medzi abstraktnou triedou a rozhraním?** Abstraktná trieda sa hodí pre príbuzné triedy so spoločným kódom, rozhranie pre schopnosť nepríbuzných, napr. `IComparable` majú čísla aj texty. Z ani jedného sa nedá vytvoriť objekt cez `new`. ^T24-62yi5l
- **Čo nastavíš pri základnej konfigurácii routera?** Rozhrania routera sú od výroby vypnuté, preto treba `no shutdown`. SSH potrebuje hostname a doménu, lebo z nich vzniká názov RSA kľúča, a oproti Telnetu prenos šifruje. ^T24-1yb0it1
- **Aký je rozdiel medzi running-config a startup-config?** Príkazy sa zapisujú do running-config a platia hneď. Ak sa neskopírujú do startup-config, po reštarte sa načíta stará verzia; nové zariadenie bez startup-config ponúkne úvodné nastavenie. ^T24-1j5qqdx
- **Čo je konštruktor a ako sa preťažuje?** Volanie `: this(...)` zabráni opakovaniu kódu: `Router()` môže zavolať `Router("R1", 4)` a predvolené hodnoty sú na jednom mieste. Ktorý sa použije, určia argumenty pri `new`. ^T24-fskowq
- **Čo je deštruktor?** V C++ je okamih zániku presne daný: lokálny objekt zanikne na konci bloku, dynamický pri `delete`. V C# ho určuje garbage collector, preto sa na deštruktor nedá spoľahnúť pri zatváraní súborov. ^T24-1tskaek
- **Ako funguje try – catch – finally?** Použije sa prvý vyhovujúci `catch`, a `Exception` vyhovuje všetkému, preto musí byť posledný. `finally` prebehne aj po `return`, takže sa v ňom zatvára súbor či spojenie. ^T24-xz89ak
- **Ako overíš konfiguráciu a konektivitu routera?** Stav up/up znamená, že funguje fyzická vrstva aj linka. „Administratively down“ ukazuje na chýbajúci `no shutdown`, `U` pri pingu na nedostupný cieľ. Prvý ping často stratí paket, lebo ešte beží ARP. ^T24-dlr52k
- **Čo je silné heslo a ako zašifruješ heslá na Cisco?** Každý znak navyše vynásobí počet možností, preto dĺžka pomáha najviac. `service password-encryption` používa slabé kódovanie typu 7, ktoré sa dá vrátiť späť; chráni len pred náhodným pohľadom. ^T24-7l6gs6

## T25 – Tvorba grafických rozhraní

- **Aké druhy grafických prostredí poznáš?** Riadené udalosťami znamená, že program čaká a reaguje na klik či dotyk v poradí, ktoré určí používateľ. Webové rozhranie netreba inštalovať, desktopové má ľahší prístup k súborom a zariadeniam. ^T25-7s1rm9
- **Ako vyzerá práca vo Visual Studiu v režime návrhu?** Návrhár z rozloženia sám vytvára kód v súbore `Form1.Designer.cs`, ktorý sa ručne neupravuje. Dvojklik na tlačidlo pripraví obsluhu jeho najčastejšej udalosti, teda `Click`. ^T25-3w9dlw
- **Vymenuj základné komponenty GUI.** CheckBoxov môže byť zaškrtnutých viac, z RadioButtonov v jednej skupine len jeden. ComboBox šetrí miesto rozbaľovacím zoznamom, ListBox ukazuje položky stále. ^T25-1h2iu1u
- **Vymenuj základné udalosti.** Názov povie, kedy sa obsluha spustí: `Load` raz pred zobrazením okna, `Tick` opakovane od časovača. Vo `FormClosing` sa dá zatvorenie ešte zrušiť cez `e.Cancel = true`, napr. pri neuložených dátach. ^T25-mc1yw2
- **Čo sú parametre sender a e v obsluhe udalosti?** Vďaka `sender` môže jedna metóda obslúžiť desať tlačidiel kalkulačky: `((Button)sender).Text` povie, ktoré bolo stlačené. V `e` je pri myši poloha `e.X`, pri klávese `e.KeyCode`. ^T25-qzerjy
- **Aké úlohy má transportná vrstva?** Sieťová vrstva doručí paket na správny počítač, transportná správnemu programu v ňom, napr. port 443 webovému serveru. UDP z týchto úloh plní len porty a kontrolný súčet. ^T25-1w1om39
- **Ako prebieha nadviazanie TCP spojenia?** Obe strany si tým oznámia začiatočné poradové číslo a potvrdia, že číslo druhej prijali, preto treba tri správy. SYN-ACK spája potvrdenie s vlastným číslom servera. UDP nič také nemá. ^T25-14hg8r1
- **Akú úlohu má relačná vrstva?** Kontrolný bod umožní po výpadku pokračovať od posledného potvrdeného miesta namiesto od začiatku. Relácia je celý rozhovor aplikácií, napr. prihlásenie, a môže použiť aj viac TCP spojení. ^T25-16ah3n2
- **Aké vlastnosti formulára nastavuješ?** `AcceptButton` určí tlačidlo pre Enter a `CancelButton` pre Esc. `KeyPreview = true` treba, aby formulár dostal stlačený kláves skôr ako TextBox, v ktorom je kurzor. ^T25-hrv2yv
- **Ako funguje komponent Timer?** `Interval = 1000` je jedna sekunda. Cyklus s čakaním by okno zablokoval, lebo by nestihlo prekresliť sa ani reagovať na klik; Timer medzi udalosťami nechá program voľný. ^T25-1g8tvhx
- **Ako nakreslíš kružnicu a obdĺžnik vo WinForms?** Súradnice patria ľavému hornému rohu a os y rastie nadol, preto sa od stredu odčíta r a šírka aj výška je 2r. V Paint preto, lebo okno sa po prekrytí kreslí znova a kresba inde by zmizla. ^T25-na2p28
- **Aký je rozdiel medzi hlavičkou TCP a UDP?** Menšia hlavička a žiadne čakanie na potvrdenie robia UDP vhodným na hovor, hry a DNS, kde je starý paket zbytočný. Rozsah 20 až 60 B pri TCP spôsobujú nepovinné voľby. ^T25-e69scb
- **Ako TCP zaručuje spoľahlivý prenos?** Ak príjemca dostal bajty po 1000, pošle ACK 1001. Keď sa segment stratí, to isté číslo opakuje a odosielateľ vie, čo chýba. Okno hovorí, koľko bajtov sa ešte zmestí do pamäte príjemcu. ^T25-1jbvjm1

## Kybernetická bezpečnosť – SOC a kariéra

- **Čo znamená Tier 1?** Tier 1 ako prvý triedi prichádzajúce výstrahy a oddeľuje falošné poplachy od skutočných. Potvrdený incident, ktorý nevie uzavrieť, posunie na Tier 2, kde ho vyšetrujú do hĺbky. ^T-1DE1VL3-1rbmcsd
- **Čo znamená Manažér SOC?** Analytici riešia jednotlivé incidenty, manažér zodpovedá za ľudí, rozpočet a zmeny. Vedenie firmy alebo zákazník sa tak obracajú na jednu osobu, nie na každého analytika. ^T-1DE1VL3-l4sjxx
- **Čo znamená SIEM?** Jeden záznam z firewallu veľa nepovie. SIEM spojí logy z firewallu, serverov a počítačov, takže zbadá napríklad sto neúspešných prihlásení a hneď po nich úspešné z tej istej adresy. ^T-1DE1VL3-1cx0c78
- **Čo znamená SOAR?** SIEM na hrozbu upozorní, SOAR na ňu aj sám zareaguje podľa vopred napísaného postupu (playbooku). Napríklad po výstrahe zablokuje adresu na firewalle bez čakania na analytika. ^T-1DE1VL3-1al47o7
- **Čo znamená Doba zotrvania?** Meria sa od prieniku po odhalenie. Čím je dlhšia, tým viac času má útočník na kopírovanie údajov, získanie vyšších práv a zadné vrátka. ^T-1DE1VL3-naxk0u
- **Čo znamená MTTD?** Skratka je z *Mean Time to Detect*, teda priemer z viacerých incidentov. Meria len rýchlosť zistenia; čo sa deje potom, zachytávajú MTTR a MTTC. ^T-1DE1VL3-gcw5mz
- **Čo znamená MTTR?** Skratka je z *Mean Time to Respond*. Kým MTTD hovorí, ako rýchlo sa incident zistí, MTTR ukazuje, ako rýchlo ho tím zastaví a napraví; skracuje ho automatizácia cez SOAR. ^T-1DE1VL3-mgnewd
- **Čo znamená MTTC?** Skratka je z *Mean Time to Contain*. Zadržanie znamená izoláciu, napríklad odpojenie nakazeného počítača od siete; útok sa ďalej nešíri, aj keď počítač ešte nie je vyčistený. ^T-1DE1VL3-hqu63u
- **Čo znamená Čas kontroly?** Anglicky *Time to Control*: je to čas potrebný na to, aby sa šírenie malvéru v sieti zastavilo. Pri červe, ktorý sa kopíruje sám, rozhodujú minúty, lebo každý nakazený počítač napáda ďalšie. ^T-1DE1VL3-ieoioj
- **Čo znamená Python?** Analytik ním automatizuje opakovanú prácu, napríklad prejde tisíce riadkov logu a vyberie podozrivé IP adresy. Má jednoduchú syntax a veľa hotových knižníc na prácu so sieťou. ^T-1DE1VL3-pt1gw4
- **Čo znamená Linux?** Beží na ňom veľa serverov aj bezpečnostných nástrojov, napríklad distribúcia Kali. Z príkazového riadka sa v ňom rýchlo prehľadávajú logy, napríklad príkazom `grep`. ^T-1DE1VL3-1cy6mug
- **Čo znamená Dočasné agentúry?** Firma si cez agentúru najme človeka na obmedzený čas alebo projekt, preto od neho často žiada menej praxe. Uchádzač tak získa skúsenosť, ktorú môže uviesť v životopise. ^T-1DE1VL3-1j2w4rd

## Počítačové siete – TČOZ

- **Čo vieš o téme Modely, adresovanie a služby?** Témy na seba nadväzujú: model OSI ukáže, že IP patrí na 3. vrstvu, maska určí hranicu siete, VLSM rozdelí adresy podľa počtu hostov a DHCP ich zariadeniam pridelí. ^T-L5KEA-o4h5vv
- **Čo vieš o téme Prepínanie a smerovanie?** Prepínač doručuje rámce podľa MAC adries v jednej sieti, router pakety podľa IP adries medzi sieťami. Preto treba na komunikáciu medzi dvoma VLAN smerovanie (inter-VLAN routing). ^T-L5KEA-4btt11
- **Čo vieš o téme Prevádzka a bezpečnosť?** AAA je overenie totožnosti, pridelenie práv a zaznamenanie činnosti. S diagnostikou súvisí dokumentácia: bez schémy siete a zoznamu adries sa porucha hľadá ťažko. ^T-L5KEA-zmvkyh

## Programovanie – TČOZ

- **Čo vieš o téme Základy algoritmizácie?** Každý algoritmus sa dá zložiť z postupnosti príkazov, vetvenia a cyklu. Čísla otázok idú na preskáčku preto, že jedna maturitná otázka spája tému zo sietí s témou z programovania. ^T-1E046IR-vpr9xy
- **Čo vieš o téme Objektovo orientované programovanie a GUI?** Trieda je predpis a objekt je konkrétny prvok vytvorený podľa neho. GUI na to nadväzuje: tlačidlo je objekt triedy a kliknutie vyvolá udalosť, na ktorú reaguje jeho metóda. ^T-1E046IR-13whq8l
