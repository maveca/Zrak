"use strict";

document.getElementById("uvCard").innerHTML = /* HTML */ `
  <summary class="hero-summary">
    <div class="metric-row">
      <div class="name" id="uvTitle">UV-indeks</div>
      <div class="value" id="uv">—</div>
    </div>
    <div class="metric-meta">
      <div class="status" id="uvStatus">—</div>
      <div class="unit">indeks</div>
    </div>
    <svg class="instrument" id="uvGauge"></svg>
    <div class="uv-footer-row">
      <p class="uv-advice" id="uvAdvice">Pridobivam UV-priporočilo …</p>
      <span class="expand-icon" aria-hidden="true"></span>
    </div>
  </summary>
`;
