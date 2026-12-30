"use strict";

document.getElementById("airQualityIndexCard").innerHTML = /* HTML */ `
  <svg class="index-card-icon air-flow" viewBox="0 0 40 40" aria-hidden="true">
    <g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round">
      <path d="M4 13h15a5 5 0 1 0-5-5" />
      <path d="M2 20h30a5.5 5.5 0 1 0-5.5-5.5" />
      <path d="M7 27h17a5 5 0 1 1-5 5" />
    </g>
  </svg>
  <span class="index-card-reading">
    <span id="indexAqi">—</span>
  </span>
  <span class="index-card-title" id="indexAqiTitle">EAQI</span>
  <small id="indexAqiSaved" hidden>Shranjeno</small>
`;
