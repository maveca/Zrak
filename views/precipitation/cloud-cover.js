"use strict";

document.getElementById("weatherMetrics").insertAdjacentHTML(
  "beforeend",
  /* HTML */ `
    <div class="metric">
      <div class="metric-row">
        <div class="name">Oblačnost</div>
        <div class="metric-reading">
          <div class="value" id="cloudCover">—</div>
          <div class="unit">%</div>
        </div>
      </div>
      <div class="metric-meta">
        <div class="status">Pokritost neba</div>
      </div>
      <svg class="instrument" id="cloudCoverGauge"></svg>
    </div>
  `,
);
