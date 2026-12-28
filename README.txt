# Zrak – mini PWA

## Kaj je vključeno
- Slovenski prikaz evropskega indeksa kakovosti zraka (EAQI).
- PM2,5, PM10, NO₂, O₃, CO in SO₂.
- Poskus uporabe trenutne lokacije; če dovoljenje ni dano, uporabi Ljubljano.
- Samodejno osveževanje na 30 minut.
- Izbira svetle, temne ali sistemske barvne teme.
- Fotografija narave kot ilustrativno vizualno središče; podrobnosti onesnaževal so razširljive.
- EAQI in posamezni kazalniki imajo številčno skalo, pragove, oznake in kazalec; vreme prikazuje temperaturo, občuteno temperaturo, dnevni minimum/maksimum, veter in UV-indeks.
- Namestitev na začetni zaslon Androida, ko je aplikacija objavljena na HTTPS naslovu.

## Kako jo najlažje odpreš in namestiš
1. Vsebino ZIP-a razširi.
2. Datoteke objavi na statičnem gostovanju, ki podpira HTTPS (npr. GitHub Pages).
3. Na telefonu odpri objavljeni HTTPS naslov v Chromu.
4. Izberi meni ⋮ → »Dodaj na začetni zaslon« oziroma »Namesti aplikacijo«.

## Pomembno
To je prva delujoča osnova, ne medicinski ali uradni opozorilni sistem. Podatki prihajajo iz Open-Meteo Air Quality API in Weather API ter so modelne ocene, ne nujno meritve najbližje merilne postaje. Pragovi onesnaževal sledijo evropskemu indeksu kakovosti zraka EEA; CO je prikazan informativno in ni del EAQI. EAQI je evropska lestvica in ni enak ameriškemu AQI.
