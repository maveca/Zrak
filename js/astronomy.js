"use strict";

const Astronomy = (() => {
  const { $ } = Shared;

  function minuteOfDay(value) {
    const match = typeof value === "string" ? value.match(/(?:^|T)(\d{2}):(\d{2})/) : null;
    if (!match) {
      return NaN;
    }
    const hour = Number(match[1]);
    const minute = Number(match[2]);
    return hour < 24 && minute < 60 ? hour * 60 + minute : NaN;
  }
  let sunTimelineData = null;
  let moonTimelineData = null;

  function drawMoonPhase(phase, illumination, message = "Faza lune trenutno ni na voljo.") {
    const phases = {
      "new moon": { name: "Mlaj", icon: "🌑" },
      "waxing crescent": { name: "Rastoči srp", icon: "🌒" },
      "first quarter": { name: "Prvi krajec", icon: "🌓" },
      "waxing gibbous": { name: "Rastoča izbočena luna", icon: "🌔" },
      "full moon": { name: "Ščip", icon: "🌕" },
      "waning gibbous": { name: "Padajoča izbočena luna", icon: "🌖" },
      "last quarter": { name: "Zadnji krajec", icon: "🌗" },
      "waning crescent": { name: "Padajoči srp", icon: "🌘" },
    };
    const current = typeof phase === "string" ? phases[phase.toLowerCase()] : null;
    const illuminationLabel =
      typeof illumination === "string" && /^\d+(?:\.\d+)?%$/.test(illumination)
        ? `Osvetljenost ${illumination}`
        : "Osvetljenost —";
    $("moonPhaseIcon").textContent = current?.icon || "◯";
    $("moonPhaseName").textContent = current?.name || message;
    $("moonIllumination").textContent = illuminationLabel;
    $("moonPhase").setAttribute(
      "aria-label",
      `${current?.name || message}; ${illuminationLabel}`,
    );
  }

  function currentMinuteForZone(timeZone, now) {
    const options = { hour: "2-digit", minute: "2-digit", hourCycle: "h23" };
    if (timeZone) {
      options.timeZone = timeZone;
    }
    const parts = new Intl.DateTimeFormat("en-GB", options).formatToParts(now);
    const hour = Number(parts.find((part) => part.type === "hour")?.value);
    const minute = Number(parts.find((part) => part.type === "minute")?.value);
    return Number.isFinite(hour) && Number.isFinite(minute)
      ? { hour, minute, value: hour * 60 + minute }
      : null;
  }

  function setEventPosition(element, eventMinute) {
    element.style.setProperty("--solar-position", `${(eventMinute / 1439) * 100}%`);
    element.style.setProperty(
      "--label-shift",
      eventMinute / 1439 < 0.08 ? "0%" : eventMinute / 1439 > 0.92 ? "-100%" : "-50%",
    );
  }

  function drawSunTimeline(sunrise, sunset, timeZone, now = new Date()) {
    sunTimelineData = { sunrise, sunset, timeZone };
    const sunriseMinute = minuteOfDay(sunrise);
    const sunsetMinute = minuteOfDay(sunset);
    const timeLabel = (value) =>
      Number.isFinite(minuteOfDay(value))
        ? value.slice(value.length > 5 ? 11 : 0, value.length > 5 ? 16 : 5)
        : "—";
    const current = currentMinuteForZone(timeZone, now);
    $("sunriseTime").textContent = `Vzhod ${timeLabel(sunrise)}`;
    $("sunsetTime").textContent = `Zahod ${timeLabel(sunset)}`;
    $("sunCurrent").textContent =
      `Zdaj ${current ? `${String(current.hour).padStart(2, "0")}:${String(current.minute).padStart(2, "0")}` : "—"}`;
    $("sunTimelineMessage").hidden = true;
    if (!current) {
      $("sunTimelineTrack").hidden = true;
      $("sunTimelineEventLabels").hidden = true;
      $("sunTimelineMessage").hidden = false;
      $("sunTimelineMessage").textContent = "Trenutnega časa ni mogoče določiti.";
      return;
    }
    $("sunTimelineTrack").hidden = false;
    $("sunTimelineMarker").style.setProperty(
      "--sun-position",
      `${(current.value / 1439) * 100}%`,
    );
    const hasSunTimes =
      Number.isFinite(sunriseMinute) &&
      Number.isFinite(sunsetMinute) &&
      sunsetMinute > sunriseMinute;
    $("sunTimelineEventLabels").hidden = !hasSunTimes;
    $("sunTimelineDaylight").hidden = !hasSunTimes;
    $("sunriseMarker").hidden = !hasSunTimes;
    $("sunsetMarker").hidden = !hasSunTimes;
    if (hasSunTimes) {
      const sunrisePosition = `${(sunriseMinute / 1439) * 100}%`;
      const sunsetPosition = `${(sunsetMinute / 1439) * 100}%`;
      setEventPosition($("sunriseMarker"), sunriseMinute);
      setEventPosition($("sunsetMarker"), sunsetMinute);
      setEventPosition($("sunriseTime"), sunriseMinute);
      setEventPosition($("sunsetTime"), sunsetMinute);
      $("sunTimelineDaylight").style.setProperty("--sunrise-position", sunrisePosition);
      $("sunTimelineDaylight").style.setProperty(
        "--daylight-width",
        `${((sunsetMinute - sunriseMinute) / 1439) * 100}%`,
      );
    } else {
      $("sunTimelineMessage").hidden = false;
      $("sunTimelineMessage").textContent = "Sončni časi trenutno niso na voljo.";
    }
  }

  function drawMoonTimeline(
    moonrise,
    moonset,
    timeZone,
    message = "Lunini časi še niso pridobljeni.",
    now = new Date(),
  ) {
    moonTimelineData = { moonrise, moonset, timeZone, message };
    const moonriseMinute = minuteOfDay(moonrise);
    const moonsetMinute = minuteOfDay(moonset);
    const timeLabel = (value) =>
      Number.isFinite(minuteOfDay(value))
        ? value.slice(value.length > 5 ? 11 : 0, value.length > 5 ? 16 : 5)
        : "—";
    const current = currentMinuteForZone(timeZone, now);
    $("moonriseTime").textContent = `Lunin vzhod ${timeLabel(moonrise)}`;
    $("moonsetTime").textContent = `Lunin zahod ${timeLabel(moonset)}`;
    $("moonCurrent").textContent =
      `Zdaj ${current ? `${String(current.hour).padStart(2, "0")}:${String(current.minute).padStart(2, "0")}` : "—"}`;
    $("moonTimelineTrack").hidden = !current;
    $("moonNowMarker").hidden = !current;
    if (current) {
      $("moonNowMarker").style.setProperty("--sun-position", `${(current.value / 1439) * 100}%`);
    }
    const hasMoonrise = Number.isFinite(moonriseMinute);
    const hasMoonset = Number.isFinite(moonsetMinute);
    const earlyMoonlight = $("moonTimelineDaylightEarly");
    const lateMoonlight = $("moonTimelineDaylightLate");
    earlyMoonlight.hidden = true;
    lateMoonlight.hidden = true;
    $("moonriseMarker").hidden = !hasMoonrise;
    $("moonsetMarker").hidden = !hasMoonset;
    $("moonriseTime").hidden = !hasMoonrise;
    $("moonsetTime").hidden = !hasMoonset;
    $("moonTimelineEventLabels").hidden = !(hasMoonrise || hasMoonset);
    if (hasMoonrise) {
      setEventPosition($("moonriseMarker"), moonriseMinute);
      setEventPosition($("moonriseTime"), moonriseMinute);
    }
    if (hasMoonset) {
      setEventPosition($("moonsetMarker"), moonsetMinute);
      setEventPosition($("moonsetTime"), moonsetMinute);
    }
    if (hasMoonrise && hasMoonset) {
      if (moonriseMinute <= moonsetMinute) {
        earlyMoonlight.style.setProperty(
          "--sunrise-position",
          `${(moonriseMinute / 1439) * 100}%`,
        );
        earlyMoonlight.style.setProperty(
          "--daylight-width",
          `${((moonsetMinute - moonriseMinute) / 1439) * 100}%`,
        );
        earlyMoonlight.hidden = false;
      } else {
        earlyMoonlight.style.setProperty("--sunrise-position", "0%");
        earlyMoonlight.style.setProperty("--daylight-width", `${(moonsetMinute / 1439) * 100}%`);
        lateMoonlight.style.setProperty(
          "--sunrise-position",
          `${(moonriseMinute / 1439) * 100}%`,
        );
        lateMoonlight.style.setProperty(
          "--daylight-width",
          `${((1439 - moonriseMinute) / 1439) * 100}%`,
        );
        earlyMoonlight.hidden = false;
        lateMoonlight.hidden = false;
      }
    }
    $("moonTimelineMessage").textContent = current
      ? message
      : "Trenutnega časa ni mogoče določiti.";
    $("moonTimelineMessage").hidden = Boolean(current && !message);
  }

  function updateSunTimeline(now = new Date()) {
    if (sunTimelineData) {
      drawSunTimeline(
        sunTimelineData.sunrise,
        sunTimelineData.sunset,
        sunTimelineData.timeZone,
        now,
      );
    }
    if (moonTimelineData) {
      drawMoonTimeline(
        moonTimelineData.moonrise,
        moonTimelineData.moonset,
        moonTimelineData.timeZone,
        moonTimelineData.message,
        now,
      );
    }
  }

  function render({ sunrise, sunset, localDate, utcOffsetSeconds, timeZone }, context) {
    const cached = Boolean(context.weatherSavedAt);
    $("uvCard").classList.toggle("saved-sky", cached);
    $("sunPositionTitle").textContent = cached ? "Položaj sonca · shranjeno" : "Položaj sonca";
    $("moonPositionTitle").textContent = cached ? "Položaj lune · shranjeno" : "Položaj lune";
    drawSunTimeline(sunrise, sunset, timeZone);
    if (cached) {
      const lunar = Offline.readMoon(context, localDate);
      if (Array.isArray(lunar?.moondata)) {
        renderMoon(lunar, timeZone);
      } else {
        drawMoonTimeline(null, null, timeZone, "Lunini časi niso shranjeni.");
        drawMoonPhase(null, null, "Faza lune ni shranjena.");
      }
      return;
    }
    drawMoonTimeline(null, null, timeZone, "Pridobivam lunine čase …");
    drawMoonPhase(null, null, "Pridobivam fazo lune …");
    if (localDate && Number.isFinite(utcOffsetSeconds)) {
      Api.fetchMoon(context, localDate, utcOffsetSeconds)
        .then((response) => {
          if (!context.isCurrent()) {
            return;
          }
          const lunar = response?.properties?.data;
          if (response?.error || !lunar || !Array.isArray(lunar.moondata)) {
            throw new Error(response?.error || "USNO ni vrnil luninih časov.");
          }
          renderMoon(lunar, timeZone);
          Offline.saveMoon(context, localDate, lunar);
        })
        .catch((error) => {
          if (!context.isCurrent()) {
            return;
          }
          drawMoonTimeline(null, null, timeZone, "Luninih časov trenutno ni mogoče pridobiti.");
          drawMoonPhase(null, null, "Faze lune trenutno ni mogoče pridobiti.");
          console.error("Luninih časov ni bilo mogoče pridobiti iz USNO API.", error);
        });
    } else {
      drawMoonTimeline(null, null, timeZone, "Lunini časi za to lokacijo niso na voljo.");
      drawMoonPhase(null, null, "Faza lune za to lokacijo ni na voljo.");
    }
  }

  function renderMoon(lunar, timeZone) {
    drawMoonPhase(lunar.curphase, lunar.fracillum);
    const eventTime = (phen) => {
      const time = lunar.moondata.find((event) => event?.phen === phen)?.time;
      return typeof time === "string" && Number.isFinite(minuteOfDay(time)) ? time : null;
    };
    const moonrise = eventTime("Rise");
    const moonset = eventTime("Set");
    let message = "";
    if (!moonrise && !moonset) {
      message = "Lunin vzhod in zahod za ta dan nista na voljo.";
    } else if (!moonrise || !moonset) {
      message = `Lunin ${moonrise ? "zahod" : "vzhod"} za ta dan ni na voljo.`;
    }
    drawMoonTimeline(moonrise, moonset, timeZone, message);
  }

  return { minuteOfDay, render, updateSunTimeline };
})();
