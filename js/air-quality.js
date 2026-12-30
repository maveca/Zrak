"use strict";

const AirQuality = (() => {
  const { $, numeric } = Shared;

  const { bandIndex, setMetric, drawGauge } = Gauges;
  const colors = Scales.aqi.colors;
  const names = ["Dobra", "Zadovoljiva", "Zmerna", "Slaba", "Zelo slaba", "Izjemno slaba"];
  const coLevelNames = ["Nizka", "Zmerna", "Povišana", "Visoka"];

  function level(v) {
    if (v <= 20) {
      return 0;
    }
    if (v <= 40) {
      return 1;
    }
    if (v <= 60) {
      return 2;
    }
    if (v <= 80) {
      return 3;
    }
    if (v <= 100) {
      return 4;
    }
    return 5;
  }

  function updateAdvice(aqi) {
    if (!Number.isFinite(aqi)) {
      $("walkTitle").textContent = "Priporočilo ni na voljo";
      $("walkText").textContent = "Indeks trenutno ni bil vrnjen.";
      return;
    }
    if (aqi <= 20) {
      $("walkTitle").textContent = "Zelo primerno za sprehod";
      $("walkText").textContent =
        "Kakovost zraka je dobra. Običajne aktivnosti na prostem so primerne.";
    } else if (aqi <= 40) {
      $("walkTitle").textContent = "Primerno za sprehod";
      $("walkText").textContent =
        "Zrak je zadovoljive kakovosti. Običajen sprehod je praviloma v redu.";
    } else if (aqi <= 60) {
      $("walkTitle").textContent = "Sprehod je praviloma mogoč";
      $("walkText").textContent =
        "Občutljive osebe naj spremljajo počutje in po potrebi zmanjšajo napor.";
    } else if (aqi <= 80) {
      $("walkTitle").textContent = "Razmisli o krajšem sprehodu";
      $("walkText").textContent =
        "Občutljive osebe naj omejijo daljši ali intenziven napor na prostem.";
    } else {
      $("walkTitle").textContent = "Raje omeji dejavnosti na prostem";
      $("walkText").textContent =
        "Zlasti občutljive osebe naj se izogibajo daljšemu naporu zunaj.";
    }
  }

  function render(current, aqi) {
    $("aqi").textContent = Number.isFinite(aqi) ? Math.round(aqi) : "—";
    const aqiLevel = Number.isFinite(aqi) ? level(aqi) : 0;
    $("grade").textContent = Number.isFinite(aqi) ? names[aqiLevel] : "Ni podatka";
    $("grade").style.color = Number.isFinite(aqi) ? colors[aqiLevel] : "var(--muted)";
    drawGauge("aqiGauge", aqi, Scales.aqi, "Evropski indeks kakovosti zraka");
    $("aqiDesc").textContent = "Indeks";
    updateAdvice(aqi);
    const metrics = [
      ["pm25", current.pm2_5, "PM2,5"],
      ["pm10", current.pm10, "PM10"],
      ["no2", current.nitrogen_dioxide, "NO₂"],
      ["o3", current.ozone, "O₃"],
      ["co", current.carbon_monoxide, "CO"],
      ["so2", current.sulphur_dioxide, "SO₂"],
    ];
    for (const [key, raw, label] of metrics) {
      const value = numeric(raw);
      const config = Scales[key];
      setMetric(key, value, key + "Gauge", config, label);
      const status = $(key + "s");
      if (status) {
        const index = Number.isFinite(value) ? bandIndex(value, config.steps, key !== "co") : -1;
        if (key === "co") {
          status.textContent =
            index < 0 ? "Ni podatka · ni del EAQI" : coLevelNames[index] + " · ni del EAQI";
          status.style.color = index >= 0 ? config.colors[index] : "var(--muted)";
        } else {
          status.textContent = index < 0 ? "Ni podatka" : names[index] || "Izjemno slaba";
          status.style.color =
            index >= 0 ? colors[Math.min(index, colors.length - 1)] : "var(--muted)";
        }
      }
    }
    const dataTime =
      typeof current.time === "string"
        ? current.time.match(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/)
        : null;
    const formattedDataTime = dataTime
      ? `${Number(dataTime[3])}. ${Number(dataTime[2])}. ${dataTime[1]}, ${dataTime[4]}:${dataTime[5]}`
      : "čas podatka ni na voljo";
    $("refresh").textContent = "Osveženo: " + formattedDataTime;
  }

  return { level, render };
})();
