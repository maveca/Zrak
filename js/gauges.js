"use strict";

const Gauges = (() => {
  const { $, svgElement } = Shared;

  function updateGaugeMarker(svg, width = svg.getBoundingClientRect().width) {
    const marker = svg.querySelector(".gauge-marker");
    if (!marker) {
      return;
    }
    const x = Number(marker.getAttribute("data-x"));
    const halfWidth = width > 0 ? (5 * 300) / width : 5;
    marker.setAttribute("d", `M ${x - halfWidth} 29 L ${x + halfWidth} 29 L ${x} 23 Z`);
  }
  let gaugeMarkerObserver = null;

  function observeGaugeMarkers() {
    const instruments = [...document.querySelectorAll(".instrument")];
    if ("ResizeObserver" in window) {
      gaugeMarkerObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          updateGaugeMarker(entry.target, entry.contentRect.width);
        }
      });
      for (const instrument of instruments) {
        gaugeMarkerObserver.observe(instrument);
      }
    } else {
      const updateVisibleMarkers = () =>
        instruments.forEach((instrument) => updateGaugeMarker(instrument));
      window.addEventListener("resize", updateVisibleMarkers);
      document
        .querySelectorAll("details")
        .forEach((details) => details.addEventListener("toggle", updateVisibleMarkers));
    }
  }

  function drawGauge(id, value, config, label) {
    const svg = $(id);
    svg.replaceChildren();
    svg.setAttribute("role", "img");
    svg.setAttribute("viewBox", "0 0 300 49");
    svg.setAttribute("preserveAspectRatio", "none");
    const left = 12;
    const right = 288;
    const width = right - left;
    const y = 19;
    const xFor = (n) => left + ((n - config.min) / (config.max - config.min)) * width;
    const bandColors = config.colors || [];
    for (let i = 0; i < config.steps.length - 1; i++) {
      const from = xFor(config.steps[i]);
      const to = xFor(config.steps[i + 1]);
      svg.append(
        svgElement("line", {
          x1: from,
          y1: y,
          x2: to,
          y2: y,
          stroke: bandColors[i] || "var(--line)",
          "stroke-width": 6,
          "stroke-linecap": "butt",
        }),
      );
    }
    for (const tick of config.steps) {
      const x = xFor(tick);
      svg.append(
        svgElement("line", {
          x1: x,
          y1: 13,
          x2: x,
          y2: 27,
          stroke: "var(--muted)",
          "stroke-width": 1,
          "stroke-opacity": ".65",
        }),
      );
    }
    for (const tick of config.labels) {
      const x = xFor(tick);
      const anchor = tick === config.min ? "start" : tick === config.max ? "end" : "middle";
      const text = svgElement("text", { x, y: 44, "text-anchor": anchor });
      text.textContent = String(tick);
      svg.append(text);
    }
    if (Number.isFinite(value)) {
      const x = Math.max(left, Math.min(right, xFor(value)));
      const marker = svgElement("path", {
        class: "gauge-marker",
        "data-x": x,
        fill: "var(--accent)",
      });
      svg.append(marker);
      updateGaugeMarker(svg);
      svg.setAttribute(
        "aria-label",
        `${label}: ${value}; lestvica od ${config.min} do ${config.max}`,
      );
    } else {
      svg.setAttribute("aria-label", `${label}: ni podatka`);
    }
  }

  function bandIndex(value, steps, exclusive = false) {
    let index = 0;
    while (
      index < steps.length - 2 &&
      (exclusive ? value > steps[index + 1] : value >= steps[index + 1])
    ) {
      index++;
    }
    return index;
  }

  function setMetric(id, value, gaugeId, config, label, digits = 1) {
    const element = $(id);
    element.textContent = Number.isFinite(value)
      ? value < 10
        ? value.toFixed(digits)
        : Math.round(value)
      : "—";
    if (Number.isFinite(value) && Array.isArray(config.colors) && config.colors.length) {
      const index = bandIndex(value, config.steps, id !== "co");
      element.style.setProperty(
        "--index-color",
        config.colors[Math.min(index, config.colors.length - 1)],
      );
    } else {
      element.style.setProperty("--index-color", "");
    }
    drawGauge(gaugeId, value, config, label);
  }

  return { drawGauge, setMetric, bandIndex, observeGaugeMarkers };
})();
