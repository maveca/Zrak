"use strict";

document.getElementById("precipitationIndexCard").innerHTML = /* HTML */ `
  <svg class="index-card-icon umbrella" viewBox="0 0 40 40" aria-hidden="true">
    <g fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
      <path d="M20 2v31a5 5 0 0 0 10 0" />
      <path
        d="M2 22a18 17 0 0 1 36 0q-6-6-12 0q-6-6-12 0q-6-6-12 0Z"
        fill="#62b4ed"
        stroke-linejoin="round"
      />
      <path d="M14 22Q14 10 20 5Q26 10 26 22" stroke-width="1.5" />
    </g>
  </svg>
  <span class="index-card-reading">
    <span id="indexPrecipitation">—</span>
    <span class="index-card-unit">%</span>
  </span>
  <span class="index-card-title" id="indexPrecipitationTitle">Padavine</span>
  <small id="indexPrecipitationSaved" hidden>Shranjeno</small>
`;
