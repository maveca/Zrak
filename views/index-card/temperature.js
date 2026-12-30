"use strict";

document.getElementById("temperatureIndexCard").innerHTML = /* HTML */ `
  <svg class="index-card-icon" viewBox="0 0 28 40" aria-hidden="true">
    <g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <path d="M6 24V7a5 5 0 0 1 10 0v17a8 8 0 1 1-10 0Z" />
      <path d="M21 7h5m-5 6h3m-3 6h5" />
    </g>
    <path d="M11 16v14" stroke="#e87953" stroke-width="4" stroke-linecap="round" />
    <circle cx="11" cy="30" r="4.5" fill="#e87953" />
  </svg>
  <span class="index-card-reading">
    <span id="indexTemperature">—</span>
    <span class="index-card-unit">°C</span>
  </span>
  <span class="index-card-title" id="indexTemperatureTitle">Temperatura</span>
  <small id="indexTemperatureSaved" hidden>Shranjeno</small>
`;
