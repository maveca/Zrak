"use strict";

const Offline = (() => {
  const { $ } = Shared;
  const key = "zrak.measurements.v1";
  const timestamp = new Intl.DateTimeFormat("sl-SI", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  function hasValues(current) {
    return (
      current &&
      typeof current === "object" &&
      !Array.isArray(current) &&
      Object.entries(current).some(
        ([field, value]) => field !== "interval" && field !== "is_day" && Number.isFinite(value),
      )
    );
  }

  function validTime(value) {
    return Number.isFinite(value) && value > 0 && Number.isFinite(new Date(value).getTime());
  }

  function read() {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (!Number.isFinite(saved?.lat) || !Number.isFinite(saved?.lon)) {
        return null;
      }
      if (!validTime(saved.air?.savedAt) || !hasValues(saved.air.data)) {
        delete saved.air;
      }
      if (!validTime(saved.weather?.savedAt) || !hasValues(saved.weather.data?.current)) {
        delete saved.weather;
      }
      return saved.air || saved.weather ? saved : null;
    } catch {
      return null;
    }
  }

  // Hranimo le zadnji kraj. Če brskalnik ne dovoli shranjevanja, ostane kopija v pomnilniku.
  let latest = read();

  function persist() {
    try {
      localStorage.setItem(key, JSON.stringify(latest));
    } catch {
      // Prikaz meritev deluje tudi brez dostopa do localStorage.
    }
  }

  function lastLocation() {
    return latest && { lat: latest.lat, lon: latest.lon };
  }

  function matches({ lat, lon }) {
    return latest?.lat === lat && latest?.lon === lon;
  }

  function saveMoon(location, date, data) {
    if (matches(location) && latest.weather) {
      latest.moon = { date, data };
      persist();
    }
  }

  function readMoon(location, date) {
    if (matches(location) && date && latest.moon?.date === date) {
      return latest.moon.data;
    }
    return null;
  }

  function resolve(location, air, weather) {
    const saved = matches(location) ? latest : { lat: location.lat, lon: location.lon };
    const savedAt = Date.now();
    const freshAir = hasValues(air);
    const freshWeather = hasValues(weather?.current);
    if (freshAir) {
      saved.air = { data: air, savedAt };
    }
    if (freshWeather) {
      saved.weather = { data: weather, savedAt };
    }
    if (freshAir || freshWeather) {
      latest = saved;
      persist();
    }
    return {
      air: saved.air?.data,
      weather: saved.weather?.data,
      airSavedAt: freshAir ? null : saved.air?.savedAt,
      weatherSavedAt: freshWeather ? null : saved.weather?.savedAt,
      refreshedAt: freshAir && freshWeather ? savedAt : null,
    };
  }

  function measurementTime(value) {
    const parts =
      typeof value === "string" && value.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}:\d{2})/);
    if (!parts) {
      return "";
    }
    const [, year, month, day, time] = parts;
    return `${Number(day)}. ${Number(month)}. ${year}, ${time}`;
  }

  function savedLabel(label, savedAt, time) {
    if (!savedAt) return "";
    const measured = measurementTime(time);
    return `${label} · ${measured || "čas podatka ni znan"} (shranjeno ${timestamp.format(savedAt)})`;
  }

  function showStatus({ air, weather, airSavedAt, weatherSavedAt, refreshedAt }) {
    const offline = !navigator.onLine;
    const cached = Boolean(airSavedAt || weatherSavedAt);
    $("dataNotice").hidden = !offline && !cached;
    $("dataNoticeTitle").textContent = offline
      ? cached
        ? "Brez povezave · zadnji shranjeni podatki"
        : "Brez povezave · za ta kraj ni shranjenih podatkov"
      : "Osvežitev ni uspela · shranjeni podatki";
    $("savedAir").textContent = savedLabel("Zrak", airSavedAt, air?.time);
    $("savedWeather").textContent = savedLabel("Vreme", weatherSavedAt, weather?.current?.time);
    $("refresh").title = air?.time ? "Čas podatka o zraku: " + measurementTime(air.time) : "";
    $("refresh").textContent = refreshedAt
      ? "Osveženo: " + timestamp.format(refreshedAt)
      : "Poskusi znova";
  }

  return { lastLocation, resolve, showStatus, saveMoon, readMoon };
})();
