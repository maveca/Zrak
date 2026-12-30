"use strict";

document.getElementById("weatherPhoto").innerHTML = /* HTML */ `
  <img hidden alt="" fetchpriority="high" />
  <div class="weather-photo-effects" aria-hidden="true">
    <div class="photo-cloud-effect" id="photoCloudEffect"></div>
    <div class="photo-time-of-day-effect"></div>
    <div class="photo-fog-effect"></div>
    <div class="photo-rain-effect"></div>
    <div class="photo-snow-effect"></div>
    <div class="photo-hail-effect"></div>
    <div class="photo-lightning-effect"></div>
  </div>
  <figcaption class="photo-weather-label" aria-live="polite">
    <span id="photoPrecipitation">Padavine: —</span>
    <span id="photoVisibility">Vidljivost: —</span>
    <span id="photoCloudiness">Oblačnost: —</span>
    <span id="photoSimulationBadge" hidden>SIMULACIJA</span>
  </figcaption>
`;
