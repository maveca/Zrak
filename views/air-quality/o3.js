"use strict";

document.getElementById("airQualityMetrics").insertAdjacentHTML(
  "beforeend",
  /* HTML */ `
    <div class="metric">
      <div class="metric-row">
        <div class="name">O₃ · prizemni ozon</div>
        <div class="value" id="o3">—</div>
      </div>
      <div class="metric-meta">
        <div class="status" id="o3s">—</div>
        <div class="unit">µg/m³</div>
      </div>
      <svg class="instrument" id="o3Gauge"></svg>
    </div>
  `,
);
