"use strict";

const Conditions = (() => {
  const { svgElement } = Shared;

  function rainfallLevel(code, amount) {
    if (code === 51 || code === 56) {
      return 1;
    }
    if (code === 53 || code === 57 || code === 61 || code === 80) {
      return 2;
    }
    if (code === 55 || code === 63 || code === 81) {
      return 3;
    }
    if (code === 65 || code === 82 || code === 95 || code === 96 || code === 99) {
      return 4;
    }
    if (!Number.isFinite(amount)) {
      return 2;
    }
    if (amount <= 0.1) {
      return 1;
    }
    if (amount <= 0.5) {
      return 2;
    }
    if (amount <= 1.5) {
      return 3;
    }
    return 4;
  }

  function snowfallLevel(code, amount) {
    if (code === 71 || code === 77 || code === 85) {
      return 1;
    }
    if (code === 73) {
      return 2;
    }
    if (code === 75 || code === 86) {
      return 3;
    }
    if (!Number.isFinite(amount)) {
      return 2;
    }
    if (amount <= 0.1) {
      return 1;
    }
    if (amount <= 0.5) {
      return 2;
    }
    return 3;
  }

  function weatherPresentation(
    code,
    isDay,
    precipitationAmount = NaN,
    precipitationProbability = NaN,
  ) {
    if (code === 0) {
      return { description: isDay ? "Jasno" : "Jasna noč", icon: isDay ? "☀️" : "☾" };
    }
    if (code === 1) {
      return { description: "Pretežno jasno", icon: isDay ? "☀️" : "☾" };
    }
    if (code === 2) {
      return { description: "Delno oblačno", icon: isDay ? "⛅" : "☁" };
    }
    if (code === 3) {
      return { description: "Oblačno", icon: "☁" };
    }
    if (code === 45 || code === 48) {
      return { description: "Megla", icon: "≋" };
    }
    if (code >= 51 && code <= 57) {
      return rainPresentation("Pršenje", code, precipitationAmount, precipitationProbability);
    }
    if (code >= 61 && code <= 67) {
      return rainPresentation("Dež", code, precipitationAmount, precipitationProbability);
    }
    if (code === 71 || code === 73 || code === 75 || code === 77) {
      return { description: "Sneženje", icon: "❄", snowflakes: snowfallLevel(code, NaN) };
    }
    if (code === 80 || code === 81 || code === 82) {
      return rainPresentation("Dežne plohe", code, precipitationAmount, precipitationProbability);
    }
    if (code === 85 || code === 86) {
      return { description: "Snežne plohe", icon: "❄", snowflakes: snowfallLevel(code, NaN) };
    }
    if (code === 95 || code === 96 || code === 99) {
      return { description: "Nevihta", icon: "⚡" };
    }
    return { description: "Stanje ni na voljo", icon: "—" };
  }

  function rainPresentation(description, code, amount, probability) {
    const rainDrops = rainfallDropCount(code, amount, probability);
    return rainDrops === 0
      ? { description: "Brez padavin", icon: "☁" }
      : { description, icon: "☁", rainDrops };
  }

  function rainfallDropCount(code, amount, probability) {
    if (Number.isFinite(amount)) {
      if (amount <= 0 && probability === 0) {
        return 0;
      }
      if (amount <= 2.5) {
        return 1;
      }
      if (amount <= 7.5) {
        return 2;
      }
      return 3;
    }
    if ([51, 56, 61, 66, 80].includes(code)) {
      return 1;
    }
    if ([53, 63, 81].includes(code)) {
      return 2;
    }
    if ([55, 57, 65, 67, 82].includes(code)) {
      return 3;
    }
    return 1;
  }

  function appendWeatherIcon(container, state) {
    if (!state.rainDrops && !state.snowflakes) {
      container.textContent = state.icon;
      return;
    }
    const icon = svgElement("svg", {
      class: "weather-precipitation-icon",
      viewBox: "0 0 32 28",
      focusable: "false",
    });
    if (state.snowflakes) {
      const positions =
        state.snowflakes === 1 ? [16] : state.snowflakes === 2 ? [11, 21] : [7, 16, 25];
      for (const x of positions) {
        icon.append(
          svgElement("path", {
            class: "weather-snowflake",
            d: "M0-4.5V4.5M-3.9-2.25L3.9 2.25M-3.9 2.25L3.9-2.25M0-4.5L-1.2-3.3M0-4.5L1.2-3.3M0 4.5L-1.2 3.3M0 4.5L1.2 3.3",
            transform: `translate(${x} 12)`,
          }),
        );
      }
    } else {
      icon.append(
        svgElement("path", {
          class: "weather-rain-cloud",
          d: "M7 18C3.9 18 2 15.9 2 13.1 2 10.1 4.3 8 7.5 8c1-3.8 4.3-6.5 8.6-6.5 4.6 0 7.8 2.8 8.6 6.7 3.2.3 5.3 2.4 5.3 5.2 0 2.8-2 4.6-5.1 4.6Z",
        }),
      );
      const positions =
        state.rainDrops === 1 ? [16] : state.rainDrops === 2 ? [12, 20] : [8, 16, 24];
      for (const x of positions) {
        icon.append(
          svgElement("path", {
            class: "weather-rain-drop",
            d: "M0 0C0 0-2 3-2 4.5a2 2 0 0 0 4 0C2 3 0 0 0 0Z",
            transform: `translate(${x} 20)`,
          }),
        );
      }
    }
    container.append(icon);
  }

  return { weatherPresentation, appendWeatherIcon, rainfallLevel, snowfallLevel };
})();
