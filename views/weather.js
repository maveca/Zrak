"use strict";

document.getElementById("weatherCard").innerHTML = /* HTML */ `
  <summary class="hero-summary">
    <div class="weather-summary-main">
      <div class="weather-heading-row">
        <div class="weather-title" id="weatherTitle">Vreme - trenutno stanje</div>
        <div class="weather-temperature" id="weatherTemperature">—</div>
        <div class="weather-description" id="weatherCondition">Pridobivam podatke …</div>
        <div class="weather-unit">°C</div>
      </div>
      <div
        class="weather-timeline"
        id="weatherTimeline"
        role="list"
        aria-label="Vremenska napoved po urah"
      ></div>
      <p class="weather-advice" id="weatherAdvice">Pridobivam vremenske podatke …</p>
      <div class="weather-footer-row">
        <p class="weather-feels" id="weatherFeels">Občutena temperatura še ni na voljo.</p>
        <span class="expand-icon" aria-hidden="true"></span>
      </div>
    </div>
  </summary>
`;
