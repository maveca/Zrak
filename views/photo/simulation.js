"use strict";

document.getElementById("photoSimulationControls").innerHTML = /* HTML */ `
  <legend>Preizkusi prikaz fotografije</legend>
  <label for="photoAirQualityMode">
    Kakovost zraka
    <select id="photoAirQualityMode">
      <option value="auto">Dejanska</option>
      <option value="0">Dobra · 0–20</option>
      <option value="1">Zadovoljiva · 21–40</option>
      <option value="2">Zmerna · 41–60</option>
      <option value="3">Slaba · 61–80</option>
      <option value="4">Zelo slaba · 81–100</option>
      <option value="5">Izjemno slaba · nad 100</option>
    </select>
  </label>
  <label for="photoPrecipitationMode">
    Padavine
    <select id="photoPrecipitationMode">
      <option value="auto">Dejanske</option>
      <option value="none">Brez</option>
      <option value="drizzle">Rosenje · pikice</option>
      <option value="light-rain">Rahel dež</option>
      <option value="moderate-rain">Zmeren dež</option>
      <option value="heavy-rain">Močan dež</option>
      <option value="light-snow">Rahel sneg</option>
      <option value="snow">Zmeren sneg</option>
      <option value="heavy-snow">Močan sneg</option>
      <option value="hail">Toča</option>
      <option value="heavy-hail">Močna toča</option>
    </select>
  </label>
  <label for="photoVisibilityMode">
    Vidljivost
    <select id="photoVisibilityMode">
      <option value="auto">Dejanska</option>
      <option value="good">Dobra · 10 km</option>
      <option value="reduced">Zmanjšana · 3 km</option>
      <option value="fog">Megla · 0,8 km</option>
      <option value="dense-fog">Gosta · 0,1 km</option>
    </select>
  </label>
  <label for="photoLightningMode">
    Bliskanje
    <select id="photoLightningMode">
      <option value="auto">Dejansko</option>
      <option value="off">Izklopljeno</option>
      <option value="on">Vklopljeno</option>
    </select>
  </label>
  <label for="photoDayPhaseMode">
    Del dneva
    <select id="photoDayPhaseMode">
      <option value="auto">Dejanski</option>
      <option value="morning">Jutro</option>
      <option value="midday">Opoldne</option>
      <option value="evening">Večer</option>
      <option value="night">Noč</option>
    </select>
  </label>
  <label for="photoCloudinessMode">
    Oblačnost
    <select id="photoCloudinessMode">
      <option value="auto">Dejanska</option>
      <option value="0">Jasno · 0%</option>
      <option value="25">Malo · 25%</option>
      <option value="50">Polovično · 50%</option>
      <option value="75">Večinoma · 75%</option>
      <option value="100">Oblačno · 100%</option>
    </select>
  </label>
  <label for="themeChoice">
    Barvna tema
    <select id="themeChoice" aria-label="Barvna tema">
      <option value="system" selected>Sistemska</option>
      <option value="light">Svetla</option>
      <option value="dark">Temna</option>
    </select>
  </label>
`;
