---
tags: [kartičky]
---
# Prečo – Prijímačky FIIT STU

Vysvetlenia, ktoré ukáže [krabica](/karticky) po odpovedi. Každý riadok patrí jednej kartičke podľa `^id` na konci. Text uprav, ako chceš, `^id` nechaj. Keď v poznámke zmeníš otázku alebo pojem, kartička dostane nové id a zostavenie webu vypíše, ktorej vysvetlenie chýba.

## I01 – Čítanie algoritmov

- **r = 10, i od 0 po 2 vrátane, j od 0 po 3 vrátane, vnútri r = r + i, na konci r = r - 10. Koľko je r?** Vnútorný cyklus beží pre j = 0, 1, 2, 3, teda 4-krát, a každé i sa preto pripočíta štyrikrát. Vychádza 10 + 12 - 10 = 12. ^U-1GP65OD-1c1u6nl
- **r = 10, i od 0 po 3 vrátane, j od 0 po B vrátane, vnútri r = r + i, potom r = r - 25. Pre aké B je r = 15?** Súčet i je 0+1+2+3 = 6 a pripočíta sa (B+1)-krát. Z 6(B+1) = 30 je B+1 = 5; častá chyba je odpovedať 5, lebo sa zabudne na krok j = 0. ^U-1GP65OD-i4dv98
- **r = 10, i od 0 po A vrátane, j od 0 po 6 vrátane, vnútri r = r + i, potom r = r - 25. Pre aké A je r = 6?** Idi odzadu: 6 + 25 - 10 = 21 je to, čo pridali cykly. Vnútorný beží 7-krát, takže súčet i musí byť 3, čo dá 0+1+2, teda A = 2. ^U-1GP65OD-12hcl1h
- **Koľkokrát prebehne cyklus od 0 po B vrátane?** Počíta sa aj nula: pre B = 3 sú to hodnoty 0, 1, 2, 3, čiže štyri. Všeobecne od a po b vrátane je to b - a + 1 krokov. ^U-1GP65OD-68ttw3
- **i od 1 po 3, j od 2, kým j < 4, vypíš súčin. Aký je výstup?** Podmienka j < 4 pustí len j = 2 a 3, takže každé i dá dve čísla: 1·2, 1·3, potom 2·2, 2·3 a 3·2, 3·3. ^U-1GP65OD-br7i9o
- **Mriežka N = 7, bodka ak j < (N+1) - (i div 2) a j > (i div 2), inak hviezdička. Koľko je hviezdičiek?** V riadku i ostane 8 - 2(i div 2) - 1 bodiek, teda 7, 5, 5, 3, 3, 1, 1. Zvyšok do 7 sú hviezdičky, keď sa i aj j číslujú od 1. ^U-1GP65OD-15t1yyu
- **Tá istá mriežka pre N = 9. Koľko je hviezdičiek?** Na každej strane riadka je i div 2 hviezdičiek, spolu 2(i div 2). Pre i = 1 až 9 dá súčet i div 2 hodnotu 20, a to je krát dva 40. ^U-1GP65OD-15ye3yy
- **Funkcia sčíta prvky, ktoré sú najviac 10. Čo vráti pre [-1, 4, 9, -6, 12]?** Podmienku nespĺňa jedine 12, záporné čísla áno, lebo sú menšie ako 10. Výsledok je teda súčet celého poľa 18 bez dvanástky. ^U-1GP65OD-1dn7ria
- **Cyklus v každom kroku urobí vysledok = text(prvok) pre Jano, 60, Fero, %%. Čo ostane na konci?** Operátor = starú hodnotu zahodí a nahradí novou, += k nej pridá na koniec. Pri zbieraní textu musí byť pred cyklom prázdny reťazec, aby bolo k čomu pridávať. ^U-1GP65OD-1uo4kmo
- **Rekurzia f(n) = f(n-1) + f(n-2), f(1) = f(2) = 1. Koľko je f(7)?** Je to Fibonacciho postupnosť, každý člen je súčtom dvoch predošlých: 1, 1, 2, 3, 5, 8, 13. Rýchlejšie je počítať ju zdola než rozpisovať rekurziu. ^U-1GP65OD-hmm34c
- **Kontrola vzostupného zoradenia: ak je predchodca väčší ako prvok, vráť False. Čo patrí do vetvy inak?** V ďalšom kroku sa má porovnávať so susedom, preto sa treba posunúť o jeden prvok. Bez toho by sa všetko porovnávalo len s prvým prvkom a pole 1, 5, 3 by prešlo ako zoradené. ^U-1GP65OD-r8avrr
- **Hľadáš druhé najväčšie číslo a prvok je väčší ako max1. Čo urobíš?** Doterajšie maximum sa stáva druhým najväčším. V opačnom poradí by sa max1 prepísalo skôr, než sa odložilo, a obe premenné by mali rovnakú hodnotu. ^U-1GP65OD-19800ix
- **Aká je časová zložitosť dvoch vnorených cyklov, každý n-krát?** Pre každý z n krokov vonkajšieho cyklu prebehne celý vnútorný. Pri dvojnásobnom n teda práca narastie štvornásobne; dva cykly za sebou by boli len O(n). ^U-1GP65OD-mdltzy
- **Ako zistíš, či je číslo deliteľné 3 aj 5?** Čísla 3 a 5 nemajú spoločného deliteľa, preto deliteľnosť oboma znamená deliteľnosť súčinom 15. Pre 4 a 6 by to neplatilo: 12 je deliteľné oboma, ale nie 24. ^U-1GP65OD-1gdxljp

## I02 – Podmienky a logické výrazy

- **Podmienka priestupného roka?** Rok má asi 365,2425 dňa, takže priestupný každý štvrtý je mierne priveľa a storočia sa vynechávajú. Preto rok 1900 priestupný nebol, ale 2000 áno, lebo je deliteľný 400. ^U-1SP3L0K-1qv2j51
- **Štvorciferné číslo má cifry T, S, D, J. Kedy je palindróm?** V odpovedi vypadlo ==, správne je (T == J) AND (S == D). Prvá cifra sa musí rovnať poslednej a druhá tretej, ako v čísle 4774. ^U-1SP3L0K-10y3si4
- **Štvorciferné číslo má cifry T, S, D, J. Kedy je párne a aspoň 7000?** O parnosti rozhoduje iba posledná cifra, lebo desiatky, stovky aj tisícky sú vždy párne. Pri hranici 7000 stačí pozrieť cifru tisícok. ^U-1SP3L0K-1kfw1bp
- **Podozrivá je transakcia nad 50 % zostatku, alebo nad 2000 € pri zostatku najviac 20 €. Zapíš podmienku.** Slovo „pri“ spája dve podmienky, ktoré musia platiť naraz, preto AND, a slovo „alebo“ medzi prípadmi je OR. 50 % zostatku je 0,5 · Z; „najviac“ zahŕňa aj rovnosť, preto <=. ^U-1SP3L0K-13rbxfk
- **Zjednoduš: $ABCD+\overline ABCD+A\overline BCD+\overline A\,\overline BCD$** Vo všetkých štyroch členoch je CD a pred ním sú všetky kombinácie A a B. Po vyňatí CD ostane v zátvorke výraz, ktorý je vždy 1. ^U-1SP3L0K-ykihoy
- **Zjednoduš: $ABC+\overline ABC+AB\overline C$** Člen ABC sa smie použiť dvakrát, lebo X + X = X. S druhým členom dá BC(A + ¬A) = BC, s tretím AB(C + ¬C) = AB. ^U-1SP3L0K-1bolx6b
- **Koľko riešení má $(K\lor L)\Rightarrow(L\land M\land N)=0$?** Implikácia je 0 len pri pravdivom predpoklade a nepravdivom závere. K∨L platí v 3 · 4 = 12 zo 16 možností a z nich odpadnú 2, kde L = M = N = 1 (K je ľubovoľné). ^U-1SP3L0K-kdxld6
- **Platí $\neg(X=Y)$, $(X>Y)\Rightarrow(Y>Z)$, $(Y>X)\Rightarrow(Z>Y)$, $X=45$, $Z=43$. Koľko je celé Y?** Výsledok je Y = 44, v odpovedi vypadol. Ak je 45 > Y, musí platiť aj Y > 43 a medzi 43 a 45 leží jediné celé číslo. ^U-1SP3L0K-lorub0
- **Čo je skrátené vyhodnocovanie pri && a ||?** Výsledok je už istý: false && čokoľvek je false a true || čokoľvek je true. Využíva sa to pri ochrane, napríklad `b != 0 && a / b > 2` nikdy nedelí nulou. ^U-1SP3L0K-c73vby
- **x = 5, y = 10; z = x > y ? ++x : y++; Aké sú x, y, z?** Podmienka 5 > 10 neplatí, vykoná sa teda iba vetva y++. Tá najprv vráti starú hodnotu 10 do z a až potom zväčší y; ++y by dalo z = 11. ^U-1SP3L0K-14n9gsi
- **Čo má prednosť, AND alebo OR?** AND sa správa ako násobenie a OR ako sčítanie. Preto A OR B AND C znamená A OR (B AND C); iné poradie si treba vynútiť zátvorkami. ^U-1SP3L0K-5ku1oh

## I03 – Číselné sústavy a kódovanie

- **Preveď 123 do šestnástkovej.** 123 : 16 = 7 zvyšok 11 a zvyšok 11 sa v šestnástkovej píše B. Skúška: 7 · 16 + 11 = 123. ^U-1T6NZG-ny6ntf
- **Preveď 1234 do šestnástkovej.** Del 16 a zapisuj zvyšky: 1234 = 77 · 16 + 2, 77 = 4 · 16 + 13, 4 = 0 · 16 + 4. Zvyšky sa čítajú odzadu a 13 je D. ^U-1T6NZG-1rorl5b
- **Preveď 2345 do šestnástkovej.** 2345 = 146 · 16 + 9, 146 = 9 · 16 + 2 a ostane 9, odzadu teda 929. Zhoda s desiatkovými ciframi nič neznamená, má inú hodnotu ako 929 v desiatkovej. ^U-1T6NZG-hib20f
- **Preveď $3E7_{16}$ do desiatkovej.** Každé miesto má váhu mocniny 16: sprava 1, 16, 256. Písmeno E je 14, čiže 768 + 224 + 7. ^U-1T6NZG-o56qv3
- **Preveď 321 do dvojkovej.** Hľadaj najväčšie mocniny dvojky: 256, zostáva 65, to je 64 + 1. Jednotky sú teda na miestach 2⁸, 2⁶ a 2⁰, ostatné sú nuly. ^U-1T6NZG-1hneirj
- **Preveď $0101001_2$ do šestnástkovej.** Štyri bity tvoria jednu šestnástkovú cifru a skupiny sa robia sprava: 010 1001. To je 2 a 9; nuly na začiatku hodnotu nemenia. ^U-1T6NZG-ea732d
- **Vypočítaj $5E_{16}:(10_2\cdot1A_{16}-64_8)$.** Všetko najprv preveď do desiatkovej: 1A₁₆ = 26 a 64₈ = 6 · 8 + 4 = 52. Delenec 5E₁₆ = 94 už rozhodnúť nemôže, lebo deliteľ je 0. ^U-1T6NZG-1vpfko7
- **10 XOR 12 v desiatkovej?** XOR dá 1 tam, kde sa bity líšia: 1010 a 1100 sa líšia v dvoch prostredných bitoch. Výsledok 0110 je 4 + 2. ^U-1T6NZG-dn2vyw
- **Najmenej koľko bitov treba na adresovanie 8088 miest?** Každý bit zdvojnásobí počet adries. 12 bitov nestačí a 13 dá o 104 adries viac, než treba, ale medzi nimi žiadna možnosť nie je. ^U-1T6NZG-penkpc
- **Koľko adries sa dá vyjadriť 16 bitmi?** Každý bit má 2 hodnoty a násobia sa medzi sebou 16-krát. Najvyššia adresa je však 65 535, lebo sa číslujú od nuly. ^U-1T6NZG-1ow68vn
- **Najväčšie číslo v 8 bitoch so znamienkom?** V dvojkovom doplnku pripadne polovica z 256 kombinácií na záporné čísla a druhá na nulu a kladné. Nula zaberie jedno miesto, preto je kladných len 127. ^U-1T6NZG-1rgsyl3
- **Koľko bitov má znak v základnom kóde ASCII?** 7 bitov dá 128 znakov, čo stačí na anglickú abecedu, číslice a riadiace znaky. Slovenské písmená ako č tam nie sú, preto vznikli kódovania ako UTF-8. ^U-1T6NZG-1x72z5j
- **Čo spraví posun x o k bitov doprava?** Je to ako škrtnúť k posledných cifier, len v dvojkovej sústave. Napríklad 13 >> 2: z 1101 ostane 11, čo je 3, teda 13 : 4 bez zvyšku. ^U-1T6NZG-ccq3et

## I04 – Jednotky a prenos dát

- **Ako dlho trvá prenos 5 KiB rýchlosťou 128 b/s?** Rýchlosť je v bitoch, veľkosť v bajtoch, preto sa násobí ôsmimi: 5 KiB = 40 960 bitov. Až potom sa delí 128 b/s. ^U-1MLTN1X-1i5lsz
- **Ako dlho trvá prenos 5 KiB rýchlosťou 512 b/s?** 40 960 bitov : 512 b/s = 80 s. Rýchlosť je štvornásobná oproti 128 b/s, čas je preto štvrtinový z 320 s. ^U-1MLTN1X-12cb8d4
- **Z koľkých bajtov pozostáva 5 KiB súbor?** Predpona Ki znamená 1 024, teda 5 · 1 024. Pri 5 kB by to bolo len 5 000 B. ^U-1MLTN1X-1vzhhjh
- **Koľko KiB má nekomprimovaný obrázok 640 × 480 s 24-bitovou farbou?** 24 bitov sú 3 bajty na pixel: 640 · 480 · 3 = 921 600 B. Po vydelení 1 024 vyjde presne 900. ^U-1MLTN1X-1b5n19f
- **Koľko celých MB prenesieš za 2 s pri 10 Mbit/s?** Malé b je bit a veľké B bajt, preto sa 20 Mbit delí ôsmimi. Otázka chce celé MB, takže sa 2,5 zaokrúhľuje nadol, tretí MB sa preniesť nestihol. ^U-1MLTN1X-p0s0e1
- **Stihne sa preniesť 3 GiB rýchlosťou 80 Mbit/s za 320 s?** Rozhoduje predpona: 3 GiB je asi 3,22 miliardy bajtov, kým 3 GB sú rovné 3 miliardy. S 3 GB by to trvalo 300 s a stihlo by sa to. ^U-1MLTN1X-1kmesz9
- **Koľko taktov za sekundu má procesor s 3,2 GHz?** Hertz je jeden kmit za sekundu a giga znamená 10⁹. Počet taktov nie je počet inštrukcií, moderné jadro ich môže za takt dokončiť aj viac. ^U-1MLTN1X-17lqk7t
- **Aký je rozdiel medzi kB a KiB?** Kilo je v SI vždy 1 000, dvojkové 2¹⁰ má vlastnú predponu Ki. Pri väčších jednotkách rozdiel rastie: GiB je o 7,4 % viac ako GB. ^U-1MLTN1X-whjcku

## I05 – Počítač a operačný systém

- **Čo znamená Programový čítač (PC)?** Po načítaní inštrukcie sa sám posunie na ďalšiu. Skok, podmienka alebo volanie funkcie fungujú tak, že do neho zapíšu inú adresu. ^U-1WBBEI5-1ycpy6i
- **Čo znamená Inštrukčná sada (ISA)?** Program preložený pre x86 preto na procesore ARM priamo nebeží, treba ho preložiť znova alebo emulovať. Procesory Intel a AMD majú spoločnú x86, hoci vnútri sú postavené inak. ^U-1WBBEI5-hl06xt
- **Čo znamená Zbernica?** Zariadenia sa vďaka nej pripájajú jednotným spôsobom, každé nepotrebuje vlastné vodiče ku každému. Grafická karta používa PCIe, klávesnica USB a pevný disk SATA. ^U-1WBBEI5-a2sn70
- **Čo znamená Cache?** RAM je oproti procesoru pomalá a bez cache by jadro na dáta často čakalo. Pomáha to preto, že programy sa opakovane vracajú k tým istým a susedným údajom. ^U-1WBBEI5-fjhbz4
- **Čo znamená RAID 1?** Pri poruche jedného disku sa pokračuje z druhého, cenou je polovičná kapacita. RAID 0 naopak dáta delí medzi disky, je rýchlejší, ale porucha jedného zničí všetko. ^U-1WBBEI5-1a98co1
- **Čo znamená Zásobník (stack)?** Pri volaní funkcie na ňom pribudne miesto a po návrate sa uvoľní, preto lokálne premenné zaniknú samy. Dáta, ktoré majú funkciu prežiť, patria na haldu (heap). ^U-1WBBEI5-vjq956
- **Čo znamená Proces?** Program je len súbor na disku; keď ho spustíš dvakrát, vzniknú dva procesy s oddelenou pamäťou. Vlákna jedného procesu naopak pamäť zdieľajú. ^U-1WBBEI5-ks6e
- **Zoraď od najrýchlejšej: RAM, registre, disk, cache.** Čím bližšie k jadru procesora, tým je pamäť rýchlejšia, ale aj drahšia na bajt a menšia. Registrov sú stovky bajtov, disk má stovky gigabajtov. ^U-1WBBEI5-tni03f
- **Z ktorej pamäte procesor vykonáva program?** Disk je príliš pomalý a neadresuje sa po bajtoch, preto operačný systém program pri spustení najprv načíta do RAM. Odtiaľ si procesor berie inštrukcie, často cez cache. ^U-1WBBEI5-u4aw5c
- **Kde sa typicky alokujú lokálne premenné funkcií?** Každé volanie dostane vlastný úsek zásobníka, preto má aj pri rekurzii každé volanie svoje premenné. Príliš hlboká rekurzia ho zaplní a nastane *stack overflow*. ^U-1WBBEI5-pudpji
- **Ktoré sú inštrukčné sady: ARM, ASCII, SPI, RISC-V, x86, UART?** ASCII je kódovanie znakov, SPI a UART sú rozhrania na sériovú komunikáciu medzi obvodmi. Inštrukčná sada určuje príkazy procesora. ^U-1WBBEI5-uve2qu
- **Čo spravuje operačný systém?** Programy nepristupujú k hardvéru priamo, žiadajú oň jadro systému cez systémové volania. Preto si dva programy neprepíšu pamäť ani si nezablokujú tlačiareň. ^U-1WBBEI5-1v2u1va
- **Môže bežať viac procesov, než má procesor jadier?** Plánovač strieda procesy na jadre po niekoľkých milisekundách, takže sa zdá, že bežia naraz. Väčšina procesov navyše len čaká na vstup a čas procesora nepotrebuje. ^U-1WBBEI5-369j6g

## I06 – Siete a bezpečnosť

- **Broadcast pre 192.168.1.120/25?** /25 nechá 7 bitov pre zariadenia, bloky majú teda 128 adries: 0 až 127 a 128 až 255. Adresa .120 je v prvom a jeho posledná adresa je broadcast. ^U-1YRJ86D-nov2mh
- **Broadcast pre 172.16.0.19/28?** /28 nechá 4 bity, teda bloky po 16 adries: 0, 16, 32... Adresa .19 patrí do bloku 16 až 31 a broadcast je jeho posledná adresa. ^U-1YRJ86D-l0lm4a
- **Sieťová adresa pre 10.0.132.192/22?** /22 má masku 255.255.252.0, v treťom bajte teda skáče po 4: 128, 132, 136. Číslo 132 je začiatok bloku, ktorý ide až po 10.0.135.255. ^U-1YRJ86D-774gjd
- **Akú masku treba na 32 zariadení?** /27 má síce 32 adries, ale prvá označuje sieť a posledná je broadcast. Preto treba o bit viac: /26 má 64 adries, z nich 62 použiteľných. ^U-1YRJ86D-og8tci
- **Koľko podsietí dá IPv6 blok /56 pri 64-bitovom Interface ID?** IPv6 adresa má 128 bitov, po odčítaní 64 pre rozhranie ostane na sieť 64. Z nich 56 je pridelených, na číslovanie podsietí teda zostáva 8 bitov. ^U-1YRJ86D-1id6c17
- **Čo si prepínač zapisuje do MAC tabuľky?** Zdrojová adresa prezrádza, za ktorým portom odosielateľ je. Podľa cieľovej adresy prepínač rámec posiela ďalej, a ak ju v tabuľke nemá, pošle ho na všetky ostatné porty. ^U-1YRJ86D-nat9sh
- **Ktorá správa nepatrí k DHCP: DISCOVER, RESPONSE, OFFER, REQUEST?** Klient hľadá server, server ponúkne adresu, klient o ňu požiada a server ju potvrdí. Anglická pomôcka na poradie je DORA. ^U-1YRJ86D-j8rzsk
- **Ktorý protokol slúži na šifrovanú vzdialenú správu?** Starší Telnet robí to isté, ale heslo aj príkazy posiela ako čitateľný text, ktorý sa dá odpočuť. SSH používa štandardne port TCP 22. ^U-1YRJ86D-53mafy
- **Štyri základné charakteristiky informačnej bezpečnosti podľa testov FIIT?** Každá chráni pred iným: dôvernosť pred čítaním cudzím, integrita pred zmenou, autentickosť pred vydávaním sa za iného a dostupnosť pred výpadkom, napríklad útokom DoS. ^U-1YRJ86D-1ukox2
- **Čo musí byť nastavené, aby sa otvorila stránka podľa mena?** DNS preloží meno na IP adresu a brána pošle pakety mimo miestnej siete. Ak stránka ide cez IP adresu, ale cez meno nie, chyba je v DNS. ^U-1YRJ86D-5n4s76
- **Príkaz vo Windows na zobrazenie IP konfigurácie?** `ipconfig /all` ukáže aj MAC adresu a servery DNS a DHCP. V Linuxe slúži na to isté príkaz `ip addr`. ^U-1YRJ86D-nz0dll
- **Pravidlo ACL deny ip 192.168.20.0 0.0.3.255 je pred permit pre 192.168.22.0/28. Čo sa stane?** Použije sa prvé pravidlo, ktoré sedí, a ďalšie sa už nečítajú. Wildcard 3 v treťom bajte pustí hodnoty 20 až 23; pomohlo by dať konkrétnejšie permit pred deny. ^U-1YRJ86D-5fmkdv

## I07 – Práca s údajmi, SQL a tabuľky

- **SQL: meno a priezvisko hráčov s číslom dresu väčším ako 10 a najviac 32, tabuľka hraci.** „Väčší ako“ rovnosť nezahŕňa, preto >, „najviac“ ju zahŕňa, preto <=. BETWEEN 10 AND 32 by tu bol zle, lebo by zobral aj číslo 10. ^U-PDHY1X-zombzw
- **SQL: email zákazníkov s aspoň 50 a menej ako 70 bodmi, tabuľka zakaznici.** „Aspoň“ znamená vrátane, preto >=, „menej ako“ hranicu vylučuje, preto <. Názov stĺpca treba zopakovať pri oboch podmienkach, zápis 50 <= body < 70 v SQL takto nefunguje. ^U-PDHY1X-34tvrx
- **Vzorec: „prospel“, ak je v C2 aspoň 50, inak „neprospel“.** Poradie je podmienka, hodnota ak platí, hodnota ak neplatí. Text musí byť v úvodzovkách a v slovenskom Exceli sa oddeľuje bodkočiarkou, lebo čiarka je desatinná. ^U-PDHY1X-pqq7a8
- **Vzorec na priemer buniek B2 až B8?** Dvojbodka značí celý rozsah, bodkočiarka by v slovenskej verzii vybrala len dve bunky B2 a B8. Prázdne bunky sa do priemeru nerátajú, nuly áno. ^U-PDHY1X-yp7u9j
- **Čo treba zadať funkcii, ktorá počíta bunky spĺňajúce podmienku?** Funkcia je COUNTIF, napríklad `=COUNTIF(B2:B20,">=50")` spočíta známky od 50 bodov: rozsah hovorí kde hľadať, podmienka čo. Podmienka s porovnaním sa píše v úvodzovkách. ^U-PDHY1X-bifqqi
- **Ktoré štruktúry sú lineárne: pole, strom, graf, zásobník, fronta, halda?** V lineárnej štruktúre má prvok najviac jedného predchodcu a jedného nasledovníka. V strome, a teda aj v halde, môže mať viac potomkov a v grafe ľubovoľne veľa susedov. ^U-PDHY1X-1cqj7v2
- **Aký je rozdiel medzi zásobníkom a frontou?** Zásobník používa tlačidlo Späť, lebo ruší poslednú zmenu ako prvú. Frontu používa tlačiareň, dokumenty tlačí v poradí, v akom prišli. ^U-PDHY1X-pcoke7

## I08 – Objekty, web a grafika

- **Čo znamená Trieda?** Trieda Auto určí, že každé auto má farbu a metódu `jazdi()`, ale sama žiadnym autom nie je. Z jednej triedy sa dá vytvoriť ľubovoľne veľa objektov. ^U-FPCZ9W-5foubl
- **Čo znamená Objekt?** Dva objekty triedy Auto majú rovnaké metódy, ale vlastné hodnoty: jeden je červený, druhý modrý. Zmena jedného druhý neovplyvní. ^U-FPCZ9W-1mgsqj5
- **Čo znamená Stav objektu?** Metódy opisujú správanie a sú pre všetky objekty triedy rovnaké, stav má každý svoj. Napríklad účet so zostatkom 100 € zmení stav po výbere 20 €. ^U-FPCZ9W-1wdxjr8
- **Čo znamená Dedenie?** Spoločný kód sa tak napíše raz: Pes aj Mačka prevezmú vek a meno od triedy Zviera a pridajú len to svoje. Vzťah sa dá čítať ako „Pes je Zviera“. ^U-FPCZ9W-4f6dhi
- **Čo znamená Polymorfizmus?** Volanie `zviera.zvuk()` pri psovi vypíše haf a pri mačke mňau, hoci kód volania je rovnaký. Netreba preto písať podmienky pre každý typ zvlášť. ^U-FPCZ9W-1a0o8km
- **Čo znamená Zapuzdrenie?** Metóda môže hodnotu skontrolovať, napríklad `vyber()` nedovolí záporný zostatok, čo by priamy zápis do atribútu obišiel. Vnútro sa dá aj zmeniť bez úpravy ostatného kódu. ^U-FPCZ9W-7e8835
- **Čo znamená HTML?** Vzhľad má na starosti CSS a správanie JavaScript. Poradie nadpisov využíva čítačka obrazovky aj vyhľadávač, ktoré podľa neho zistia, ako je obsah členený. ^U-FPCZ9W-oesetb
- **Čo znamená z-index?** Názov pochádza z osi z, ktorá smeruje z obrazovky k divákovi. Pri bežnom prvku s `position: static` sa neprejaví, treba mu dať napríklad `relative` alebo `absolute`. ^U-FPCZ9W-1vdlyat
- **Čo znamená SVG?** Ukladá tvary ako body a krivky, nie pixely, preto pri zväčšení ostane ostrý. JPEG a PNG sú rastrové a po zväčšení v nich vidno štvorčeky. ^U-FPCZ9W-1mggtko
- **Čo znamená Voxel?** Je to obdoba pixela s tretím rozmerom, názov spája *volume* a *pixel*. Skladajú sa z nich napríklad snímky z CT, kde každý voxel nesie hustotu tkaniva. ^U-FPCZ9W-1amxepm
- **Čo znamená RGB?** Farby sa sčítavajú: červené, zelené a modré svetlo naplno dá bielu, žiadne svetlo čiernu. Preto je biela `#FFFFFF` a čierna `#000000`. ^U-FPCZ9W-y7knrp
- **Čo znamená CMYK?** Atrament svetlo pohlcuje, farby sa teda odčítavajú a viac atramentu dá tmavšiu. Čierna K je zvlášť, lebo zo zmiešaných CMY vyjde len tmavohnedá. ^U-FPCZ9W-mhnuom
- **Tri základné princípy OOP z testov FIIT?** Dedenie rieši opakovaný kód, polymorfizmus jednotné volanie rôznych typov a zapuzdrenie ochranu dát. Iné učebnice pridávajú štvrtý princíp, abstrakciu. ^U-FPCZ9W-1bhogdq
- **Čím je definovaný stav objektu?** Metódy ani názov triedy stav neurčujú, lebo ich majú všetky objekty triedy rovnaké. Dva objekty s rovnakými hodnotami majú rovnaký stav, no stále sú to dva objekty. ^U-FPCZ9W-1786dxn
- **Rozdiel medzi absolútnou a relatívnou lokalizáciou robota?** Relatívna napríklad ráta otáčky kolies a jej chyba s časom narastá, keď koleso prešmykne. Absolútna, napríklad podľa GPS alebo značiek, chybu nehromadí, preto sa kombinujú. ^U-FPCZ9W-nexyf9
- **Ktoré sú farebné modely: HSL, PCI, YUV, RGB, CRC, UART?** PCI je zbernica, CRC kontrolný súčet na odhalenie chýb a UART sériové rozhranie. HSL opisuje farbu odtieňom, sýtosťou a svetlosťou, YUV oddeľuje jas od farby. ^U-FPCZ9W-12gub8z

## M01 – Úprava výrazov a polynómy

- **Uprav a urč podmienky: $\frac{1+2x}{4+x}+\frac{2-x}{4-x}-\frac{x(3x-5)}{x^2-16}$** Druhý zlomok má menovateľ 4 - x, preto sa pri spoločnom x² - 16 zmení znamienko. V čitateli vyjde (2x² - 7x - 4) + (x² + 2x - 8) - (3x² - 5x) = -12. ^U-CDYI2A-ddnead
- **Uprav a urč podmienky: $\frac{3-2x}{2+x}+\frac{2+3x}{2-x}-\frac{x(1+5x)}{4-x^2}$** Spoločný menovateľ je 4 - x². V čitateli je (2x² - 7x + 6) + (3x² + 8x + 4) - (x + 5x²) = 10, a 10/(4 - x²) je to isté ako -10/(x² - 4). ^U-CDYI2A-q2wsij
- **Uprav: $\frac{1-x}{x}\cdot\left(\frac{1}{1+x}-\frac{2x}{x^2-1}\right)$** Zátvorka na spoločného menovateľa x² - 1 dá (x - 1 - 2x)/(x² - 1) = -(x + 1)/((x - 1)(x + 1)) = 1/(1 - x). Po vynásobení sa 1 - x skráti. ^U-CDYI2A-15wy9tv
- **Zjednoduš zložený zlomok $\dfrac{\frac{b}{b-1}-\frac{b+1}{b}}{\frac{b}{1+b}-\frac{b-1}{b}}$** Hore vyjde (b² - (b² - 1))/(b(b - 1)) = 1/(b(b - 1)), dole podobne 1/(b(b + 1)). Delenie zlomkom je násobenie prevráteným, b sa skráti. ^U-CDYI2A-18soxqi
- **Nájdi všetky korene $2x^3-7x^2-10x+24$, ak jeden z nich je $x=4$.** Ak je 4 koreň, polynóm sa dá bezo zvyšku vydeliť (x - 4) a ostane kvadratický. 2x² + x - 6 = (2x - 3)(x + 2), odkiaľ sú zvyšné dva korene. ^U-CDYI2A-1jkb34v
- **Nájdi všetky korene $x^3+6x^2-x-30$, ak jeden z nich je $x=-3$.** Po delení (x + 3) ostane x² + 3x - 10 = (x + 5)(x - 2). Kontrola: súčin koreňov (-5) · (-3) · 2 = 30 je opačný k absolútnemu členu -30. ^U-CDYI2A-1c04xsc
- **Rozlož $a^3-b^3$ na súčin.** Po roznásobení sa prostredné členy a²b a ab² odčítajú a ostane a³ - b³. V druhej zátvorke je ab, nie 2ab, preto to nie je druhá mocnina a + b. ^U-CDYI2A-ctqx1p
- **Z čoho sa určujú podmienky, z pôvodného alebo z upraveného výrazu?** Skrátením môže podmienka zmiznúť: (x² - 4)/(x - 2) sa upraví na x + 2, ale pre x = 2 pôvodný výraz zmysel nemá, lebo by sa delilo nulou. ^U-CDYI2A-1mrfmeg

## M02 – Rovnice a nerovnice

- **Prečo sa nerovnica nesmie násobiť výrazom $(x-2)$?** Príklad: 1/(x - 2) > 1 má riešenie (2, 3). Po vynásobení by vyšlo x < 3, čo zahŕňa aj nesprávne x = 0, kde ľavá strana je záporná. ^U-QL4MFI-18d5h0
- **Rieš: $\frac{7x-7}{x^2+x-2}>1$** Menovateľ je (x - 1)(x + 2), po skrátení ostane 7/(x + 2) > 1. To platí pre 0 < x + 2 < 7, teda -2 < x < 5, a x = 1 treba vyhodiť, lebo tam pôvodný zlomok nie je definovaný. ^U-QL4MFI-gx9i5g
- **Rieš: $\frac{2x}{x+3}-\frac{x}{x^2-x-12}+3=\frac{2x-4}{x-4}$** x² - x - 12 = (x - 4)(x + 3) je spoločný menovateľ. Po vynásobení vyjde 3x² - 14x - 24 = 0, čiže (3x + 4)(x - 6) = 0, a oba korene spĺňajú podmienky. ^U-QL4MFI-raqm8j
- **Rieš: $\frac{x}{x-4}-\frac{x}{x^2-x-12}-4=\frac{x-2}{x+3}$** Po vynásobení (x - 4)(x + 3) vyjde -4x² + 12x + 40 = 0, po vydelení -4 je to x² - 3x - 10 = (x - 5)(x + 2). Rovnicu násobiť možno, lebo podmienky zaručia nenulový výraz. ^U-QL4MFI-12vfweg
- **Rieš: $\frac{9x-18}{x^2-x-2}>2$** Menovateľ je (x - 2)(x + 1), po skrátení ostane 9/(x + 1) > 2. To dá 0 < x + 1 < 9/2 a z intervalu sa vyradí x = 2, kde sa delilo nulou. ^U-QL4MFI-tz4mqd
- **Rieš: $\frac{4x+32}{x^2+2x-48}>1$** Čitateľ 4(x + 8) a menovateľ (x + 8)(x - 6) sa skrátia na 4/(x - 6) > 1. Platí to pre 0 < x - 6 < 4; vylúčené x = -8 leží mimo intervalu. ^U-QL4MFI-1mpfuut
- **Najmenšie a najväčšie celé číslo, ktoré spĺňa $\frac{3-x}{2-x}-2\ge\frac{x+5}{x-2}$?** Po presune na jednu stranu vyjde (-2x - 4)/(x - 2) ≥ 0. V -2 je zlomok nula, čo ≥ pripúšťa, ale 2 je v menovateli, preto je tam zátvorka otvorená a najväčšie celé číslo je 1. ^U-QL4MFI-3vxkgd
- **Rieš na $M=\langle-4,5\rangle\cap\mathbb Z$: $\frac{x^2+5x+6}{x^2-11x+28}\le0$** Rozklad je (x + 2)(x + 3)/((x - 4)(x - 7)). Korene čitateľa patria do riešenia, 4 a 7 nie. Celé číslo 6 z intervalu (4, 7) je už mimo množiny M. ^U-QL4MFI-195fmfz
- **Rieš na $M=(-5,2)\cap\mathbb Z$: $\frac{x^2-4x+4}{3x^2-5x+3}\le0$** Diskriminant menovateľa je 25 - 36 = -11 < 0 a pri x² je kladné číslo, preto je stále kladný. Zlomok teda nikdy nie je záporný a nulový je len v x = 2. ^U-QL4MFI-9fndoo

## M03 – Iracionálne rovnice a absolútna hodnota

- **Rieš: $\sqrt{2x+5}-1=\sqrt{1+2\sqrt{2x+5}}$** Po umocnení (s - 1)² = 1 + 2s dostaneš s² - 4s = 0. Pre s = 0 je vľavo -1 a odmocnina vpravo záporná byť nemôže; z 2x + 5 = 16 je x = 5,5. ^U-9EZBOG-w903dp
- **Rieš: $\sqrt{5-\sqrt{x+8}}=\sqrt{x+8}-3$** Z 5 - s = (s - 3)² vyjde s² - 5s + 4 = 0, teda s = 1 alebo 4. Pre s = 1 je pravá strana -2, čo odmocnina nedá; pre s = 4 je x + 8 = 16. ^U-9EZBOG-3kdmxx
- **Prečo treba pri iracionálnej rovnici skúška?** Umocnením sa stratí znamienko: -3 = 3 neplatí, ale po umocnení 9 = 9 áno. Skúška sa robí dosadením do pôvodnej rovnice. ^U-9EZBOG-boiu2g
- **Rieš: $\bigl\lvert\lvert x-1\rvert-1\bigr\rvert=4-\lvert x\rvert$** Pre x ≥ 2 je to x - 2 = 4 - x, teda 3. Pre x ≤ 0 je to -x = 4 + x, teda -2. Medzi 0 a 2 je vľavo najviac 1 a vpravo aspoň 2, tam riešenie nie je. ^U-9EZBOG-gm9muu
- **Rieš: $\bigl\lvert5-\lvert x-1\rvert\bigr\rvert=\lvert x-4\rvert$** Rozdeľ os v -4, 1, 4 a 6. Medzi -4 a 1 je 4 + x = 4 - x, odkiaľ je 0; medzi 4 a 6 je 6 - x = x - 4, odkiaľ je 5. V ostatných častiach vyjde spor. ^U-9EZBOG-1cul8l8
- **Čomu sa rovná $\sqrt{x^2}$?** Odmocnina je podľa definície nezáporná, ale x môže byť záporné: √((-3)²) = √9 = 3. Zápis √(x²) = x platí len pre x ≥ 0. ^U-9EZBOG-egfq0a

## M04 – Logaritmy

- **Čo je pravda: $\log_{0{,}25}4<-\log_4 0{,}25$, alebo naopak?** 0,25 je 4⁻¹, preto log₀,₂₅ 4 = -1 a rovnako log₄ 0,25 = -1. Mínus pred druhým logaritmom z neho urobí 1, takže -1 < 1. ^U-57S21A-2t3q21
- **Ktoré je väčšie: $\log_{0{,}3}5$ alebo $\log_{0{,}3}8$?** Funkcia klesá, väčšiemu číslu 8 preto patrí menší logaritmus. Oba sú záporné, lebo 5 aj 8 sú väčšie ako 1 a základ je menší ako 1. ^U-57S21A-62ssxm
- **Rieš: $\log_{2x}(x^2-5x+6)=1$** Logaritmus sa rovná 1, keď sa argument rovná základu: x² - 5x + 6 = 2x, teda x² - 7x + 6 = 0. V odpovedi vypadla časť podmienky, má byť x < 2 alebo x > 3; 1 aj 6 ju spĺňajú. ^U-57S21A-1349gcn
- **Rieš: $\log_x(x^2+5x-32)=1$** Argument sa musí rovnať základu: x² + 5x - 32 = x, čiže x² + 4x - 32 = (x + 8)(x - 4). Základ logaritmu musí byť kladný a rôzny od 1. ^U-57S21A-12kjc94
- **Rieš: $\log_2(4^x+1)=x+\log_2(2^{x+3}-6)$** Zapíš x ako log₂ 2ˣ a súčet logaritmov zmeň na súčin: t² + 1 = t(8t - 6). Druhý koreň t = -1/7 odpadá, lebo 2ˣ je vždy kladné. ^U-57S21A-bln84v
- **Rieš: $\log_3(4\cdot3^x-1)=2x+1$** Podľa definície je 4 · 3ˣ - 1 = 3²ˣ⁺¹, s t = 3ˣ teda 3t² - 4t + 1 = 0. Vyjde t = 1 a t = 1/3, oba kladné a argument logaritmu tiež. ^U-57S21A-siavwn
- **Súčet dvoch čísel je 7, súčet ich dekadických logaritmov je 1. Ktoré sú to čísla?** Súčet logaritmov je logaritmus súčinu a log 10 = 1. Čísla so súčtom 7 a súčinom 10 sú korene x² - 7x + 10 = 0. ^U-57S21A-1i4fzyt
- **Rieš: $3\log_2(x+1)=\log_2(x^3+x+2)$** Trojka sa presunie do mocniny: (x + 1)³ = x³ + x + 2, po úprave 3x² + 2x - 1 = 0. Korene sú 1/3 a -1, ale log₂ 0 neexistuje. ^U-57S21A-zqlsjn
- **Aké podmienky má $\log_a x$?** Mocnina kladného základu je vždy kladná, preto x > 0. Základ 1 vylučuje to, že 1 na čokoľvek je 1, takže by sa iné číslo nedalo dostať. ^U-57S21A-1m3t2r

## M05 – Exponenciálne rovnice a nerovnice

- **Kedy je $\left(\frac23\right)^r$ väčšie ako 1?** Pri základe medzi 0 a 1 funkcia klesá a v r = 0 má hodnotu 1. Naľavo od nuly je teda väčšia: pre r = -1 vyjde 3/2. ^U-I0STX2-7a0bil
- **Pre aké $k$ platí $\left(\frac32\right)^k>\left(\frac72\right)^k$?** Vydelením pravou stranou, ktorá je kladná, dostaneš (3/7)ᵏ > 1. Základ je menší ako 1, preto exponent musí byť záporný, napríklad pre k = -1 je 2/3 > 2/7. ^U-I0STX2-yc2rjd
- **Pre aké $a$ platí $a^{4/6}<a^{4/8}$?** Exponent 4/6 = 2/3 je väčší ako 4/8 = 1/2, a predsa má byť mocnina menšia. Tak sa správa len klesajúca funkcia, teda základ medzi 0 a 1. ^U-I0STX2-1ujwglj
- **Pre aké $m$ platí $m^{2/5}<m^{-2/5}$?** Väčší exponent dáva menšiu hodnotu, základ musí byť teda medzi 0 a 1. Po vynásobení m^(2/5) je to m^(4/5) < 1, čo hovorí to isté. ^U-I0STX2-rnpnj8
- **Rieš: $2^{2x+1}-12\cdot2^{x-1}+4=0$** S t = 2ˣ je 2²ˣ⁺¹ = 2t² a 12 · 2ˣ⁻¹ = 6t, teda 2t² - 6t + 4 = 0. Korene t = 1 a t = 2 sú oba kladné, preto dajú x = 0 a x = 1. ^U-I0STX2-hvhktw
- **Rieš: $3^{2x-1}+3\cdot3^x-12=0$** 3²ˣ⁻¹ je t²/3, po vynásobení tromi vznikne t² + 9t - 36 = (t + 12)(t - 3). Koreň -12 odpadá, lebo mocnina čísla 3 nemôže byť záporná. ^U-I0STX2-17upzpn
- **Je $\left(-\frac32\right)^{1/2}$ väčšie ako 1?** Exponent 1/2 znamená druhú odmocninu a žiadne reálne číslo nemá druhú mocninu -3/2. Preto sa mocniny s racionálnym exponentom zavádzajú len pre kladný základ. ^U-I0STX2-1qwvzx3

## M06 – Goniometria

- **Rieš: $2\sin\left(x+\frac\pi2\right)=\sqrt3$** Graf kosínusu je sínus posunutý o π/2 doľava. Ostane cos x = √3/2, a keďže kosínus je párna funkcia, k uhlu π/6 patrí aj -π/6. ^U-4BWUDW-8hs0qq
- **Rieš: $2\cos(x-\pi)=1$** Posun o π, teda pol periódy, zmení znamienko kosínusu, preto cos x = -1/2. Záporný kosínus je v druhom a treťom kvadrante: π - π/3 = 2π/3 a symetricky -2π/3. ^U-4BWUDW-4sea5w
- **Rieš: $2\cos\left(x-\frac\pi2\right)=\sqrt2$** cos(x - π/2) = sin x, takže sin x = √2/2. Sínus je kladný v prvom a druhom kvadrante, druhé riešenie je preto π - π/4. ^U-4BWUDW-aa80p4
- **Rieš na $\langle-\pi,\pi\rangle$: $2\cos\left(x+\frac52\pi\right)=\sqrt3$** 5π/2 je to isté ako π/2 a cos(x + π/2) = -sin x. Rieši sa teda sin x = -√3/2, čo v intervale od -π do π nastane dvakrát, v oboch prípadoch pod osou. ^U-4BWUDW-g39ygo
- **Rieš: $6\sin^2x-7\cos x-1\le0$** Za sin²x dosaď 1 - cos²x a pre c = cos x vyjde 6c² + 7c - 5 ≥ 0, teda (2c - 1)(3c + 5) ≥ 0. Druhá zátvorka je vždy kladná, ostane cos x ≥ 1/2. ^U-4BWUDW-ojtx84
- **Rieš: $\sin x+\cos^2x-\frac14\ge0$** S cos²x = 1 - sin²x a s = sin x je s² - s - 3/4 ≤ 0, teda -1/2 ≤ s ≤ 3/2. Horná hranica platí vždy, lebo sínus neprekročí 1. ^U-4BWUDW-p8pi9k
- **Hodnoty $\sin\frac\pi3$ a $\cos\frac\pi3$?** Vyplýva to z rovnostranného trojuholníka so stranou 1: výška ho rozdelí na uhol 60°, priľahlá odvesna je 1/2 a výška √3/2. Pre π/6 sú hodnoty vymenené. ^U-4BWUDW-1sqlsxb

## M07 – Sústavy rovníc

- **Rieš: $\frac{3x-2y}5+\frac{5x-3y}3=x+1$, $\frac{2x-3y}3+\frac{4x-3y}2=y+1$** Najprv odstráň zlomky: prvú násob 15, druhú 6. Vyjde 19x - 21y = 15 a 16x - 21y = 6; po odčítaní je 3x = 9. ^U-1UM2IHU-1jhq6zn
- **Rieš: $2x+y+3z=1$, $-x+y-2z=3$, $-2x-2y+z=-7$** Súčet prvej a tretej rovnice vyradí x: -y + 4z = -6. Dvojnásobok druhej pripočítaný k prvej dá 3y - z = 7, a z týchto dvoch je y = 2, z = -1. ^U-1UM2IHU-zvs3q5
- **Rieš: $2x-y+z=7$, $3x-y+2z=10$, $2x-y=6$** Dosaď z = 1 do druhej: 3x - y = 8. Od toho odčítaj 2x - y = 6, vyjde x = 2 a potom y = 2x - 6 = -2. ^U-1UM2IHU-v6oxqy
- **Rieš: $3x^2-2xy-y^2+9=0$, $3x+y=9$** Dosaď y = 9 - 3x: členy s x² sa zrušia a ostane 36x - 72 = 0. Rovnica je preto lineárna a dá jediné riešenie, priamka má s krivkou jeden spoločný bod. ^U-1UM2IHU-a3614r
- **Čo je geometrická reprezentácia jediného riešenia sústavy dvoch lineárnych rovníc?** Každá lineárna rovnica s dvoma neznámymi opisuje priamku a riešenie musí ležať na oboch. Rovnobežky by nemali spoločný bod, totožné priamky by ich mali nekonečne veľa. ^U-1UM2IHU-qoa8x7
- **Ako spoznáš, že sústava dvoch lineárnych rovníc nemá riešenie?** Napríklad x + y = 1 a x + y = 6: ten istý súčet nemôže mať dve hodnoty. Keby vyšlo 0 = 0, priamky splývajú a riešení je nekonečne veľa. ^U-1UM2IHU-zdndb5

## M08 – Funkcie a definičný obor

- **Urč $D(f)$: $y=\frac{x-2}{\sqrt{25-x^2}-4}$** Pod odmocninou musí byť 25 - x² ≥ 0, čo dá interval od -5 do 5. Menovateľ je nulový, keď √(25 - x²) = 4, teda x² = 9, preto sa ±3 vyradí. ^U-1PGJSHN-1d74jgm
- **Urč $D(f)$: $y=\frac{x+2}{\log_2(2-x^2)}$** Argument logaritmu musí byť kladný, odtiaľ |x| < √2. Číslo 1 je zakázané preto, že log₂ 1 = 0 a stojí v menovateli, čím odpadnú x = ±1. ^U-1PGJSHN-p8ude4
- **Urč $D(f)$: $y=\frac{x+1}{2-\sqrt{9-x^2}}$** Odmocnina vyžaduje x² ≤ 9. Menovateľ je nula pri √(9 - x²) = 2, teda 9 - x² = 4 a x² = 5; √5 ≈ 2,24 leží vnútri intervalu, preto ho treba vyradiť. ^U-1PGJSHN-10q6g7h
- **Vrchol paraboly $y=2x^2-3x-2$ a priesečníky s osou $x$?** x vrcholu je 3/(2 · 2) = 3/4 a y sa dostane dosadením: 9/8 - 9/4 - 2 = -25/8. Priesečníky dá rozklad (2x + 1)(x - 2) = 0 a vrchol leží presne uprostred medzi nimi. ^U-1PGJSHN-169a0vj
- **Vrchol paraboly $y=ax^2+bx+c$?** Vychádza z doplnenia na štvorec: a(x + b/(2a))² + c - b²/(4a). Štvorec je nulový práve v x = -b/(2a), tam je najmenšia hodnota pre a > 0 a najväčšia pre a < 0. ^U-1PGJSHN-4skoie
- **Ktorá z funkcií $\lvert\lvert x\rvert-3\rvert-3$ a $3-\lvert3-\lvert x\rvert\rvert$ je párna a ohraničená zhora?** Od 3 sa odčítava absolútna hodnota, ktorá je nezáporná, viac ako 3 teda nevyjde. Párnosť zabezpečí |x|, lebo |-x| = |x|. Prvá funkcia pre veľké x rastie bez obmedzenia. ^U-1PGJSHN-k2jk9v
- **$D$ a $H$ funkcie $y=\frac{2x-3}{x+3}$?** Zlomok sa dá zapísať ako 2 - 9/(x + 3). Zlomok 9/(x + 3) nie je nikdy nula, preto funkcia nenadobudne hodnotu 2, a to je aj vodorovná asymptota. ^U-1PGJSHN-165z7lk
- **Je $y=\frac{2x-3}{x+3}$ rastúca na celom definičnom obore?** Stačí protipríklad: pre x = -4 je y = 11, ale pre väčšie x = 0 je y = -1. Medzi časťami je v bode -3 skok, preto rast platí len na každom intervale zvlášť. ^U-1PGJSHN-169q8v1
- **$D(f)$ funkcie $y=\frac{2-x}{x^2-x-2}$?** Menovateľ je (x - 2)(x + 1) a definičný obor sa určuje pred krátením. Funkcia sa s -1/(x + 1) zhoduje všade okrem x = 2, kde má jej graf vynechaný bod. ^U-1PGJSHN-1gvzm6z

## M09 – Postupnosti a úrok

- **$-a_2+2a_4=22$, $a_1-2a_5=-34$ (aritmetická). Urč $a_1$, $d$, $s_7$.** Rozpíš členy cez a₁ a d: a₁ + 5d = 22 a -a₁ - 8d = -34. Súčtom je -3d = -12, teda d = 4. Potom a₇ = 26 a s₇ = 7(2 + 26)/2. ^U-1EE2GVY-1fwbfcl
- **$3a_2-a_4=6$, $4a_1-a_5=1$ (aritmetická). Urč $a_1$, $d$.** a₂ = a₁ + d, a₄ = a₁ + 3d, takže 3a₂ - a₄ = 2a₁ a hneď a₁ = 3. Z druhej je 3a₁ - 4d = 1, teda d = 2. ^U-1EE2GVY-12emts5
- **$-a_2+2a_4=-11$, $3a_1-a_5=20$ (aritmetická). Urč $a_1$, $d$, $s_7$.** Prepis dá a₁ + 5d = -11 a 2a₁ - 4d = 20, čiže a₁ - 2d = 10. Odčítaním je 7d = -21. Súčet je 7 · a₄ = 7 · (-5) = -35, lebo a₄ je prostredný člen. ^U-1EE2GVY-1xszszz
- **Vzorec pre súčet nekonečného geometrického radu a podmienka?** Je to limita vzorca pre n členov: pri |q| < 1 sa qⁿ blíži k nule. Napríklad 1 + 1/2 + 1/4 + ... = 1/(1 - 1/2) = 2, kým pre q = 2 súčet rastie bez konca. ^U-1EE2GVY-1hyfn71
- **Na začiatku 110 €, ročný úrok 2 %, 8 rokov bez výberu. Koľko bude na konci?** Každý rok sa úročí aj úrok z minulých rokov, preto sa násobí 1,02 osemkrát. Pri jednoduchom úroku by to bolo len 110 + 8 · 2,20 = 127,60 €. ^U-1EE2GVY-1l8i12v
- **Pleseň rastie denne 1,5-krát a po 6 dňoch pokrýva 25 % misky. Za koľko dní pokryje celú?** Z 25 % na 100 % treba narásť štyrikrát, hľadá sa teda t, pre ktoré 1,5ᵗ = 4. To je log 4 / log 1,5 ≈ 3,42 dňa navyše k šiestim. ^U-1EE2GVY-9h5h43
- **Vzorec pre súčet prvých n členov geometrickej postupnosti?** Odvodí sa odčítaním: q · sₙ - sₙ = a₁qⁿ - a₁, lebo ostatné členy sa zrušia. Pre q = 1 by sa delilo nulou, vtedy sú všetky členy rovnaké a súčet je n · a₁. ^U-1EE2GVY-yyyh29

## M10 – Kombinatorika a faktoriál

- **Rieš: $\frac{(x+2)!}{x!}+\frac{(x+1)!}{(x-1)!}=50$** Po skrátení ostane (x + 2)(x + 1) + (x + 1)x = 2(x + 1)² = 50, teda x + 1 = 5. Koreň x = -6 odpadá, faktoriál záporného čísla nie je definovaný. ^U-1Y9P1ZS-1ywo0sf
- **Rieš: $\frac{(n-1)!}{(n-3)!}+\frac{(n+2)!}{(n+1)!}=19$** Krátením je (n - 1)(n - 2) + (n + 2) = 19, čiže n² - 2n - 15 = (n - 5)(n + 3) = 0. Podmienka n ≥ 3 je z (n - 3)! v menovateli a vyradí -3. ^U-1Y9P1ZS-xldskt
- **Číslo n zväčšíme o 2 a z toľkých prvkov je 55 kombinácií 2. triedy. Aké je n?** Pre m prvkov je dvojíc m(m - 1)/2 = 55, teda m(m - 1) = 110 = 11 · 10. Prvkov je m = n + 2, preto n = 11 - 2. ^U-1Y9P1ZS-b6yodr
- **Číslo n zmenšíme o 2 a z toľkých prvkov je 55 kombinácií 2. triedy. Aké je n?** Dvojíc z m prvkov je m(m - 1)/2 a 55 vyjde pre m = 11. Tentoraz je m = n - 2, preto sa dvojka pripočíta: n = 11 + 2. ^U-1Y9P1ZS-1xtjmxo
- **Koľkými spôsobmi rozdelíš 7 rovnakých červených a 8 rovnakých modrých guľôčok medzi 6 detí?** Rozdelenie 7 guľôčok medzi 6 detí je umiestnenie 5 priečok medzi 7 guľôčok, teda výber 5 z 12 miest. Farby sú nezávislé, preto sa výsledky násobia. ^U-1Y9P1ZS-m3xo4k
- **Koľko párnych štvorciferných čísel vznikne z číslic 1, 2, 3, 5, ak každú použiješ raz?** Párna číslica je v ponuke jediná, preto na poslednom mieste niet na výber. Na prvé tri miesta sa zvyšné číslice 1, 3, 5 poukladajú 3 · 2 · 1 spôsobmi. ^U-1Y9P1ZS-19bzo8z
- **Koľkými spôsobmi rozdelíš $n$ rovnakých predmetov medzi $k$ ľudí?** Predmety sú krúžky a medzi k ľudí treba k - 1 priečok, spolu n + k - 1 miest, z ktorých sa vyberú priečky. Ak má každý dostať aspoň jeden, najprv ich rozdaj a rátaj s n - k. ^U-1Y9P1ZS-1j7t9yq

## M11 – Analytická geometria

- **Priesečníky kružnice $S=[1,3]$, $r=2$ s priamkou cez $A=[-2,2]$, $B=[2,6]$?** Priamka je y = x + 4. Po dosadení do (x - 1)² + (y - 3)² = 4 vyjde (x - 1)² + (x + 1)² = 4, teda x² = 1 a z toho dva body. ^U-18K3EX8-1us8jw3
- **Všeobecná rovnica priamky cez $A=[-2,2]$ a $B=[2,6]$?** Smerový vektor AB = (4, 4) je násobok (1, 1), kolmý normálový je (1, -1), odtiaľ x - y + c = 0. Dosadením A: -2 - 2 + c = 0, teda c = 4. ^U-18K3EX8-60dx1w
- **Všeobecný tvar kružnice $S=[1,3]$, $r=2$?** Vychádza z (x - 1)² + (y - 3)² = 4 po roznásobení. Absolútny člen je 1 + 9 - 4 = 6 a koeficienty -2, -6 sú mínus dvojnásobky súradníc stredu. ^U-18K3EX8-129g7kj
- **Ktoré kružnice sa dotýkajú oboch osí a prechádzajú bodom $[6,-3]$?** Pri dotyku s oboma osami je stred od oboch vo vzdialenosti r a bod je v štvrtom kvadrante, preto S = [r, -r]. Z (6 - r)² + (r - 3)² = r² je r² - 18r + 45 = 0. ^U-18K3EX8-1q8lj7c
- **Stred a polomer kružnice $x^2+y^2-4x-2y-20=0$?** Doplň na štvorce: (x - 2)² - 4 + (y - 1)² - 1 - 20 = 0, teda (x - 2)² + (y - 1)² = 25. Polomer je odmocnina z 25. ^U-18K3EX8-dyjvh9
- **Akú dlhú tetivu vytína priamka $x=2+t,\ y=1+2t$ na kružnici $x^2+y^2-4x-2y-20=0$?** Tetiva má dĺžku 10, číslo v odpovedi vypadlo. Pre t = 0 dáva priamka bod [2, 1], čo je stred, a polomer je √(20 + 4 + 1) = 5, priemer teda 10. ^U-18K3EX8-ysen2m
- **Pre aké $t$ leží bod $[-2,5]$ na priamke $x=2-t,\ y=-3+2t$?** Z prvej rovnice 2 - t = -2 je t = 4, v druhej -3 + 2 · 4 = 5 vyjde naozaj y bodu. Keby každá rovnica dala iné t, bod by na priamke neležal. ^U-18K3EX8-kdwrb8
- **Dotyčnice z bodu $[0,10]$ ku kružnici $(x-5)^2+(y-5)^2=25$ a body dotyku?** Stred [5, 5] má od oboch osí vzdialenosť 5, rovnú polomeru. Zvislá priamka x = 0 aj vodorovná y = 10 sú od stredu tiež vo vzdialenosti 5 a obe prechádzajú bodom [0, 10]. ^U-18K3EX8-1rbzrpt
- **Stredy strán sú $P$ (na $AB$), $Q$ (na $BC$), $R$ (na $CA$). Ako vypočítaš vrchol $A$?** P je (A + B)/2, R je (C + A)/2 a Q je (B + C)/2. V súčte P + R - Q sa polovice B a C zrušia a z A ostanú dve polovice. ^U-18K3EX8-18dyxa5

## M12 – Výroková logika

- **Neguj $A\Rightarrow B$.** Implikácia zlyhá v jedinom prípade, keď A platí a B nie, a negácia opisuje práve ten. Negáciou preto nie je ďalšia implikácia A ⇒ ¬B. ^U-147EAZZ-1t4cd38
- **Neguj $A\Rightarrow(B\land C)$.** Predpoklad ostane a neguje sa len záver. Podľa De Morgana sa pri negácii AND zmení na OR, lebo stačí, aby nebola splnená jedna z dvoch častí. ^U-147EAZZ-8apjz
- **Neguj $A\Rightarrow(B\lor C)$.** Aby neplatilo B alebo C, nesmie platiť ani jedno, preto De Morganov zákon zmení OR na AND. Predpoklad A zostáva bez negácie. ^U-147EAZZ-xr11g3
- **Neguj $A\Leftrightarrow B$.** Ekvivalencia hovorí, že A aj B majú rovnakú hodnotu, jej negácia teda, že sa líšia. Je to to isté ako XOR. ^U-147EAZZ-1y3n13t
- **Neguj slovne: „Ak pes veľa behá, potom je hladný a smädný.“** „Ak“ sa z vety stratí, lebo negácia A ⇒ (B ∧ C) je A ∧ (¬B ∨ ¬C). Na vyvrátenie výroku stačí pes, ktorý veľa behá a chýba mu jedno z toho. ^U-147EAZZ-1h68lxv
- **Neguj slovne: „Ak je cesta mokrá, potom pršalo alebo tade šlo polievacie auto.“** Záver má spojku „alebo“, po negácii sa mení na „a“, preto musia chýbať obe príčiny. Predpoklad o mokrej ceste sa neneguje. ^U-147EAZZ-18z6wq5
- **Kedy je implikácia nepravdivá?** Je to ako sľub „ak bude pekne, pôjdeme von“: porušíš ho len vtedy, keď je pekne a nejdete. Keď prší, sľub porušený nie je, nech urobíte čokoľvek. ^U-147EAZZ-10tmunm
- **Neguj $(A\lor B)\Leftrightarrow\neg(A\lor C)$ len pomocou $\neg,\land,\lor$.** Negácia X ⇔ ¬Y je X ⇔ Y, teda A∨B a A∨C majú mať rovnakú hodnotu. Ak A platí, sú obe pravdivé; ak nie, musia sa rovnať B a C. ^U-147EAZZ-m3i1gq
- **Ako sa číta $(\exists x)(\exists y)(\exists z)$ „$x$ dal $y$ vec $z$“ a ako s tromi $\forall$?** ∃ znamená „existuje aspoň jeden“, preto ide o neurčité niekto a niečo, ∀ znamená „pre všetky“. Pri zmiešaných kvantifikátoroch záleží na poradí, pri troch rovnakých nie. ^U-147EAZZ-3weey6
- **Čo je tautológia: $p\lor\neg p$, $p\land\neg p$, $(p\land q)\Rightarrow p$, $p\Rightarrow(p\land q)$?** Tautológia platí pri každom ohodnotení. p∧¬p je naopak vždy nepravda, čiže kontradikcia, a p⇒(p∧q) zlyhá pre p pravdivé a q nepravdivé. ^U-147EAZZ-ijnjio

## M13 – Slovné úlohy

- **Tábor do 80 detí: trojice aj sedmice vyjdú, po štvoriciach ostanú 3. Koľko je detí a koľko ostane po šesticiach?** Počet musí byť násobok 21, do 80 teda 21, 42 a 63. Zvyšky po delení 4 sú 1, 2 a 3, vyhovuje len 63 a 63 = 10 · 6 + 3. ^U-H9DDF-1pznliq
- **Tábor do 90 detí: trojice aj pätice vyjdú, po dvojiciach ostane 1, po šesticiach 3. Prečo úloha nemá jediné riešenie?** Hľadajú sa nepárne násobky 15. Podmienka o šesticiach nič nové nepridá, lebo každý nepárny násobok troch dáva po delení 6 zvyšok 3. ^U-H9DDF-7wbmqu
- **Z 54 ľudí kúpilo rožky 27, chlieb 34, rožky alebo chlieb 47. Koľkí kúpili rožky aj chlieb?** V súčte 27 + 34 = 61 sú tí, čo kúpili oboje, započítaní dvakrát. O koľko je súčet väčší ako 47, toľkí kúpili oboje; údaj 54 na výpočet netreba. ^U-H9DDF-1rtq7a0
- **Vzorec pre počet prvkov zjednotenia dvoch množín?** Prvky prieniku patria do A aj do B, v súčte sa preto objavia dvakrát a raz ich treba odčítať. Ak sú množiny disjunktné, odčítava sa nula. ^U-H9DDF-176xh7x
- **Rovina 10 min 4,8 km/h, hore 18 min 1,5 km/h, dolu 12 min 6 km/h a tou istou cestou späť. Ako dlho a ako ďaleko?** Čo bolo cestou tam dolu, je späť hore: 6 km/h · 0,2 h = 1,2 km. Tam je to 800 + 450 + 1 200 = 2 450 m za 40 min, späť rovnako ďaleko, ale 62,5 min. ^U-H9DDF-1yepedq
- **Zlomok $q=\frac n{2n+1}$. Čitateľ aj menovateľ zväčšíme o 5 a vynásobíme $q$, vyjde $\frac7{25}$. Aké je $q$?** Po roznásobení 25n(n + 5) = 7(2n + 6)(2n + 1) a úprave vyjde n² - 9n + 14 = 0, teda n = 2 alebo n = 7. Prvé dá 2/(2 · 2 + 1) = 2/5, druhé 7/(2 · 7 + 1) = 7/15. ^U-H9DDF-vhvilb
