"use strict";

document.getElementById("weatherMetrics").insertAdjacentHTML(
  "beforeend",
  /* HTML */ `
    <div class="metric">
      <div class="metric-row">
        <div class="name">Vlažnost</div>
        <div class="metric-reading">
          <div class="value" id="humidity">—</div>
          <div class="unit">%</div>
        </div>
      </div>
      <div class="metric-meta">
        <div class="status">Relativna vlažnost</div>
      </div>
      <svg class="instrument" id="humidityGauge"></svg>
      <p class="metric-note">
        Odstotek primerja količino vodne pare v zraku z največjo količino, ki jo zrak pri trenutni
        temperaturi lahko zadrži. Ob ohlajanju se lahko relativna vlažnost poveča tudi brez dodane
        vode.
      </p>
    </div>
  `,
);
