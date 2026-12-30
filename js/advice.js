"use strict";

const Advice = (() => {
  const { format, numeric } = Shared;

  const { rainfallLevel, snowfallLevel } = Conditions;

  function weatherAdvice({
    temperature,
    feels,
    humidity,
    precipitation,
    probability,
    wind,
    windGust,
    code,
    visibility,
    uv,
    aqi,
    hourly,
    currentHour,
  }) {
    const apparent = Number.isFinite(feels) ? feels : temperature;
    const strongWind = wind >= 50 || windGust >= 70;
    const windy = wind >= 25 || windGust >= 40;
    const storm = (value) => [95, 96, 99].includes(value);
    const freezingRain = (value) => [56, 57, 66, 67].includes(value);
    const snow = (value) => [71, 73, 75, 77, 85, 86].includes(value);
    const next = [];
    for (let i = currentHour + 1; currentHour >= 0 && i <= currentHour + 3; i++) {
      const time = hourly.time?.[i];
      if (typeof time !== "string") {
        break;
      }
      next.push({
        time: time.slice(11, 16),
        code: hourly.weather_code?.[i],
        probability: hourly.precipitation_probability?.[i],
        wind: hourly.wind_speed_10m?.[i],
        temperature: hourly.temperature_2m?.[i],
        isDay: hourly.is_day?.[i],
      });
    }
    const advice = [];
    if (storm(code)) {
      advice.push(
        code === 95
          ? "Med nevihto ostani v zaprtem prostoru."
          : "Zaradi nevihte s točo poišči zavetje v stavbi.",
      );
    }
    if (freezingRain(code)) {
      advice.push("Padavine zmrzujejo na tleh; zaradi poledice sprehod raje preloži.");
    }
    if (strongWind) {
      advice.push("Zaradi močnega vetra se izogibaj drevesom in izpostavljenim potem.");
    }
    if (visibility < 0.1) {
      advice.push("Vidljivost je manjša od 100 m; izogibaj se hoji ob cesti.");
    }
    if (aqi > 80) {
      advice.push("Zrak je zelo onesnažen; omeji čas in napor na prostem.");
    }
    if (apparent <= -10) {
      advice.push("Zelo mrzlo je; skrajšaj čas zunaj in zaščiti obraz, roke in ušesa.");
    }
    if (apparent >= 35) {
      advice.push("Zaradi hude vročine preloži napor na hladnejši del dneva in pij vodo.");
    }
    if (storm(code) || freezingRain(code)) {
      return advice.slice(0, 3).join(" ");
    }

    const danger = next.find(
      (h) => storm(h.code) || freezingRain(h.code) || (!strongWind && h.wind >= 50),
    );
    if (danger) {
      const risk = storm(danger.code)
        ? "je možna nevihta"
        : freezingRain(danger.code)
          ? "obstaja nevarnost poledice"
          : "je napovedan močan veter";
      advice.push(`Okoli ${danger.time} ${risk}; sprehod načrtuj za drug termin.`);
    }
    const wet = next.find((h) => hasPrecipitationWeather(h.code) || h.probability >= 40);
    if (snow(code)) {
      advice.push(
        snowfallLevel(code, precipitation) === 3
          ? "Močno sneži; sprehod raje preloži."
          : "Sneži; obuj nepremočljive čevlje z dobrim oprijemom.",
      );
    } else if (hasPrecipitationWeather(code)) {
      if (rainfallLevel(code, precipitation) === 4) {
        advice.push("Močno dežuje; počakaj, da dež oslabi.");
      } else if (temperature <= 1) {
        advice.push("Ob dežju in nizki temperaturi pazi na spolzke poti.");
      } else if (code >= 51 && code <= 55) {
        advice.push("Rosi; obleci nepremočljivo jakno.");
      } else {
        advice.push(
          windy
            ? "Zaradi vetra in dežja namesto dežnika izberi nepremočljivo jakno."
            : "Dežuje; vzemi dežnik ali nepremočljivo jakno.",
        );
      }
    } else if (precipitation > 0) {
      advice.push("Pred kratkim so bile padavine; pazi na spolzke poti.");
    } else if (probability >= 40) {
      advice.push("V tej uri so možne padavine; vzemi nepremočljivo jakno.");
    } else if (!danger && wet) {
      advice.push(
        snow(wet.code)
          ? `Okoli ${wet.time} lahko začne snežiti; obuj čevlje z dobrim oprijemom.`
          : `Okoli ${wet.time} so možne padavine; vzemi nepremočljivo jakno.`,
      );
    }
    const fog = next.find((h) => [45, 48].includes(h.code));
    if (!Number.isFinite(visibility) || visibility >= 0.1) {
      if (visibility < 1 || [45, 48].includes(code)) {
        advice.push("Zaradi slabe vidljivosti uporabi odsevnik in izberi pot stran od prometa.");
      } else if (fog) {
        advice.push(
          `Okoli ${fog.time} je možna megla; ${fog.isDay === 0 ? "za pot v temi vzemi odsevnik" : "izberi pot stran od prometa"}.`,
        );
      }
    }
    if (aqi > 60 && aqi <= 80) {
      advice.push("Zaradi slabe kakovosti zraka izberi krajši, manj naporen sprehod.");
    }
    if (uv >= 6) {
      advice.push("UV-sevanje je močno; poišči senco in uporabi zaščito SPF 30 ali več.");
    }
    if (apparent > -10 && apparent <= 0) {
      advice.push("Obleci toplo jakno ter vzemi kapo in rokavice.");
    } else if (apparent > 0 && apparent <= 5) {
      advice.push("Hladno je; obleci toplo jakno in več plasti oblačil.");
    } else if (apparent >= 28 && apparent < 35) {
      advice.push(
        humidity >= 65
          ? "Vroče in soparno je; zmanjšaj napor in vzemi vodo."
          : "Vroče je; obleci lahka oblačila in vzemi vodo.",
      );
    }
    if (windy && !strongWind && !hasPrecipitationWeather(code)) {
      advice.push("Veter je okrepljen; izberi zavetrno pot.");
    }
    if (!danger) {
      const change = next.find(
        (h) =>
          (!windy && h.wind >= 25) ||
          (Number.isFinite(h.temperature) && temperature - h.temperature >= 5),
      );
      if (change) {
        advice.push(
          !windy && change.wind >= 25
            ? `Okoli ${change.time} se bo veter predvidoma okrepil; vzemi vetrovko.`
            : `Do ${change.time} se lahko ohladi za vsaj 5 °C; vzemi dodatno plast oblačil.`,
        );
      }
    }
    if (uv >= 3 && uv < 6) {
      advice.push("Na soncu uporabi pokrivalo in sončno kremo.");
    }
    if (
      apparent > 5 &&
      apparent <= 15 &&
      !hasPrecipitationWeather(code) &&
      !(probability >= 40) &&
      !wet &&
      !danger
    ) {
      advice.push(
        apparent <= 10 ? "Sveže je; obleci pulover in jakno." : "Prav bo prišla lahka jakna.",
      );
    }
    if (advice.length) {
      return advice.slice(0, 3).join(" ");
    }
    return Number.isFinite(apparent) && Number.isFinite(code)
      ? "Vreme je primerno za običajen sprehod."
      : "Za vremensko priporočilo ni dovolj podatkov.";
  }

  function hasPrecipitationWeather(code) {
    return (
      (code >= 51 && code <= 67) ||
      (code >= 71 && code <= 77) ||
      (code >= 80 && code <= 86) ||
      (code >= 95 && code <= 99)
    );
  }

  function pressureForecastNote(hourly, currentHour) {
    const pressures = Array.isArray(hourly.pressure_msl) ? hourly.pressure_msl : [];
    const current = numeric(pressures[currentHour]);
    const previous = numeric(pressures[currentHour - 3]);
    let trend = "Trend zračnega tlaka še ni na voljo.";
    if (Number.isFinite(current) && Number.isFinite(previous)) {
      const change = current - previous;
      if (change > 1) {
        trend = `Zračni tlak v zadnjih treh urah narašča za ${format(change)} hPa.`;
      } else if (change < -1) {
        trend = `Zračni tlak v zadnjih treh urah pada za ${format(Math.abs(change))} hPa.`;
      } else {
        trend = "Zračni tlak je zadnje tri ure približno stabilen.";
      }
    }
    const probabilities = Array.isArray(hourly.precipitation_probability)
      ? hourly.precipitation_probability
      : [];
    const codes = Array.isArray(hourly.weather_code) ? hourly.weather_code : [];
    const nextHours =
      currentHour >= 0 ? Array.from({ length: 6 }, (_, index) => currentHour + index + 1) : [];
    const rainExpected = nextHours.some(
      (index) =>
        numeric(probabilities[index]) >= 40 || hasPrecipitationWeather(numeric(codes[index])),
    );
    if (rainExpected) {
      return `${trend} V naslednjih šestih urah so možne padavine.`;
    }
    const dryForecast =
      nextHours.length === 6 &&
      nextHours.every(
        (index) =>
          Number.isFinite(numeric(probabilities[index])) && numeric(probabilities[index]) < 40,
      );
    if (dryForecast) {
      return `${trend} Naslednjih šest ur kaže na večinoma suho vreme.`;
    }
    return `${trend} Napoved padavin za naslednje ure ni v celoti na voljo.`;
  }

  function apparentTemperatureAdvice(temperature, feels) {
    if (!Number.isFinite(feels)) {
      return "Občutena temperatura trenutno ni na voljo.";
    }
    if (!Number.isFinite(temperature)) {
      return `Občutena temperatura je ${format(feels)} °C; nanjo vplivajo veter, vlaga in sončno sevanje.`;
    }
    const difference = temperature - feels;
    if (difference > 0.5) {
      return `Občutena temperatura je ${format(feels)} °C, približno ${format(difference)} °C manj od izmerjene. Veter, vlaga in sončno sevanje vplivajo na občutek.`;
    }
    if (difference < -0.5) {
      return `Občutena temperatura je ${format(feels)} °C, približno ${format(Math.abs(difference))} °C več od izmerjene. Veter, vlaga in sončno sevanje vplivajo na občutek.`;
    }
    return `Občutena temperatura je ${format(feels)} °C, podobna izmerjeni. Na občutek vplivajo veter, vlaga in sončno sevanje.`;
  }

  return { weatherAdvice, pressureForecastNote, apparentTemperatureAdvice };
})();
