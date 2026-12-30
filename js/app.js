"use strict";

(() => {
  const { $, numeric } = Shared;

  let locationRequestId = 0;
  let displayedLocation = null;

  function start() {
    // Pozni odgovori prejšnje osvežitve ne smejo prepisati novejših podatkov.
    const requestId = ++locationRequestId;
    const isCurrent = () => requestId === locationRequestId;

    if (!navigator.onLine) {
      const location = displayedLocation || Offline.lastLocation() || Places.savedLocation();
      $("location").textContent = Places.savedName(location);
      load({ ...location, isCurrent });
      return;
    }

    Places.locate({
      hasLocation: Boolean(displayedLocation),
      isCurrent,
      onLocation: (lat, lon) => load({ lat, lon, isCurrent }),
    });
  }

  async function load(context) {
    const { lat, lon } = context;
    if (displayedLocation && (lat !== displayedLocation.lat || lon !== displayedLocation.lon)) {
      renderMeasurements({}, context);
      $("dataNotice").hidden = true;
    }
    displayedLocation = { lat, lon };

    $("error").style.display = "none";
    $("weatherError").style.display = "none";
    $("aqiDesc").textContent = "Posodabljam podatke …";
    $("refresh").textContent = "Pridobivam podatke …";

    const [airResult, weatherResult] = navigator.onLine
      ? await Api.fetchMeasurements(lat, lon)
      : [{}, {}];
    if (!context.isCurrent()) {
      return;
    }

    const readings = Offline.resolve(context, airResult.value?.current, weatherResult.value);
    renderMeasurements(readings, context);
    Offline.showStatus(readings);

    if (!readings.weather) {
      $("weatherError").style.display = "block";
      $("weatherError").textContent =
        weatherResult.reason?.name === "AbortError"
          ? "Pridobivanje vremenskih podatkov je trajalo predolgo. Poskusi znova."
          : "Vremenskih podatkov trenutno ni mogoče pridobiti.";
    }
    if (!readings.air) {
      $("error").style.display = "block";
      $("error").textContent =
        airResult.reason?.name === "AbortError"
          ? "Pridobivanje podatkov o kakovosti zraka je trajalo predolgo. Poskusi znova."
          : "Podatkov o kakovosti zraka trenutno ni mogoče pridobiti.";
      $("aqiDesc").textContent = "Podatkov ni bilo mogoče pridobiti.";
    }
  }

  function renderMeasurements(readings, context) {
    const { air = {}, weather = {}, airSavedAt, weatherSavedAt } = readings;
    const aqi = numeric(air.european_aqi);
    AirQuality.render(air, aqi, airSavedAt);
    Weather.render(weather, aqi, { ...context, airSavedAt, weatherSavedAt });
  }

  IndexCard.setupSelection();
  Gauges.observeGaugeMarkers();
  $("refresh").addEventListener("click", start);
  window.addEventListener("online", start);
  window.addEventListener("offline", start);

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
