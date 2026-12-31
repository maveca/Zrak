"use strict";

// Ob spremembi predpomnjenih datotek zvišaj različico.
const CACHE_PREFIX = "zrak-pwa-";
const CACHE = CACHE_PREFIX + "v166";

const FILES = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icon.svg",

  // Slogi
  "./css/base.css",
  "./css/photo.css",
  "./css/precipitation.css",
  "./css/cards.css",
  "./css/index-card.css",
  "./css/astronomy.css",
  "./css/weather.css",
  "./css/calendar.css",
  "./css/responsive.css",

  // Predloge HTML
  "./views/photo.js",
  "./views/photo/simulation.js",
  "./views/index-card/weather.js",
  "./views/index-card/temperature.js",
  "./views/index-card/precipitation.js",
  "./views/index-card/air-quality.js",
  "./views/index-card/uv.js",

  "./views/weather.js",
  "./views/weather/daily-forecast.js",

  "./views/precipitation.js",
  "./views/precipitation/temperature.js",
  "./views/precipitation/humidity.js",
  "./views/precipitation/visibility.js",
  "./views/precipitation/pressure.js",
  "./views/precipitation/wind.js",
  "./views/precipitation/cloud-cover.js",

  "./views/air-quality.js",
  "./views/air-quality/pm25.js",
  "./views/air-quality/pm10.js",
  "./views/air-quality/no2.js",
  "./views/air-quality/o3.js",
  "./views/air-quality/co.js",
  "./views/air-quality/so2.js",

  "./views/astronomy.js",
  "./views/astronomy/sun.js",
  "./views/astronomy/moon.js",

  "./views/calendar.js",

  // Skripte uporabniškega vmesnika
  "./js/shared.js",
  "./js/index-card.js",
  "./js/theme.js",
  "./js/calendar.js",
  "./js/api.js",
  "./js/offline.js",
  "./js/scales.js",
  "./js/gauges.js",
  "./js/conditions.js",
  "./js/forecast.js",
  "./js/advice.js",
  "./js/astronomy.js",
  "./js/air-quality.js",
  "./js/photo-effects.js",
  "./js/photo.js",
  "./js/weather.js",
  "./js/places.js",
  "./js/app.js",

  // Dnevne in nočne fotografije
  "./assets/mountain-lake.jpg",
  "./night-assets/mountain-lake-night.jpg",
  "./assets/spodnja-idrija.jpg",
  "./night-assets/spodnja-idrija-night.jpg",
  "./assets/ljubljana-kongresni-trg.jpg",
  "./night-assets/ljubljana-kongresni-trg-night.jpg",
  "./assets/highway-traffic.jpg",
  "./night-assets/highway-traffic-night.jpg",
  "./assets/city-haze.jpg",
  "./night-assets/city-haze-night.jpg",
  "./assets/factory-smoke.jpg",
  "./night-assets/factory-smoke-night.jpg",
];
