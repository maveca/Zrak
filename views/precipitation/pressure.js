"use strict";

document.getElementById("weatherDetailMetrics").insertAdjacentHTML(
  "beforeend",
  /* HTML */ `
    <div class="metric">
      <div class="metric-row">
        <div class="name">Zračni tlak</div>
        <div class="metric-reading">
          <div class="value" id="pressure">—</div>
          <div class="unit">hPa</div>
        </div>
      </div>
      <div class="metric-meta">
        <div class="status" id="pressureStatus">—</div>
      </div>
      <svg class="instrument" id="pressureGauge"></svg>
      <p class="metric-note" id="pressureNote">Pridobivam trend zračnega tlaka …</p>
    </div>
  `,
);
