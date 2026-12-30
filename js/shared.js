"use strict";

const Shared = (() => {
  const $ = (id) => document.getElementById(id);
  const numeric = (value) => (Number.isFinite(value) ? value : NaN);
  const format = (value, digits = 1) =>
    Number.isFinite(value)
      ? new Intl.NumberFormat("sl-SI", { maximumFractionDigits: digits }).format(value)
      : "—";

  function svgElement(name, attrs = {}) {
    const element = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (const [key, value] of Object.entries(attrs)) {
      element.setAttribute(key, value);
    }
    return element;
  }

  return { $, numeric, format, svgElement };
})();
