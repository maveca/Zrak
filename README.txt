# Zrak – mini PWA

## Kaj je vključeno
- Slovenski prikaz evropskega indeksa kakovosti zraka (EAQI).
- PM2,5, PM10, NO₂, O₃, CO in SO₂.
- Poskus uporabe trenutne lokacije; če dovoljenje ni dano, uporabi shranjeno lokacijo ali Ljubljano.
- Ime kraja trenutne GPS-lokacije prikaže s povratnim geokodiranjem prek BigDataCloud.
- Samodejno osveževanje na 30 minut.
- Prikaz zadnjih shranjenih podatkov brez povezave in samodejna osvežitev ob vrnitvi povezave.
- Priporočilo za sprehod združuje do tri nasvete glede na občuteno temperaturo, vlago, veter in sunke, vrsto in jakost padavin, vidljivost, UV-indeks in kakovost zraka. Upošteva tudi napoved za naslednje tri ure po lokalnem času kraja. Gre za samodejna pravila, ne za uradna opozorila.
- Izbira svetle, temne ali sistemske barvne teme.
- Glavna fotografija se glede na šest razredov EAQI spreminja od Bleda prek slovenske vasice, Ljubljanskega gradu s Kongresnega trga in avtoceste z gnečo do mesta v zmerni meglici ter industrijskega obrata z več dimnimi izpusti. Pri fotografijah, ki zahtevajo navedbo vira, sta avtor in licenca navedena v nogi aplikacije. Čez fotografije so vremenski sloji za padavine (rosenje kot pikice, tri stopnje dežja in snega ter toča), vidljivost/meglo, pokritost oblakov, tri zaporedne bliske ob nevihti ter toplo svetlobo ob zori in mraku; ponoči pa se uporabljajo ločene nočne različice vseh šestih fotografij brez dodatne zatemnitve. V lokalnem načinu za razvijalce (file://) je mogoče fotografije in sloje simulirati z izbirniki pod fotografijo; kartice s podatki pri tem ostanejo nespremenjene.
- Kartica Vreme prikazuje trenutno stanje in urno napoved s temperaturo ter hitrostjo vetra; ob razširitvi pokaže sedemdnevno napoved z ikonami, najvišjo in najnižjo temperaturo ter verjetnostjo padavin. Dež in pršenje sta označena oblakom z eno do tremi kapljicami glede na dnevno količino, sneg pa z eno do tremi snežinkami glede na intenziteto; verjetnost padavin je ločeno označena z marelico. Kartica Padavine izpostavi možnost padavin; ob razširitvi pokaže temperaturo, vlago, vidljivost, zračni tlak, veter in oblačnost. UV-indeks je samostojna kartica pod EAQI s priporočilom glede na vrednost; ob razširitvi prikaže sončne in lunine čase na ločenih 24-urnih časovnicah ter lunino meno in osvetljenost. Podatke o luni pridobiva iz USNO. Koledar prikaže trenutni datum in čas ter ob razširitvi cel mesec z navigacijo.
- Namestitev na začetni zaslon Androida, ko je aplikacija objavljena na HTTPS naslovu.

## Delovanje brez povezave

Ob prvi uporabi s povezavo počakaj, da se prikažejo meritve. Za odpiranje
nameščene PWA brez povezave se mora najprej zaključiti namestitev service workerja.
Lokalni index.html lahko še vedno odpreš neposredno iz iste mape.

Brskalnik v localStorage pod ključem zrak.measurements.v1 hrani zadnje uspešne
podatke za eno lokacijo, njene koordinate in čase shranjevanja. Zrak in vreme
se posodabljata ločeno. Če kateri od virov ni dosegljiv, aplikacija uporabi
shranjene podatke le ob ujemanju koordinat. Lunine podatke uporabi le za isti datum.
Če shranjevanje ni dovoljeno, ostane kopija na voljo samo do zaprtja ali ponovnega
nalaganja strani.

Opozorilo nad fotografijo pove, kateri podatki so shranjeni. Čas meritve je
naveden po lokalnem času kraja, čas shranjevanja po uri naprave. Podatki nimajo
samodejnega roka brisanja. Shranjene napovedi imajo datume, priporočila na
podlagi starih podatkov pa se ne prikazujejo.

Za preizkus izklopi povezavo, še enkrat odpri aplikacijo in preveri opozorilo
ter shranjene vrednosti. Ob ponovni povezavi se aplikacija sama poskusi osvežiti.

## Razporeditev kode

Za lokalni preizkus z dvoklikom odpri index.html. Ob njem ohrani mape views/,
css/, js/, assets/ in night-assets/. Za prikaz strani ne potrebuješ strežnika
ali gradnje projekta. Za sveže podatke potrebuješ internetno povezavo.
Predpomnilnik PWA lahko preizkusiš prek localhosta ali HTTPS.

- index.html določa vrstni red kartic ter vsebuje glavo in nogo strani.
- views/ vsebuje predloge HTML, css/ pa sloge po delih vmesnika.
- js/app.js povezuje lokacijo, osveževanje in prikaz meritev.
- js/offline.js hrani zadnje podatke, preverja ujemanje lokacije in prikazuje opozorilo.
- js/places.js določa lokacijo. js/api.js vsebuje omrežne zahtevke in časovno omejitev.
- js/air-quality.js prikazuje kakovost zraka in priporočila glede na EAQI.
- js/weather.js, js/forecast.js in js/conditions.js prikazujejo vreme, napoved in ikone.
- js/advice.js pripravlja vremenska priporočila in opis trenda zračnega tlaka.
- js/scales.js določa lestvice in barve. js/gauges.js izriše merilnike.
- js/photo.js izbira fotografijo in simulacijo. js/photo-effects.js prikazuje vremenske učinke.
- js/astronomy.js prikazuje sonce in luno. js/calendar.js skrbi za koledar in uro.
- js/theme.js nastavlja temo. js/shared.js vsebuje skupne funkcije.

## Urejanje kartic

Za spremembo vsebine vremenske kartice odpri views/weather.js. Med obrnjenima
narekovajema je običajen HTML. Pripadajoči slogi so v css/weather.css,
prikaz meritev pa ureja js/weather.js.

Glavne predloge so v views/, posamezne dele pa najdeš v istoimenskih podmapah.

- views/air-quality/ vsebuje šest kvadratov za onesnaževala, na primer pm25.js.
- views/precipitation/ vsebuje temperaturo, vlažnost, vidljivost, tlak, veter in oblačnost.
- views/astronomy/ vsebuje ločeni kartici za sonce in luno.
- views/weather/daily-forecast.js vsebuje razdelek za sedemdnevno napoved.
- views/photo/simulation.js vsebuje izbirnike za lokalni preizkus fotografije.

Vrstni red kvadratov določa vrstni red skript v index.html. Najprej naloži
glavno predlogo, na primer views/precipitation.js, nato predloge iz njene podmape.

Predloge imajo končnico .js, da jih brskalnik lahko naloži tudi prek file://.
V index.html jih ohrani pred skriptami iz js/. Atribut defer zagotovi, da se
izvedejo po razčlenitvi HTML-ja in v zapisanem vrstnem redu. Predloge vsebujejo
samo statično vsebino. Podatke iz API-jev vstavljaj s textContent.

## Posodobitev predpomnilnika

Datoteka sw.js v korenu naloži js/files.js in js/events.js. Tako service worker
pokriva tudi index.html in mape zunaj js/. Brskalnik ti skripti naloži sam.

1. Ob dodajanju ali odstranjevanju virov uskladi poti v index.html in js/files.js.
2. Ob spremembi predpomnjenih datotek zvišaj različico CACHE v js/files.js.
3. Obnašanje pri namestitvi, aktivaciji in branju iz predpomnilnika spremeni v js/events.js.

## Kako jo najlažje odpreš in namestiš
1. Vsebino ZIP-a razširi.
2. Datoteke objavi na statičnem gostovanju, ki podpira HTTPS (npr. GitHub Pages).
3. Na telefonu odpri objavljeni HTTPS naslov v Chromu.
4. Izberi meni ⋮ → »Dodaj na začetni zaslon« oziroma »Namesti aplikacijo«.

## Pomembno
To je prva delujoča osnova, ne medicinski ali uradni opozorilni sistem. Podatki kakovosti zraka in vremena prihajajo iz Open-Meteo API-jev ter so modelne ocene, ne nujno meritve najbližje merilne postaje. Sončni in lunini časi prihajajo iz USNO API-ja. Za prikaz imena kraja se trenutne GPS-koordinate pošljejo tudi storitvi BigDataCloud Reverse Geocoding API. Pragovi onesnaževal sledijo evropskemu indeksu kakovosti zraka EEA; CO je prikazan informativno in ni del EAQI. EAQI je evropska lestvica in ni enak ameriškemu AQI.
