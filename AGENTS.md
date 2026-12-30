# Zrak – Navodila za agente (AGENTS.md)

## Glavni deli vmesnika (UI)

Aplikacija je razdeljena na naslednjih šest logičnih delov, razporejenih od zgoraj navzdol v `index.html`:

1. **Header** (`<header>` v `index.html`)
   - Blagovna znamka `ZRAK`, gumb za osvežitev (`#refresh`), prikaz lokacije (`#location`) in izbira barvne teme (`#themeChoice`: svetla, temna, sistem).
   - Pod glavo je po potrebi prikazano obvestilo o shranjenih podatkih brez povezave (`#dataNotice`).
   - Logika: `js/theme.js`, `js/places.js`, `js/offline.js`, `js/app.js`.

2. **Main Picture** (`<figure class="photo" id="weatherPhoto">`)
   - Glavna fotografija lokacije/kakovosti zraka (dnevne v `assets/`, nočne v `night-assets/`) z vremenskimi sloji (padavine, megla, oblaki, bliskanje, zora/mrak).
   - Predloga: `views/photo.js`.
   - Slogi: `css/photo.css`.
   - Logika: `js/photo.js`, `js/photo-effects.js`.

3. **IndexCards** (`<div class="index-cards">`)
   - Štirje kompaktni gumbi za hiter pregled in izbiro kazalnika (`aria-pressed`):
     - Temperatura (`#temperatureIndexCard`) — `views/index-card/temperature.js`
     - Padavine (`#precipitationIndexCard`) — `views/index-card/precipitation.js`
     - Kakovost zraka (`#airQualityIndexCard`) — `views/index-card/air-quality.js`
     - UV-indeks (`#uvIndexCard`) — `views/index-card/uv.js`
   - Slogi: `css/index-card.css`.
   - Logika: `js/index-card.js`.

4. **TestingSwitches** (`<fieldset class="photo-simulation" id="photoSimulationControls" hidden>`)
   - Kontrolniki za lokalno simulacijo fotografij in vremenskih slojev (vidni samo pri lokalnem odpiranju prek `file://`), skupaj z opombo `#photoSimulationNote`.
   - Predloga: `views/photo/simulation.js`.
   - Logika: `js/photo.js`.

5. **MainCards** (glavne kartice na strani)
   - `<details id="weatherCard">` — trenutno vreme, urna napoved in priporočilo (`views/weather.js`, `css/weather.css`, `js/weather.js`, `js/forecast.js`).
   - `<details id="precipitationCard">` — verjetnost padavin (`views/precipitation.js`, `css/precipitation.css`).
   - `<section id="airQualityCard">` — evropski indeks kakovosti zraka EAQI in priporočilo za sprehod (`views/air-quality.js`, `css/cards.css`, `js/air-quality.js`).
   - `<details id="uvCard">` — UV-indeks in astronomski podatki (`views/astronomy.js`, `css/astronomy.css`, `js/astronomy.js`).
   - `<details id="calendarCard">` — trenutni datum/čas in mesečni koledar (`views/calendar.js`, `css/calendar.css`, `js/calendar.js`).

6. **SubCards** (podkartice znotraj razširjenih `MainCards`)
   - `views/weather/daily-forecast.js` — sedemdnevna vremenska napoved v `weatherCard`.
   - `views/precipitation/` — `temperature.js`, `humidity.js`, `visibility.js`, `pressure.js`, `wind.js`, `cloud-cover.js` v `precipitationCard`.
   - `views/air-quality/` — `pm25.js`, `pm10.js`, `no2.js`, `o3.js`, `co.js`, `so2.js` v `airQualityCard`.
   - `views/astronomy/` — `sun.js` in `moon.js` v `uvCard`.

## Ključna pravila pri delu s kodo

- Projekt nima gradnje (build step) in deluje tudi neposredno prek `file://`.
- Predloge HTML so v datotekah `views/**/*.js` z oznako `/* HTML */` in morajo biti v `index.html` naložene z `defer` **pred** skriptami iz `js/`.
- Dinamične podatke iz API-jev vedno vstavljaj s `textContent`, nikoli z `innerHTML`.
- Ob dodajanju, odstranjevanju ali spreminjanju datotek uskladi seznam `FILES` in zvišaj različico `CACHE` v `js/files.js`.
- Uporabniški vmesnik in komentarji so v slovenščini.
- Oblikovanje kode sledi `.prettierrc.json` (`printWidth: 98`, `htmlWhitespaceSensitivity: "ignore"`, `endOfLine: "auto"`).
