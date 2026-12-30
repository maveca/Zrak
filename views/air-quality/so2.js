"use strict";

document.getElementById("airQualityMetrics").insertAdjacentHTML(
  "beforeend",
  /* HTML */ `
    <div class="metric">
      <div class="metric-row">
        <div class="name">SO₂ · žveplov dioksid</div>
        <div class="metric-reading">
          <div class="value" id="so2">—</div>
          <div class="unit">µg/m³</div>
        </div>
      </div>
      <div class="metric-meta">
        <div class="status" id="so2s">—</div>
      </div>
      <svg class="instrument" id="so2Gauge"></svg>
    </div>
  `,
);
