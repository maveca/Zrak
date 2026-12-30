"use strict";

(() => {
  const { $, numeric } = Shared;

  let locationRequestId = 0;
  let displayedLocation = null;

  function start() {
    // Pozni odgovori prejšnje osvežitve ne smejo prepisati novejših podatkov.
    const requestId = ++locationRequestId;
    const isCurrent = () => requestId === locationRequestId;

    Places.locate({
      hasLocation: Boolean(displayedLocation),
      isCurrent,
      onLocation: (lat, lon) => load({ lat, lon, isCurrent }),
    });
  }

  async function load(context) {
    const { lat, lon } = context;
    if (displayedLocation && (lat !== displayedLocation.lat || lon !== displayedLocation.lon)) {
      renderMeasurements({}, {}, context);
      displayedLocation = null;
    }

    $("error").style.display = "none";
    $("weatherError").style.display = "none";
    $("aqiDesc").textContent = "Posodabljam podatke …";
    $("refresh").textContent = "Pridobivam podatke …";

    const [airResult, weatherResult] = await Api.fetchMeasurements(lat, lon);
    if (!context.isCurrent()) {
      return;
    }

    const air = airResult.value?.current;
    const weather = weatherResult.value;
    displayedLocation = { lat, lon };
    renderMeasurements(air || {}, weather || {}, context);

    if (!weather?.current) {
      $("weatherError").style.display = "block";
      $("weatherError").textContent =
        weatherResult.reason?.name === "AbortError"
          ? "Pridobivanje vremenskih podatkov je trajalo predolgo. Poskusi znova."
          : "Vremenskih podatkov trenutno ni mogoče pridobiti.";
    }
    if (!air) {
      $("error").style.display = "block";
      $("error").textContent =
        airResult.reason?.name === "AbortError"
          ? "Pridobivanje podatkov o kakovosti zraka je trajalo predolgo. Poskusi znova."
          : "Podatkov o kakovosti zraka trenutno ni mogoče pridobiti.";
      $("aqiDesc").textContent = "Podatkov ni bilo mogoče pridobiti.";
      $("refresh").textContent = "Poskusi znova";
    }
  }

  function renderMeasurements(air, weather, context) {
    const currentAirQualityIndex = numeric(air.european_aqi);
    AirQuality.render(air, currentAirQualityIndex);
    Weather.render(weather, currentAirQualityIndex, context);
  }

  Gauges.observeGaugeMarkers();
  $("refresh").addEventListener("click", start);

  start();
  setInterval(start, 30 * 60_000);
  setInterval(() => {
    Forecast.updateWeatherNowMarker();
    Astronomy.updateSunTimeline();
    Photo.renderWeatherPhoto();
  }, 60_000);

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker
      .register("./sw.js", { updateViaCache: "none" })
      .catch((error) => console.warn("Registracija service workerja ni uspela.", error));
  }
})();
