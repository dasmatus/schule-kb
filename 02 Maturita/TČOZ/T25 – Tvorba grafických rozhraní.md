---
okruh: "TČOZ"
stav: "vypracované"
tags: [maturita, TČOZ, IST, vypracovaná-téma]
---
# T25 – Tvorba grafických rozhraní

🎬 [Stiahnuť vysvetľujúce video (ZIP)](https://abitur.dasmat.us/video.html?t=T25)

> [!info] Oficiálne znenie okruhu (PDF sylabus)
> TVORBA GRAFICKÝCH ROZHRANÍ - druhy grafických prostredí, vývojové prostredie v režime tvorby aplikácie, základné komponenty, základné udalosti, transportná a relačná vrstva modelu OSI

## Druhy grafických prostredí

Grafické používateľské rozhranie (GUI) umožňuje ovládať aplikáciu oknami, tlačidlami, ponukami a formulármi. **Desktopové** GUI beží v operačnom systéme a používa jeho okná a súbory, **webové** sa vykresľuje v prehliadači a komunikuje so serverom a **mobilné** je prispôsobené dotyku, menšej obrazovke a senzorom. Všetky sú zvyčajne udalosťami riadené: používateľská akcia vyvolá obsluhu udalosti.

Pri návrhu treba myslieť na prístupnosť, čitateľnosť, konzistentné rozloženie, lokalizáciu, validáciu a oddelenie používateľského rozhrania od logiky aplikácie.

## Vývojové prostredie v režime tvorby aplikácie

IDE alebo GUI framework často ponúka návrhový režim (*designer*). Vývojár vyberie komponent z palety, umiestni ho na formulár, nastaví vlastnosti a priradí udalosti. Strom komponentov opisuje vnorenie a layout manager určuje, ako sa prvky prispôsobia veľkosti okna. Zdrojový režim obsahuje logiku handlerov, dát a volaní služieb; generovaný súbor sa nemá ručne upravovať, ak to framework nepredpokladá.

Bežný cyklus je návrh → nastavenie vlastností → pripojenie udalostí → zostavenie → spustenie v debug režime → test validácie a chybových stavov. GUI vlákno sa nemá blokovať dlhým sieťovým alebo súborovým výpočtom; taká úloha patrí do asynchrónnej operácie.

## Základné komponenty

- okno/formulár a kontajnery (panel, group box, layout),
- label/textový popis,
- textové pole a viacriadkový editor,
- tlačidlo a odkaz,
- zaškrtávacie políčko a prepínač/radio button,
- combo box, zoznam a tabuľka,
- menu, toolbar, stavový riadok a dialóg,
- progress bar, obrázok a notifikačné prvky.

Komponent má identifikátor, text, veľkosť, pozíciu, viditeľnosť a povolenie; tabuľka má navyše model dát a výber riadku. Vlastnosti nastavujeme tak, aby komponenty boli použiteľné klávesnicou aj čítačkou obrazovky.

## Základné udalosti

Udalosť môže byť kliknutie, načítanie formulára, zmena textu alebo výberu, stlačenie/uvoľnenie klávesu, pohyb/kliknutie myšou, zatvorenie okna alebo zmena veľkosti. Handler udalosti:

1. prečíta vstup,
2. overí formát a rozsah,
3. zavolá aplikačnú logiku,
4. zobrazí výsledok alebo zrozumiteľnú chybu.

Pri opakovanom pripojení handlera môže jedno kliknutie spustiť logiku viackrát, preto treba životný cyklus udalostí kontrolovať.

## Transportná a relačná vrstva OSI

**Transportná vrstva** poskytuje komunikáciu proces–proces. TCP vytvára spojenie, čísluje segmenty, potvrdzuje prijatie, riadi tok a pri strate opakuje dáta; UDP je bezspojový datagramový transport s menšou réžiou, ale bez zabudovanej spoľahlivosti. Porty rozlišujú aplikácie na jednom hostiteľovi. GUI klient môže napríklad odoslať HTTP požiadavku cez TCP alebo použiť UDP pre časovo citlivé dáta.

**Relačná vrstva** OSI vytvára, udržiava, synchronizuje a ukončuje logickú reláciu medzi aplikáciami; môže používať kontrolné body a obnovu. V praktickom TCP/IP modeli sa jej funkcie často spájajú s aplikačnou vrstvou a rieši ich konkrétny protokol alebo framework. Neznamená to, že relácia neexistuje, iba nie je vždy samostatná vrstva.

## Technológie GUI

| Prostredie | Technológie |
| --- | --- |
| desktop (Windows) | **WinForms**, WPF (XAML), WinUI |
| multiplatformové | .NET MAUI, Avalonia, Qt, Java Swing/JavaFX |
| web | HTML + CSS + JavaScript (React, Blazor) |
| mobil | Android (Kotlin, Jetpack Compose), iOS (Swift) |

## Visual Studio – režim návrhu (WinForms)

- **Toolbox** – paleta komponentov, ťahajú sa myšou na formulár
- **Properties** – vlastnosti komponentu; ikona blesku prepne na **udalosti**
- **Solution Explorer** – súbory projektu
- `Form1.cs` – môj kód (obsluhy udalostí), `Form1.Designer.cs` – kód
  vygenerovaný návrhárom (ručne sa neupravuje)
- dvojklik na komponent vytvorí obsluhu jeho predvolenej udalosti
- spustenie **F5** (s ladením), bod prerušenia **F9**

## Komponenty a ich vlastnosti

| Komponent | Predpona | Dôležité vlastnosti |
| --- | --- | --- |
| Button | `btn` | Text, Enabled |
| Label | `lbl` | Text, ForeColor |
| TextBox | `txt` | Text, Multiline, ReadOnly, PasswordChar |
| CheckBox | `chk` | Checked |
| RadioButton | `rb` | Checked (v skupine len jeden) |
| ComboBox | `cmb` | Items, SelectedItem, SelectedIndex |
| ListBox | `lst` | Items |
| NumericUpDown | `nud` | Value, Minimum, Maximum |
| DataGridView | `dgv` | DataSource, Rows |
| PictureBox | `pic` | Image, SizeMode |
| Timer | `tmr` | Interval, Enabled |

Spoločné vlastnosti: `Name`, `Text`, `Location`, `Size`, `Visible`,
`Enabled`, `BackColor`, `Font`, `Anchor`/`Dock` (správanie pri zmene veľkosti okna).

## Udalosti

| Udalosť | Kedy nastane |
| --- | --- |
| `Click` | kliknutie |
| `Load` | načítanie formulára (pred zobrazením) |
| `TextChanged` | zmena textu v TextBoxe |
| `SelectedIndexChanged` | zmena výberu v ComboBoxe / ListBoxe |
| `CheckedChanged` | zaškrtnutie / odškrtnutie |
| `KeyDown`, `KeyPress` | stlačenie klávesu |
| `MouseMove`, `MouseClick` | pohyb / klik myšou |
| `Tick` | uplynutie intervalu Timera |
| `FormClosing` | zatváranie okna (dá sa zrušiť) |

```csharp
private void Form1_Load(object sender, EventArgs e)
{
    cmbPrefix.Items.AddRange(new object[] { 24, 25, 26, 27, 28 });
    cmbPrefix.SelectedIndex = 0;
}

private void btnVypocitaj_Click(object sender, EventArgs e)
{
    int prefix = (int)cmbPrefix.SelectedItem;
    int hostia = (int)Math.Pow(2, 32 - prefix) - 2;
    lblVysledok.Text = $"/{prefix} → {hostia} hostí";
}

private void Form1_FormClosing(object sender, FormClosingEventArgs e)
{
    if (MessageBox.Show("Naozaj zavrieť?", "Koniec",
        MessageBoxButtons.YesNo) == DialogResult.No)
        e.Cancel = true;
}
```

`sender` je komponent, ktorý udalosť vyvolal, `e` nesie údaje o udalosti
(napr. stlačený kláves).

## Transportná vrstva – doplnenie

**Nadviazanie TCP spojenia** (*3-way handshake*): klient → `SYN`, server →
`SYN-ACK`, klient → `ACK`. **Ukončenie** štyrmi správami: `FIN` → `ACK` →
`FIN` → `ACK`.

Polia hlavičky TCP: zdrojový a cieľový port, poradové číslo (*sequence*),
číslo potvrdenia (*acknowledgment*), príznaky (SYN, ACK, FIN, RST), veľkosť
okna (*window* – riadenie toku), kontrolný súčet.

| Rozsah portov | Čísla | Príklad |
| --- | --- | --- |
| známe (*well-known*) | 0–1023 | 80 HTTP, 443 HTTPS, 22 SSH |
| registrované | 1024–49151 | 3306 MySQL, 3389 RDP |
| dynamické (klientske) | 49152–65535 | náhodný zdrojový port klienta |

**Socket** = IP adresa + port (napr. `192.168.10.5:51234`). Spojenie je
jednoznačne určené dvojicou socketov klienta a servera.

## Relačná vrstva – príklady

Udržiavanie relácie: prihlásenie do webovej aplikácie (session cookie), RPC
(vzdialené volanie procedúr), NetBIOS, kontrolné body pri dlhom prenose
(po výpadku sa pokračuje od posledného bodu), riadenie dialógu (simplex,
half-duplex, full-duplex).

## Doplnené z osnov

### Formulár a jeho vlastnosti

Formulár (`Form`) je okno aplikácie a kontajner pre komponenty. Aplikáciu spustí v `Program.cs` riadok `Application.Run(new Form1());`.

| Vlastnosť | Význam |
| --- | --- |
| `Text` | titulok okna |
| `Size`, `StartPosition` (`CenterScreen`) | veľkosť a miesto, kde sa okno objaví |
| `FormBorderStyle` (`FixedSingle`), `MaximizeBox` | či sa dá meniť veľkosť a maximalizovať |
| `BackColor`, `BackgroundImage`, `Font` | vzhľad |
| `AcceptButton` / `CancelButton` | tlačidlo, ktoré stlačí Enter / Esc |
| `KeyPreview` | formulár dostane stlačené klávesy skôr než komponenty |

Udalosti formulára: `Load`, `Shown`, `Resize`, `KeyDown`, `Paint`, `FormClosing`, `FormClosed`. Vlastnosti sa dajú meniť aj v kóde: `this.Text = "Kalkulačka"; this.BackColor = Color.LightGray;`. Ďalší formulár sa otvorí `new Form2().ShowDialog();` (modálne – blokuje pôvodné okno) alebo `Show()` (nemodálne).

### Timer – hodiny a pohyb objektu

Komponent `Timer` vyvoláva udalosť `Tick` každých `Interval` milisekúnd, kým je `Enabled = true` (`Start()` / `Stop()`). Beží v GUI vlákne, preto v `Tick` možno priamo meniť komponenty.

```csharp
int dx = 5;                                     // krok pohybu v pixeloch

private void Form1_Load(object sender, EventArgs e)
{
    tmrHodiny.Interval = 1000; tmrHodiny.Start();   // hodiny – každú sekundu
    tmrPohyb.Interval = 20;    tmrPohyb.Start();    // pohyb – 50-krát za sekundu
}

private void tmrHodiny_Tick(object sender, EventArgs e)
{
    lblCas.Text = DateTime.Now.ToString("HH:mm:ss");
}

private void tmrPohyb_Tick(object sender, EventArgs e)
{
    picLopta.Left += dx;                                        // posun
    if (picLopta.Right >= ClientSize.Width || picLopta.Left <= 0)
        dx = -dx;                                               // odraz od okraja
}
```

Pohyb klávesmi: v `KeyDown` formulára (`KeyPreview = true`) `if (e.KeyCode == Keys.Left) picLopta.Left -= 10;`.

### Kreslenie na plátno (Graphics)

Plátno je objekt `Graphics`, ktorý kreslí na formulár, `PictureBox` alebo bitmapu. Kreslí sa v udalosti `Paint` (`e.Graphics`), aby sa obsah po prekrytí okna znova vykreslil; prekreslenie vyvolá `Invalidate()`. Súradnice sú v pixeloch, bod (0, 0) je vľavo hore a y rastie nadol. `Pen` kreslí obrys, `Brush` výplň.

```csharp
private void Form1_Paint(object sender, PaintEventArgs e)
{
    Graphics g = e.Graphics;
    using Pen pero = new Pen(Color.Black, 2);
    g.DrawLine(pero, 10, 10, 200, 10);                  // úsečka (x1, y1, x2, y2)
    g.DrawRectangle(pero, 10, 30, 120, 60);             // štvoruholník (x, y, šírka, výška)
    g.DrawEllipse(pero, 150, 30, 60, 60);               // kružnica – elipsa vpísaná do štvorca
    g.FillEllipse(Brushes.Red, 230, 30, 60, 60);        // vyplnený kruh
    Point[] troj = { new Point(10, 200), new Point(110, 200), new Point(60, 120) };
    g.DrawPolygon(pero, troj);                          // trojuholník (mnohouholník)
    g.DrawString("Ahoj", new Font("Arial", 14), Brushes.Blue, 10, 210);
}
```

Kružnica so stredom (sx, sy) a polomerom r: `g.DrawEllipse(pero, sx - r, sy - r, 2 * r, 2 * r);`.

Rastrové obrázky: `pictureBox1.Image = Image.FromFile("foto.jpg");`, alebo `Bitmap bmp = new Bitmap("obrazok.png");` – `bmp.GetPixel(x, y)`, `bmp.SetPixel(x, y, Color.Red)`, `g.DrawImage(bmp, 0, 0)`; do bitmapy sa kreslí cez `Graphics.FromImage(bmp)`.

### Hlavička UDP a porovnanie s TCP

**UDP hlavička** má 8 B: zdrojový port, cieľový port, dĺžka a kontrolný súčet (po 16 bitov). **TCP hlavička** má 20 B (s voľbami až 60 B): porty, poradové číslo (sequence), číslo potvrdenia (acknowledgment), dĺžka hlavičky, príznaky (URG, ACK, PSH, RST, SYN, FIN), veľkosť okna, kontrolný súčet, urgent pointer.

| | TCP | UDP |
| --- | --- | --- |
| spojenie | spojovaný (3-way handshake) | bezspojový |
| spoľahlivosť | potvrdenia, stratené segmenty sa posielajú znova | žiadna, stratený datagram sa neopakuje |
| poradie | zoradí podľa poradových čísel | nezaručuje |
| riadenie toku | áno (okno) | nie |
| hlavička | 20–60 B | 8 B |
| jednotka | segment | datagram |
| použitie | HTTP/HTTPS, SSH, FTP, SMTP | DNS dopyty, DHCP, TFTP, VoIP, streamovanie, hry |

**Komunikácia v TCP:** odosielateľ čísluje bajty (sequence number), príjemca potvrdzuje číslom ďalšieho očakávaného bajtu (napr. dostal bajty 1–1000 → `ACK 1001`). Keď potvrdenie nepríde, kým vyprší časovač, segment sa odošle znova. **Okno** (window) určuje, koľko bajtov smie odosielateľ poslať bez čakania na potvrdenie; keď príjemca nestíha, okno zmenší (riadenie toku).

## Čo chcú osnovy

Požiadavky z učebných osnov, ktoré patria k tejto téme. ✅ je vo vypracovaní vyššie, ➕ je doplnené v časti Doplnené z osnov.

- ✅ Definovať používateľské rozhrania a rozlíšiť druhy grafických prostredí — *Druhy grafických prostredí*, *Technológie GUI* · Programovanie, 2. r.
- ✅ Vytvoriť GUI v návrhovom režime vývojového prostredia — *Visual Studio – režim návrhu (WinForms)* · Programovanie, 2. a 4. r.
- ✅ Pochopiť generovanie udalostí a ich obsluhu — *Udalosti* · Programovanie, 2. r.
- ➕ Vytvoriť formulár, nastaviť jeho vlastnosti a obslúžiť jeho udalosti — *Formulár a jeho vlastnosti* · Programovanie, 2. r.
- ✅ Používať komponenty label, button, textBox, checkBox, radioButton, comboBox a nastavovať ich vlastnosti — *Komponenty a ich vlastnosti* · Programovanie, 2. a 4. r.
- ➕ Používať komponent timer a pohybovať objektom — *Timer – hodiny a pohyb objektu* · Programovanie, 2. r.
- ➕ Vložiť plátno, kresliť základné útvary a pracovať s rastrovými obrázkami — *Kreslenie na plátno (Graphics)* · Programovanie, 3. r.
- ✅ Vymenovať úlohy transportnej vrstvy, vysvetliť porty a soketový pár — *Transportná a relačná vrstva OSI*, *Transportná vrstva – doplnenie* · Sieťové technológie, 2. r.
- ➕ Porovnať hlavičky TCP a UDP a vysvetliť komunikáciu v TCP — *Hlavička UDP a porovnanie s TCP* · Sieťové technológie, 2. r.

## Krátka ústna odpoveď

GUI môže byť desktopové, webové alebo mobilné a pracuje udalosťami. V návrhovom režime IDE rozmiestňujem komponenty, nastavujem vlastnosti a pripájam handlery; základom sú okná, labely, textové polia, tlačidlá, voľby, zoznamy a tabuľky. Udalosti sú napríklad kliknutie, zmena textu, kláves alebo zatvorenie. Transportná vrstva rieši komunikáciu procesov pomocou TCP/UDP a portov, relačná vrstva správu relácie; v TCP/IP sa často spájajú do aplikačnej vrstvy.

## Kontrolné otázky

> [!question]- Aké druhy grafických prostredí poznáš?
> Desktopové (WinForms, WPF), webové (HTML/CSS/JS), mobilné (Android, iOS).
> Všetky sú riadené udalosťami.

> [!question]- Ako vyzerá práca vo Visual Studiu v režime návrhu?
> Z Toolboxu ťahám komponenty na formulár, v okne Properties nastavujem
> vlastnosti a cez ikonu blesku priraďujem udalosti; kód obsluhy píšem do Form1.cs.

> [!question]- Vymenuj základné komponenty GUI.
> Form, Button, Label, TextBox, CheckBox, RadioButton, ComboBox, ListBox,
> DataGridView, PictureBox, MenuStrip, Timer.

> [!question]- Vymenuj základné udalosti.
> Click, Load, TextChanged, SelectedIndexChanged, CheckedChanged, KeyDown,
> MouseMove, Tick, FormClosing.

> [!question]- Čo sú parametre sender a e v obsluhe udalosti?
> `sender` – objekt, ktorý udalosť vyvolal; `e` – dodatočné údaje o udalosti.

> [!question]- Aké úlohy má transportná vrstva?
> Komunikácia proces–proces cez porty, segmentácia, pri TCP spoľahlivosť
> (potvrdzovanie, opakovanie), poradie a riadenie toku.

> [!question]- Ako prebieha nadviazanie TCP spojenia?
> 3-way handshake: SYN → SYN-ACK → ACK.

> [!question]- Akú úlohu má relačná vrstva?
> Vytvorenie, udržiavanie, synchronizácia (kontrolné body) a ukončenie relácie
> medzi aplikáciami; v TCP/IP je súčasťou aplikačnej vrstvy.

> [!question]- Aké vlastnosti formulára nastavuješ?
> Text (titulok), Size a StartPosition, FormBorderStyle a MaximizeBox, BackColor,
> AcceptButton/CancelButton, KeyPreview. Udalosti Load, Paint, KeyDown,
> FormClosing.

> [!question]- Ako funguje komponent Timer?
> Každých `Interval` ms vyvolá udalosť `Tick`, kým je zapnutý (`Start`/`Stop`).
> V `Tick` sa aktualizujú hodiny alebo posúva objekt (`Left += dx`).

> [!question]- Ako nakreslíš kružnicu a obdĺžnik vo WinForms?
> V udalosti `Paint` cez `e.Graphics`: `DrawRectangle(pero, x, y, š, v)` a
> `DrawEllipse(pero, sx - r, sy - r, 2*r, 2*r)`; `Pen` obrys, `Brush` výplň.

> [!question]- Aký je rozdiel medzi hlavičkou TCP a UDP?
> UDP má 8 B (porty, dĺžka, kontrolný súčet). TCP má 20–60 B a navyše poradové
> číslo, číslo potvrdenia, príznaky a okno, lebo zaručuje spoľahlivosť a poradie.

> [!question]- Ako TCP zaručuje spoľahlivý prenos?
> Čísluje bajty, príjemca potvrdzuje ACK s číslom ďalšieho očakávaného bajtu,
> nepotvrdené segmenty sa po vypršaní časovača posielajú znova, okno riadi tok.
