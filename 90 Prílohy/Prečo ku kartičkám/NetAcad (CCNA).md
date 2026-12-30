---
tags: [kartičky]
---
# Prečo – NetAcad (CCNA)

Vysvetlenia, ktoré ukáže [krabica](/karticky) po odpovedi. Každý riadok patrí jednej kartičke podľa `^id` na konci. Text uprav, ako chceš, `^id` nechaj. Keď v poznámke zmeníš otázku alebo pojem, kartička dostane nové id a zostavenie webu vypíše, ktorej vysvetlenie chýba.

## M01 – Basic Device Configuration

- **Čo znamená POST z ROM?** Program je v ROM, lebo musí bežať skôr, než sa z flash načíta IOS. Po teste sa spustí boot loader, inicializuje CPU a flash a až potom nahrá IOS. ^C-8GEC9W-1grjkfg
- **Čo znamená IPv6 default gateway netreba?** Router posiela RA na `FF02::1` a ako bránu ponúkne svoju link-local adresu, takže switch sa ju naučí sám. V IPv4 taká správa nie je, preto treba zadať `ip default-gateway`. ^C-8GEC9W-1tnnekz
- **Čo znamená Full duplex?** Mikrosegmentácia znamená, že na porte switchu je jediné zariadenie, takže nemá s kým kolidovať. Ak je jedna strana full a druhá half, vznikajú neskoré kolízie a linka je pomalá. ^C-8GEC9W-1rw3crb
- **Čo znamená show ipv6 interface g0/0/0?** Skupina `FF02::1` patrí všetkým uzlom. `FF02::1:FF` s poslednými 24 bitmi adresy je solicited-node skupina, cez ktorú sa zisťuje MAC, lebo IPv6 nemá broadcast ani ARP. ^C-8GEC9W-13qyq86

## M02 – Switching Concepts

- **Čo znamená Ingress?** Switch rozhoduje podľa vstupného portu a cieľovej MAC. Rámec nikdy nepošle späť von portom, ktorým prišiel, lebo odosielateľ a susedia na ňom ho už majú. ^C-13YVHNW-1t2r6tl
- **Čo znamená Learn?** Učí sa zo zdrojovej adresy, lebo tá dokazuje, že zariadenie je za týmto portom. Cieľová to nedokazuje. Po 5 minútach ticha sa záznam zmaže, aby tabuľka nedržala odpojené zariadenia. ^C-13YVHNW-aiin4k
- **Čo znamená Forward?** Pri neznámom cieli switch nevie správny port, preto pošle rámec všade a nesprávni príjemcovia ho zahodia. Cieľ sa pri odpovedi prezradí svojou zdrojovou MAC a nabudúce sa už nefloodí. ^C-13YVHNW-1l4r82n
- **Čo znamená Fragment-free?** 64 bajtov je najmenší platný rámec Ethernetu a väčšina kolízií nastane práve v ňom, takže kratší kus je odpad. Kontrolný súčet FCS je až na konci, ten overí len store-and-forward. ^C-13YVHNW-omyx9v
- **Čo znamená Kolízna doména?** Kolízia nastane, keď dvaja vysielajú naraz po spoločnom médiu. Pri full duplexe má každý smer vlastný pár vodičov, preto sa nemá čo zraziť a CSMA/CD sa vypína. ^C-13YVHNW-1w0ouaw
- **Čo znamená Broadcastová doména?** Switch broadcast rozošle všetkými portmi, router ho medzi sieťami neprepošle. Rozdeliť ju na switchi vedia VLAN: každá je vlastná broadcastová doména a medzi nimi musí smerovať L3. ^C-13YVHNW-1y5ogqf

## M03 – VLANs

- **Čo znamená Default?** Switch vďaka nej funguje hneď po vybalení, lebo všetky porty sú v jednej sieti. Práve preto sa z bezpečnostných dôvodov používatelia aj správa presúvajú do iných VLAN. ^C-1NZO34K-13tusrz
- **Čo znamená Data / user?** Oddelenie podľa oddelení, napríklad VLAN 10 učitelia a VLAN 20 študenti, zmenší broadcasty a bráni priamemu prístupu medzi nimi. Port sa zaradí cez `switchport access vlan 10`. ^C-1NZO34K-2aegry
- **Čo znamená Native?** Vznikla kvôli zariadeniam, ktoré tagy nepoznajú. Číslo musí byť na oboch koncoch trunku rovnaké, inak rámce prejdú do inej VLAN. Nepoužívaná VLAN bráni útoku dvojitým tagovaním. ^C-1NZO34K-a5xwel
- **Čo znamená Management?** Na SVI tejto VLAN sa nastaví IP adresa switchu. Keď je oddelená od používateľov, na prihlasovanie do switchu sa bežné PC vôbec nedostane, ak to router alebo ACL nedovolí. ^C-1NZO34K-ngt5eh
- **Čo znamená Voice?** Oneskorený paket hovoru je už nepoužiteľný, kým stiahnutie súboru počká. Port k telefónu nesie dve VLAN: hlas tagovaný (`switchport voice vlan`) a dáta z PC za telefónom bez tagu. ^C-1NZO34K-vwprtg
- **Čo znamená Trunk?** Rámce rozlišuje 4-bajtový tag 802.1Q s číslom VLAN, takže na 10 VLAN netreba 10 káblov. Access port naopak patrí jednej VLAN a tag koncovému zariadeniu neposiela. ^C-1NZO34K-p8j69k
- **Čo znamená Normal?** Súbor `vlan.dat` je oddelený od konfigurácie, preto VLAN prežijú aj `erase startup-config`. Pri úplnom vymazaní switchu treba zadať aj `delete flash:vlan.dat`. ^C-1NZO34K-nnjosx
- **Čo znamená Extended?** Tag 802.1Q má na číslo VLAN 12 bitov, teda 4096 hodnôt, a 0 a 4095 sú vyhradené, preto je maximum 4094. Kým sa running-config neuloží, po reštarte tieto VLAN zmiznú. ^C-1NZO34K-1i683hr

## M04 – Inter-VLAN Routing

- **Čo vieš o téme Router-on-a-stick?** Smerovač a switch spája jeden trunk, preto rámce VLAN rozlišuje značka 802.1Q a každé subrozhranie patrí jednej značke (`encapsulation dot1Q 10`). Windows posiela s TTL 128 a smerovač ho zníži o 1. ^C-11FIMQJ-s30wvy

## M05 – STP Concepts

- **Čo znamená Voľba root bridge?** BID tvorí priorita (predvolene 32768 plus číslo VLAN) a MAC adresa. Pri rovnakej priorite rozhodne nižšia MAC, čo býva starší switch, preto sa priorita želaného rootu nastavuje ručne. ^C-U9C2SG-19k933d
- **Čo znamená Voľba root portov (RP)?** Cena je súčet cien liniek až k rootu, takže dva gigabitové skoky (4 + 4) sú lacnejšie ako jeden 100 Mb/s (19). Pri zhode rozhodne nižšie BID suseda a potom jeho nižšie ID portu. ^C-U9C2SG-339sqz
- **Čo znamená Voľba designated portov (DP)?** Keby na segment posielali dva switche, vznikla by slučka, preto smie len jeden. Root bridge má cenu 0, takže všetky jeho porty sú designated; port, ktorý nie je root ani designated, sa zablokuje. ^C-U9C2SG-ef9l6f
- **Čo znamená PortFast?** Listening a learning trvajú po 15 s a slúžia na odhalenie slučky, ktorú jedno PC vytvoriť nemôže. Na porte k switchu by okamžité posielanie slučku pustilo do siete skôr, než ju STP zistí. ^C-U9C2SG-xjkr4n
- **Čo znamená BPDU Guard?** BPDU posielajú switche, nie počítače, takže na porte pre PC znamená prijaté BPDU cudzí switch. Port sa potom obnoví cez `shutdown` a `no shutdown`, prípadne automaticky cez errdisable recovery. ^C-U9C2SG-1g5poqy

## M06 – EtherChannel

- **Čo vieš o téme Pravidlá (všetky porty v zväzku)?** Zväzok sa pre STP aj konfiguráciu správa ako jedno rozhranie, preto sa jeho porty nesmú líšiť. Nastavenia sa po vytvorení menia na `interface port-channel`, odkiaľ sa prenesú na všetky členské porty. ^C-1F0VMJE-1oezrbq
- **Čo vieš o téme Časté problémy?** Režimy auto (PAgP) a passive (LACP) len čakajú na výzvu, takže dva čakajúce konce sa nikdy nedohodnú. Režim on nevyjednáva vôbec, preto sa nespojí s active ani desirable; stav ukáže `show etherchannel summary`. ^C-1F0VMJE-1bmwy5e

## M07 – DHCPv4

- **Čo znamená DHCPDISCOVER?** Klient ešte nemá IP adresu a nepozná server, preto posiela zo zdroja 0.0.0.0 na 255.255.255.255. Smerovač broadcast neprepustí, takže server v inej sieti potrebuje `ip helper-address`. ^C-1S0GLQZ-1ep1sj2
- **Čo znamená DHCPOFFER?** Ponuka obsahuje IP adresu, masku, bránu a dĺžku prenájmu, no klient ju ešte nesmie používať. Ponúk môže prísť aj viac, ak je v sieti viac serverov. ^C-1S0GLQZ-mnslz1
- **Čo znamená DHCPREQUEST?** Ostatné servery vďaka broadcastu vrátia svoju ponúknutú adresu do poolu. Rovnakou správou klient neskôr predlžuje prenájom, vtedy ju však posiela unicastom svojmu serveru. ^C-1S0GLQZ-1mwwf0y
- **Čo znamená DHCPACK?** Až po ACK smie klient adresu používať a začína plynúť čas prenájmu. Ak adresa medzitým prestala byť voľná, server pošle DHCPNAK a klient začne znova správou DISCOVER. ^C-1S0GLQZ-tunx42

## M08 – SLAAC and DHCPv6

- **Čo vieš o téme Základ?** Link-local adresa platí len na jednej linke, preto môže byť fe80::1 na viacerých rozhraniach a systém potrebuje zone ID. Keďže RA prichádza priamo od smerovača, jeho zdrojová adresa sa rovno použije ako brána. ^C-13S32TZ-108wujb
- **Čo vieš o téme SLAAC?** Bez servera nikto nevedie zoznam pridelených adries, preto si jedinečnosť overuje hostiteľ sám cez DAD. Pri EUI-64 je v adrese vidno MAC zariadenia, náhodné ID ho preto lepšie chráni pred sledovaním. ^C-13S32TZ-j4gbcu

## M09 – FHRP Concepts

- **Čo znamená Preemption?** Príklad: R1 s prioritou 150 vypadne a zastúpi ho R2 s prioritou 100. Po návrate R1 zostane active R2, ak na R1 nie je príkaz `standby 1 preempt`. ^C-1PSXXNN-1006hkx
- **Čo znamená Stavy?** Hello pakety sa posielajú každé 3 s; ak standby nepočuje active počas 10 s (hold time), prevezme jeho rolu. Smerovače v stave Listen sú ďalšia záloha, ktorá sa do voľby zapojí až pri výpadku. ^C-1PSXXNN-1689ssl

## M10 – LAN Security Concepts

- **Čo znamená ESA?** Skratka je Email Security Appliance: zariadenie sleduje poštu (SMTP) ešte pred doručením do schránky. Od WSA sa líši tým, že WSA kontroluje prezeranie webu. ^C-PKWXZA-zriss9
- **Čo znamená WSA?** Skratka je Web Security Appliance: požiadavky používateľov na web idú cez ňu, takže stránku posúdi pred načítaním. Dešifrovanie je potrebné preto, že v HTTPS by inak malvér nevidela. ^C-PKWXZA-16l1chb
- **Čo znamená Authentication?** Overenie identity musí byť prvé, lebo bez neho by systém nevedel, komu práva prideliť. Lokálne účty treba meniť na každom zariadení zvlášť, server RADIUS alebo TACACS+ ich drží na jednom mieste. ^C-PKWXZA-1shlv4m
- **Čo znamená Authorization?** Nasleduje až po overení identity: technik sa prihlási, ale smie spustiť napríklad len príkazy `show`. Autentifikácia teda rieši totožnosť, autorizácia práva. ^C-PKWXZA-1ecs22j
- **Čo znamená Accounting?** Záznam obsahuje napríklad čas prihlásenia, spustené príkazy a prenesené dáta. Prístup nezablokuje, ale spätne ukáže, kto zmenil konfiguráciu, alebo poslúži na vyúčtovanie služby. ^C-PKWXZA-c460yb
- **Čo znamená 802.1X?** Kým sa klient neoverí, port prepúšťa len overovacie správy EAPOL. Switch o prístupe sám nerozhoduje, iba prenáša správy medzi klientom a serverom RADIUS a podľa odpovede port otvorí. ^C-PKWXZA-16vf9ab
- **Čo znamená MAC flooding?** Switch posiela rámec s neznámou cieľovou MAC na všetky porty danej VLAN. Pri plnej tabuľke sa nové adresy nenaučí, takže neznáme sú takmer všetky; bráni tomu port security s limitom MAC na port. ^C-PKWXZA-me9uez
- **Čo znamená VLAN hopping?** Port v režime dynamic auto alebo desirable súhlasí s trunkom, keď druhá strana pošle DTP. Preto pomáha `switchport mode access` a `switchport nonegotiate`. ^C-PKWXZA-f7nf8w
- **Čo znamená Double tagging?** Prvý switch posiela native VLAN bez značky, preto vonkajší tag odstráni a vnútorný ostane. Odpoveď od obete dva tagy nemá, takže sa k útočníkovi nedostane a útok je jednosmerný. ^C-PKWXZA-7qfl5w
- **Čo znamená DHCP starvation?** Útočník žiada adresy s mnohými falošnými MAC, až server nemá čo prideliť novým klientom. Obmedzí to port security; často sa tým pripraví miesto pre podvrhnutý DHCP server. ^C-PKWXZA-mof0xg
- **Čo znamená DHCP spoofing?** Klient prijme ponuku, ktorá príde prvá, a pravosť servera neoveruje. Obranou je DHCP snooping: správy servera (OFFER, ACK) smú prichádzať len z dôveryhodných portov. ^C-PKWXZA-m0mq3g
- **Čo znamená ARP spoofing/poisoning?** ARP nemá žiadne overenie, preto si hostiteľ uloží aj odpoveď, o ktorú nežiadal. Dynamic ARP Inspection porovná dvojicu IP a MAC s tabuľkou z DHCP snoopingu a falošnú zahodí. ^C-PKWXZA-1us6ubd
- **Čo znamená Spoofing adries?** Pri sfalšovanej MAC si switch prepíše tabuľku a rámce obete posiela útočníkovi, kým sa obeť opäť neozve. Proti falošným zdrojovým IP pomáha IP Source Guard. ^C-PKWXZA-12gilsj
- **Čo znamená Útok na STP?** STP vyberá root podľa najnižšieho BID a správam BPDU verí bez overenia. Obranou je BPDU Guard na prístupových portoch, ktorý port po prijatí BPDU vypne. ^C-PKWXZA-r6azna
- **Čo znamená CDP prieskum?** Podľa verzie IOS si útočník vyhľadá známe zraniteľnosti a podľa native VLAN pripraví double tagging. CDP je na zariadeniach Cisco predvolene zapnuté a hlási sa každých 60 s. ^C-PKWXZA-w81fz9

## M11 – Switch Security Configuration

- **Čo znamená absolute?** Pri čase 10 minút sa adresa zmaže po 10 minútach, aj keď zariadenie práve komunikuje, a potom sa musí naučiť znova. Hodí sa, keď má mať každé zariadenie port len na obmedzený čas. ^C-19603CB-11rkhh7
- **Čo znamená inactivity?** Každý rámec z tejto adresy časovač vynuluje, takže aktívne zariadenie v tabuľke ostáva. Uvoľní sa len miesto po odpojenom, na rozdiel od typu absolute, ktorý čas neobnovuje. ^C-19603CB-526itg

## M12 – WLAN Concepts

- **Čo znamená 2,4 GHz?** Nižšia frekvencia lepšie prechádza stenami, preto má väčší dosah. Neprekrývajú sa v nej však len tri kanály (1, 6, 11) a používa ju aj Bluetooth a mikrovlnná rúra, odtiaľ rušenie. ^C-MKZWDB-5kr49j
- **Čo znamená autonómne?** Celá konfigurácia je uložená priamo v AP, takže nepotrebuje controller. Pri 50 AP by však zmenu hesla bolo treba urobiť päťdesiatkrát, preto veľké siete používajú WLC. ^C-MKZWDB-uu8mu8
- **Čo znamená controller-based (lightweight)?** AP si po zapnutí nájde WLC a stiahne si z neho nastavenia, takže nové stačí zapojiť. AP rieši časovo citlivé veci (beacony, šifrovanie), WLC overovanie a roaming. ^C-MKZWDB-1q28c7v
- **Čo znamená Antény?** Smerová anténa sústredí výkon do úzkeho lúča, preto dosiahne ďalej, ale pokryje menší uhol. MIMO posiela súčasne niekoľko dátových prúdov cez rôzne antény, preto rastie rýchlosť. ^C-MKZWDB-stl9ob
- **Čo znamená Ad hoc?** Zariadenia komunikujú priamo medzi sebou, preto chýba aj spojenie do drôtovej siete, ktoré inak dáva AP. V režime Infrastructure ide naopak všetko cez prístupový bod. ^C-MKZWDB-1i6s4z5
- **Čo znamená Infrastructure?** SSID je meno siete a môže ho mať veľa AP, BSSID je MAC adresa jedného konkrétneho rádia. Preto notebook pri prechode školou ostane v rovnakom SSID, ale BSSID sa mu mení. ^C-MKZWDB-4hw2t9
- **Čo znamená Počúvaj?** Wi-Fi je poloduplexná: vysielajúca stanica nepočuje kolíziu, preto sa jej musí vyhnúť vopred. Pri voľnom kanáli ešte čaká náhodný čas, aby dve stanice nezačali naraz; Ethernet s CSMA/CD kolíziu len zisťuje. ^C-MKZWDB-929dox
- **Čo znamená Pasívne hľadanie?** Klient iba počúva a nič neposiela, takže mu stačí čakať na beacon, ktorý prichádza asi desaťkrát za sekundu. Ak má AP vysielanie SSID vypnuté, meno siete v beacone chýba a klient sieť takto nenájde. ^C-MKZWDB-1gp6ham
- **Čo znamená Aktívne hľadanie?** Pri skrytom SSID musí klient meno siete poznať a sám ho vyslať. Meno sa tak dá odchytiť zo vzduchu, preto skrytie SSID nie je skutočné zabezpečenie. ^C-MKZWDB-jybj16
- **Čo znamená DTLS?** DTLS je obdoba TLS pre UDP, ktoré CAPWAP používa (porty 5246 riadenie, 5247 dáta). Dátové šifrovanie je voliteľné, lebo zaťažuje zariadenia a Wi-Fi úsek chráni už WPA2 alebo WPA3. ^C-MKZWDB-qdl0y3
- **Čo znamená FlexConnect?** Bežné lightweight AP je bez WLC nepoužiteľné, čo by pri výpadku WAN odstavilo pobočku. FlexConnect AP vie prepínať dáta lokálne a v standalone režime aj overovať klientov. ^C-MKZWDB-62pmpl
- **Čo znamená 5 GHz?** Pásmo je oveľa širšie ako 2,4 GHz, kde sa neprekrývajú len kanály 1, 6 a 11. Susedné AP tak môžu dostať rôzne kanály a nerušia sa, čo pomáha v školách a kanceláriách. ^C-MKZWDB-1k0zpge
- **Čo znamená Rogue AP?** Často ho neúmyselne zapojí zamestnanec: domáci router v zásuvke firemnej siete obíde firewall aj 802.1X. Rogue AP je každý nepovolený prístupový bod, evil twin navyše napodobňuje pravé SSID. ^C-MKZWDB-1awvv71
- **Čo znamená MITM / „evil twin“?** Klient vyberá sieť podľa SSID a sily signálu, preto sa pripojí k silnejšej kópii a útočník číta jeho prevádzku. V podnikovej sieti pomáha 802.1X, kde klient overí certifikát servera. ^C-MKZWDB-144pmm4
- **Čo znamená WPA3?** Pri WPA2-PSK stačí odchytiť 4-way handshake a heslá skúšať doma na vlastnom počítači. SAE vyžaduje pri každom pokuse novú výmenu s AP, takže hromadné skúšanie nefunguje. ^C-MKZWDB-1cky7it

## M13 – WLAN Configuration

- **Čo znamená NAT?** Poskytovateľ dá domácnosti jednu verejnú IPv4, preto router odlíši zariadenia číslami portov (PAT). Privátne adresy sa totiž na internete nesmerujú. ^C-1MEUL5F-1j6flg1
- **Čo znamená QoS?** Hlas neznesie veľké oneskorenie, oneskorený kúsok zvuku je už nepoužiteľný. E-mail príde v poriadku aj o sekundu neskôr, preto môže počkať vo fronte. QoS pritom rýchlosť linky nezvýši. ^C-1MEUL5F-1b7hynn
- **Čo znamená Port forwarding?** NAT pri nevyžiadanom spojení zvonka nevie, ktorému počítaču patrí, preto treba pevné pravidlo, napr. port 80 na 192.168.1.10. Triggering port po čase zavrie, forwarding ho necháva otvorený stále. ^C-1MEUL5F-9xxa7o
- **Čo znamená Monitoring → Access Points?** Lightweight AP nemá vlastné webové rozhranie, preto sa jeho stav pozerá na WLC. Karta Monitoring len zobrazuje údaje, nastavenia WLAN sa menia v pokročilom režime (Advanced). ^C-1MEUL5F-meje2f
- **Čo znamená WLANs → Create New?** WLAN musí byť priradená rozhraniu WLC, lebo to určuje, do ktorej VLAN sa klienti dostanú. Bez Enable sa SSID nevysiela; pre používateľov sa v praxi robí samostatné rozhranie, nie management. ^C-1MEUL5F-18139
- **Čo znamená ipconfig?** Adresu 169.254.x.x si Windows pridelí sám, keď neodpovie DHCP server, takže chyba je v DHCP alebo pred ním. Ak je IP správna, ping na bránu ukáže, či funguje samotné Wi-Fi spojenie. ^C-1MEUL5F-1lf41rj
- **Čo znamená Rozdeľ prevádzku?** O jeden kanál sa delia všetky pripojené zariadenia, preto presun náročnej prevádzky na 5 GHz uvoľní obe pásma. S rôznymi SSID používateľ pásmo vyberie sám. ^C-1MEUL5F-1nq23r6

## M14 – Routing Concepts

- **Čo znamená Default route?** Prefix /0 nevyžaduje zhodu žiadneho bitu, takže vyhovuje každej adrese. Smerovač vyberá najdlhšiu zhodu, preto sa default route použije len vtedy, keď nič presnejšie nemá. ^C-11YPJJ5-1dfwzp2
- **Čo znamená IGP?** IGP (OSPF, EIGRP, RIP) hľadá najrýchlejšiu cestu vo vlastnej sieti. BGP medzi autonómnymi systémami rozhoduje hlavne podľa pravidiel a dohôd medzi poskytovateľmi. ^C-11YPJJ5-icrbbq
- **Čo znamená Metrika?** Metrika porovnáva cesty v rámci jedného protokolu, medzi rôznymi protokolmi rozhoduje administratívna vzdialenosť. RIP tak dá prednosť 1 skoku cez pomalú linku pred 2 skokmi cez gigabit, OSPF nie. ^C-11YPJJ5-pyn5gt
- **Čo znamená Load balancing?** ECMP funguje bez nastavovania, v tabuľke je pri jednej sieti viac next hopov. EIGRP cez príkaz `variance` pridá aj horšie cesty a delí prevádzku podľa pomeru ich metrík. ^C-11YPJJ5-vhl3vp

## M15 – IP Static Routing

- **Čo znamená Automaticky?** Local route má masku /32 (v IPv6 /128) a hovorí smerovaču, že paket je určený priamo jemu. Trasa C vedľa nej opisuje celú pripojenú sieť; host route sa dá pridať aj ručne. ^C-A6GI52-p75zih

## M16 – Troubleshoot Static and Default Routes

- **Čo vieš o téme Typické chyby?** Pri chýbajúcej trase späť ping dorazí do cieľa, no odpoveď sa stratí, preto sa kontrolujú smerovače na oboch koncoch. Floating trasa musí mať AD vyššiu ako primárna, napr. 5 oproti 1. ^C-1RAX7AO-1ljzfg6

## ENSA 01 – Koncepty OSPFv2

- **Čo znamená OSPFv2?** OSPFv3 posiela správy z link-local adries a zapína sa na rozhraní, nie príkazom `network`. Router ID má stále 32 bitov, preto ho v čisto IPv6 sieti treba zadať ručne. ^C-14VUCDS-9mmv92
- **Čo znamená Establish Neighbor Adjacencies?** Hello idú na 224.0.0.5 a susedstvo vznikne len pri zhodnej oblasti, maske podsiete a časovačoch hello a dead. Bez neho si smerovače nevymenia žiadne LSA, preto je to prvý krok. ^C-14VUCDS-133y2cr
- **Čo znamená Exchange Link-State Advertisements (LSA)?** Smerovač LSA nemení, iba ho pošle ďalej, takže všetci v oblasti dostanú rovnaké údaje. RIP naproti tomu posiela susedom už hotové trasy a celú topológiu nikto nepozná. ^C-14VUCDS-1pes3fa
- **Čo znamená Oblasť (area)?** Každý smerovač si z rovnakej LSDB sám vypočíta najkratšie cesty, len so sebou v koreni stromu. Smerovacie tabuľky sa preto líšia, hoci databáza je v oblasti rovnaká. ^C-14VUCDS-1jyobp0
- **Čo znamená Single-area?** V malej sieti je LSDB krátka a výpočet SPF rýchly, takže delenie nič neprinesie. Area 0 sa volí preto, že na ňu sa neskôr dajú pripojiť ďalšie oblasti bez prerábania. ^C-14VUCDS-1170w8k
- **Čo znamená Multiarea?** Prevádzka medzi oblasťami ide cez area 0, čo bráni slučkám medzi oblasťami. ABR má samostatnú LSDB pre každú svoju oblasť a do ostatných posiela len informácie o sieťach. ^C-14VUCDS-1cgaxke
- **Čo znamená menej SPF výpočtov?** ABR posiela medzi oblasťami len súhrn sietí, nie podrobnú topológiu. Výpadok linky v area 1 sa preto v area 2 prejaví iba zmenou trasy, nie novým stromom najkratších ciest. ^C-14VUCDS-qomsi6

## ENSA 02 – Konfigurácia OSPFv2

- **Čo znamená Wildcard maska?** Odčítanie funguje, lebo wildcard je maska s vymenenými nulami a jednotkami. Pri /27 je maska 255.255.255.224, teda 255 − 224 = 31 v poslednom oktete. ^C-8SNO3Z-bfvxpn
- **Čo znamená auto-cost reference-bandwidth <Mb/s>?** Cost = referenčná rýchlosť / rýchlosť linky a predvolená referencia je 100 Mb/s. FastEthernet aj gigabit tak majú cost 1; s hodnotou 1000 budú mať 10 a 1. Rôzne referencie by dali neporovnateľné ceny. ^C-8SNO3Z-4q304n

## ENSA 03 – Koncepty sieťovej bezpečnosti

- **Čo znamená Attack vector?** Vektor je spôsob preniknutia, napr. e-mail s prílohou alebo USB kľúč, kým zraniteľnosť je slabina, ktorú využije. Zamestnanec už prístup má a sieť pozná, preto firewall na hranici nestačí. ^C-1T3UZY6-1kp4eap
- **Čo znamená Vektory úniku dát?** Veľa únikov nepotrebuje prelomenie siete: stačí stratený notebook bez šifrovania alebo zle nastavené zdieľanie v cloude. Pomáha šifrovanie, skartovanie a DLP, ktoré odosielané dáta kontroluje. ^C-1T3UZY6-xr6ps6
- **Čo znamená White hat?** Rozhoduje súhlas majiteľa: tie isté nástroje, ktoré používa útočník, sú pri zmluvne dohodnutom penetračnom teste legálne. Black hat koná bez súhlasu. ^C-1T3UZY6-nigjyy
- **Čo znamená Gray hat?** Od white hat sa líši chýbajúcim súhlasom: prienik je nezákonný, aj keď chybu potom nahlási. Od black hat ho odlišuje to, že z nej nechce mať osobný zisk. ^C-1T3UZY6-931njw
- **Čo znamená Black hat?** Príkladom je ransomvér: útočník zašifruje firme dáta a žiada výkupné. Označenie nehovorí o schopnostiach, tie môžu byť rovnaké ako u white hat, ale o úmysle. ^C-1T3UZY6-1puhgq8
- **Čo znamená Zero-day?** Názov hovorí, že výrobca mal na opravu nula dní. Antivírus podľa databázy známych vzoriek takýto útok nespozná, preto pomáha sledovanie správania a rozdelenie siete. ^C-1T3UZY6-1712igz
- **Čo znamená Vírus?** Príkladom je makrovírus v dokumente: nič sa nestane, kým používateľ súbor neotvorí a makro nepovolí. Tým sa líši od červa, ktorý sa spúšťa a šíri sám. ^C-1T3UZY6-3w1s2r
- **Čo znamená Červ (worm)?** Napadnutý počítač hneď hľadá ďalšie zraniteľné, preto počet nákaz rastie veľmi rýchlo a skenovanie zaťažuje linky. Príkladom je WannaCry z roku 2017, ktorý využil chybu v SMB. ^C-1T3UZY6-1ok95ty
- **Čo znamená Trójsky kôň?** Používateľ si ho nainštaluje sám, napr. ako falošnú hru, preto beží s jeho právami. Vírus aj červ sa kopírujú ďalej, trójsky kôň zostáva v jednom počítači a typy sa delia podľa toho, čo v ňom robí. ^C-1T3UZY6-pta9n7
- **Čo znamená Reconnaissance (prieskum)?** Každý krok zužuje výber: verejné údaje dajú rozsah adries, ping sweep živé hosty, port scan bežiace služby. Prieskum sám nič nepoškodí, ale ukáže, kam útok smerovať. ^C-1T3UZY6-1wkbhu9
- **Čo znamená DoS / DDoS?** Pri DoS z jednej adresy stačí adresu zablokovať, pri DDoS prichádza prevádzka z tisícov zariadení naraz. Útok mieri na dostupnosť, dáta pri ňom nemusia uniknúť. ^C-1T3UZY6-7h1h3p
- **Čo znamená ICMP útoky?** ICMP slúži na diagnostiku a jeho správy sa neoverujú, preto sa dajú podvrhnúť. Úplne zakázať sa neoplatí: `ping` a zisťovanie MTU ho potrebujú, na hranici sa povoľujú len vybrané typy. ^C-1T3UZY6-16g27y8
- **Čo znamená Amplification & reflection?** Zosilnenie vzniká, keď je odpoveď oveľa väčšia ako otázka, napr. pri DNS alebo NTP. Odraz znamená, že útok prichádza z cudzích serverov, takže skutočného útočníka nevidno. ^C-1T3UZY6-18nmb3r
- **Čo znamená Address spoofing?** Pri non-blind útočník prevádzku medzi hostom a cieľom vidí a môže čítať odpovede, napr. sekvenčné čísla. Pri blind odpovede nevidí, preto sa hodí najmä na DoS. ^C-1T3UZY6-195cz2x
- **Čo znamená TCP SYN flood?** Server po každom SYN odpovie SYN-ACK, vyhradí pamäť a čaká na ACK, ktorý od falošnej adresy nikdy nepríde. Keď sa tabuľka zaplní, nedostanú sa dnu ani skutoční klienti. ^C-1T3UZY6-dbavjv
- **Čo znamená TCP reset attack?** Riadne ukončenie používa výmenu FIN a ACK oboma smermi, RST spojenie zruší okamžite. Útočník musí trafiť IP adresy, porty aj platné sekvenčné číslo. ^C-1T3UZY6-p4mnwa
- **Čo znamená TCP session hijacking?** Heslo sa overuje len na začiatku, preto útočník po prevzatí bežiacej relácie nemusí nič overovať. Pri šifrovanom spojení (TLS, SSH) podvrhnuté dáta neprejdú kontrolou. ^C-1T3UZY6-s04r4x
- **Čo znamená UDP flood?** UDP nemá handshake, takže server spracuje každý datagram bez overenia odosielateľa. Od SYN flood sa líši tým, že nevyčerpáva tabuľku spojení, ale výkon a linku. ^C-1T3UZY6-184wbc1
- **Čo znamená ARP?** Protokol prekladá IP na MAC a vznikol bez overovania, preto novšia odpoveď prepíše starší záznam. Útok funguje len v jednej broadcastovej doméne, lebo ARP cez smerovač neprechádza. ^C-1T3UZY6-1obb2s3
- **Čo znamená DNS?** Dotazy DNS prepustí takmer každý firewall, preto sa v nich dajú prenášať ukradnuté dáta zakódované v menách subdomén. Pri Fast Flux sa IP adresy domény rýchlo striedajú, takže blokovanie jednej nestačí. ^C-1T3UZY6-bt129x
- **Čo znamená DHCP spoofing?** Obeť má sieť na pohľad funkčnú, len jej prevádzka ide cez útočníka alebo ju falošné DNS pošle na podvodnú stránku. DHCP starvation naopak adresy len vyčerpá a sieť znefunkční. ^C-1T3UZY6-m0mq3g
- **Čo znamená CIA triáda?** Každá časť má iné prostriedky: dôvernosť šifrovanie, integritu hash, dostupnosť zálohy a redundancia. Podľa toho sa dá zaradiť aj útok, napr. DDoS poškodzuje dostupnosť. ^C-1T3UZY6-hw8kzo
- **Čo znamená Defense-in-depth (vrstvená obrana)?** Ak jedna ochrana zlyhá, útočníka zastaví ďalšia: phishing prejde cez firewall, no zachytí ho antivírus alebo dvojfaktorové overenie. Jediný firewall na hranici nechráni pred útokom zvnútra. ^C-1T3UZY6-k8t671
- **Čo znamená Firewall?** IPS stojí v ceste prevádzky, preto stihne zahodiť už prvý škodlivý paket, ale jej chyba či pomalosť sieť spomalí. IDS dostáva kópiu, takže prevádzku nezdrží, no útok už prešiel. ^C-1T3UZY6-zozobq
- **Čo znamená AAA?** Poradie je dané: najprv kto si, potom čo smieš, nakoniec čo si robil. TACACS+ tieto časti oddeľuje a šifruje celý obsah správy, RADIUS spája prvé dve a šifruje len heslo. ^C-1T3UZY6-1o2kvsb
- **Čo znamená Hash?** Zmena jediného bitu dá úplne iný výsledok a z hashu sa dáta späť nezískajú. Sám nechráni pred úmyselnou zmenou, lebo útočník môže upraviť dáta aj prepočítať hash. MD5 aj SHA-1 sú prelomené. ^C-1T3UZY6-rwd0wm
- **Čo znamená HMAC?** Útočník bez kľúča nevie po zmene správy vypočítať platný odtlačok, čo pri obyčajnom hashi vie. Nejde o šifrovanie, správa zostáva čitateľná. Používa ho napríklad IPsec. ^C-1T3UZY6-m6inlt

## ENSA 04 – Koncepty ACL

- **Čo znamená ACL?** Pravidlá sa čítajú zhora a pri prvej zhode sa skončí, preto presnejšie musia byť vyššie. Na konci je neviditeľné `deny any`, takže zoznam bez `permit` zablokuje všetko. ^C-VRE3SP-1nsrl3a
- **Čo znamená Štandardná ACL?** Keďže nepozná cieľ, umiestňuje sa čo najbližšie k nemu, inak by zdroju odrezala aj ostatné siete. Číslované majú rozsah 1 až 99 a 1300 až 1999. ^C-VRE3SP-pcemok
- **Čo znamená Rozšírená ACL?** Vie povoliť napríklad len web (TCP 443) na jeden server. Umiestňuje sa čo najbližšie k zdroju, aby zakázaná prevádzka nezaťažovala sieť; čísla má 100 až 199 a 2000 až 2699. ^C-VRE3SP-3e8opn
- **Čo znamená Inbound ACL?** Smer sa posudzuje z pohľadu smerovača: `in` je prevádzka, ktorá doň cez rozhranie vchádza. Hodí sa, keď treba kontrolovať pakety z jednej siete pripojenej na toto rozhranie. ^C-VRE3SP-1mdabs7
- **Čo znamená Outbound ACL?** Stačí jedna ACL na výstupe, aj keď pakety prichádzajú z viacerých sietí. Pakety, ktoré vytvoril sám smerovač, napr. jeho `ping`, však výstupná ACL nefiltruje. ^C-VRE3SP-zwdjge
- **Čo znamená Pomenované (named) ACL?** Názov ako `NO-WEB` hneď prezradí účel, číslo 110 nie. Štandardná sa vytvorí cez `ip access-list standard MENO`, rozšírená cez `extended`, a potom sa pravidlá píšu v podrežime. ^C-VRE3SP-1f8fdcu

## ENSA 05 – Konfigurácia IPv4 ACL

- **Čo znamená remark?** Poznámka prevádzku neovplyvní, slúži správcovi, aby o rok vedel, prečo pravidlo vzniklo. Log zapisuje zhody, čo zaťažuje CPU, preto sa necháva zapnutý len pri hľadaní chyby. ^C-W5NLRT-xok5d6
- **Čo znamená Protokol?** TCP, UDP aj ICMP sa prenášajú v IP, preto `ip` zahŕňa všetky. Porty sa dajú zadať len pri `tcp` a `udp`, lebo ICMP ani samotné IP čísla portov nemá. ^C-W5NLRT-stv4ei
- **Čo znamená Operátory?** Porovnávajú číslo portu: `eq 443` je HTTPS, `gt 1023` všetky porty nad 1023 a `range 20 21` obe FTP. Operátor za zdrojovou adresou platí pre zdrojový port, za cieľovou pre cieľový. ^C-W5NLRT-1sdfpn5
- **Čo znamená established (len TCP)?** Prvý paket nového spojenia má len SYN bez ACK, preto pokus zvonka neprejde. ACL si však spojenia nepamätá, kontroluje iba bity, takže podvrhnutý ACK prepustí; skutočný stavový firewall nie. ^C-W5NLRT-19s3pyn

## ENSA 06 – NAT pre IPv4

- **Čo znamená Inside / Outside?** Slovo hovorí o tom, komu adresa patrí, nie kde sa paket nachádza. PC 192.168.1.10 je inside aj po preklade na verejnú adresu, webový server na internete je vždy outside. ^C-ZUKWX1-1toe5o4
- **Čo znamená Local / Global?** Spája sa to s inside a outside: inside local je 192.168.1.10, inside global tá istá stanica pod verejnou adresou. Outside local a outside global bývajú pri bežnom NAT rovnaké. ^C-ZUKWX1-1xnd5a3
- **Čo znamená NAT64?** IPv6 a IPv4 majú odlišné hlavičky, preto spolu priamo nekomunikujú. NAT44 šetrí verejné adresy, čo v IPv6 netreba, NAT64 iba spája dva svety. Trvalý cieľ je dual stack a potom čisté IPv6. ^C-ZUKWX1-1oby2mb

## ENSA 07 – Koncepty WAN

- **Čo znamená Súkromná WAN?** Pri súkromnej WAN platí zákazník za dohodnutú kapacitu a kvalitu v zmluve (SLA). Internet je lacnejší, ale kvalitu nikto negarantuje a dáta idú cez cudzie siete, preto treba VPN. ^C-143E2T6-1uej6zd
- **Čo znamená Point-to-point?** Na linke sú len dve zariadenia, netreba riešiť zdieľanie ani voľbu cesty. Pri mnohých miestach je drahá, lebo každá dvojica potrebuje vlastnú linku. ^C-143E2T6-dsagil
- **Čo znamená Hub-and-spoke?** Pri 10 pobočkách stačí 10 liniek, úplné prepojenie 11 miest by ich chcelo 11 · 10 / 2 = 55. Nevýhodou je, že výpadok centrály odreže všetkých. ^C-143E2T6-1jfyuds
- **Čo znamená Dual-homed?** Keď jedna linka vypadne, prevádzka ide druhou, a za normálnej situácie sa dá záťaž deliť. Skutočnú ochranu dajú až linky od dvoch poskytovateľov; cenou sú vyššie náklady a zložitejšie nastavenie. ^C-143E2T6-1vozruw
- **Čo znamená Fully meshed?** Počet spojení rastie podľa n(n − 1)/2: pre 5 miest je ich 10, pre 10 miest už 45. Preto je drahá, zato pri výpadku jednej linky existuje veľa iných ciest. ^C-143E2T6-1ei2ou2
- **Čo znamená Partially meshed?** Priamo sa prepoja len miesta, ktoré si vymieňajú veľa dát alebo nesmú vypadnúť, ostatné komunikujú sprostredkovane. Odolnosť aj cena sú medzi hub-and-spoke a full mesh. ^C-143E2T6-13tasz4
- **Čo znamená Sériová?** Pri jednom kanáli sa bity nemôžu navzájom predbehnúť, preto sa dá posielať veľmi rýchlo aj na veľké vzdialenosti. Paralelný prenos potrebuje viac vodičov, čo je na kilometre drahé. ^C-143E2T6-18bnwip
- **Čo znamená Paralelná?** Clock skew znamená, že bity vyslané naraz neprídu naraz, a s dĺžkou vedenia sa rozdiel zväčšuje. Preto sa používala len na krátke vzdialenosti, napr. pri starých tlačiarňach a vnútri počítača. ^C-143E2T6-k1nwvg
- **Čo znamená Circuit-switched?** Okruh je obsadený, aj keď sa práve nič neprenáša, napr. počas ticha v hovore. Kapacita je preto stála, ale využitá zle; paketová sieť voľné miesto prenechá iným. ^C-143E2T6-59elel
- **Čo znamená Packet-switched?** Linku delí viac zákazníkov, preto je lacnejšia než vyhradený okruh. Pakety sa môžu zdržať vo frontoch, takže oneskorenie kolíše a pre hlas je potrebné QoS. ^C-143E2T6-1vg9mwo
- **Čo znamená SDH/SONET?** SDH je norma ITU používaná v Európe, SONET jej severoamerická obdoba. Pri prerušení jedného vlákna v kruhu ide prevádzka opačným smerom, preto sa prepne za desiatky milisekúnd. ^C-143E2T6-saz5rh
- **Čo znamená DWDM?** Rôzne vlnové dĺžky sa vo vlákne navzájom nerušia a na konci sa dajú oddeliť. Kapacita sa tak zvýši výmenou zariadení na koncoch, bez kladenia nového kábla; SDH beží na jednej z týchto dĺžok. ^C-143E2T6-1oj3404
- **Čo znamená Leased lines (prenajaté linky)?** Kapacitu nezdieľa nikto iný, preto je oneskorenie stále, ale platí sa aj za nevyužitý čas. T1 má 1,544 Mb/s (Severná Amerika), E1 2,048 Mb/s (Európa). ^C-143E2T6-10mm7ob
- **Čo znamená MPLS (Multiprotocol Label Switching)?** Štítok pridá na okraji siete smerovač PE, P smerovače vnútri ho len čítajú a menia, zákazníkove trasy nepoznajú. Štítok je medzi hlavičkou L2 a L3, preto sa MPLS označuje ako vrstva 2,5. ^C-143E2T6-z1ah1g
- **Čo znamená DSL?** Hlas používa nízke frekvencie a DSL vyššie, preto sa dá naraz telefonovať aj surfovať. Rýchlosť klesá so vzdialenosťou od DSLAM; pri ADSL je sťahovanie rýchlejšie ako odosielanie. ^C-143E2T6-i45ybx
- **Čo znamená Kábel?** Susedia zdieľajú jeden koaxiálny úsek, preto rýchlosť večer pri veľkom používaní klesá. Pri DSL má každý vlastnú dvojlinku k poskytovateľovi. K uzlu ide optika, od neho koaxiál. ^C-143E2T6-pl0a4d
- **Čo znamená Optika – FTTx?** Písmeno na konci hovorí, kam až vlákno vedie; zvyšok doplní kov. Čím bližšie k domu optika končí, tým je rýchlosť vyššia, preto je FTTH najrýchlejšia a FTTN najpomalšia. ^C-143E2T6-nbm54z

## ENSA 08 – VPN a IPsec

- **Čo znamená Virtual?** Tunel vznikne zabalením paketu do nového paketu s verejnými adresami, takže netreba prenajatú linku. Slovo virtual samo ešte neznamená šifrovanie, to dodáva časť private. ^C-L29UPD-1hyw7i1
- **Čo znamená Private?** Kto pakety na internete odchytí, vidí len adresy koncov tunela, nie obsah. Obyčajný GRE tunel je tiež virtuálny, ale nešifruje, preto sa kombinuje s IPsec. ^C-L29UPD-gsl24h
- **Čo znamená Site-to-site?** Tunel je stály a nastavený len na bránach, preto na počítačoch netreba nič inštalovať. Pri remote access si naopak spojenie vytvára každý používateľ podľa potreby. ^C-L29UPD-vgnh7f
- **Čo znamená Remote access?** Prehliadač stačí pri clientless SSL VPN, lebo TLS už ovláda, no sprístupní hlavne webové aplikácie. Klient vytvorí na počítači virtuálne rozhranie, preto cez neho fungujú všetky programy. ^C-L29UPD-166r7h6
- **Čo znamená Enterprise (spravuje firma)?** Firma šifruje sama na vlastných zariadeniach, preto môže použiť hocijaké pripojenie na internet a poskytovateľ obsah nevidí. Zodpovednosť za konfiguráciu a kľúče je však na nej. ^C-L29UPD-1m75d1z
- **Čo znamená Service provider (spravuje poskytovateľ)?** Pri L3 si smerovač zákazníka vymieňa trasy so smerovačom poskytovateľa, pri L2 poskytovateľ do smerovania nevidí. MPLS prevádzku zákazníkov oddeľuje, ale samo osebe nešifruje. ^C-L29UPD-r3vgpk
- **Čo znamená GRE (Generic Routing Encapsulation)?** Samotný IPsec tunel prenáša len unicast, no OSPF posiela Hello na multicast 224.0.0.5. GRE ho zabalí do unicastu a IPsec potom zašifruje celok. ^C-L29UPD-p0rnzc
- **Čo znamená DMVPN (Dynamic Multipoint VPN)?** Pri klasickej site-to-site VPN treba pre každú novú pobočku nastaviť tunel ručne aj na centrále. Tu si pobočka cez NHRP zistí verejnú adresu inej pobočky a vytvorí si tunel podľa potreby. ^C-L29UPD-2hleac
- **Čo znamená IPsec VTI?** Pri crypto map vyberá šifrovanú prevádzku ACL na fyzickom rozhraní, tu stačí to, čo smerovanie pošle do tunela. OSPF cez VTI funguje bez GRE, takže odpadne jeho hlavička. ^C-L29UPD-vbgp4l
- **Čo znamená Je to rámec (framework)?** Keď sa DES ukázal ako slabý, stačilo ho nahradiť AES a IPsec zostal rovnaký. Obe strany sa musia dohodnúť na rovnakej sade: protokol AH alebo ESP, šifra, hash, autentifikácia a skupina DH. ^C-L29UPD-bnm7sr
- **Čo znamená Dĺžka kľúča?** Každý bit navyše počet možností zdvojnásobí, 128 bitov dáva 2¹²⁸ kľúčov. Porovnávať sa dá len v rovnakom type šifry: RSA potrebuje 3072 bitov na úroveň, ktorú AES dosiahne so 128. ^C-L29UPD-1d3yza5
- **Čo znamená PSK?** PSK je jednoduchý, ale s počtom pobočiek narastá počet kľúčov na ručnú výmenu. Pri RSA sa súkromný kľúč nikam neposiela, preto sa lepšie škáluje; pravosť verejného kľúča potvrdí certifikát. ^C-L29UPD-pbeml8

## ENSA 09 – Koncepty QoS

- **Čo znamená Šírka pásma (bandwidth)?** Udáva najvyššiu kapacitu linky, skutočne prenesené dáta (throughput) sú vždy menšie. Veľká šírka pásma neznamená malé oneskorenie: satelitná linka môže mať vysokú rýchlosť aj dlhú odozvu. ^C-4RPQJD-1b5xd2k
- **Čo znamená Latencia / delay?** Skladá sa z pevnej časti (šírenie signálu, odoslanie bitov) a premenlivej (čakanie vo fronte). RTT zahŕňa cestu tam aj späť, preto je jednosmerná latencia približne polovičná. ^C-4RPQJD-1dqthyh
- **Čo znamená Jitter?** Pakety hlasu odchádzajú každých 20 ms, no pri rôznom čakaní vo frontoch prídu nerovnomerne. Buffer ich chvíľu podrží a prehráva pravidelne; paket, ktorý mešká priveľa, zahodí. ^C-4RPQJD-4bqlww
- **Čo znamená Packet loss?** Front má obmedzenú dĺžku, preto pri zaplnení smerovač ďalšie pakety zahodí (tail drop). TCP ich pošle znova, hlas cez UDP nie, takže v hovore počuť výpadok. ^C-4RPQJD-f5t4ch
- **Čo znamená Shaping?** Výsledkom je vyrovnaný tok bez zahadzovania, cenou je oneskorenie a potreba pamäte. Dá sa použiť len na výstupe, lebo zdržať sa dá iba to, čo smerovač ešte neodoslal. ^C-4RPQJD-w8q3e0
- **Čo znamená Policing?** Paket nečaká, preto nevzniká oneskorenie, ale TCP musí zahodené dáta poslať znova. Typicky takto poskytovateľ vynucuje dohodnutú rýchlosť, zákazník si preto tok vopred upraví cez shaping. ^C-4RPQJD-1tpfa2z
- **Čo znamená Trust boundary?** Počítač si môže nastaviť najvyššiu prioritu na všetko, preto sa jeho značkám neverí a switch ich prepíše. Značkovanie hneď na okraji znamená, že ďalšie zariadenia paket už netriedia, len čítajú značku. ^C-4RPQJD-1tu2o7q

## ENSA 10 – Správa siete

- **Čo znamená Cisco proprietárny L2 protokol?** Pracuje na L2, preto suseda nájde aj vtedy, keď IP adresy chýbajú alebo sú zlé. Pri zariadeniach rôznych značiek treba otvorený štandard LLDP (IEEE 802.1AB). ^C-1IZHBWS-6kjpw6
- **Čo znamená stratum 0?** Čas nepreberá zo siete, ale meria ho sám. Tieto zariadenia sa do siete nepripájajú priamo, siete sa pýtajú až serverov stratum 1. ^C-1IZHBWS-1hg1k7y
- **Čo znamená stratum 1?** Číslo vyjadruje vzdialenosť od zdroja času, nie priamo presnosť. Server stratum 1 je pre ostatné zariadenia prvý dostupný cez sieť. ^C-1IZHBWS-1hq15wx
- **Čo znamená stratum 2?** Každý stupeň pridá 1, takže klient servera stratum 2 má stratum 3. Pri viacerých zdrojoch sa uprednostní nižšie číslo; presný čas treba, aby sa dali porovnať logy z rôznych zariadení. ^C-1IZHBWS-1gw2cu0
- **Čo znamená get?** Obe správy začína manažér a agent na UDP porte 161 odpovedá podľa databázy MIB. Get je bezpečnejší, zapisovací prístup cez set by útočníkovi dovolil meniť nastavenia. ^C-1IZHBWS-1jo66i6
- **Čo znamená trap?** Správu začína agent, nie manažér, a posiela ju na UDP port 162. O poruche sa tak vie hneď, pri pollovaní až v ďalšom cykle; trap sa však nepotvrdzuje, takže sa môže stratiť. ^C-1IZHBWS-146eort
- **Čo znamená SNMPv1?** Community string je v podstate heslo posielané ako čitateľný text, takže ho prečíta každý, kto prevádzku odchytí. Verzia 2c pridala funkcie, ale bezpečnosť vyriešila až trojka. ^C-1IZHBWS-enebkf
- **Čo znamená SNMPv2c?** Bulk retrieval prečíta celú tabuľku, napr. všetky rozhrania, jednou požiadavkou namiesto mnohých. Bezpečnosť má rovnakú ako v1, preto sa odporúča len na čítanie a s ACL. ^C-1IZHBWS-vo4kpf
- **Čo znamená SNMPv3?** Namiesto spoločného reťazca má používateľov s heslami. V skratkách je Auth overenie a Priv šifrovanie: authNoPriv overí odosielateľa, ale obsah správ zostáva čitateľný. ^C-1IZHBWS-f7diyd
- **Čo znamená Community strings?** Monitorovaniu grafov stačí ro, pri rw by odpočutý reťazec umožnil zmeniť konfiguráciu. Predvolené hodnoty `public` a `private` sú všeobecne známe, preto ich treba zmeniť. ^C-1IZHBWS-1c1oclt

## ENSA 11 – Návrh siete

- **Čo znamená Cisco Borderless Network?** Skôr sa drôtová a bezdrôtová sieť riadili oddelene s rôznymi pravidlami. Pri jednotnom rámci dostane používateľ rovnaké práva, či sa pripojí káblom, cez Wi-Fi alebo z domu. ^C-1FF5KZP-16eprly
- **Čo znamená Resilient?** Dosahuje sa to záložnými linkami a zariadeniami, ktoré po poruche rýchlo prevezmú prevádzku (STP, FHRP, EtherChannel). Nejde o to, že sa nič nepokazí, ale že poruchu používateľ nepocíti. ^C-1FF5KZP-1n2l0kd
- **Čo znamená Modular?** Sieť je zložená zo samostatných blokov, napr. jeden blok pre každú budovu. Nová budova sa pripojí ako ďalší blok k existujúcej core vrstve a ostatné sa nemusia prerábať. ^C-1FF5KZP-1kmdvig
- **Čo znamená Flexible?** Záložná linka, ktorá len čaká, je nevyužitá investícia. Pri zdieľaní záťaže prenášajú obe linky dáta stále a po výpadku jednej druhá prevezme všetko; resilient rieši len dostupnosť. ^C-1FF5KZP-1t8clv1
- **Čo znamená viac liniek naraz?** Pri dvoch samostatných L2 linkách by STP jednu zablokoval, preto sa zlučujú do EtherChannelu. Na L3 slučkám bráni smerovanie, takže rovnaké cesty môžu fungovať naraz. ^C-1FF5KZP-1cddg6d
- **Čo znamená bezdrôtová konektivita?** AP sa pripája k prístupovému switchu, takže nahrádza kábel ku koncovému zariadeniu, nie celú sieť. Ďalší používatelia pribudnú bez nových zásuviek, no zdieľajú rýchlosť jedného AP. ^C-1FF5KZP-vypd0m
- **Čo znamená Failure domain (doména poruchy)?** Pri výpadku prístupového switcha je bez siete jedno poschodie, pri výpadku jediného core switcha celá firma. Preto sa redundancia pridáva hlavne vyššie v hierarchii. ^C-1FF5KZP-fkbqif
- **Čo znamená EtherChannel?** Jeden prenos ide stále tou istou linkou podľa hashu adries, takže sa nezrýchli; rastie súhrnná kapacita pre viac tokov. Pri výpadku jednej linky zväzok funguje ďalej s menšou rýchlosťou. ^C-1FF5KZP-16mofx9
- **Čo znamená fixed configuration?** Keď porty dôjdu, treba kúpiť ďalší switch, kým pri modulárnom sa do šasi zasunie nová karta. Pevná konfigurácia je lacnejšia, preto stačí v prístupovej vrstve menších sietí. ^C-1FF5KZP-wzqioe
- **Čo znamená stackable?** Celý stoh má jednu IP adresu na správu a pri poruche jedného člena ostatné fungujú ďalej. Oproti prepojeniu bežnými káblami neberie porty pre používateľov a dá sa rozširovať postupne. ^C-1FF5KZP-17uvnmu
- **Čo znamená Port density?** Jeden 48-portový switch zaberie menej miesta a zásuviek než dva 24-portové a ušetrí aj porty na ich vzájomné prepojenie. Vysokú hustotu majú najmä modulárne switche. ^C-1FF5KZP-4po85l
- **Čo znamená Forwarding rate?** Vychádza to zo 48 · 1 Gb/s, v jednom smere. Ak je hodnota nižšia než súčet portov, switch pri plnej záťaži nestíha; prístupovej vrstve to často neprekáža, lebo ju obmedzuje uplink. ^C-1FF5KZP-46va4h
- **Čo znamená PoE?** Zariadenie na strope alebo chodbe tak nepotrebuje zásuvku a pri výpadku prúdu ho drží UPS switcha. Treba sledovať celkový výkon: 802.3af dáva na port do 15,4 W, 802.3at do 30 W. ^C-1FF5KZP-r19xju
- **Čo znamená Multilayer (L3) switch?** Rýchlosť vyplýva z toho, že o paketoch rozhoduje hardvér (ASIC), nie procesor. Využíva sa na smerovanie medzi VLAN cez SVI, čím odpadá jedna preťažená linka ako pri router-on-a-stick. ^C-1FF5KZP-52uv50
- **Čo znamená Branch?** V pobočke často nie je správca, preto má jedno zariadenie zvládnuť smerovanie, bezpečnosť aj WAN a dať sa riadiť na diaľku. Na rozdiel od network edge netreba veľmi vysoký výkon. ^C-1FF5KZP-dp4g5m
- **Čo znamená Network edge?** Leží na hranici siete, kde sa schádza prevádzka všetkých pobočiek aj zákazníkov, preto potrebuje oveľa vyšší výkon než pobočkový smerovač. Výpadok by zasiahol všetkých, odtiaľ dôraz na dostupnosť. ^C-1FF5KZP-10x96dx
- **Čo znamená Service provider?** Používa ich operátor, nie firma: obsluhujú množstvo zákazníkov naraz, a preto musia vedieť oddeliť ich prevádzku a dodržať každému dohodnutú kvalitu. ^C-1FF5KZP-fbmjei
- **Čo znamená Industrial?** Bežný smerovač by v prachu, vlhku, otrasoch alebo mraze zlyhal, preto má tento odolnú skrinku a širší rozsah teplôt. Nasadzuje sa napríklad v továrňach, doprave a energetike. ^C-1FF5KZP-1y1odz5

## ENSA 12 – Riešenie problémov v sieti

- **Čo znamená Fyzická topológia?** Pomáha nájsť konkrétny kábel alebo port pri poruche na L1. Dĺžka je potrebná napríklad preto, že medený Ethernet má limit 100 m; IP adresy patria do logickej topológie. ^C-MDODK5-15pu4kf
- **Čo znamená Logická topológia?** Z jedného fyzického zapojenia môže vzniknúť viac logických sietí, napr. dve VLAN na jednom switchi. Používa sa pri chybách L3, keď kábel je v poriadku, ale adresa alebo trasa nie. ^C-MDODK5-1359dx4
- **Čo znamená Dokumentácia zariadení?** Pri poruche sa skutočný stav porovná so zapísaným, takže zmenený port či VLAN hneď vidno. Údaje sa zbierajú cez `show version`, `show vlan` alebo `show ip interface brief` a po každej zmene sa musia opraviť. ^C-MDODK5-haa7ps
- **Čo znamená Baseline (základná línia výkonu)?** Bez porovnania sa nedá povedať, či je 60 % CPU porucha alebo bežný stav. Prvé meranie má trvať aspoň niekoľko dní, aby zachytilo rozdiely medzi pracovnými dňami. ^C-MDODK5-1sznp7j
- **Čo znamená Define the problem?** Hlásenie „nejde internet“ je príliš široké; otázkami sa zúži napríklad na „od rána sa jedno PC nedostane na web, ping funguje“. Rozhoduje, čoho sa to týka a odkedy. ^C-MDODK5-1b6e72l
- **Čo znamená Gather information?** Údaje sú z pohľadu používateľa aj zariadení: rozhovor, `show` príkazy, `ping`, logy. V tomto kroku sa ešte nič nemení, inak by sa pôvodná príčina mohla zakryť. ^C-MDODK5-8sbhfr
- **Čo znamená Analyze information?** Zozbierané hodnoty sa porovnajú s dokumentáciou a baseline, aby vynikol rozdiel. Pred týmto krokom sa len zbiera, až tu sa z údajov robí záver. ^C-MDODK5-1j61k7s
- **Čo znamená Eliminate possible causes?** Ak ping na bránu prejde, netreba riešiť kábel, VLAN ani IP adresu klienta. Zostane menej možností, takže sa neskúšajú náhodné opravy. ^C-MDODK5-y8ndwb
- **Čo znamená Propose hypothesis?** Hypotéza je najpravdepodobnejšia zo zostávajúcich príčin a musí sa dať overiť, napr. „na smerovači chýba trasa späť“. Ak sa nepotvrdí, navrhne sa ďalšia. ^C-MDODK5-1w78s2a
- **Čo znamená Test hypothesis?** Rollback plán opisuje návrat k pôvodnej konfigurácii, ak zmena problém zhorší. Mení sa vždy len jedna vec, inak sa nedá zistiť, ktorá pomohla. ^C-MDODK5-1hdld5o
- **Čo znamená Solve the problem?** Záznam skráti riešenie, keď sa porucha zopakuje, a ukáže aj pokusy, ktoré nefungovali. Pred uzavretím treba s používateľom overiť, že služba naozaj ide. ^C-MDODK5-6sdu25
- **Čo znamená digitálny multimeter (DMM)?** V sieti sa ním overí zdroj napájania alebo to, či je vodič kábla prerušený (nekonečný odpor). Nepovie však, či kábel zvládne gigabit, na to je cable analyzer. ^C-MDODK5-14jan3m
- **Čo znamená cable tester?** TDR vyšle impulz a z času, za ktorý sa odrazí od zlomu, vypočíta vzdialenosť. Tester teda zistí, či a kde je kábel zlý, ale kvalitu prenosu nezmeria. ^C-MDODK5-g1b7ke
- **Čo znamená cable analyzer?** Zmeria útlm a presluchy a porovná ich s limitom kategórie, napr. Cat 6. Kábel môže mať zapojené všetky žily správne, a predsa neprejsť, čo jednoduchý tester nezistí. ^C-MDODK5-19sfqiz
- **Čo znamená Symptómy?** Tieto príznaky vidno aj pri poruchách vyšších vrstiev, preto nedokazujú L1. Tú potvrdí až `show interfaces`: stav down/down alebo rastúci počet CRC chýb. ^C-MDODK5-1brqjic
- **Čo znamená Príčiny?** Late collisions vznikajú pri nezhode duplexu alebo prekročení 100 m kábla, lebo kolízia sa prejaví prineskoro. EMI pomáha obmedziť tienený kábel alebo optika. ^C-MDODK5-1lusvx0
- **Čo znamená Fyzická vrstva?** Začína sa tu, lebo vyššie vrstvy bez funkčnej linky nefungujú. Rastúce CRC chyby ukazujú na zlý kábel alebo rušenie, opakované spustenie príkazu ukáže, či stále pribúdajú. ^C-MDODK5-4rj0nb
- **Čo znamená Duplex mismatch?** Strana s half duplex pred vysielaním počúva, strana s full duplex vysiela kedykoľvek, preto vznikajú late collisions. Linka je up a ping prejde, no prenos veľkých súborov je pomalý. ^C-MDODK5-109n9y8
- **Čo znamená Správna cesta?** Tabuľka ukáže len rozhodnutie jedného smerovača, `traceroute` prejde celú cestu a skončí pri mieste poruchy. Skontrolovať treba aj opačný smer. ^C-MDODK5-cogz6p
- **Čo znamená Transportná vrstva?** Ping používa ICMP, preto neoverí, či beží služba. Príkaz `telnet 192.168.1.10 80` ukáže Open, keď port odpovedá; ak ping ide a toto nie, na vine býva ACL alebo vypnutá služba. Funguje len pre TCP. ^C-MDODK5-v9cloo
- **Čo znamená ACL?** Prvý príkaz ukáže pravidlá s počtom zhôd, takže vidno, ktoré pakety zahadzuje; druhý ich umiestnenie. Skryté `deny any` na konci sa vo výpise nezobrazí. ^C-MDODK5-1nsrl3a
- **Čo znamená DNS?** Test je jednoduchý: ak ide ping na IP adresu, ale na meno nie, sieť funguje a chyba je v DNS. Potom sa overí adresa DNS servera u klienta (`ipconfig /all`). ^C-MDODK5-bt129x

## ENSA 13 – Virtualizácia sietí

- **Čo znamená Public?** Hardvér vlastní poskytovateľ, napr. AWS alebo Azure, a delí sa oň veľa zákazníkov. Firma nič nekupuje vopred, no nerozhoduje úplne o tom, kde jej dáta sú. ^C-87WZ04-1h7rfy3
- **Čo znamená Private?** Rozhoduje, že ho nepoužíva nikto cudzí, nie to, či stojí vo vlastnej budove; môže ho prevádzkovať aj externá firma. Dáva väčšiu kontrolu nad dátami, ale je drahší než public. ^C-87WZ04-gsl24h
- **Čo znamená Hybrid?** Príklad: citlivé údaje zákazníkov ostanú v private časti a web, ktorý má kolísavú návštevnosť, beží v public. Prepojenie umožní presúvať medzi nimi dáta a aplikácie. ^C-87WZ04-zhz2gg
- **Čo znamená Community?** Od public sa líši tým, že je prispôsobený spoločným pravidlám odvetvia, napr. ochrane zdravotných údajov. Od private tým, že ho používa viac organizácií naraz. ^C-87WZ04-143wqsn
- **Čo znamená Hypervisor?** Prideľuje VM procesor, pamäť a disk, takže na jednom serveri beží viac systémov. Typ 1 (VMware ESXi) beží priamo na hardvéri, typ 2 (VirtualBox) ako program v operačnom systéme. ^C-87WZ04-y0wcvb
- **Čo znamená East-West prevádzka?** Jedna požiadavka na web spustí veľa výmen medzi aplikačným a databázovým serverom. VM sa navyše sťahujú medzi servermi, preto klasický hierarchický návrh nestačí a používa sa spine-leaf. ^C-87WZ04-19f1jgz
- **Čo znamená North-South prevádzka?** Názov vychádza z kreslenia schém: core a internet sú hore, servery dole. Patrí sem napr. používateľ, ktorý otvára web firmy; výmena medzi servermi v centre je east-west. ^C-87WZ04-1710t63
- **Čo znamená CEF (Cisco Express Forwarding)?** FIB je kópia smerovacej tabuľky upravená na rýchle hľadanie a adjacency table má hotové L2 hlavičky. Procesor preto nespracúva každý paket, čo by pri vysokej rýchlosti nestíhal. ^C-87WZ04-ocfaph
- **Čo znamená OpenFlow?** Kontrolér ním zapisuje pravidlá do flow tabuliek switchov, preto ide o southbound rozhranie. Je to otvorený štandard, takže jeden kontrolér môže riadiť zariadenia rôznych výrobcov. ^C-87WZ04-v8vdae
- **Čo znamená Northbound API?** Aplikácia povie, čo potrebuje, napr. prednosť pre video, a nemusí poznať jednotlivé switche. Najčastejšie ide o REST API; názov hovorí, že na schéme sú aplikácie nad kontrolérom. ^C-87WZ04-bttiz7
- **Čo znamená Southbound API?** Tadiaľto kontrolér posiela pravidlá, podľa ktorých zariadenia prepínajú pakety. Na schéme sú zariadenia pod kontrolérom, preto south, aplikácie nad ním, preto north. ^C-87WZ04-1rp401h
- **Čo znamená SDN kontrolér?** V tradičnej sieti má každé zariadenie vlastnú control plane a o ceste rozhoduje samo. Tu sa táto časť presunie na jedno miesto, takže zmenu politiky netreba zadávať na každý switch. ^C-87WZ04-1ad8m3r
- **Čo znamená Flow table?** Záznam má podmienku, napr. cieľovú IP alebo port, a akciu poslať, zahodiť či upraviť. Bežná MAC tabuľka rozhoduje len podľa cieľovej MAC, tu sa dá kombinovať viac polí hlavičky. ^C-87WZ04-19g0h5a
- **Čo znamená Group table?** Flow table naň odkáže tok a skupina vykoná spoločnú akciu, napr. pošle paket na viac portov. Pri zmene sa upraví jeden záznam namiesto všetkých tokov, ktoré ho používajú. ^C-87WZ04-1iahngh
- **Čo znamená Meter table?** Flow table určuje, kam paket pôjde, meter meria, ako rýchlo tok beží. Po prekročení nastavenej hodnoty môže pakety zahodiť, podobne ako policing v QoS. ^C-87WZ04-xwi0s3
- **Čo znamená Cisco ACI?** Pri spine-leaf je každý leaf spojený s každým spine, takže medzi servermi na rôznych leafoch je vždy rovnaký počet skokov. ANP opisuje, čo aplikácia potrebuje, a APIC z toho vytvorí pravidlá. ^C-87WZ04-6z7ofu
- **Čo znamená Device-based?** Chýba centrálny pohľad: skript musí ísť na každé zariadenie zvlášť a výsledok riadi programátor. Príkladom je Cisco OnePK, kde aplikácie pracujú priamo s IOS. ^C-87WZ04-vra3va
- **Čo znamená Controller-based?** Keďže kontrolér vidí celú topológiu, vyberie cestu lepšie než zariadenie, ktoré pozná len susedov. Aplikácie komunikujú len s ním; ako zálohu treba viac kontrolérov, inak je jediným bodom zlyhania. ^C-87WZ04-1lp3478
- **Čo znamená Policy-based?** Správca zadá pravidlo, napr. „video má prednosť“, a systém z neho sám vytvorí konfiguráciu zariadení. Pri controller-based treba takú funkciu obvykle naprogramovať. ^C-87WZ04-chwl2

## ENSA 14 – Automatizácia sietí

- **Čo znamená Automatizácia?** Príklad: jeden skript nastaví rovnakú VLAN na 100 switchoch bez preklepov, ktoré pri ručnej práci vznikajú. Od smart zariadenia sa líši tým, že sa nemusí samo rozhodovať podľa okolia. ^C-Q0D2JV-10wfulw
- **Čo znamená Smart device?** Potrebuje snímač alebo sieť na získanie informácie a program, ktorý podľa nej zmení správanie. Obyčajný časovač iba opakuje rovnaký úkon, preto smart nie je. ^C-Q0D2JV-1e35s5f
- **Čo znamená Key/value pár?** V JSON zápise `"hostname": "R1"` je kľúč `hostname` a hodnota `R1`. Vďaka kľúču program nájde údaj podľa mena, nezáleží na jeho poradí; rovnaký princíp má YAML aj XML. ^C-Q0D2JV-1a7753w
- **Čo znamená Samopopisný?** Z tagov `<hostname>R1</hostname>` hneď vidno význam hodnoty, lebo si ich autor pomenoval sám. V HTML tagy ako `<h1>` určujú časti webovej stránky a sú vopred dané. ^C-Q0D2JV-ggumtk
- **Čo znamená API?** Aplikácia na počasie si vypýta teplotu z cudzieho servera a dostane JSON, databázu ani kód servera pritom nevidí. Server tak môže vnútri čokoľvek zmeniť, kým dodrží dohodnutý formát. ^C-Q0D2JV-1mx6rba
- **Čo znamená Open / Public API?** Verejné neznamená bez obmedzení: často treba registráciu, API kľúč a platí limit počtu požiadaviek. Interné API sa naopak mimo firmy vôbec nedá použiť. ^C-Q0D2JV-1u8s1f8
- **Čo znamená Internal / Private API?** Prepája vlastné systémy, napr. sklad s účtovníctvom alebo mobilnú aplikáciu obchodníkov s databázou zákazníkov. Keďže ho nepoužíva nikto cudzí, firma ho môže meniť bez ohlasovania. ^C-Q0D2JV-1yf8j29
- **Čo znamená Partner API?** Je medzi verejným a interným: prístup má len ten, s kým je dohoda. Cestovka vďaka nemu vidí voľné izby a rezervuje ich priamo, bez telefonovania do hotela. ^C-Q0D2JV-9capbw
- **Čo znamená REST (Representational State Transfer)?** Operácie zodpovedajú metódam HTTP: POST vytvorí, GET prečíta, PUT alebo PATCH zmení, DELETE zmaže. Jedno z obmedzení je bezstavovosť, server si medzi požiadavkami klienta nepamätá. ^C-Q0D2JV-hn5rzj
- **Čo znamená API kľúč?** Posiela sa v hlavičke alebo v URL a server podľa neho spozná, ktorá aplikácia žiada. Ak sa dostane do verejného kódu, požiadavky pôjdu na účet majiteľa, preto sa tam nesmie ukladať. ^C-Q0D2JV-1u5vu2e
- **Čo znamená Agentless?** Príkladom je Ansible, ktorému stačí SSH; preto sa hodí na smerovače, kam sa program inštalovať nedá. Agent-based nástroje ako Puppet majú na zariadení program, ktorý si konfiguráciu sám sťahuje (pull). ^C-Q0D2JV-1xdsre
- **Čo znamená IBN (Intent-Based Networking)?** Pri SDN správca stále určuje pravidlá, pri IBN povie cieľ, napr. „hostia sa nedostanú na server miezd“, a systém nájde nastavenia. Navyše priebežne overuje, či cieľ platí. ^C-Q0D2JV-15onhss
- **Čo znamená Translation?** Zámer hovorí čo, nie ako, napr. „účtovníci majú prístup k serveru“. Systém z neho vytvorí politiky a overí, či sa neodporujú; na zariadeniach sa zatiaľ nič nemení. ^C-Q0D2JV-1k614od
- **Čo znamená Activation?** Z politík vzniknú konkrétne príkazy pre jednotlivé zariadenia a pošlú sa cez kontrolér. Správca ich nepíše ručne, takže pri stovkách switchov nevzniknú rozdiely. ^C-Q0D2JV-xy8j8y
- **Čo znamená Assurance?** Nasadením sa to nekončí: ak po výpadku linky pravidlo prestane platiť, systém to zistí z telemetrie a navrhne opravu. Vzniká tak uzavretý cyklus translation, activation, assurance. ^C-Q0D2JV-1lpio87
- **Čo znamená Underlay?** Underlay musí zabezpečiť len to, aby sa zariadenia navzájom dosiahli cez IP. Overlay nad ním vytvára tunely (napr. VXLAN), takže nová virtuálna sieť sa pridá bez prekladania káblov. ^C-Q0D2JV-14ohmgm
