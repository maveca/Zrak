"use strict";

document.getElementById("precipitationCard").innerHTML = /* HTML */ `
  <summary class="hero-summary precipitation-summary">
    <div class="metric-row">
      <div class="name">Padavine</div>
      <div class="metric-reading">
        <div class="value" id="precipitationProbability">—</div>
        <div class="unit">%</div>
      </div>
    </div>
    <div class="precipitation-meta-row">
      <div class="metric-meta">
        <div class="status" id="precipitationLabel">Možnost v tej uri</div>
      </div>
    </div>
    <svg class="instrument" id="precipitationGauge"></svg>
    <div class="precipitation-footer-row">
      <p class="metric-note precipitation-note" id="precipitationNote">
        Količina v zadnji uri: — mm
      </p>
      <span class="expand-icon" aria-hidden="true"></span>
    </div>
  </summary>
  <section class="precipitation-details">
    <section class="weather-grid" id="weatherMetrics"></section>
  </section>
`;
