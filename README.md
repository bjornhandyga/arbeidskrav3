# ☕ Java Beans - Der kode møter kaffe

**Arbeidskrav 3 - Frontend Utvikling**  
_Gokstad Akademiet_

En moderne kafé-nettside med programmeringstemasikk som kombinerer kaffe og kode i en unik brukeropplevelse.

## 🎯 Prosjektbeskrivelse

Java Beans er en fullstendig kafé-nettside bygget med ren HTML, CSS og vanilla JavaScript. Nettsiden har en kreativ programmeringstemasikk hvor hver kaffe er oppkalt etter programmeringsspråk og utviklingskonsepter.

### 🚀 Hovedfunksjoner

- **Responsiv design** - Fungerer perfekt på alle enheter
- **Programmeringstemasikk** - Kaffenavn som C#Shot, LatteScript, Debug Drip
- **Interaktive funksjoner** - Favoritter, bestillinger og kontaktskjemaer
- **Easter egg** - Konami code aktiverer Matrix-effekt
- **Typewriter-effekt** - Kode-inspirert tekstanimasjon

## 📁 Prosjektstruktur

```
webpage/
├── index.html          # Forside med hero-seksjon
├── menu.html           # Kaffemeny med 6 produkter
├── order.html          # Bestillingsside med skjema
├── about.html          # Om oss-side
├── thankyou.html       # Takk for bestilling-side
├── css/
│   └── style.css       # Hovedstylesheet
├── js/
│   └── script.js       # JavaScript-funksjonalitet
├── images/             # Bilder og ikoner
└── README.md           # Denne filen
```

## 🛠️ Teknologier

- **HTML5** - Semantisk oppmerking
- **CSS3** - Moderne styling med Grid og Flexbox
- **Vanilla JavaScript** - Ingen rammeverk eller biblioteker
- **Google Fonts** - Share Tech Mono for programmeringstemasikk
- **Responsive Design** - Mobile-first tilnærming

## 🎨 Design & Fargepalett

```css
--bg-primary: #0e0e10; /* Mørk bakgrunn */
--color-primary: #00ff99; /* Neon grønn */
--color-secondary: #ffb347; /* Varm oransje */
--color-accent: #ffffff; /* Ren hvit */
--color-panel: #262630; /* Panel bakgrunn */
```

## ⚡ JavaScript-funksjonalitet

### Forside

- **Easter Egg**: Konami code (↑↑↓↓←→←→BA) + 3 klikk på kaffekoppen
- **Typewriter-effekt**: Animert tekst med kursor

### Menyside

- **Kaffe-array**: 6 programmeringstemasikkede kaffesorter
- **Favoritter**: Toggle hjerte-ikon med localStorage
- **Dynamisk generering**: Loop gjennom produktarray

### Bestillingsside

- **Kvantitets-kontroller**: +/- knapper for hver kaffe
- **Sanntids totalpris**: Oppdateres automatisk
- **Bordnummer**: Prompt-dialog for bordnummer
- **Tøm bestilling**: Nullstill hele ordren

### Takkeside

- **Team-medlemmer**: For-loop gjennom team-array
- **Kontaktskjema**: Modal med meldingsfunksjon

## 🌟 Spesielle funksjoner

### Easter Egg aktivering

1. Trykk Konami code: `↑ ↑ ↓ ↓ ← → ← → B A`
2. Klikk på kaffekoppen 3 ganger
3. Nyt Matrix-regn effekten!

### Favoritter-system

- Klikk på hjerte-ikonet på menyskortene
- Favoritter lagres i localStorage
- Visuell tilbakemelding med alert-meldinger

## 📱 Responsivt design

- **Desktop**: Full layout med store bilder
- **Tablet** (≤768px): Tilpasset layout og reduserte størrelser
- **Mobil** (≤480px): Enkelt-kolonne layout og optimerte bilder

## 🚀 Kom i gang

1. **Klon repositoriet**:

   ```bash
   git clone https://github.com/bjornhandyga/arbeidskrav3.git
   ```

2. **Naviger til prosjektmappen**:

   ```bash
   cd arbeidskrav3/webpage
   ```

3. **Start lokal server**:

   ```bash
   python3 -m http.server 8000
   ```

4. **Åpne i nettleser**:
   ```
   http://localhost:8000
   ```

## 🎯 Krav oppfylt

### Tekniske krav

- ✅ **HTML**: Semantisk oppmerking og god struktur
- ✅ **CSS**: Layout, typografi og responsivitet (ingen rammeverk)
- ✅ **Vanilla JavaScript**: Funksjonalitet på hver side
- ✅ **Responsivitet**: Fungerer på mobil og desktop
- ✅ **Universell utforming**: Kontraster, lesbarhet og alt-tekster

### JavaScript-funksjonalitet

- ✅ **Forside**: Easter egg + valgfri funksjonalitet (typewriter)
- ✅ **Menyside**: Kaffe-array, favoritter med if/else og alerts
- ✅ **Bestillingsside**: Counter, totalpris, tøm-knapp, bordnummer-prompt
- ✅ **Takkeside**: Team-array med for-loop, kontaktskjemaer

## 🤝 Bidrag

Dette er et skoleprosjekt for Gokstad Akademiet. Prosjektet demonstrerer ferdigheter innen frontend-utvikling med fokus på ren HTML, CSS og JavaScript.

---

_Laget med ❤️ og mye kaffe av frontend-utviklingsstudenter ved Gokstad Akademiet_
