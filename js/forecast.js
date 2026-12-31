"use strict";

const Forecast = (() => {
  const { $, format, numeric } = Shared;

  const { weatherPresentation, appendWeatherIcon } = Conditions;

  let weatherTimelineClock = null;

  function updateWeatherNowMarker(now = new Date()) {
    const options = {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      hourCycle: "h23",
    };
    if (weatherTimelineClock?.timeZone) {
      options.timeZone = weatherTimelineClock.timeZone;
    }
    const parts = new Intl.DateTimeFormat("en-GB", options).formatToParts(now);
    const part = (type) => parts.find((item) => item.type === type)?.value || "";
    const currentDateKey = `${part("year")}-${part("month")}-${part("day")}`;
    const currentHourKey = `${currentDateKey}T${part("hour")}`;

    for (const item of document.querySelectorAll(".weather-hour[data-hour]")) {
      item.classList.toggle("is-current", Boolean(weatherTimelineClock) && item.dataset.hour === currentHourKey);
    }
    for (const item of document.querySelectorAll(".daily-forecast-day[data-date]")) {
      item.classList.toggle("is-current", Boolean(weatherTimelineClock) && item.dataset.date === currentDateKey);
    }
  }

  function createWindDirectionArrow(windDirection) {
    const direction = document.createElement("span");
    direction.className = "weather-hour-wind-dir";
    direction.setAttribute("aria-hidden", "true");
    const arrow = Shared.svgElement("svg", {
      viewBox: "0 0 12 12",
      width: "10",
      height: "10",
    });
    arrow.append(
      Shared.svgElement("path", {
        d: "M6 1L9.5 11L6 8.6L2.5 11Z",
        fill: "currentColor",
      }),
    );
    direction.append(arrow);
    direction.style.transform = `rotate(${Math.round(windDirection + 180)}deg)`;
    return direction;
  }

  function drawWeatherTimeline(hourly, startIndex, timeZone, cached) {
    const timeline = $("weatherTimeline");
    timeline.replaceChildren();
    timeline.classList.remove("has-hours");
    const times = Array.isArray(hourly.time) ? hourly.time : [];
    const codes = Array.isArray(hourly.weather_code) ? hourly.weather_code : [];
    const dayFlags = Array.isArray(hourly.is_day) ? hourly.is_day : [];
    const temperatures = Array.isArray(hourly.temperature_2m) ? hourly.temperature_2m : [];
    const precipitationProbabilities = Array.isArray(hourly.precipitation_probability)
      ? hourly.precipitation_probability
      : [];
    const windSpeeds = Array.isArray(hourly.wind_speed_10m) ? hourly.wind_speed_10m : [];
    const windDirections = Array.isArray(hourly.wind_direction_10m)
      ? hourly.wind_direction_10m
      : [];
    const formatHourly = (value) => format(value, 0);
    const startTime = times[startIndex];
    weatherTimelineClock =
      !cached && typeof startTime === "string"
        ? {
            startHour: Number(startTime.slice(11, 13)),
            timeZone: typeof timeZone === "string" ? timeZone : "",
          }
        : null;
    for (let offset = 0; offset < 24; offset++) {
      const index = startIndex + offset;
      const time = times[index];
      if (typeof time !== "string") {
        break;
      }
      const rawCode = codes[index];
      const code = numeric(rawCode);
      const state = weatherPresentation(code, dayFlags[index] === 1);
      const temperature = temperatures[index];
      const probabilityValue = precipitationProbabilities[index];
      const probabilityLabel =
        typeof probabilityValue === "number" && Number.isFinite(probabilityValue)
          ? `${formatHourly(probabilityValue)}%`
          : "—";
      const wind = windSpeeds[index];
      const windDirection = numeric(windDirections[index]);
      const temperatureLabel = formatHourly(temperature);
      const windLabel = formatHourly(wind);
      const item = document.createElement("div");
      item.className = "weather-hour";
      item.dataset.hour = time.slice(0, 13);
      item.setAttribute("role", "listitem");
      item.setAttribute(
        "aria-label",
        `${time.slice(11, 16)}: ${state.description}, ${temperatureLabel} °C, padavine ${probabilityLabel}, veter ${windLabel} km/h`,
      );
      const temperatureValue = document.createElement("span");
      temperatureValue.className = "weather-hour-temperature";
      temperatureValue.textContent = `${temperatureLabel} °C`;
      const precipitationValue = document.createElement("span");
      precipitationValue.className = "weather-hour-precipitation";
      precipitationValue.textContent = `☂ ${probabilityLabel}`;
      const windValue = document.createElement("span");
      windValue.className = "weather-hour-wind";
      windValue.textContent = `${windLabel} km/h`;
      const icon = document.createElement("span");
      icon.className = state.icon === "☁" ? "weather-hour-icon cloud-icon" : "weather-hour-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.title = state.description;
      appendWeatherIcon(icon, state);
      const label = document.createElement("span");
      label.className = "weather-hour-time";
      label.textContent = time.slice(11, 16);
      item.append(label, icon, temperatureValue, precipitationValue, windValue);
      if (Number.isFinite(windDirection)) {
        item.append(createWindDirectionArrow(windDirection));
      }
      timeline.append(item);
    }
    if (timeline.childElementCount) {
      timeline.classList.add("has-hours");
      updateWeatherNowMarker();
    } else {
      weatherTimelineClock = null;
      const message = document.createElement("span");
      message.className = "weather-timeline-message";
      message.textContent = "Urna napoved trenutno ni na voljo.";
      timeline.append(message);
    }
  }

  function drawDailyForecast(daily, cached) {
    const forecast = $("dailyForecast");
    forecast.replaceChildren();
    const dates = Array.isArray(daily.time) ? daily.time.slice(0, 14) : [];
    if (!dates.length) {
      const message = document.createElement("span");
      message.className = "daily-forecast-message";
      message.textContent = "Dnevna napoved trenutno ni na voljo.";
      forecast.append(message);
      return;
    }
    for (let index = 0; index < dates.length; index++) {
      const date = dates[index];
      if (typeof date !== "string") {
        continue;
      }
      const codeValue = daily.weather_code?.[index];
      const code = numeric(codeValue);
      const precipitationValue = daily.precipitation_sum?.[index];
      const precipitationAmount = numeric(precipitationValue);
      const highValue = daily.temperature_2m_max?.[index];
      const lowValue = daily.temperature_2m_min?.[index];
      const probabilityValue = daily.precipitation_probability_max?.[index];
      const probabilityForRain = numeric(probabilityValue);
      const state = weatherPresentation(code, true, precipitationAmount, probabilityForRain);
      const high = format(highValue, 0);
      const low = format(lowValue, 0);
      const probability =
        typeof probabilityValue === "number" && Number.isFinite(probabilityValue)
          ? `${format(probabilityValue, 0)}%`
          : "—";
      const dayName = cached
        ? `${Number(date.slice(8, 10))}. ${Number(date.slice(5, 7))}.`
        : new Intl.DateTimeFormat("sl-SI", { weekday: "short", timeZone: "UTC" }).format(
            new Date(`${date}T12:00:00Z`),
          );
      const item = document.createElement("div");
      item.className = "daily-forecast-day";
      item.dataset.date = date;
      item.setAttribute("role", "listitem");
      item.setAttribute(
        "aria-label",
        `${dayName}: ${state.description}, najvišja ${high}°, najnižja ${low}°, padavine ${probability}`,
      );
      const name = document.createElement("span");
      name.className = "daily-forecast-name";
      name.textContent = dayName;
      const icon = document.createElement("span");
      icon.className = "daily-forecast-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.title = state.description;
      appendWeatherIcon(icon, state);
      const temperatures = document.createElement("span");
      temperatures.className = "daily-forecast-temperatures";
      const maximum = document.createElement("span");
      maximum.className = "daily-forecast-maximum";
      maximum.textContent = `${high}°`;
      const minimum = document.createElement("span");
      minimum.className = "daily-forecast-minimum";
      minimum.textContent = `${low}°`;
      temperatures.append(maximum, minimum);
      const precipitation = document.createElement("span");
      precipitation.className = "daily-forecast-precipitation";
      precipitation.textContent = `☂ ${probability}`;
      const windSpeed = numeric(daily.wind_speed_10m_max?.[index]);
      const windDirection = numeric(daily.wind_direction_10m_dominant?.[index]);
      const wind = document.createElement("span");
      wind.className = "daily-forecast-wind";
      wind.textContent = `${format(windSpeed, 0)} km/h`;
      item.append(name, icon, temperatures, precipitation, wind);
      if (Number.isFinite(windDirection)) {
        item.append(createWindDirectionArrow(windDirection));
      }
      forecast.append(item);
    }
    updateWeatherNowMarker();
  }

  return { drawWeatherTimeline, drawDailyForecast, updateWeatherNowMarker };
})();
