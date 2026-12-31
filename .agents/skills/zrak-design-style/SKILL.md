---
name: zrak-design-style
description: >-
  UI and visual design conventions for the Zrak PWA (IndexCards carousel,
  active MainCard placeholder, always-open SubCards, metric-reading layout,
  scale-colored values, and matching 24h/14d forecast cards).
---

# Zrak – Slog oblikovanja (Design)

## 1. Razporeditev na strani

1. **Header** — blagovna znamka, gumb za osvežitev in lokacija (brez izbirnika teme).
2. **Main Picture** — glavna fotografija z vremenskimi sloji.
3. **IndexCards** — 5 kompaktnih tipk v eni vodoravno drsni vrstici brez drsnega traku.
4. **Placeholder (`#activeMainCardPlaceholder`)** — prikazuje samo trenutno aktivno glavno kartico; ostale so skrite (`hidden`).
5. **Koledar (`#calendarCard`)** — ura je obarvana z `var(--accent)`.
6. **TestingSwitches (`#photoSimulationControls`)** — samo pri lokalnem odpiranju prek `file://`, vključno z izbirnikom teme `#themeChoice` (privzeto vedno `"system"`).

## 2. `IndexCards`

- 5 tipk: **Vreme** (privzeto aktivna), **Temperatura**, **Padavine**, **Kakovost zraka**, **UV-indeks**.
- Vodoravno drsenje brez drsnega traku (`grid-auto-flow: column; grid-auto-columns: minmax(110px, 1fr); overflow-x: auto; scrollbar-width: none;`).
- Vse številčne vrednosti so **enake velikosti** (`.compact-reading` uporablja `font-size: inherit`).
- Ikone so poravnane z višino besedila (`.index-card-icon` `height: 0.85em`, `.index-card-weather-icon` `height: 1em`, pri tipki **Vreme** sredinsko poravnana).
- Neaktivne kartice: svetlo ozadje `var(--panel)`, obroba `var(--line)`, rahla senca `0 2px 3px rgb(0 0 0 / 9%)`.
- Aktivna kartica (`aria-pressed="true"`): `color-mix(in srgb, var(--accent) 16%, var(--soft))` in obroba `color-mix(in srgb, var(--accent) 55%, transparent)`.

## 3. Glavne kartice (`MainCards`) in podkartice (`SubCards`)

- Podkartice so **vedno prikazane** (glavne kartice brez razširjanja/strnjevanja, `.expand-icon` je skrit).
- Vodoravne ločilne črte (`border-top`) med glavno kartico in podkarticami oziroma napovedjo niso uporabljene; razmik je `8px` (`margin-bottom: 8px` / `margin-top: 8px`).
- Vsebinska delitev:
  - **Vreme (`#weatherCard`)**: naslov `Vreme - <stanje>`, podnaslov `Trenutno stanje in napoved za 24 ur`, 24-urna in 14-dnevna napoved.
  - **Temperatura (`#temperatureCard`)**: glavna kartica Temperatura, pod njo Zračni tlak in Veter.
  - **Padavine (`#precipitationCard`)**: glavna kartica Padavine, pod njo Vlažnost, Vidljivost in Oblačnost.
  - **Kakovost zraka (`#airQualityCard`)**: EAQI brez napisa `Indeks`, pod njim 6 onesnaževal.
  - **UV-indeks (`#uvCard`)**: UV-indeks brez napisa `indeks`, pod njim Sonce in Luna.

## 4. Vrednosti, enote in barve

- Velikost glavnih vrednosti: `font-size: min(8vw, 46px); font-weight: 650; letter-spacing: -0.04em; line-height: 1;`.
- Enota mere je vedno **poleg vrednosti zgoraj** znotraj `.metric-reading` (`display: flex; align-items: flex-start; gap: 3px;`), slog `.unit`: `font-size: 12px; font-weight: 500; color: var(--muted); margin-top: 0.55em;`.
- Barva vrednosti sledi lestvici prek `--index-color` in:
  ```css
  color: var(--index-color, var(--text));
  color: light-dark(
    color-mix(in srgb, var(--index-color, var(--text)), black 38%),
    color-mix(in srgb, var(--index-color, var(--text)), white 10%)
  );
  ```

## 5. Urna (24 ur) in dnevna (14 dni) napoved

- Obe uporabljata **enake kartice (kvadratke)**: `grid-auto-flow: column; grid-auto-columns: 74px; gap: 6px; overflow-x: auto;` brez drsnega traku.
- Kartice imajo enako svetlo ozadje `var(--panel)`, obrobo `var(--line)` in rahlo senco kot neaktivne `IndexCards`.
- Vrstni red znotraj kartice:
  1. Čas (`HH:MM`) ali ime dneva (brez `Danes`)
  2. Ikona vremena (`26px` / SVG `30px`)
  3. Temperatura (`°C` pri urni, min/max pri dnevni)
  4. Verjetnost padavin (`☂ XX%`)
  5. Veter (`XX km/h`)
  6. Ozka navigacijska puščica SVG za smer vetra (`windDirection + 180°`)
- Trenutna ura in trenutni dan dobita razred `.is-current` (posodabljanje vsako minuto v `Forecast.updateWeatherNowMarker()`) z enakim poudarkom kot aktivna tipka `IndexCard`.
