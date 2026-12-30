"use strict";

document.getElementById("weatherCard").insertAdjacentHTML(
  "beforeend",
  /* HTML */ `
    <section class="daily-forecast-details">
      <div class="weather-forecast-heading">
        <div class="name">Napoved</div>
        <div class="status" id="forecastLabel">Za naslednjih 7 dni</div>
      </div>
      <section
        class="daily-forecast"
        id="dailyForecast"
        role="list"
        aria-label="Vremenska napoved po dnevih"
      >
        <span class="daily-forecast-message">Pridobivam vremensko napoved …</span>
      </section>
    </section>
    <section class="precipitation-details">
      <section class="weather-grid" id="weatherDetailMetrics"></section>
    </section>
  `,
);
