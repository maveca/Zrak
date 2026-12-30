"use strict";

const Photo = (() => {
  const { $ } = Shared;

  const { minuteOfDay } = Astronomy;
  const airQualityPhotos = [
    {
      url: "./assets/mountain-lake.jpg",
      nightUrl: "./night-assets/mountain-lake-night.jpg",
      alt: "Čista gorska pokrajina z jezerom",
      nightAlt: "Nočna gorska pokrajina ob jezeru pod zvezdami",
    },
    {
      url: "./assets/spodnja-idrija.jpg",
      nightUrl: "./night-assets/spodnja-idrija-night.jpg",
      alt: "Slovenska vasica Spodnja Idrija med zelenimi pobočji",
      nightAlt: "Nočna podoba Spodnje Idrije z osvetljenimi hišami",
    },
    {
      url: "./assets/ljubljana-kongresni-trg.jpg",
      nightUrl: "./night-assets/ljubljana-kongresni-trg-night.jpg",
      alt: "Ljubljanski grad nad Kongresnim trgom",
      nightAlt: "Nočni Kongresni trg z osvetljenimi mestnimi okni",
      credit: {
        author: "Rok Hodej",
        source:
          "https://commons.wikimedia.org/wiki/File:Kongresni_trg,_Ljubljana_(14126162610).jpg",
        license: "CC BY 2.0",
        licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      },
    },
    {
      url: "./assets/highway-traffic.jpg",
      nightUrl: "./night-assets/highway-traffic-night.jpg",
      alt: "Avtocesta z gosto kolono avtomobilov pod širokim nebom",
      nightAlt: "Nočna avtocesta z lučmi avtomobilov v gneči",
      objectPosition: "50% 0%",
      credit: {
        author: "Alexander Ruiz",
        source:
          "https://unsplash.com/photos/a-highway-filled-with-lots-of-traffic-under-a-blue-sky-KfH5xBGCZCA",
        license: "Unsplash License",
        licenseUrl: "https://unsplash.com/license",
      },
    },
    {
      url: "./assets/city-haze.jpg",
      nightUrl: "./night-assets/city-haze-night.jpg",
      alt: "Mestno obzorje v zmerni meglici, stavbe so še razločno vidne",
      nightAlt: "Nočno mestno obzorje z osvetljenimi stavbami v meglici",
      objectPosition: "50% 0%",
      credit: {
        author: "David Kristianto",
        source:
          "https://unsplash.com/photos/city-skyline-shrouded-in-a-hazy-atmosphere-m_c65fciPoY",
        license: "Unsplash License",
        licenseUrl: "https://unsplash.com/license",
      },
    },
    {
      url: "./assets/factory-smoke.jpg",
      nightUrl: "./night-assets/factory-smoke-night.jpg",
      alt: "Industrijski obrat z več gostimi dimnimi izpusti",
      nightAlt: "Nočni industrijski obrat z osvetljenimi dimniki in dimom",
      credit: {
        author: "Jeremiah Naicker",
        source:
          "https://unsplash.com/photos/a-factory-with-smoke-coming-out-of-its-stacks-0COaTqIXf6A",
        license: "Unsplash License",
        licenseUrl: "https://unsplash.com/license",
      },
    },
  ];

  // Simulacija spremeni samo fotografijo. Količine so v mm, vidljivost v metrih.
  const precipitationPresets = {
    none: { amount: 0 },
    drizzle: { amount: 0.05, rainLevel: 1 },
    "light-rain": { amount: 0.2, rainLevel: 2 },
    "moderate-rain": { amount: 0.8, rainLevel: 3 },
    "heavy-rain": { amount: 2, rainLevel: 4 },
    "light-snow": { amount: 0.1, snowLevel: 1 },
    snow: { amount: 0.6, snowLevel: 2 },
    "heavy-snow": { amount: 1.5, snowLevel: 3 },
    hail: { amount: 0.6, rainLevel: 2, hailLevel: 1 },
    "heavy-hail": { amount: 2, rainLevel: 4, hailLevel: 2 },
  };
  const visibilityPresets = { good: 10000, reduced: 3000, fog: 800, "dense-fog": 100 };

  let weatherPhotoData = null;
  let currentAirQualityIndex = NaN;

  function updateAirQualityPhoto(aqi, isNight) {
    const mode = $("photoAirQualityMode").value;
    const image = $("weatherPhoto").querySelector("img");
    image.hidden = mode === "auto" && !Number.isFinite(aqi);
    if (image.hidden) {
      image.removeAttribute("src");
      image.alt = "";
      $("photoCredit").hidden = true;
      return;
    }
    const photoLevel = mode === "auto" ? AirQuality.level(aqi) : Number(mode);
    if (
      !Number.isInteger(photoLevel) ||
      photoLevel < 0 ||
      photoLevel >= airQualityPhotos.length
    ) {
      return;
    }
    const photo = airQualityPhotos[photoLevel];
    const imageUrl = isNight ? photo.nightUrl : photo.url;
    image.alt = isNight ? photo.nightAlt || photo.alt : photo.alt;
    image.style.objectPosition = photo.objectPosition || "50% 50%";
    if (image.getAttribute("src") !== imageUrl) {
      image.src = imageUrl;
    }
    const credit = $("photoCredit");
    credit.hidden = !photo.credit;
    if (photo.credit) {
      $("photoCreditSource").textContent = photo.credit.author;
      $("photoCreditSource").href = photo.credit.source;
      $("photoCreditLicense").textContent = photo.credit.license;
      $("photoCreditLicense").href = photo.credit.licenseUrl;
    }
  }

  function timeOfDayOverlay(sunrise, sunset, timeZone, isDay, mode) {
    if (mode === "morning" || mode === "evening") {
      return { warm: 0.3, night: false };
    }
    if (mode === "midday") {
      return { warm: 0, night: false };
    }
    if (mode === "night") {
      return { warm: 0, night: true };
    }
    const sunriseMinute = minuteOfDay(sunrise);
    const sunsetMinute = minuteOfDay(sunset);
    if (!Number.isFinite(sunriseMinute) || !Number.isFinite(sunsetMinute)) {
      return isDay === false ? { warm: 0, night: true } : { warm: 0, night: false };
    }
    const options = { hour: "2-digit", minute: "2-digit", hourCycle: "h23" };
    if (timeZone) {
      options.timeZone = timeZone;
    }
    const parts = new Intl.DateTimeFormat("en-GB", options).formatToParts(new Date());
    const hour = Number(parts.find((part) => part.type === "hour")?.value);
    const minute = Number(parts.find((part) => part.type === "minute")?.value);
    if (!Number.isFinite(hour) || !Number.isFinite(minute)) {
      return isDay === false ? { warm: 0, night: true } : { warm: 0, night: false };
    }
    const currentMinute = hour * 60 + minute;
    const warmthAround = (eventMinute, before, after) => {
      let offset = currentMinute - eventMinute;
      if (offset > 720) {
        offset -= 1440;
      } else if (offset < -720) {
        offset += 1440;
      }
      if (offset < -before || offset > after) {
        return 0;
      }
      return offset < 0 ? 1 + offset / before : 1 - offset / after;
    };
    const warm = Math.max(
      warmthAround(sunriseMinute, 45, 75),
      warmthAround(sunsetMinute, 75, 30),
    );
    if (warm > 0) {
      return { warm: 0.3 * warm, night: false };
    }
    const dawnStart = (sunriseMinute - 45 + 1440) % 1440;
    const duskEnd = (sunsetMinute + 30) % 1440;
    const night =
      dawnStart <= duskEnd
        ? currentMinute < dawnStart || currentMinute > duskEnd
        : currentMinute < duskEnd || currentMinute > dawnStart;
    return { warm: 0, night };
  }

  function renderWeatherPhoto() {
    const precipitationMode = $("photoPrecipitationMode").value;
    const visibilityMode = $("photoVisibilityMode").value;
    const lightningMode = $("photoLightningMode").value;
    const dayPhaseMode = $("photoDayPhaseMode").value;
    const cloudinessMode = $("photoCloudinessMode").value;
    const solarData = weatherPhotoData || {};
    const timeOverlay = timeOfDayOverlay(
      solarData.sunrise,
      solarData.sunset,
      solarData.timeZone,
      solarData.isDay,
      dayPhaseMode,
    );
    updateAirQualityPhoto(currentAirQualityIndex, timeOverlay.night);
    const photo = $("weatherPhoto");
    photo.classList.toggle("is-warm-time", timeOverlay.warm > 0);
    photo.style.setProperty("--time-warm-opacity", timeOverlay.warm.toFixed(2));
    const airQualityMode = $("photoAirQualityMode").value;
    const simulationActive =
      airQualityMode !== "auto" ||
      precipitationMode !== "auto" ||
      visibilityMode !== "auto" ||
      lightningMode !== "auto" ||
      dayPhaseMode !== "auto" ||
      cloudinessMode !== "auto";
    $("photoSimulationBadge").hidden = !simulationActive;
    $("photoSimulationNote").hidden = !simulationActive;
    if (!weatherPhotoData) {
      return;
    }

    const weather = { ...weatherPhotoData };
    const overrides = {};
    const preset = precipitationPresets[precipitationMode];
    if (preset) {
      weather.precipitation = preset.amount;
      overrides.raining = Boolean(preset.rainLevel);
      overrides.snowing = Boolean(preset.snowLevel);
      overrides.hailing = Boolean(preset.hailLevel);
      overrides.rainLevel = preset.rainLevel;
      overrides.snowLevel = preset.snowLevel;
      overrides.hailLevel = preset.hailLevel;
      if (overrides.hailing) {
        overrides.thundery = true;
      }
    }
    if (visibilityMode !== "auto") {
      weather.visibilityMeters = visibilityPresets[visibilityMode];
    }
    if (cloudinessMode !== "auto") {
      weather.cloudCover = Number(cloudinessMode);
    }
    if (lightningMode !== "auto") {
      overrides.thundery = lightningMode === "on";
    }

    PhotoEffects.updateWeatherPhoto(weather, overrides);
  }

  if (location.protocol === "file:") {
    $("photoSimulationControls").hidden = false;
    for (const id of [
      "photoAirQualityMode",
      "photoPrecipitationMode",
      "photoVisibilityMode",
      "photoLightningMode",
      "photoDayPhaseMode",
      "photoCloudinessMode",
    ]) {
      $(id).addEventListener("change", renderWeatherPhoto);
    }
  }

  function setData(aqi, weather) {
    currentAirQualityIndex = aqi;
    weatherPhotoData = weather;
    renderWeatherPhoto();
  }

  return { setData, renderWeatherPhoto };
})();
