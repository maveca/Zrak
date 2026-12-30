---
name: zrak-coding-style
description: >-
  Coding conventions and architecture patterns for the Zrak vanilla JS PWA
  (no-build HTML templates in views/*.js, IIFE/object modules in js/*.js,
  CSS split by component, and service worker cache updates).
---

# Zrak – Slog pisanja kode

## 1. Splošna načela

- **Brez gradnje (zero-build)**: Čisti HTML, CSS in JavaScript (ES6+), brez bundlanja ali zunanjih knjižnic. Aplikacija mora delovati prek HTTPS/localhost in tudi neposredno prek `file://`.
- **Strogi način**: Vsaka `.js` datoteka se začne z `"use strict";`.
- **Oblikovanje**: Upoštevaj `.prettierrc.json` (`printWidth: 98`, dvojni narekovaji, podpičja, `htmlWhitespaceSensitivity: "ignore"`).
- **Jezik**: Besedila vmesnika, `aria-label`, sporočila o napakah in komentarji v kodi so v slovenščini. Imena datotek, ID-jev, razredov in funkcij so v angleščini.

## 2. Struktura predlog (`views/`)

- Predloge imajo končnico `.js`, da delujejo tudi prek `file://`.
- Vsaka datoteka vsebuje samo **statičen HTML** z oznako `/* HTML */` za označevanje sintakse:
  - **MainCards / glavne sekcije**: nastavijo vsebino z `document.getElementById("...").innerHTML = /* HTML */ \`...\`;`.
  - **SubCards / podkartice**: dodajo vsebino v vsebnik z `document.getElementById("...").insertAdjacentHTML("beforeend", /* HTML */ \`...\`);`.
- V `index.html` morajo biti vse predloge naložene z atributom `defer` **pred** skriptami iz `js/`. Glavna predloga (npr. `views/air-quality.js`) mora biti vedno pred svojimi podkarticami (npr. `views/air-quality/pm25.js`).

## 3. Struktura logike (`js/`)

- Brez ES modulov (`import`/`export`) — skripte se nalagajo prek `<script defer>` in izpostavljajo globalne imenske prostore:
  - **IIFE modul** (kadar ima zasebno stanje ali pomožne funkcije): `const Shared = (() => { ... return { ... }; })();`
  - **Preprost objekt** (kadar ni zasebnega stanja): `const IndexCard = { setupSelection() { ... }, update(...) { ... } };`
- Vstopna točka `js/app.js` je ovita v anonimni `(() => { ... })()` in povezuje ostale module.
- Za dostop do DOM in oblikovanje uporabljaj `Shared`:
  - `Shared.$("elementId")` namesto `document.getElementById`
  - `Shared.numeric(value)` za varno preverjanje števil (`Number.isFinite`)
  - `Shared.format(value, digits)` za slovenski format števil (`Intl.NumberFormat("sl-SI", ...)`)
  - `Shared.svgElement(name, attrs)` za ustvarjanje elementov SVG.
- **Varnost**: Podatke iz API-jev vedno vstavljaj s `textContent`, ne z `innerHTML`.

## 4. CSS (`css/`)

- Slogi so ločeni po delih vmesnika (`base.css`, `photo.css`, `index-card.css`, `cards.css`, `weather.css`, `precipitation.css`, `astronomy.css`, `calendar.css`, `responsive.css`).
- Nove stile dodaj v ustrezno datoteko glede na komponento, v `index.html` pa ohrani vrstni red (osnova najprej, `responsive.css` na koncu).

## 5. Service Worker in predpomnilnik

- Ko dodaš, preimenuješ ali odstraniš datoteko:
  1. Posodobi `<link>` / `<script defer>` v `index.html`.
  2. Posodobi seznam `FILES` v `js/files.js`.
  3. Zvišaj različico `CACHE` v `js/files.js` (npr. `v122` → `v123`).
