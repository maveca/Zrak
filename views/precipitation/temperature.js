"use strict";

document.getElementById("weatherDetailMetrics").insertAdjacentHTML(
  "beforeend",
  /* HTML */ `
    <div class="metric">
      <div class="metric-row">
        <div class="name">Temperatura</div>
        <div class="metric-reading">
          <div class="value" id="temperature">—</div>
          <div class="unit">°C</div>
        </div>
      </div>
      <div class="metric-meta">
        <div class="status">Temperatura zraka</div>
      </div>
      <svg class="instrument" id="temperatureGauge"></svg>
      <p class="metric-note" id="temperatureNote">Občutena — · min — · maks —</p>
    </div>
  `,
);
