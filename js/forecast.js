"use strict";

const Forecast = (() => {
  const { $, format, numeric } = Shared;

  const { weatherPresentation, appendWeatherIcon } = Conditions;

  let weatherTimelineClock = null;

  function updateWeatherNowMarker(now = new Date()) {
    const marker = $("weatherNowMarker");
    if (!marker || !weatherTimelineClock || !Number.isFinite(weatherTimelineClock.startHour)) {
      if (marker) {
        marker.hidden = true;
      }
      return;
    }
    const options = { hour: "2-digit", minute: "2-digit", hourCycle: "h23" };
    if (weatherTimelineClock.timeZone) {
      options.timeZone = weatherTimelineClock.timeZone;
    }
    const parts = new Intl.DateTimeFormat("en-GB", options).formatToParts(now);
    const hour = Number(parts.find((part) => part.type === "hour")?.value);
    const minute = Number(parts.find((part) => part.type === "minute")?.value);
    if (!Number.isFinite(hour) || !Number.isFinite(minute)) {
      marker.hidden = true;
      return;
    }
    const elapsedMinutes =
      (hour * 60 + minute - weatherTimelineClock.startHour * 60 + 1440) % 1440;
    const elapsedHours = elapsedMinutes / 60;
    marker.hidden = elapsedHours > 6;
    marker.style.left = `${((elapsedHours + 0.5) / 7) * 100}%`;
  }

  function drawWeatherTimeline(hourly, startIndex, timeZone, cached) {
    const timeline = $("weatherTimeline");
    timeline.replaceChildren();
    timeline.classList.remove("has-hours");
    const times = Array.isArray(hourly.time) ? hourly.time : [];
    const codes = Array.isArray(hourly.weather_code) ? hourly.weather_code : [];
    const dayFlags = Array.isArray(hourly.is_day) ? hourly.is_day : [];
    const temperatures = Array.isArray(hourly.temperature_2m) ? hourly.temperature_2m : [];
    const windSpeeds = Array.isArray(hourly.wind_speed_10m) ? hourly.wind_speed_10m : [];
    const formatHourly = (value) => format(value, 0);
    const startTime = times[startIndex];
    weatherTimelineClock =
      !cached && typeof startTime === "string"
        ? {
            startHour: Number(startTime.slice(11, 13)),
            timeZone: typeof timeZone === "string" ? timeZone : "",
          }
        : null;
    for (let offset = 0; offset < 7; offset++) {
      const index = startIndex + offset;
      const time = times[index];
      if (typeof time !== "string") {
        break;
      }
      const rawCode = codes[index];
      const code = numeric(rawCode);
      const state = weatherPresentation(code, dayFlags[index] === 1);
      const temperature = temperatures[index];
      const wind = windSpeeds[index];
      const temperatureLabel = formatHourly(temperature);
      const windLabel = formatHourly(wind);
      const item = document.createElement("div");
      item.className = "weather-hour";
      item.setAttribute("role", "listitem");
      item.setAttribute(
        "aria-label",
        `${time.slice(11, 16)}: ${state.description}, ${temperatureLabel} °C, veter ${windLabel} km/h`,
      );
      const values = document.createElement("span");
      values.className = "weather-hour-values";
      const temperatureValue = document.createElement("span");
      temperatureValue.className = "weather-hour-temperature";
      temperatureValue.textContent = `${temperatureLabel} °C`;
      const windValue = document.createElement("span");
      windValue.className = "weather-hour-wind";
      windValue.textContent = `${windLabel} km/h`;
      values.append(temperatureValue, windValue);
      const icon = document.createElement("span");
      icon.className = state.icon === "☁" ? "weather-hour-icon cloud-icon" : "weather-hour-icon";
      icon.setAttribute("aria-hidden", "true");
      icon.title = state.description;
      appendWeatherIcon(icon, state);
      const tick = document.createElement("span");
      tick.className = "weather-hour-tick";
      tick.setAttribute("aria-hidden", "true");
      const label = document.createElement("span");
      label.className = "weather-hour-time";
      label.textContent = time.slice(11, 16);
      item.append(icon, values, tick, label);
      timeline.append(item);
    }
    if (timeline.childElementCount) {
      timeline.classList.add("has-hours");
      const marker = document.createElement("span");
      marker.className = "weather-now-marker";
      marker.id = "weatherNowMarker";
      marker.setAttribute("aria-hidden", "true");
      timeline.append(marker);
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
    const dates = Array.isArray(daily.time) ? daily.time.slice(0, 7) : [];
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
        : index === 0
          ? "Danes"
          : new Intl.DateTimeFormat("sl-SI", { weekday: "short", timeZone: "UTC" }).format(
              new Date(`${date}T12:00:00Z`),
            );
      const item = document.createElement("div");
      item.className = "daily-forecast-day";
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
      item.append(name, icon, temperatures, precipitation);
      forecast.append(item);
    }
  }

  return { drawWeatherTimeline, drawDailyForecast, updateWeatherNowMarker };
})();
