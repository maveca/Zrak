"use strict";

document.getElementById("airQualityCard").innerHTML = /* HTML */ `
  <div class="error" id="error"></div>
  <details class="hero-indicator">
    <summary class="hero-summary">
      <div class="hero-main">
        <div class="metric-row">
          <div class="name">EAQI · Evropski indeks kakovosti zraka</div>
          <div class="value" id="aqi">—</div>
        </div>
        <div class="metric-meta">
          <div class="status" id="grade">Pridobivam podatke</div>
          <div class="unit" id="aqiDesc">Indeks</div>
        </div>
        <svg class="instrument" id="aqiGauge"></svg>
      </div>
      <div class="recommendation-summary">
        <div class="recommendation-copy">
          <strong id="walkTitle">Preverjam razmere …</strong>
          <span id="walkText">
            Priporočilo bo temeljilo na evropskem indeksu kakovosti zraka.
          </span>
        </div>
        <span class="expand-icon" aria-hidden="true"></span>
      </div>
    </summary>
    <section class="grid" id="airQualityMetrics"></section>
  </details>
`;
