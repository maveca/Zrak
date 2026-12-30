"use strict";

document.getElementById("airQualityMetrics").insertAdjacentHTML(
  "beforeend",
  /* HTML */ `
    <div class="metric">
      <div class="metric-row">
        <div class="name">NO₂ · dušikov dioksid</div>
        <div class="metric-reading">
          <div class="value" id="no2">—</div>
          <div class="unit">µg/m³</div>
        </div>
      </div>
      <div class="metric-meta">
        <div class="status" id="no2s">—</div>
      </div>
      <svg class="instrument" id="no2Gauge"></svg>
    </div>
  `,
);
