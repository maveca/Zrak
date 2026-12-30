"use strict";

document.getElementById("airQualityMetrics").insertAdjacentHTML(
  "beforeend",
  /* HTML */ `
    <div class="metric">
      <div class="metric-row">
        <div class="name">PM2,5 · drobni delci</div>
        <div class="metric-reading">
          <div class="value" id="pm25">—</div>
          <div class="unit">µg/m³</div>
        </div>
      </div>
      <div class="metric-meta">
        <div class="status" id="pm25s">—</div>
      </div>
      <svg class="instrument" id="pm25Gauge"></svg>
    </div>
  `,
);
