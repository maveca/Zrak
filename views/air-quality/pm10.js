"use strict";

document.getElementById("airQualityMetrics").insertAdjacentHTML(
  "beforeend",
  /* HTML */ `
    <div class="metric">
      <div class="metric-row">
        <div class="name">PM10 · delci</div>
        <div class="metric-reading">
          <div class="value" id="pm10">—</div>
          <div class="unit">µg/m³</div>
        </div>
      </div>
      <div class="metric-meta">
        <div class="status" id="pm10s">—</div>
      </div>
      <svg class="instrument" id="pm10Gauge"></svg>
    </div>
  `,
);
