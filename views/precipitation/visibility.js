"use strict";

document.getElementById("weatherMetrics").insertAdjacentHTML(
  "beforeend",
  /* HTML */ `
    <div class="metric">
      <div class="metric-row">
        <div class="name">Vidljivost</div>
        <div class="metric-reading">
          <div class="value" id="visibility">—</div>
          <div class="unit">km</div>
        </div>
      </div>
      <div class="metric-meta">
        <div class="status" id="visibilityStatus">—</div>
      </div>
      <svg class="instrument" id="visibilityGauge"></svg>
      <p class="metric-note">Megla pomeni vidljivost pod 1 km; gosta megla pod 100 m.</p>
    </div>
  `,
);
