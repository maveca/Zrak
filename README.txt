# Zrak – mini PWA

## Kaj je vključeno
- Slovenski prikaz evropskega indeksa kakovosti zraka (EAQI).
- PM2,5, PM10, NO₂, O₃, CO in SO₂.
- Poskus uporabe trenutne lokacije; če dovoljenje ni dano, uporabi shranjeno lokacijo ali Ljubljano.
- Ime kraja trenutne GPS-lokacije prikaže s povratnim geokodiranjem prek BigDataCloud.
- Samodejno osveževanje na 30 minut.
- Izbira svetle, temne ali sistemske barvne teme.
- Glavna fotografija se glede na šest razredov EAQI spreminja od Bleda prek slovenske vasice, Ljubljanskega gradu s Kongresnega trga in ljubljanske tovarne do površinskega kopa lignita ter TE-TOL. Pri fotografijah, ki zahtevajo navedbo vira, sta pod sliko navedena avtor in licenca. Čez fotografije so vremenski sloji za padavine (rosenje kot pikice, tri stopnje dežja in snega ter toča), vidljivost/meglo, pokritost oblakov, bliske ob nevihti ter toplo svetlobo ob zori in mraku oziroma zatemnitev ponoči. V lokalnem načinu za razvijalce (file://) je mogoče fotografije in sloje simulirati z izbirniki pod fotografijo; kartice s podatki pri tem ostanejo nespremenjene.
- EAQI, vremenske razmere in koledar so prikazani v razširljivih karticah. Koledar prikazuje trenutni čas in datum ter ob razširitvi celoten mesec z navigacijo na prejšnji in naslednji mesec. Vreme vključuje opis stanja in ikonsko napoved za naslednjih šest ur z označenim trenutnim časom, praktično priporočilo za sprehod, temperaturo, občuteno temperaturo, dnevni minimum/maksimum, vlago, vidljivost z lestvico od dobre vidljivosti do goste megle, padavine, trend zračnega tlaka, veter, oblačnost in UV-indeks.
- Namestitev na začetni zaslon Androida, ko je aplikacija objavljena na HTTPS naslovu.

## Kako jo najlažje odpreš in namestiš
1. Vsebino ZIP-a razširi.
2. Datoteke objavi na statičnem gostovanju, ki podpira HTTPS (npr. GitHub Pages).
3. Na telefonu odpri objavljeni HTTPS naslov v Chromu.
4. Izberi meni ⋮ → »Dodaj na začetni zaslon« oziroma »Namesti aplikacijo«.

## Pomembno
To je prva delujoča osnova, ne medicinski ali uradni opozorilni sistem. Podatki prihajajo iz Open-Meteo Air Quality API in Weather API ter so modelne ocene, ne nujno meritve najbližje merilne postaje. Za prikaz imena kraja se trenutne GPS-koordinate pošljejo tudi storitvi BigDataCloud Reverse Geocoding API. Pragovi onesnaževal sledijo evropskemu indeksu kakovosti zraka EEA; CO je prikazan informativno in ni del EAQI. EAQI je evropska lestvica in ni enak ameriškemu AQI.
