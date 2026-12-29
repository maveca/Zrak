# Zrak – mini PWA

## Kaj je vključeno
- Slovenski prikaz evropskega indeksa kakovosti zraka (EAQI).
- PM2,5, PM10, NO₂, O₃, CO in SO₂.
- Poskus uporabe trenutne lokacije; če dovoljenje ni dano, uporabi shranjeno lokacijo ali Ljubljano.
- Ime kraja trenutne GPS-lokacije prikaže s povratnim geokodiranjem prek BigDataCloud.
- Samodejno osveževanje na 30 minut.
- Priporočilo za sprehod združuje do tri nasvete glede na občuteno temperaturo, vlago, veter in sunke, vrsto in jakost padavin, vidljivost, UV-indeks in kakovost zraka. Upošteva tudi napoved za naslednje tri ure po lokalnem času kraja. Gre za samodejna pravila, ne za uradna opozorila.
- Izbira svetle, temne ali sistemske barvne teme.
- Glavna fotografija se glede na šest razredov EAQI spreminja od Bleda prek slovenske vasice, Ljubljanskega gradu s Kongresnega trga in avtoceste z gnečo do mesta v zmerni meglici ter industrijskega obrata z več dimnimi izpusti. Pri fotografijah, ki zahtevajo navedbo vira, sta avtor in licenca navedena v nogi aplikacije. Čez fotografije so vremenski sloji za padavine (rosenje kot pikice, tri stopnje dežja in snega ter toča), vidljivost/meglo, pokritost oblakov, tri zaporedne bliske ob nevihti ter toplo svetlobo ob zori in mraku; ponoči pa se uporabljajo ločene nočne različice vseh šestih fotografij brez dodatne zatemnitve. V lokalnem načinu za razvijalce (file://) je mogoče fotografije in sloje simulirati z izbirniki pod fotografijo; kartice s podatki pri tem ostanejo nespremenjene.
- Kartica Vreme prikazuje trenutno stanje in urno napoved s temperaturo ter hitrostjo vetra; ob razširitvi pokaže sedemdnevno napoved z ikonami, najvišjo in najnižjo temperaturo ter verjetnostjo padavin. Dež in pršenje sta označena oblakom z eno do tremi kapljicami glede na dnevno količino, sneg pa z eno do tremi snežinkami glede na intenziteto; verjetnost padavin je ločeno označena z marelico. Kartica Padavine izpostavi možnost padavin; ob razširitvi pokaže temperaturo, vlago, vidljivost, zračni tlak, veter in oblačnost. UV-indeks je samostojna kartica pod EAQI s priporočilom glede na vrednost; ob razširitvi prikaže sončne in lunine čase na ločenih 24-urnih časovnicah ter lunino meno in osvetljenost. Podatke o luni pridobiva iz USNO. Koledar prikaže trenutni datum in čas ter ob razširitvi cel mesec z navigacijo.
- Namestitev na začetni zaslon Androida, ko je aplikacija objavljena na HTTPS naslovu.

## Kako jo najlažje odpreš in namestiš
1. Vsebino ZIP-a razširi.
2. Datoteke objavi na statičnem gostovanju, ki podpira HTTPS (npr. GitHub Pages).
3. Na telefonu odpri objavljeni HTTPS naslov v Chromu.
4. Izberi meni ⋮ → »Dodaj na začetni zaslon« oziroma »Namesti aplikacijo«.

## Pomembno
To je prva delujoča osnova, ne medicinski ali uradni opozorilni sistem. Podatki kakovosti zraka in vremena prihajajo iz Open-Meteo API-jev ter so modelne ocene, ne nujno meritve najbližje merilne postaje. Sončni in lunini časi prihajajo iz USNO API-ja. Za prikaz imena kraja se trenutne GPS-koordinate pošljejo tudi storitvi BigDataCloud Reverse Geocoding API. Pragovi onesnaževal sledijo evropskemu indeksu kakovosti zraka EEA; CO je prikazan informativno in ni del EAQI. EAQI je evropska lestvica in ni enak ameriškemu AQI.
