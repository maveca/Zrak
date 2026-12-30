"use strict";

document.getElementById("weatherDetailMetrics").insertAdjacentHTML(
  "beforeend",
  /* HTML */ `
    <div class="metric">
      <div class="metric-row">
        <div class="name">Veter</div>
        <div class="metric-reading">
          <div class="value" id="wind">—</div>
          <div class="unit">km/h</div>
        </div>
      </div>
      <div class="metric-meta">
        <div class="status" id="windStatus">—</div>
      </div>
      <svg class="instrument" id="windGauge"></svg>
      <p class="metric-note" id="windNote">Smer — · sunki —</p>
    </div>
  `,
);
