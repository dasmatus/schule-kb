// Externá časť maturity (EČ MS) 2027: formats, dates and past tests.
// Every number here comes from NIVaM's documents for 2026/2027 (links in
// SOURCES): "Maturita 2027 – Základné informácie" (september 2026), the test
// specifications 2026/2027 and the press release on the 2026 results.
// Past tests and keys: https://www2.nucem.sk/sk/merania/narodne-merania/maturita

const DL = 'https://www2.nucem.sk/dl/';

export const ARCHIVE = 'https://www2.nucem.sk/sk/merania/narodne-merania/maturita';

export const PASS_EC = 33; // EČ: more than 33 %
export const PASS_PFIC = 25; // PFIČ: more than 25 %

// Riadny termín; months are 0-based as in Date
export const DATES = [
  { id: 'gs-sjl', date: [2027, 1, 9], label: 'Generálna skúška eMaturity – SJL', minor: true },
  { id: 'gs-mat', date: [2027, 1, 10], label: 'Generálna skúška eMaturity – matematika', minor: true },
  { id: 'sjl', date: [2027, 2, 9], label: 'Slovenský jazyk a literatúra' },
  { id: 'anj', date: [2027, 2, 10], label: 'Anglický jazyk' },
  { id: 'mat', date: [2027, 2, 11], label: 'Matematika' },
  { id: 'apr', date: [2027, 3, 6], until: [2027, 3, 9], label: 'Náhradný termín', minor: true },
  { id: 'sep', date: [2027, 8, 2], until: [2027, 8, 7], label: 'Opravný a náhradný termín', minor: true },
];

// A part's items are numbered on in order; texts split a part into ukážky.
export const SUBJECTS = {
  sjl: {
    id: 'sjl',
    short: 'SJL',
    title: 'Slovenský jazyk a literatúra',
    route: '/externa-maturita/sjl',
    date: 'sjl',
    status: 'povinný predmet',
    blurb: 'Test na ôsmich ukážkach – čítanie s porozumením, jazyk aj literatúra. Bez pomôcok.',
    levels: {
      '': {
        minutes: 100,
        eMinutes: 110,
        parts: [{ label: 'Ukážky', texts: [8, 8, 8, 8, 8, 8, 8, 8], textLabel: 'Ukážka' }],
        weighting: 'items',
      },
    },
    facts: [
      ['Čas', '100 minút, elektronická forma 110 minút'],
      ['Úlohy', '64 = 40 s výberom odpovede (zo 4 možností) + 24 s krátkou odpoveďou'],
      ['Ukážky', '8: päť umeleckých (všetky literárne druhy), dve publicistické (alebo publicistická a administratívna) a jedna náučná'],
      ['Nesúvislý text', 'jedna ukážka je tabuľka, graf, anketa, program a pod.'],
      ['Pri každej ukážke', '5 úloh s výberom a 3 s krátkou odpoveďou'],
      ['Pomôcky', 'žiadne: ani slovníky, ani učebnice, nič tlačené ani elektronické'],
    ],
    pfic: [
      ['Čas', '150 minút'],
      ['Zadanie', '1 zo 4 tém, každá s určeným žánrom'],
      ['Žánre', 'úvaha, rozprávanie, umelecký opis, charakteristika osoby, beletrizovaný životopis, výklad, diskusný príspevok, slávnostný prejav'],
      ['Rozsah', '1,5 až 3 strany'],
      ['Pomôcky', 'Pravidlá slovenského pravopisu, Synonymický slovník, Krátky slovník slovenského jazyka'],
    ],
    topics: [
      ['Fonetika', ['J17 – Zásady slovenskej výslovnosti', 'J18 – Prozodické vlastnosti reči']],
      ['Ortografia', ['J13 – Ortografia']],
      ['Morfológia', ['J14 – Ohybné slovné druhy a gramatické kategórie', 'J15 – Neohybné slovné druhy', 'J16 – Podstatné mená']],
      ['Lexikológia', ['J20 – Obohacovanie slovnej zásoby', 'J21 – Frazeológia a lexikografia', 'J23 – Význam slova a jeho zložky', 'J24 – Synonymá, homonymá a antonymá']],
      ['Syntax', ['J25 – Hlavné a rozvíjacie vetné členy', 'J26 – Druhy viet', 'J27 – Nadvetná syntax a kompozícia textu']],
      ['Štylistika', ['J01 – Hovorový jazykový štýl', 'J02 – Umelecký jazykový štýl', 'J03 – Náučný jazykový štýl', 'J04 – Administratívny jazykový štýl', 'J05 – Publicistický jazykový štýl', 'J06 – Rečnícky jazykový štýl', 'J07 – Opisný slohový postup', 'J08 – Informačný slohový postup', 'J09 – Rozprávací slohový postup', 'J10 – Výkladový slohový postup']],
      ['Komunikácia', ['J12 – Komunikácia']],
      ['Dejiny jazyka', ['J28 – Vývin slovenského jazyka v spisovnom období', 'J29 – Jazyk a reč – vývin, jazykové rodiny', 'J30 – Národný jazyk a jeho formy']],
      ['Teória literatúry', ['L25 – Lyrika ako literárny druh', 'L26 – Epika ako literárny druh', 'L27 – Humor, satira, irónia a paródia', 'L29 – Literárne pojmy postava a rozprávač', 'L30 – Typy literárnych postáv']],
      ['Literárna história', ['Zoznam tém – literatúra']],
      ['Sloh (PFIČ)', ['PFIČ MS – výklad a kritériá', 'Kritériá na písanie úvahy', 'Diskusný príspevok – obsah a kritériá', 'Výklad vs. úvaha']],
    ],
    tests: [
      { year: 2026, code: '26 1403', test: `${DL}6367/261403_RT_SJL.pdf`, key: `${DL}6522/2026_kluc_SJL.pdf` },
      { year: 2025, code: '25 1403', test: `${DL}6064/251403_RT_SJL.pdf`, key: `${DL}6212/2025_kluc_SJL_web.pdf` },
      { year: 2024, code: '24 1403', test: `${DL}5768/24%201403_RT_SJL.pdf`, key: `${DL}5891/SJL_RT_2024_kluc.pdf` },
    ],
    extras: [
      ['Témy PFIČ 2026', `${DL}6366/2026_temy_SJL_3.pdf`],
      ['Kritériá hodnotenia PFIČ 2026', `${DL}6344/Kriteria%20na%20hodnotenie%20PFIC%20MS_SJL-MJL-UJL_2026_final.pdf`],
      ['Správa o výsledkoch SJL 2026', `${DL}6560/Sprava_SJL_2026_final.pdf`],
      ['Špecifikácia testu 2026/2027', `${DL}6547/Specifikacia_testu_VUJ_MS_2026_2027_web_final.pdf`],
    ],
    averages: [['všetci maturanti', 60.9], ['stredné priemyselné školy', 59.1], ['gymnáziá', 72.9]],
    tips: [
      '100 minút na 8 ukážok je asi 12 minút na ukážku.',
      'Úlohy s krátkou odpoveďou sa hodnotia podľa kľúča: píš presne v tvare, aký úloha žiada (slovo, číslo, tvar slova). Čo všetko kľúč uznáva, vidno v kľúčoch z minulých rokov.',
      'Prázdne políčko je vždy 0 bodov – za zlú odpoveď sa body neodpočítavajú.',
    ],
  },

  mat: {
    id: 'mat',
    short: 'MAT',
    title: 'Matematika',
    route: '/externa-maturita/matematika',
    date: 'mat',
    status: 'na SPŠ len dobrovoľný predmet',
    blurb: '30 príkladov za 150 minút s kalkulačkou a prehľadom vzorcov. Na SPŠ iba ako dobrovoľný predmet.',
    levels: {
      '': {
        minutes: 150,
        eMinutes: 160,
        parts: [{ label: 'Úlohy', texts: [30] }],
        weighting: 'items',
      },
    },
    facts: [
      ['Čas', '150 minút, elektronická forma 160 minút'],
      ['Úlohy', '30 = 20 s krátkou odpoveďou + 10 s výberom odpovede (1 správna z 5 možností)'],
      ['Obťažnosť', '7 – 9 ľahkých, 13 – 15 stredných, 7 – 9 obťažných úloh'],
      ['Pomôcky', 'písacie a rysovacie potreby, prehľad vzťahov na poslednom liste testu, kalkulačka'],
      ['Kalkulačka nesmie', 'byť v mobile, kresliť grafy, upravovať výrazy s premennými ani počítať korene rovníc'],
      ['Na SPŠ', 'iba dobrovoľný predmet; dobrovoľná EČ je úspešná pri viac ako 33 %'],
    ],
    blocks: [
      ['Základy matematiky', 7],
      ['Funkcie', 8],
      ['Planimetria', 6],
      ['Stereometria', 5],
      ['Kombinatorika, pravdepodobnosť, štatistika', 4],
    ],
    topics: [
      ['Základy matematiky', ['Faktoriál – úpravy a rovnice']],
      ['Funkcie a postupnosti', ['Definičný obor funkcie – pracovný list', 'Definičný obor funkcie – riešenia', 'Definičný obor a inverzná funkcia – DÚ', 'Postupnosti', 'Rekurentné postupnosti', 'Aritmetická postupnosť – poznámky', 'Geometrická postupnosť – poznámky']],
      ['Kombinatorika', ['Kombinatorika']],
    ],
    topicsNote: 'Postupnosti patria v cieľových požiadavkách do kapitoly Funkcie, faktoriál a kombinačné číslo do Základov matematiky aj do Kombinatoriky. Planimetriu, stereometriu a štatistiku trezor zatiaľ nemá.',
    tests: [
      { year: 2026, code: '26 1447', test: `${DL}6450/261447_RT_MAT.pdf`, key: `${DL}6506/2026_kluc_MAT.pdf` },
      { year: 2025, code: '25 1447', test: `${DL}6154/251447_RT_MAT.pdf`, key: `${DL}6198/2025_kluc_MAT_web.pdf` },
      { year: 2024, code: '24 1447', test: `${DL}5853/24%201447_RT_MAT.pdf`, key: `${DL}5893/MAT_RT_2024_kluc.pdf` },
    ],
    extras: [
      ['Správa o výsledkoch MAT 2026', `${DL}6561/Spr%C3%A1va_MAT_2026_final.pdf`],
      ['Špecifikácia testu 2026/2027', `${DL}6545/Specifikacia_testu_MAT_MS_2026_2027_web_final.pdf`],
      ['Cieľové požiadavky z matematiky (ŠPÚ 2019)', 'https://www.statpedu.sk/files/sk/svp/maturitne-skusky/platne-od-sk-r-2018/2019/cp_matematika_2019.pdf'],
    ],
    averages: [['všetci maturanti', 58.2], ['dobrovoľný predmet', 42.7], ['voliteľný predmet (gymnáziá)', 63.6]],
    tips: [
      '150 minút na 30 úloh je 5 minút na úlohu; ťažkú preskoč a vráť sa k nej.',
      'Prezri si prehľad vzťahov na poslednom liste testu ešte pred prvou úlohou, nech vieš, čo si nemusíš pamätať.',
      'Pri úlohách s výberom je 5 možností a nič sa neodpočítava: tipni, ak nevieš.',
    ],
  },

  anj: {
    id: 'anj',
    short: 'ANJ',
    title: 'Anglický jazyk',
    route: '/externa-maturita/anglictina',
    date: 'anj',
    status: 'povinný predmet, úroveň B1 alebo B2',
    blurb: 'Počúvanie, gramatika a lexika, čítanie. Na SPŠ si vyberáš úroveň B1 alebo B2.',
    levels: {
      B1: {
        minutes: 100,
        parts: [
          { label: 'Počúvanie s porozumením', minutes: 30, texts: [7, 6, 7], textLabel: 'Nahrávka' },
          { label: 'Gramatika a lexika', minutes: 25, texts: [10, 10], textLabel: 'Text' },
          { label: 'Čítanie s porozumením', minutes: 45, texts: [7, 6, 7], textLabel: 'Text' },
        ],
        weighting: 'parts',
      },
      B2: {
        minutes: 120,
        parts: [
          { label: 'Počúvanie s porozumením', minutes: 30, texts: [7, 6, 7], textLabel: 'Nahrávka' },
          { label: 'Gramatika a lexika', minutes: 45, texts: [20, 10, 10], textLabel: 'Text' },
          { label: 'Čítanie s porozumením', minutes: 45, texts: [7, 6, 7], textLabel: 'Text' },
        ],
        weighting: 'parts',
      },
    },
    facts: [
      ['B1', '100 minút, 60 úloh: počúvanie 20 (30 min) · gramatika a lexika 20 (25 min) · čítanie 20 (45 min); pokyny k úlohám po slovensky'],
      ['B2', '120 minút, 80 úloh: počúvanie 20 (30 min) · gramatika a lexika 40 (45 min) · čítanie 20 (45 min); pokyny k úlohám po anglicky'],
      ['Výsledok', 'každá z troch častí váži rovnako, aj keď má B2 v gramatike dvojnásobok úloh'],
      ['Počúvanie', '3 nahrávky, každá zaznie dvakrát; pravopisná chyba sa neráta, ak nemení význam slova'],
      ['Gramatika a čítanie', 'pravopisné a gramatické chyby sa neuznávajú'],
      ['Pomôcky', 'žiadne: ani slovníky, ani prekladače'],
      ['Certifikát', 'jazykový certifikát maturitu z angličtiny nenahrádza'],
    ],
    pfic: [
      ['Čas', '60 minút'],
      ['Zadanie', '1 úloha so štruktúrovaným zadaním (3 – 5 bodov)'],
      ['Rozsah B1', '160 – 180 slov (minimum 90)'],
      ['Rozsah B2', '200 – 220 slov (minimum 120)'],
    ],
    topics: [
      ['Ústna časť a témy', ['Zoznam tém – anglický jazyk', 'Tézy na maturitu – anglický jazyk']],
      ['Zadania', ['Maturitné zadania – B1', 'Maturitné zadania – B2']],
      ['Počúvanie', ['Maturitné nahrávky B1']],
      ['Online zdroje', ['bbc-learning-english', 'elllo-esl-lab', 'engvid', 'oxford-learners']],
    ],
    tests: [
      { year: 2026, level: 'B1', code: '26 1717', test: `${DL}6416/261717_RT_AJ_B1.pdf`, key: `${DL}6508/2026_kluc_AJB1.pdf`, audio: `${DL}6465/AJ%20B1_RT%202026_sj.mp3` },
      { year: 2026, level: 'B2', code: '26 1649', test: `${DL}6425/261649_RT_AJ_B2.pdf`, key: `${DL}6518/2026_kluc_AJB2.pdf`, audio: `${DL}6466/AJ%20B2_RT%202026.mp3` },
      { year: 2025, level: 'B1', code: '25 1717', test: `${DL}6115/251717_RT_AJ_B1.pdf`, key: `${DL}6200/2025_kluc_AJB1.pdf`, audio: `${DL}6139/AJB1_VJS.mp3` },
      { year: 2025, level: 'B2', code: '25 1649', test: `${DL}6117/251649_RT_AJ_B2.pdf`, key: `${DL}6210/2025_kluc_AJB2_web.pdf`, audio: `${DL}6143/AJB2_VJS.mp3` },
      { year: 2024, level: 'B1', code: '24 1717', test: `${DL}5784/24%201717_RT_AJ_B1.pdf`, key: `${DL}5901/AJB1_RT_2024_kluc.pdf`, audio: `${DL}5773/AJB1_VJS.mp3` },
      { year: 2024, level: 'B2', code: '24 1649', test: `${DL}5795/24%201649_RT_AJ_B2.pdf`, key: `${DL}5900/AJB2_RT_2024_kluc.pdf`, audio: `${DL}5774/AJB2.mp3` },
    ],
    extras: [
      ['Správa o výsledkoch ANJ 2026', `${DL}6562/Sprava_AJ_2026_final.pdf`],
      ['Špecifikácia testu B1 2026/2027', `${DL}6548/Specifikacia_testu_B1_MS_2026_2027_web_final.pdf`],
      ['Špecifikácia testu B2 2026/2027', `${DL}6544/Specifikacia_testu_B2_MS_2026_2027_web_final.pdf`],
    ],
    averages: [['B1', 62], ['B2', 78]],
    averagesNote: 'B2 „takmer 78 %“ podľa tlačovej správy NIVaM',
    tips: [
      'Pri počúvaní máš 2 minúty na prečítanie úloh: prečítaj ich všetky, kým nahrávka začne.',
      'V gramatike a čítaní musí byť odpoveď napísaná bez chyby, inak je to 0 bodov.',
      'Časy pri gramatike a čítaní sú len odporúčané; strážiť treba celkový čas testu.',
    ],
  },
};

export const SUBJECT_ORDER = ['sjl', 'anj', 'mat'];

export const SOURCES = [
  ['Maturita 2027 – Základné informácie (NIVaM, september 2026)', `${DL}6553/Z%C3%A1kladn%C3%A9%20inform%C3%A1cie%20MS%202027_final.pdf`],
  ['Výsledky maturitných testov 2026 (tlačová správa NIVaM)', `${DL}6525/V%C3%BDsledky%20maturitn%C3%BDch%20testov%202026_NIVaM_web.pdf`],
  ['Maturita na stránke NIVaM – archív testov a kľúčov', ARCHIVE],
];
