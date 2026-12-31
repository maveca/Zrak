"use strict";

const Api = (() => {
  const REQUEST_TIMEOUT_MS = 10_000;

  async function requestJson(url) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const response = await fetch(url, { signal: controller.signal });
      if (!response.ok) {
        throw new Error("Strežnik trenutno ne vrača podatkov (" + response.status + ").");
      }
      return await response.json();
    } finally {
      clearTimeout(timer);
    }
  }

  function fetchMeasurements(lat, lon) {
    const airParams = new URLSearchParams({
      latitude: lat,
      longitude: lon,
      current: [
        "european_aqi",
        "pm2_5",
        "pm10",
        "nitrogen_dioxide",
        "ozone",
        "carbon_monoxide",
        "sulphur_dioxide",
      ].join(","),
      timezone: "auto",
    });
    const weatherParams = new URLSearchParams({
      latitude: lat,
      longitude: lon,
      current: [
        "temperature_2m",
        "apparent_temperature",
        "relative_humidity_2m",
        "precipitation",
        "pressure_msl",
        "wind_speed_10m",
        "wind_direction_10m",
        "wind_gusts_10m",
        "cloud_cover",
        "uv_index",
        "weather_code",
        "is_day",
        "visibility",
      ].join(","),
      hourly: [
        "temperature_2m",
        "wind_speed_10m",
        "wind_direction_10m",
        "precipitation_probability",
        "weather_code",
        "is_day",
        "pressure_msl",
      ].join(","),
      daily: [
        "weather_code",
        "temperature_2m_min",
        "temperature_2m_max",
        "precipitation_sum",
        "precipitation_probability_max",
        "wind_speed_10m_max",
        "wind_direction_10m_dominant",
        "sunrise",
        "sunset",
      ].join(","),
      forecast_days: "14",
      temperature_unit: "celsius",
      wind_speed_unit: "kmh",
      timezone: "auto",
    });
    return Promise.allSettled([
      requestJson(
        "https://air-quality-api.open-meteo.com/v1/air-quality?" + airParams.toString(),
      ),
      requestJson("https://api.open-meteo.com/v1/forecast?" + weatherParams.toString()),
    ]);
  }

  function fetchMoon({ lat, lon }, localDate, utcOffsetSeconds) {
    const moonParams = new URLSearchParams({
      date: localDate,
      coords: `${lat},${lon}`,
      tz: String(utcOffsetSeconds / 3600),
      ID: "ZrakPWA",
    });
    return requestJson("https://aa.usno.navy.mil/api/rstt/oneday?" + moonParams.toString());
  }

  async function reverseGeocode(lat, lon) {
    const params = new URLSearchParams({ latitude: lat, longitude: lon, localityLanguage: "sl" });
    const data = await requestJson(
      "https://api.bigdatacloud.net/data/reverse-geocode-client?" + params.toString(),
    );
    return (
      [data.city, data.locality, data.principalSubdivision, data.countryName].find(
        (place) => typeof place === "string" && place.trim(),
      ) || null
    );
  }

  return { fetchMeasurements, fetchMoon, reverseGeocode };
})();
