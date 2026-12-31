"use strict";

const Weather = (() => {
  const { $, numeric, format } = Shared;

  const { bandIndex, setMetric, drawGauge } = Gauges;
  const uvLevelNames = ["Nizek", "Zmeren", "Visok", "Zelo visok", "Izjemno visok"];
  const pressureLevels = ["Zelo nizek", "Nizek", "Običajen", "Visok", "Zelo visok"];
  const visibilityLevels = ["Gosta megla", "Megla", "Zmanjšana", "Zmerna", "Dobra"];
  const windNames = [
    "Brezvetrje",
    "Komaj zaznaven veter",
    "Lahen veter",
    "Šibak veter",
    "Zmeren veter",
    "Svež veter",
    "Močan veter",
    "Zelo močan veter",
    "Viharni veter",
    "Vihar",
    "Močan vihar",
    "Orkanski veter",
    "Orkan",
  ];
  const windDirectionNames = ["S", "SV", "V", "JV", "J", "JZ", "Z", "SZ"];

  function windDirection(value) {
    return Number.isFinite(value)
      ? windDirectionNames[Math.round((((value % 360) + 360) % 360) / 45) % 8]
      : "—";
  }

  function updateUvAdvice(value) {
    if (!Number.isFinite(value)) {
      $("uvAdvice").textContent = "UV-indeks in priporočilo trenutno nista na voljo.";
      return;
    }
    const advice = [
      "UV-sevanje je nizko; zaščita praviloma ni potrebna.",
      "Okoli poldneva poišči senco ter uporabi zaščitna oblačila, pokrivalo in sončno kremo.",
      "Med 10. in 16. uro omeji čas na soncu; poišči senco in uporabi sončno kremo z zaščitnim faktorjem SPF 30 ali več.",
      "Med 10. in 16. uro se soncu raje izogibaj; če si zunaj, poišči senco in uporabi zaščito SPF 30 ali več.",
      "Izogibaj se neposrednemu soncu, zlasti med 10. in 16. uro; uporabi senco, zaščitna oblačila in SPF 30 ali več.",
    ];
    $("uvAdvice").textContent = advice[bandIndex(value, Scales.uv.steps)];
  }

  function readConditions(data) {
    const current = data.current || {};
    const daily = data.daily || {};
    const hourly = data.hourly || {};

    const currentTime = typeof current.time === "string" ? `${current.time.slice(0, 13)}:00` : "";
    const currentHour = Array.isArray(hourly.time) ? hourly.time.indexOf(currentTime) : -1;
    const probability =
      currentHour >= 0 ? numeric(hourly.precipitation_probability?.[currentHour]) : NaN;
    const precipitation = numeric(current.precipitation);
    const visibilityMeters = numeric(current.visibility);
    const visibility = visibilityMeters >= 0 ? visibilityMeters / 1000 : NaN;
    const intervalSeconds = numeric(current.interval);
    const intervalMinutes = intervalSeconds > 0 ? intervalSeconds / 60 : NaN;
    const code = numeric(current.weather_code);

    const localDate = typeof current.time === "string" ? current.time.slice(0, 10) : null;
    const daylightIndex = Array.isArray(daily.time)
      ? Math.max(0, daily.time.indexOf(localDate))
      : 0;
    const sunrise = Array.isArray(daily.sunrise) ? daily.sunrise[daylightIndex] : null;
    const sunset = Array.isArray(daily.sunset) ? daily.sunset[daylightIndex] : null;
    const utcOffsetSeconds = numeric(data.utc_offset_seconds);

    const currentIsDay = numeric(current.is_day);
    const cloudCover = numeric(current.cloud_cover);
    const isDay = Number.isFinite(currentIsDay) ? currentIsDay === 1 : null;

    return {
      hourly,
      daily,
      currentHour,
      isDay,
      code,
      temperature: numeric(current.temperature_2m),
      feels: numeric(current.apparent_temperature),
      minimum: numeric(daily.temperature_2m_min?.[0]),
      maximum: numeric(daily.temperature_2m_max?.[0]),
      wind: numeric(current.wind_speed_10m),
      windGust: numeric(current.wind_gusts_10m),
      uv: numeric(current.uv_index),
      humidity: numeric(current.relative_humidity_2m),
      probability,
      precipitation,
      visibility,
      intervalMinutes,
      cloudCover,
      sky: { sunrise, sunset, localDate, utcOffsetSeconds, timeZone: data.timezone },
      photo: {
        precipitation,
        visibilityMeters,
        intervalMinutes,
        code,
        cloudCover,
        sunrise,
        sunset,
        timeZone: typeof data.timezone === "string" ? data.timezone : null,
        isDay,
      },
    };
  }

  function renderSummary(data, conditions, aqi, cached) {
    const { hourly, daily, currentHour, temperature, feels, code, isDay } = conditions;
    const description = data.current
      ? Conditions.weatherPresentation(code, isDay).description
      : "";
    $("weatherTitle").textContent = cached
      ? description
        ? `Vreme - ${description} · shranjeno`
        : "Vreme · shranjeno"
      : description
        ? `Vreme - ${description}`
        : "Vreme";
    $("forecastLabel").textContent = cached ? "Shranjena napoved" : "Za naslednjih 14 dni";
    $("weatherCondition").textContent = "Trenutno stanje in napoved za 24 ur";
    const weatherIcon = $("indexWeatherIcon");
    if (weatherIcon) {
      weatherIcon.replaceChildren();
      if (data.current) {
        const state = Conditions.weatherPresentation(code, isDay);
        Conditions.appendWeatherIcon(weatherIcon, state);
        $("indexWeatherSaved").hidden = !cached;
      } else {
        weatherIcon.textContent = "—";
        $("indexWeatherSaved").hidden = true;
      }
    }
    Forecast.drawWeatherTimeline(hourly, currentHour, data.timezone, cached);
    Forecast.drawDailyForecast(daily, cached);
    $("weatherTemperature").textContent = format(temperature);
    const reading = $("indexTemperature");
    const scale = Scales.temperature;
    const temperatureColor = Number.isFinite(temperature)
      ? scale.colors[bandIndex(temperature, scale.steps)]
      : "";
    $("weatherTemperature").style.setProperty("--index-color", temperatureColor);
    IndexCard.update("indexTemperature", temperature, cached);
    reading.style.color = temperatureColor;
    if (cached) {
      $("weatherAdvice").textContent = "Za vremensko priporočilo so potrebni sveži podatki.";
      $("weatherFeels").textContent = "Občutena temperatura ob meritvi: " + format(feels) + " °C";
      return;
    }
    $("weatherAdvice").textContent = data.current
      ? Advice.weatherAdvice({ ...conditions, aqi })
      : "Vremensko priporočilo trenutno ni na voljo.";
    $("weatherFeels").textContent = Advice.apparentTemperatureAdvice(temperature, feels);
  }

  function renderMetrics(data, conditions, cached) {
    const current = data.current || {};
    const {
      hourly,
      currentHour,
      temperature,
      feels,
      minimum,
      maximum,
      wind,
      windGust,
      uv,
      probability,
      precipitation,
      visibility,
      intervalMinutes,
      cloudCover,
      humidity,
    } = conditions;

    setMetric("temperature", temperature, "temperatureGauge", Scales.temperature, "Temperatura");
    $("temperatureNote").textContent = data.current
      ? `Občutena ${format(feels)}° · min ${format(minimum)}° · maks ${format(maximum)}°`
      : "Temperatura trenutno ni na voljo.";
    setMetric("humidity", humidity, "humidityGauge", Scales.humidity, "Relativna vlažnost", 0);

    $("visibility").textContent = Number.isFinite(visibility) ? format(visibility, 1) : "—";
    drawGauge("visibilityGauge", visibility, Scales.visibility, "Vidljivost");
    const visibilityBand = Number.isFinite(visibility)
      ? bandIndex(visibility, Scales.visibility.steps)
      : -1;
    $("visibility").style.setProperty(
      "--index-color",
      visibilityBand >= 0 ? Scales.visibility.colors[visibilityBand] : "",
    );
    $("visibilityStatus").textContent =
      visibilityBand >= 0 ? visibilityLevels[visibilityBand] : "Ni podatka";

    const precipitationColor = Number.isFinite(probability)
      ? Scales.precipitation.colors[bandIndex(probability, Scales.precipitation.steps)]
      : "";
    IndexCard.update("indexPrecipitation", probability, cached, precipitationColor);
    $("precipitationIndexCard").title = cached
      ? "Shranjena verjetnost padavin"
      : "Verjetnost padavin v tej uri";
    $("precipitationLabel").textContent = cached ? "Shranjena verjetnost" : "Možnost v tej uri";
    setMetric(
      "precipitationProbability",
      probability,
      "precipitationGauge",
      Scales.precipitation,
      "Možnost padavin",
      0,
    );
    const intervalDescription = cached
      ? "času meritve"
      : Number.isFinite(intervalMinutes)
        ? `zadnjih ${format(intervalMinutes, 0)} min`
        : "zadnjem intervalu";
    $("precipitationNote").textContent = Number.isFinite(precipitation)
      ? `Količina v ${intervalDescription}: ${format(precipitation, 2)} mm`
      : "Količina padavin trenutno ni na voljo.";

    const pressure = numeric(current.pressure_msl);
    const pressureBand = Number.isFinite(pressure)
      ? bandIndex(pressure, Scales.pressure.steps)
      : -1;
    setMetric("pressure", pressure, "pressureGauge", Scales.pressure, "Zračni tlak", 0);
    $("pressureStatus").textContent =
      pressureBand >= 0 ? pressureLevels[pressureBand] : "Ni podatka";
    $("pressureNote").textContent = cached
      ? "Shranjeni zračni tlak."
      : Advice.pressureForecastNote(hourly, currentHour);

    setMetric("wind", wind, "windGauge", Scales.wind, "Veter");
    $("windStatus").textContent = Number.isFinite(wind)
      ? windNames[bandIndex(wind, Scales.wind.steps)]
      : "Ni podatka";
    $("windNote").textContent = data.current
      ? `Smer ${windDirection(numeric(current.wind_direction_10m))} · sunki ${format(windGust, 0)} km/h`
      : "Podatki o vetru trenutno niso na voljo.";
    setMetric("cloudCover", cloudCover, "cloudCoverGauge", Scales.cloudCover, "Oblačnost", 0);

    const uvLevel = bandIndex(uv, Scales.uv.steps);
    $("uv").style.setProperty("--index-color", Number.isFinite(uv) ? Scales.uv.colors[uvLevel] : "");
    IndexCard.update("indexUv", uv, cached, Scales.uv.colors[uvLevel]);
    setMetric("uv", uv, "uvGauge", Scales.uv, "UV-indeks");
    $("uvStatus").textContent = Number.isFinite(uv) ? uvLevelNames[uvLevel] : "Ni podatka";
    if (cached) {
      $("uvAdvice").textContent =
        "Shranjeni UV-indeks. Za priporočilo so potrebni sveži podatki.";
    } else {
      updateUvAdvice(uv);
    }
  }

  function render(data, aqi, context) {
    const conditions = readConditions(data);
    const cached = Boolean(context.weatherSavedAt);
    Astronomy.render(conditions.sky, context);
    if (cached) {
      // Fotografija naj ohrani del dneva ob meritvi.
      conditions.photo.sunrise = conditions.photo.sunset = null;
    }
    Photo.setData(aqi, conditions.photo);
    renderSummary(data, conditions, context.airSavedAt ? NaN : aqi, cached);
    renderMetrics(data, conditions, cached);
  }

  return { render };
})();
