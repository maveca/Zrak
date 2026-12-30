"use strict";

const IndexCard = {
  setupSelection() {
    const cards = [...document.querySelectorAll("button.index-card")];

    for (const card of cards) {
      card.addEventListener("click", () => {
        for (const item of cards) {
          item.setAttribute("aria-pressed", String(item === card));
        }
      });
    }
  },

  update(id, value, cached, color = "") {
    const reading = Shared.$(id);
    // Pri rahlo negativnih temperaturah prikaži 0 namesto −0.
    const text = Shared.format(value < 0 && value > -0.5 ? 0 : value, 0);
    reading.textContent = text;
    reading.style.setProperty("--index-color", Number.isFinite(value) ? color : "");
    reading.classList.toggle("compact-reading", text.length >= 3);
    Shared.$(id + "Saved").hidden = !cached || !Number.isFinite(value);
  },
};
