---
tags: [kartičky]
---
# Prečo – Informačné a sieťové technológie

Vysvetlenia, ktoré ukáže [krabica](/karticky) po odpovedi. Každý riadok patrí jednej kartičke podľa `^id` na konci. Text uprav, ako chceš, `^id` nechaj. Keď v poznámke zmeníš otázku alebo pojem, kartička dostane nové id a zostavenie webu vypíše, ktorej vysvetlenie chýba.

## Cacheovanie a monitoring databázy

- **Čo znamená Instagram cachuje počty likov?** Pri obľúbenom príspevku by zápis každého lajku do databázy znamenal tisíce zápisov do toho istého riadka. Počítadlo v pamäti ich spojí do jedného a malá nepresnosť čísla nikomu neprekáža. ^I-G7O8GI-17o0psb
- **Čo znamená Google vyhľadávanie?** Veľa ľudí hľadá to isté, takže raz vypočítaný výsledok poslúži tisíckam ďalších. Pri zriedkavom dopyte by cache nepomohla, lebo by ho už nikto nezopakoval. ^I-G7O8GI-px6wqv
- **Čo znamená cache má obmedzenú veľkosť?** Cache je v RAM, ktorá je drahšia a menšia než disk, preto sa do nej celá databáza nezmestí. O tom, čo vyletí, rozhoduje stratégia: LRU, LFU, FIFO alebo TTL. ^I-G7O8GI-sk776t
- **Čo znamená LRU?** Vyhodí položku, ktorá sa najdlhšie nepoužila, lebo čo sa čítalo nedávno, sa asi bude čítať znova. LFU sa nepozerá na čas, ale na počet použití. ^I-G7O8GI-1722gnb
- **Čo znamená LFU?** Vyhodí položku s najmenším počtom použití. Nevýhoda oproti LRU: čo bolo kedysi veľmi obľúbené, má vysoké počítadlo a ostáva v cache, aj keď to už nikto nechce. ^I-G7O8GI-12l2kcj
- **Čo znamená FIFO?** Vyhodí položku, ktorá prišla prvá, bez ohľadu na to, či sa ešte používa. Je to jednoduché, ale môže odstrániť aj najčítanejší záznam. LRU by ho nechala. ^I-G7O8GI-t2phoc
- **Čo znamená TTL?** Každá položka dostane čas platnosti, napríklad 60 sekúnd, a potom sa načíta nanovo. Ostatné stratégie riešia nedostatok miesta, TTL bráni tomu, aby sa čítali staré dáta. ^I-G7O8GI-1tpmhii
- **Čo znamená Twitter, GitHub, Stack Overflow?** Tieto weby čítajú tie isté údaje veľmi často a Redis ich drží v RAM ako dvojice kľúč a hodnota. Na rozdiel od Memcached pozná aj zoznamy, množiny a zápis na disk. ^I-G7O8GI-u9jvdo
- **Čo znamená cache pre kompilátor kódu?** Ide o `sccache`: ak sa zdrojový súbor ani nastavenia prekladu nezmenili, výsledok bude rovnaký, preto sa vezme hotový. Prekladá sa len to, čo sa zmenilo. ^I-G7O8GI-1ptdoqy
- **Čo znamená v MySQL 8.0 odstránená?** Ide o Query Cache: každá zmena tabuľky zneplatnila všetky jej uložené výsledky a prístup strážil jeden zámok. Pri mnohých vláknach sa naň čakalo dlhšie, než cache ušetrila. ^I-G7O8GI-1o8rl7h
- **Čo znamená "aplikácia je pomalá"?** Je to stav bez monitoringu. Metriky v čase odpovedia na všetky tri otázky: kedy sa odozva zhoršila, na ktorom serveri a či vtedy stúpol CPU, disk alebo počet dotazov. ^I-G7O8GI-rc0d1w
- **Čo znamená koľko dotazov DB spracuje?** Udáva sa ako počet dotazov za sekundu (QPS). Samotné číslo nestačí, treba ho porovnať s bežným stavom: náhly skok môže byť nová reklama, chyba v kóde alebo útok. ^I-G7O8GI-wijmo4
- **Čo znamená databáza rastie?** Keď na disku nie je miesto, databáza nemôže zapísať dáta ani log transakcií, preto zlyhajú aj bežné zápisy. Sledovaním rastu sa dá dopredu odhadnúť, kedy sa disk zaplní. ^I-G7O8GI-zwutae
- **Čo znamená každé spojenie zaberá pamäť?** Počet spojení má strop, v MySQL `max_connections`, po ktorom príde chyba *Too many connections*. Aplikácie preto spojenia nezatvárajú, ale požičiavajú si ich zo spoločnej zásoby (connection pool). ^I-G7O8GI-bdeohi
- **Čo znamená databáza použila index?** Index je zoradený ako register v knihe, takže databáza preskočí rovno na hľadané hodnoty. V MySQL to v `EXPLAIN` vidno v stĺpci `key`, naopak `type = ALL` znamená prechod celej tabuľky. ^I-G7O8GI-10wjb4s
- **Čo znamená zadarmo, od výrobcu?** Ide o MySQL Workbench a pgAdmin (PostgreSQL). Hodia sa, keď človek práve rieši jeden problém. Na nepretržité zbieranie metrík a upozornenia slúži skôr Prometheus s Grafanou. ^I-G7O8GI-aedlt5
- **Čo znamená vizualizuje metriky z Promethea?** Ide o Grafanu. Prometheus metriky zbiera a ukladá, Grafana ich číta a kreslí, sama ich nemeria. Preto sa vo firmách nasadzujú spolu. ^I-G7O8GI-3v9y0g
- **Čo znamená komerčný SaaS nástroj?** Ide o Datadog. SaaS znamená, že beží na serveroch výrobcu a platí sa predplatné: odpadá správa, ale metriky odchádzajú mimo firmy. Prometheus s Grafanou si firma prevádzkuje sama. ^I-G7O8GI-2lhz1f
- **Čo znamená hodnota presiahla kritický limit?** Je to stupeň Critical, napríklad voľné miesto na disku pod 10 %. Warning prichádza skôr, keď sa hodnota k hranici len blíži a ešte je čas plánovať. ^I-G7O8GI-1dcz84d
- **Čo znamená email, SMS, Discord, Teams?** Sú to kanály pre alerty. Volia sa podľa závažnosti: varovanie stačí do Teams, kritický výpadok v noci má prísť SMS, lebo chat vtedy nikto nečíta. ^I-G7O8GI-1fl2ti9
- **Čo znamená LRU, LFU, FIFO, TTL?** LRU sa riadi časom posledného použitia, LFU počtom použití, FIFO poradím príchodu a TTL vekom záznamu. Pri tých istých dátach preto môže každá vyhodiť inú položku. ^I-G7O8GI-1kp4ybe
- **Čo znamená Invalidácia je najťažšia časť?** Pri zmene v databáze ostane v cache stará kópia, kým ju niekto nezmaže alebo nevyprší. Príklad: e-shop zníži cenu, ale zákazník ešte minútu vidí pôvodnú. ^I-G7O8GI-vl8us2

## Elektrická bezpečnosť a hardvér PC

- **Čo znamená Elektrická bezpečnosť?** Vysoké napätie držia v zdroji nabité kondenzátory, preto nestačí vytiahnuť kábel. Uzemnenie dá prúdu pri poruche cestu s menším odporom, než má ľudské telo. ^I-KP3YEQ-1uzazx
- **Čo znamená ESD (elektrostatický výboj)?** Vrstvy v čipoch sú také tenké, že ich prerazí aj výboj, ktorý človek necíti. Náramok a dotyk uzemneného kovu vyrovnajú potenciál medzi telom a súčiastkou, takže nie je čo vybiť. ^I-KP3YEQ-184tiw7
- **Čo znamená Severný mostík?** Od južného mostíka sa líši tým, že obsluhuje to, na čo CPU čaká najčastejšie. V dnešných procesoroch je radič pamäte aj hlavné linky PCIe priamo v CPU, takže samostatný čip zanikol. ^I-KP3YEQ-qvgl9p
- **Čo znamená Južný mostík?** Pripojený je cez severný mostík, lebo disky a USB nepotrebujú takú rýchlosť ako RAM. V dnešných doskách túto úlohu plní jediný čip čipovej sady, u Intelu nazvaný PCH. ^I-KP3YEQ-o4dyhp
- **Čo znamená DIP?** Skratka je *Dual Inline Package*, teda dva rady pinov po stranách čipu. Čipy sa osádzali po jednom a zle sa vymieňali, preto sa začali spájkovať na modul, dnes DIMM a SO-DIMM. ^I-KP3YEQ-9b1hj7
- **Čo znamená Chyby pamäte?** Paritný bit dopĺňa počet jednotiek na párny alebo nepárny, takže prezradí, že sa bit zmenil, ale nie ktorý. ECC má kontrolných bitov viac, preto chybný bit nájde a obráti späť. ^I-KP3YEQ-10l19zu
- **Čo znamená HDD?** Hlava musí počkať, kým sa pod ňu otočí správny sektor, preto vyššie otáčky skracujú čakanie. Pri 7200 RPM trvá jedna otáčka asi 8,3 ms, SSD nečaká vôbec. ^I-KP3YEQ-1ofc9pa
- **Čo znamená SSD?** Nemá sa čo otáčať ani posúvať, preto číta z ktoréhokoľvek miesta rovnako rýchlo a znesie pád. M.2 je tvar slotu, NVMe protokol: aj M.2 disk môže bežať len cez pomalšie SATA. ^I-KP3YEQ-1q1toho
- **Čo znamená SSHD?** Disk si sám sleduje, čo sa číta často, napríklad systémové súbory, a drží ich vo flash. Zrýchli sa teda štart, nie kopírovanie veľkého filmu, ktorý ostáva na platniach. ^I-KP3YEQ-j3dw90
- **Čo znamená Optické mechaniky?** Laser číta odraz od priehlbiniek na disku. Čím kratšia vlna, tým menšie priehlbinky a viac dát: CD asi 700 MB, DVD 4,7 GB, Blu-ray s modrofialovým laserom 25 GB na vrstvu. ^I-KP3YEQ-ksz7wq
- **Čo znamená Pásková mechanika?** Páska sa musí pretočiť k hľadanému miestu, preto je na bežnú prácu pomalá. Na zálohy sa hodí, lebo sa zapisujú po poradí a kapacita na páske je lacná. ^I-KP3YEQ-xgkd8c
- **Čo znamená Video porty?** Analógový signál sa pre LCD musí prevádzať späť na číslice, preto býva obraz cez VGA menej ostrý. HDMI oproti DVI prenáša jedným káblom aj zvuk. ^I-KP3YEQ-1wq6r87
- **Čo znamená Adaptér?** DVI a HDMI používajú rovnaký digitálny signál, preto stačí iný tvar konektora. USB a SATA hovoria rôznymi protokolmi, takže prevodník potrebuje vlastný čip. ^I-KP3YEQ-1sd6j1p
- **Čo znamená Vstupné?** Rozhoduje smer dát: vstupné zariadenie ich posiela do počítača. Dotyková obrazovka je vstupná aj výstupná, lebo sníma prst a zároveň zobrazuje. ^I-KP3YEQ-p1xtaz
- **Čo znamená Výstupné?** Výstupné zariadenie mení dáta z počítača na obraz, zvuk alebo predmet. OLED vie čiernu urobiť vypnutím pixela, LCD má podsvietenie stále zapnuté a časť svetla prenikne. ^I-KP3YEQ-187av6k
- **Čo znamená VR?** Pri VR človek okolie nevidí, preto sa headset hodí na hry a simulátory v bezpečnom priestore. AR nechá skutočný svet viditeľný a len doň pridá obraz, napríklad šípku navigácie. ^I-KP3YEQ-13srtbe

## Grafické karty

- **Čo vieš o téme 1.2. Typické parametre grafických kariet?** Parametre treba čítať spolu: rýchly čip s malou VRAM sa pri 4K textúrach spomalí a karta s vysokým TDP potrebuje silnejší zdroj. DLSS a FSR počítajú obraz v nižšom rozlíšení a potom ho zväčšia. ^I-J9BQKE-2zug0k
- **Čo vieš o téme 1.9. Zdroje?** Sú to len odkazy na obrázky v referáte, učiť sa ich netreba. Adresa obrázka z vyhľadávača navyše nestačí ako citácia: chýba autor, názov, pôvodná stránka a dátum. ^I-J9BQKE-2s382o

## História počítačov

- **Čo znamená Relé?** Malý prúd v cievke pritiahne kontakt, ktorý zopne oveľa väčší prúd v oddelenom obvode. Kontakt sa mechanicky hýbe, preto boli reléové počítače pomalšie než elektrónkové. ^I-I3CCTG-1us27w0
- **Čo znamená Elektrónka?** Rozžeravená katóda uvoľňuje elektróny a napätie na mriežke ich tok k anóde púšťa alebo zastaví. Spína bez pohyblivých častí, ale hreje, je veľká a vlákno sa prepáli. ^I-I3CCTG-7hpudg
- **Čo znamená Tranzistor?** Malý prúd do strednej vrstvy (bázy) riadi veľký prúd medzi kolektorom a emitorom. Oproti elektrónke nič nežeraví, preto je menší, úspornejší a vydrží dlhšie. ^I-I3CCTG-lkixp8
- **Čo znamená Integrovaný obvod?** Všetky prvky aj spoje vzniknú naraz na jednom kúsku kremíka, takže odpadne ručné spájkovanie. Kratšie spoje znamenajú rýchlejší signál, nižšiu spotrebu a menej porúch. ^I-I3CCTG-pifote

## Nebezpečenstvo v kybernetickom priestore

- **Čo znamená Unesené osoby?** V kurze nejde o únos tela, ale o ukradnuté účty: obeť sa v kaviarni pripojí na falošnú Wi-Fi útočníka a ten zachytí jej prihlásenie. *Hijacked* tu znamená prevzaté cudzou osobou. ^I-90O8OS-yjtybr
- **Čo znamená Vykúpené spoločnosti?** Ransomware zašifruje firemné súbory a útočník pýta výkupné za kľúč. Zaplatenie obnovu nezaručí, preto pomáhajú zálohy uložené mimo siete, ktoré malvér nezašifruje. ^I-90O8OS-y6s01j
- **Čo znamená Cielené národy?** Štátom podporovaný útočník nechce peniaze, ale škodu alebo informácie. Stuxnet napadol riadenie odstrediviek na obohacovanie uránu v Iráne, kým ransomware mieri na toho, kto zaplatí. ^I-90O8OS-1oygslk
- **Čo znamená PII, PHI a PSI?** PII sú údaje, ktoré určia osobu (meno, rodné číslo), PHI zdravotné záznamy a PSI prihlasovacie údaje. Kartu možno zablokovať, dátum narodenia ani diagnózu zmeniť nejde, preto sa zneužívajú roky. ^I-90O8OS-bpr17c
- **Čo znamená Stratená konkurenčná výhoda?** Konkurent s ukradnutým návrhom ušetrí roky vývoja a výrobok predá lacnejšie. Od úniku osobných údajov sa to líši tým, že škodu znáša firma, nie jej zákazníci. ^I-90O8OS-19d718m
- **Čo znamená Politika a národná bezpečnosť?** Riadiace systémy priehrad a sietí ovládajú skutočné stroje, takže útok má následky aj mimo počítačov. Stuxnet menil otáčky odstrediviek, až sa ničili, a obsluhe ukazoval normálne hodnoty. ^I-90O8OS-1qxsk1v

## Packet Tracer – Physical View

- **Čo znamená Časť 2?** Fyzický pohľad dostáva najviac času, lebo žiaci v ňom sami osádzajú rack, napájanie a káble podľa pracovného listu. Učiteľ ten istý krok ukazuje na projektore. ^I-1WL69YD-j9s706
- **Čo znamená Časť 3?** Overuje sa príkazom `ping`: odpoveď ukáže, že sedia káble, napájanie aj IP adresy naraz. Keď neodpovie, hľadá sa chyba od fyzickej vrstvy nahor. ^I-1WL69YD-jjrsp5
- **Čo znamená Spoločné zhrnutie?** Je to záver hodiny po teste siete: zopakuje sa postup rack → napájanie → káble → IP adresy → ping. Poradie má dôvod, lebo každý krok potrebuje ten predošlý. ^I-1WL69YD-4fimjc
- **Čo znamená Physical View?** Logický pohľad ukazuje, čo je s čím spojené, fyzický ukazuje, kde zariadenie naozaj stojí: mesto, budova, serverovňa, rack. Preto sa v ňom rieši aj napájanie a dĺžka káblov. ^I-1WL69YD-pk4lc
- **Čo znamená Serverovňa?** Rack je stojan štandardnej šírky 19 palcov, do ktorého sa zariadenia upevňujú nad seba. V serverovni je najprv prázdny, switch, router a PDU doň treba presunúť. ^I-1WL69YD-ynd90z
- **Čo znamená tlačidlo Back vpravo hore?** Fyzický pohľad je vnorený: mesto → budova → serverovňa → rack. Dvojklik ide o úroveň nižšie, Back o jednu vyššie, takže z racku do mesta treba kliknúť viackrát. ^I-1WL69YD-1b2o8r3
- **Čo znamená New City?** Mesto je v hierarchii najvyššie, budovy vznikajú až v ňom. Druhé mesto sa hodí na simuláciu pobočiek spojených cez WAN, na dnešnú úlohu stačí jedno. ^I-1WL69YD-yphegb
- **Čo znamená New Building?** Budova patrí do mesta a obsahuje serverovne. Zariadenia v dvoch budovách potrebujú dlhšie spoje a medený Ethernet má limit 100 m, preto sa medzi budovami používa optika. ^I-1WL69YD-1go0mc
- **Čo znamená New Closet?** *Wiring closet* je miestnosť, kde sa zbiehajú káble z poschodia a stoja switche. Je pod budovou a nad rackom: rack sa vkladá do nej, nie priamo do budovy. ^I-1WL69YD-19921ok
- **Čo znamená New Rack ★?** Hviezdička ho označuje ako krok, ktorý dnes treba: bez racku sa switch, router ani PDU nemajú kam osadiť. Pridáva sa v serverovni, preto do nej treba najprv vojsť. ^I-1WL69YD-17ixs9k
- **Čo znamená Move Object?** Mení len fyzické miesto zariadenia, konfigurácia a IP adresy ostávajú rovnaké. Na logickú schému siete to vplyv nemá. ^I-1WL69YD-1objt6q
- **Čo znamená Klikni do prázdnej plochy?** Prvé kliknutie na *Add Rack* nástroj len vyberie, druhé určí miesto, kam rack príde. Ak sa nič nestalo, zrejme nebol vybraný nástroj alebo nie si v serverovni. ^I-1WL69YD-12lo08
- **Čo znamená Vojdeš do serverovne?** Vchádza sa dvojklikom na *Main Wiring Closet* v budove Corporate Office. Serverovňa je zobrazená zvnútra, preto vidno rack so zariadeniami a nie pôdorys budovy. ^I-1WL69YD-1cyl7bd
- **Čo znamená PDU?** Skratka znamená *Power Distribution Unit*, rozvod prúdu pre zariadenia v racku. Dáta cez ňu nejdú, no bez nej ostane switch aj router vypnutý a sieť nefunguje. ^I-1WL69YD-i4yd95
- **Čo znamená napájacia lišta v racku?** Jeden prívod rozdelí na viac zásuviek pre celý rack. Od UPS sa líši tým, že nemá batériu: keď vypadne prúd, zhasne všetko, čo je v nej zapojené. ^I-1WL69YD-wclefd
- **Čo znamená V racku nájdi PDU?** Od nej vedie napájací kábel do portu PWR na switchi a potom na routeri, ku každému zvlášť. Kto PDU vynechá, má zariadenia bez prúdu a `ping` zlyhá aj pri správnych IP. ^I-1WL69YD-10jr0e3
- **Čo znamená LEDky sa rozsvietia nazeleno?** Zelená tu hovorí o napájaní, nie o sieti. Či funguje spojenie, ukáže až farba kábla: zelená je v poriadku, oranžová čaká na port a červená znamená chybu. ^I-1WL69YD-7ce88r
- **Čo znamená Copper Straight-Through?** Oba konce majú rovnaké poradie vodičov, lebo rôzne zariadenia (PC a switch) vysielajú na iných pinoch. Farba typ kábla neurčuje: v Packet Traceri je priamy kábel plná čierna čiara. ^I-1WL69YD-wyw5n7
- **Čo znamená Copper Crossover?** Rovnaké zariadenia vysielajú na tých istých pinoch, preto kábel kríži vysielací pár s prijímacím. Farba typ neurčuje, v Packet Traceri je krížený kábel prerušovaná čierna čiara. ^I-1WL69YD-1b510dh
- **Čo znamená Serial?** Sériová linka spája routery na diaľku (WAN), nie počítače v miestnosti. Jeden koniec je DCE a udáva takt príkazom `clock rate`, druhý (DTE) sa mu prispôsobí. ^I-1WL69YD-1wrf33q
- **Čo znamená Router → Router?** Na tomto spojení sa používa sériový kábel, lebo prenajaté linky WAN od poskytovateľa boli sériové. Dnes býva prípojka k ISP väčšinou ethernetová alebo optická. ^I-1WL69YD-1mlyp3a
- **Čo znamená Console?** Vedie zo sériového (COM) alebo USB portu PC do portu Console a funguje aj na zariadení bez IP adresy. V Packet Traceri aj na starších kábloch Cisco je svetlomodrý. ^I-1WL69YD-fglp23
- **Čo znamená Všetky káble zelené?** Hviezda preto, že každé PC má vlastný kábel do switchu v strede. Pri prerušení jedného kábla vypadne jedno PC, pri poruche switchu všetky. ^I-1WL69YD-1clxe6
- **Čo znamená Router má IP 192.168.1.1?** PC posiela na bránu všetko, čo nie je v jeho sieti 192.168.1.0. Preto musí byť brána v rovnakej sieti ako PC, inak by sa k nej nedostalo. ^I-1WL69YD-126q2lv
- **Čo znamená Reply from 192.168.1.11?** Windows aj PC v Packet Traceri posielajú štyri požiadavky, preto štyri odpovede. Prvá môže zlyhať, kým ARP zisťuje MAC adresu, a sieť je pritom v poriadku. ^I-1WL69YD-1w1wcq8

## Pamäť, adaptérové karty a rozširujúce sloty

- **Čo znamená DIP (Dual Inline Package)?** Čipy sa vkladali po jednom, pri vyberaní sa ohýbali piny a rozšírenie pamäte bolo zdĺhavé. Preto sa začali spájkovať na modul, ktorý sa zasunie do slotu naraz. ^I-XHKMWC-1e7b5m9
- **Čo znamená PCI (Peripheral Component Interconnect)?** PCI je paralelná zbernica, o ktorú sa všetky karty delia, preto ju už nešlo ďalej zrýchľovať. PCIe dáva každej karte vlastné sériové linky. ^I-XHKMWC-19nfqza
- **Čo znamená PCIe (PCI Express)?** Každá linka má samostatný pár na vysielanie a na príjem, takže priepustnosť rastie s ich počtom. Grafika používa x16, sieťovej karte stačí x1 a NVMe disku x4. ^I-XHKMWC-15mvt1e
- **Čo znamená Spätná kompatibilita?** Karta a slot sa pri štarte dohodnú na najvyššej verzii, ktorú poznajú obe strany, preto rozhoduje tá nižšia. Slot aj zárez sú rovnaké, takže karta sa zasunie obomi smermi. ^I-XHKMWC-8p85yc
- **Čo znamená Napájanie?** Karta s vyššou spotrebou než 75 W preto potrebuje kábel priamo zo zdroja: 6-pinový konektor pridá 75 W, 8-pinový 150 W. Bez neho výkonná grafika nenabehne. ^I-XHKMWC-13d7vkr
- **Aký je rozdiel medzi ROM a RAM?** Počítač po zapnutí potrebuje prvé inštrukcie skôr, než sa dá čítať disk, a RAM je vtedy prázdna. Preto je firmvér v pamäti, ktorá obsah drží aj bez prúdu. ^I-XHKMWC-b4z91z
- **Prečo pridanie RAM zrýchli počítač a čo obmedzuje jej množstvo?** Keď RAM nestačí, systém odkladá časť dát do stránkovacieho súboru na disku, ktorý je mnohonásobne pomalší. Ak však RAM stačila už predtým, ďalšia nič nezrýchli. ^I-XHKMWC-1wqk7u
- **Čo je dvojkanálová pamäť a aké má podmienky?** Dva kanály majú dve 64-bitové cesty, spolu 128 bitov, teda teoreticky dvojnásobnú priepustnosť. Preto je 2 × 8 GB zvyčajne rýchlejšie než jeden modul 16 GB. ^I-XHKMWC-1qwdod8
- **Čím sa líši paritná pamäť od ECC?** Jeden paritný bit prezradí len to, že počet jednotiek nesedí, nie ktorý bit je zlý, a dve chyby naraz si nevšimne. ECC má viac kontrolných bitov, z ktorých polohu chyby vypočíta. ^I-XHKMWC-rkdj6
- **Na čo slúži SRAM?** SRAM drží bit v preklápacom obvode (typicky 6 tranzistorov), preto sa neobnovuje. DRAM má jeden tranzistor a kondenzátor, ktorý sa vybíja, zato je hustejšia a lacnejšia, takže tvorí hlavnú pamäť. ^I-XHKMWC-169txve
- **Vymenuj aspoň päť adaptérových kariet.** Karta pridá funkciu, ktorú doska nemá, alebo nahradí pokazený port. Sieť a zvuk už bývajú integrované na doske, preto sa samostatne kupuje najčastejšie grafika. ^I-XHKMWC-6br0mh
- **Aký výkon dodá slot PCIe grafickej karte?** Karta tak má spolu 150 W pri 6-pinovom konektore. Výkonnejšie grafiky používajú 8-pinový konektor s 150 W alebo novší 16-pinový, ktorý dodá až 600 W. ^I-XHKMWC-aghai
- **Môžem dať kartu PCIe 3 do slotu PCIe 4?** Karta pre PCIe 3 pobeží v novom slote plnou svojou rýchlosťou, nič nestratí. Spomalenie nastane pri opačnom spojení: karta PCIe 4 v slote PCIe 3 má polovičnú priepustnosť. ^I-XHKMWC-cjkm7b

## Pamäte

- **Čo vieš o téme 1.4 Použité zdroje?** Je to zoznam odkazov z referátu, učiť sa ho netreba. K produktu z e-shopu patrí do citácie názov, stránka a dátum prezretia, lebo ponuka sa mení alebo zmizne. ^I-18LHXS-102msl1

## Pevné disky

- **Čo znamená Platne?** Bit je smer zmagnetovania malého miesta na povrchu, preto údaje ostanú aj po vypnutí prúdu. Podklad musí byť nemagnetický a dokonale rovný, lebo hlava letí tesne nad ním. ^I-1YRE341-6cukvi
- **Čo znamená Vreteno?** Presnejšie je vreteno os, na ktorej sú platne upevnené, a otáča ju motor. Všetky platne sa točia naraz, najčastejšie 5400 alebo 7200 otáčok za minútu. ^I-1YRE341-pq8pqx
- **Čo znamená Čítacie a zapisovacie hlavy?** Nad platňou ich drží tenká vrstva vzduchu, ktorú strháva rotácia. Pri náraze sa hlava môže platne dotknúť a poškrabať ju (*head crash*), preto HDD za chodu nemá spadnúť. ^I-1YRE341-7eehzb
- **Čo znamená Rameno aktuátora?** Rameno sa vychyľuje medzi okrajom a stredom, platňa sa točí pod ním, takže hlava dosiahne každé miesto. Presun na inú stopu trvá milisekundy a spomaľuje náhodné čítanie. ^I-1YRE341-1sdqo04
- **Čo znamená Aktuátor?** Rameno je časť, ktorá sa hýbe, aktuátor je pohon, ktorý ju hýbe. Je to cievka v poli silného magnetu: prúd v nej vytvorí silu a jeho smer určí, kam sa rameno otočí. ^I-1YRE341-1t3yczd
- **Čo znamená Radič?** Prekladá požiadavku počítača na konkrétnu stopu a sektor, riadi motor aj hlavy a chybné sektory nahrádza rezervnými. Dáta samotné sú na platniach, nie na doske. ^I-1YRE341-npiorv
- **Čo znamená Rozhranie?** IDE (PATA) je paralelné so širokým káblom a dvoma diskami na ňom, SATA je sériové, tenké a má jeden disk na kábel. Brzdou HDD pritom býva mechanika, nie SATA. ^I-1YRE341-1xfdmlq

## Pokročilý počítačový hardvér

- **Čo znamená Heslá?** Kto má heslo správcu, môže zmeniť aj poradie bootovania a spustiť cudzí systém z USB. Heslo používateľa dovolí len to, čo mu správca určil, preto sa správcovské nastavuje prvé. ^I-1F78WV6-5vi8l9
- **Čo znamená Šifrovanie disku?** Heslo do Windows disk nechráni, lebo stačí vložiť ho do iného počítača. Zašifrované dáta sa bez kľúča nedajú prečítať ani tam, napríklad po krádeži notebooku. ^I-1F78WV6-1mi4jt8
- **Čo znamená LoJack?** Keby bol program len na disku, zlodej by ho odstránil preinštalovaním systému. Modul v BIOSe agenta znova nainštaluje, takže notebook ďalej hlási polohu. ^I-1F78WV6-15ndo9s
- **Čo znamená TPM (Trusted Platform Module)?** Kľúče sú v samostatnom čipe, nie na disku vedľa zašifrovaných dát. Preto disk s BitLockerom vložený do iného počítača nejde odomknúť bez obnovovacieho kľúča. ^I-1F78WV6-bbdvs8
- **Čo znamená Secure Boot?** Firmvér UEFI overí digitálny podpis zavádzača skôr, než ho spustí, a zmenený či nepodpísaný odmietne. Tak zastaví malvér, ktorý by naštartoval ešte pred antivírusom. ^I-1F78WV6-1v0nafh
- **Čo znamená Prepäťová ochrana?** Súčiastka vnútri začne pri vysokom napätí viesť a prúd zvedie mimo počítača, čím sa opotrebúva. Preto má životnosť v jouloch. Pri výpadku prúdu nepomôže, na to je UPS. ^I-1F78WV6-39fk0o
- **Čo znamená UPS (Uninterruptible Power Supply)?** Pri online UPS ide napájanie stále cez batériu a menič, takže pri výpadku nie je žiadne prepnutie. SPS sa na batériu musí najprv prepnúť, čo môže zlyhať. ^I-1F78WV6-1plnic1
- **Čo znamená SPS (Standby Power Supply)?** Batéria sa zapojí až po poklese napätia, takže vznikne krátka medzera v milisekundách. Je lacnejšia než UPS s trvalým napájaním cez batériu, ale prepnutie môže zlyhať. ^I-1F78WV6-1i51c5w
- **Čo znamená Hyper-Threading (Intel)?** Jedno jadro má dva komplety registrov, ale len jedny výpočtové jednotky, preto vlákna využijú miesta, kde by jadro čakalo. Výkon nie je dvojnásobný ako pri dvoch skutočných jadrách. ^I-1F78WV6-euwapm
- **Čo znamená HyperTransport (AMD)?** Názov sa pletie s Hyper-Threadingom, ale ten sa týka vlákien vo vnútri CPU. HyperTransport je linka von z procesora a u AMD nahradil spoločnú zbernicu FSB. ^I-1F78WV6-1hwjb4g
- **Čo znamená Pretaktovanie (overclocking)?** Vyššia frekvencia býva spojená s vyšším napätím a spotreba rastie s jeho druhou mocninou, preto teplo pribúda rýchlejšie než výkon. Bez lepšieho chladenia systém padá. ^I-1F78WV6-qmzri6
- **Čo znamená Obmedzovanie výkonu (throttling)?** Menej taktov za sekundu znamená menej tepla aj spotreby. Je to opak pretaktovania a často sa spustí sám ako ochrana pri prehriatí, preto notebook pri dlhej hre spomalí. ^I-1F78WV6-mqsicv
- **Čo znamená Virtualizácia CPU?** Hypervízor prideľuje virtuálnym počítačom čas skutočných jadier, takže výkon sa delí, nepribúda. V BIOSe ju treba hľadať ako `Intel VT-x` alebo `AMD-V`, bez nej 64-bitový hosť často nenabehne. ^I-1F78WV6-9alciq
- **Čo znamená Pasívne chladenie?** Kovové rebrá zväčšia plochu, z ktorej teplo prejde do vzduchu, a teplý vzduch stúpa sám. Je tiché a nemá sa čo pokaziť, ale na výkonný procesor nestačí. ^I-1F78WV6-1149wd5
- **Čo znamená Aktívne chladenie?** Ventilátor stále vymieňa ohriaty vzduch pri rebrách za chladný, preto odvedie viac tepla než samotný chladič. Cenou je hluk, prach a súčiastka, ktorá sa opotrebuje. ^I-1F78WV6-f7tn6d
- **Čo znamená Staršie porty?** Každé zariadenie malo vlastný tvar konektora a PS/2 sa nesmelo zapájať za chodu. USB dáva jeden konektor pre všetko, napája zariadenie a dá sa pripojiť bez vypnutia PC. ^I-1F78WV6-544dbx
- **Čo znamená Video porty?** VGA prenáša len obraz, HDMI a DisplayPort aj zvuk. HDMI vzniklo pre televízory, DisplayPort pre počítače a vie jedným portom obslúžiť viac monitorov zreťazených za sebou. ^I-1F78WV6-1wq6r87
- **Čo znamená USB?** Malé b sú bity: 480 Mbps je teoreticky 60 MB/s, lebo 8 bitov tvorí bajt. Zariadenia sú spätne kompatibilné, ale celé spojenie beží rýchlosťou najpomalšieho článku. ^I-1F78WV6-tso9lc
- **Čo znamená SATA?** Tých 7 pinov je len pre dáta, prúd ide zvlášť cez 15-pinový konektor zo zdroja. Kábel je tenký, lebo prenos je sériový, na rozdiel od širokého kábla IDE. ^I-1F78WV6-t773v9
- **Čo znamená Krútená dvojlinka?** Vodiče páru nesú opačný signál a rušenie zasiahne oba rovnako, takže sa v prijímači odčíta. Rôzne páry majú inú hustotu skrútenia, aby sa neovplyvňovali navzájom. ^I-1F78WV6-1tztuj
- **Čo znamená Koaxiálny kábel?** Signál ide stredom a tienenie okolo neho zároveň slúži ako druhý vodič, preto rušenie dnu ťažko prenikne. Používa sa na káblovú televíziu a internet, v LAN ho nahradila krútená dvojlinka. ^I-1F78WV6-1w8boe3
- **Čo znamená SCSI?** Pri reťazení má každé zariadenie vlastné číslo (SCSI ID) a na koncoch musí byť terminátor, aby sa signál neodrážal. IDE zvládne na kábli len dve zariadenia, master a slave. ^I-1F78WV6-u00fmo
- **Čo znamená Veľkosť?** Meria sa uhlopriečka, nie šírka: 24″ je asi 61 cm (1 palec = 2,54 cm). Pri rovnakom rozlíšení má väčší monitor väčšie pixely, takže obraz je menej jemný. ^I-1F78WV6-19holtd
- **Čo znamená Rozlíšenie?** 1920 × 1080 dáva asi 2,07 milióna pixelov, 4K (3840 × 2160) štvornásobok. Viac pixelov znamená jemnejší obraz, ale aj viac práce pre grafickú kartu. ^I-1F78WV6-2iup40
- **Čo znamená Natívne rozlíšenie?** LCD má pevný počet fyzických pixelov a natívne rozlíšenie im zodpovedá jedna k jednej. Pri inom sa hodnoty dopočítavajú medzi pixelmi a písmo je rozmazané. ^I-1F78WV6-y3b71j
- **Čo znamená Natívny režim?** Natívne rozlíšenie je vlastnosť monitora, natívny režim je stav, keď ho karta naozaj posiela. Nastavíš ho vo Windows voľbou označenou *Odporúčané*. ^I-1F78WV6-1wn6xkw
- **Čo znamená Pripojenie?** Vyššie rozlíšenie aj viac obrázkov za sekundu znamenajú viac dát, preto rozhoduje priepustnosť portu. Monitor so 144 Hz pripojený starým káblom môže bežať len na 60 Hz. ^I-1F78WV6-13gvp3h
- **Čo znamená Viac monitorov?** Rozšírenie dá každému monitoru vlastný obsah, zrkadlenie ukáže na oboch to isté, napríklad pri projektore. Grafická karta musí mať dosť výstupov, vo Windows sa režim prepína cez `Win + P`. ^I-1F78WV6-1tqjc3c
- **Čo znamená Batérie?** Na skládke by kovy unikli do pôdy a vody a lítiová batéria sa pri poškodení môže vznietiť. Ortuť sa týka najmä starších typov, v nových je v EÚ takmer zakázaná. ^I-1F78WV6-1ftupi4
- **Čo znamená Monitory?** Obrazovka CRT funguje ako kondenzátor a náboj v nej ostáva, preto ju nemá otvárať laik. Olovo v skle tienilo röntgenové žiarenie, na skládke by však znečistilo pôdu. ^I-1F78WV6-1wj5rtz
- **Čo znamená Tonery a kazety?** Toner je veľmi jemný prášok, ktorý sa pri rozsypaní vdychuje a bežný vysávač ho rozvíri. Prázdnu kazetu často berie späť výrobca alebo predajňa. ^I-1F78WV6-138d4ca
- **Čo znamená Chemické rozpúšťadlá a aerosóly?** Rozpúšťadlo v kanalizácii znečistí vodu, čistička ho neodstráni, a jeho pary sú horľavé. Nádobka aerosólu je pod tlakom, preto môže pri zahriatí vybuchnúť, aj keď je takmer prázdna. ^I-1F78WV6-1pmlkbf
- **Čo znamená Mobilné telefóny a tablety?** Ťažké kovy ako olovo by sa zo skládky dostali do vody, pričom recyklácia vráti zlato, meď či kobalt. Pred odovzdaním zariadenie vymaž a odhlás z účtu. ^I-1F78WV6-15xfzau

## Základná doska

- **Čo vieš o téme 1.2 Výrobcovia základných dosiek?** Výrobca dosky nevyrába procesor ani čipovú sadu, tie dodáva Intel alebo AMD. Preto majú dosky rôznych značiek rovnakú čipovú sadu, napríklad B550, a líšia sa napájaním, portmi a BIOSom. ^I-1ID0DW7-1wvxoat
- **Čo vieš o téme 1.4 Popis komponentov na základnej doske?** Väčšina pravidiel kompatibility vychádza odtiaľto: pätica určí, ktorý procesor sadne, sloty typ RAM (DDR4 nejde do DDR5) a čipová sada počet portov a liniek PCIe. ^I-1ID0DW7-q47dmj
- **Čo vieš o téme 1.6 Zdroje?** Je to zoznam zdrojov z referátu, učiť sa ho netreba. Vidno na ňom rozdiel: záznam z Wikipédie má názov, rok, dátum citovania a adresu, holý odkaz na obrázok nič z toho nemá. ^I-1ID0DW7-16i318p

## Zostavenie PC

- **Čo znamená Typ?** Typ obmedzuje, čo sa dnu zmestí: malá skriňa neprijme dosku ATX ani dlhú grafickú kartu. HTPC je nízka a tichá, určená k televízoru. ^I-1B1BJOY-1ua1geb
- **Čo znamená Veľkosť?** Každý komponent hreje a v stiesnenej skrini teplý vzduch nemá kadiaľ odísť, takže procesor aj grafika sa spomalia. Treba overiť aj výšku chladiča a dĺžku grafiky. ^I-1B1BJOY-19holtd
- **Čo znamená Vzhľad a LED?** Kontrolky pomáhajú pri hľadaní chyby bez monitora: svieti napájanie, ale disk nebliká, takže systém sa asi nenačítava. Dekoratívne RGB svetlá takú úlohu nemajú. ^I-1B1BJOY-1pi3vtz
- **Čo znamená Vetracie otvory?** Bez otvorov by ventilátor len miešal teplý vzduch vnútri. Preto sa nesmú zakryť stenou ani kobercom a treba z nich čistiť prach. ^I-1B1BJOY-keqmiw
- **Čo znamená Ventilátory?** Zvyčajne nasávajú vpredu a dolu a vyfukujú vzadu a hore, lebo teplý vzduch stúpa. Smer ukazuje šípka na ráme ventilátora. ^I-1B1BJOY-1yfeu57
- **Čo znamená 32-bit vs. 64-bit?** Rozdiel nie je v počte inštrukcií za takt, ale v šírke registrov: 64-bitový CPU naraz spracuje väčšie čísla. Hlavne adresuje oveľa viac pamäte, 32 bitov dá len 2³² bajtov = 4 GB. ^I-1B1BJOY-32u0u6
- **Čo znamená SD?** Rozsah závisí od typu: SD do 2 GB, SDHC do 32 GB, SDXC do 2 TB, novšie SDUC až do 128 TB. Stará čítačka preto väčšiu kartu neprečíta, hoci sa do nej zmestí. ^I-1B1BJOY-uwsv0l
- **Čo znamená microSD?** Elektricky je to tá istá technológia ako SD, preto stačí plastový adaptér bez čipu a karta ide do čítačky SD. Naopak to nejde, SD je väčšia. ^I-1B1BJOY-19k2629
- **Čo znamená miniSD?** Vznikla, keď bola bežná SD pre telefóny priveľká, a stratila zmysel po príchode ešte menšej microSD. S adaptérom sa dá použiť v slote pre SD. ^I-1B1BJOY-15me0e2
- **Čo znamená CompactFlash?** Má vlastný radič a rozhranie odvodené od IDE, preto sa počítaču javí ako malý disk. Je väčšia a odolnejšia než SD, používali ju najmä profesionálne fotoaparáty. ^I-1B1BJOY-1rxm2vb
- **Čo znamená Memory Stick?** Proprietárny znamená, že ho určuje jedna firma, preto fungoval hlavne v zariadeniach Sony, ako fotoaparáty Cyber-shot a konzola PSP. Otvorenejší formát SD nakoniec prevládol. ^I-1B1BJOY-u8rykh
- **Čo znamená xD?** Formát vytvorili Olympus a Fujifilm pre svoje fotoaparáty. Iní výrobcovia ho neprevzali a karty boli drahšie a menšie než SD, preto zanikol. ^I-1B1BJOY-ytk3fi
- **Čo znamená tlačidlo napájania?** Krátke stlačenie len pošle signál systému, ktorý sa riadne ukončí. Dlhé podržanie vypne zdroj bez účasti systému, preto pomôže pri zamrznutí, ale neuložené dáta sa stratia. ^I-1B1BJOY-kaxa5
- **Čo znamená tlačidlo Reset?** Zdroj ostáva zapnutý, ale procesor začne od začiatku a obsah RAM sa stratí. Od reštartu v systéme sa líši tým, že programy sa nestihnú zavrieť, preto je len na zamrznutie. ^I-1B1BJOY-1o7bqxr
- **Čo znamená kontrolku napájania?** V spánku je napájaná hlavne RAM, preto kontrolka nezhasne úplne. LED má kladný a záporný pól: keď nesvieti a PC beží, konektor na doske je zrejme otočený. ^I-1B1BJOY-1hq2oaa
- **Čo znamená LED aktivity disku?** Keď počítač neodpovedá a kontrolka bliká, ešte číta alebo zapisuje a oplatí sa počkať. Ak nebliká dlho vôbec, systém asi zamrzol. ^I-1B1BJOY-1u1jtgg
- **Čo znamená systémový reproduktor?** Pípa pri teste POST, keď ešte nemusí ísť obraz, takže chybu oznámi aj bez monitora. Počet a dĺžka pípnutí označujú súčiastku, význam sa líši podľa výrobcu BIOSu. ^I-1B1BJOY-8p9mtg
- **Čo znamená zvukové porty?** Predný panel má vlastný kábel do konektora na doske (`HD_AUDIO`). Ak predné slúchadlá nehrajú a zadný port áno, tento kábel zrejme nie je zapojený. ^I-1B1BJOY-mqvmok
