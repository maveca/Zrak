"use strict";

document.getElementById("airQualityMetrics").insertAdjacentHTML(
  "beforeend",
  /* HTML */ `
    <div class="metric">
      <div class="metric-row">
        <div class="name">CO · ogljikov monoksid</div>
        <div class="value" id="co">—</div>
      </div>
      <div class="metric-meta">
        <div class="status" id="cos">Informativno · ni del EAQI</div>
        <div class="unit">µg/m³</div>
      </div>
      <svg class="instrument" id="coGauge"></svg>
    </div>
  `,
);
