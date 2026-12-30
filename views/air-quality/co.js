"use strict";

document.getElementById("airQualityMetrics").insertAdjacentHTML(
  "beforeend",
  /* HTML */ `
    <div class="metric">
      <div class="metric-row">
        <div class="name">CO · ogljikov monoksid</div>
        <div class="metric-reading">
          <div class="value" id="co">—</div>
          <div class="unit">µg/m³</div>
        </div>
      </div>
      <div class="metric-meta">
        <div class="status" id="cos">Informativno · ni del EAQI</div>
      </div>
      <svg class="instrument" id="coGauge"></svg>
    </div>
  `,
);
