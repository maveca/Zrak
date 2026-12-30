"use strict";

document.getElementById("uvIndexCard").innerHTML = /* HTML */ `
  <svg class="index-card-icon sun" viewBox="0 0 40 40" aria-hidden="true">
    <circle cx="20" cy="20" r="9" fill="#f3bd50" stroke="#dc9233" stroke-width="2" />
    <path
      d="M20 2v5m0 26v5M2 20h5m26 0h5M7 7l4 4m18 18 4 4M7 33l4-4m18-18 4-4"
      fill="none"
      stroke="currentColor"
      stroke-width="2.5"
      stroke-linecap="round"
    />
  </svg>
  <span class="index-card-reading">
    <span id="indexUv">—</span>
  </span>
  <span class="index-card-title" id="indexUvTitle">UV-indeks</span>
  <small id="indexUvSaved" hidden>Shranjeno</small>
`;
