"use strict";

const IndexCard = {
  cardMap: {
    weatherIndexCard: "weatherCard",
    temperatureIndexCard: "temperatureCard",
    precipitationIndexCard: "precipitationCard",
    airQualityIndexCard: "airQualityCard",
    uvIndexCard: "uvCard",
  },

  setupSelection() {
    const cards = [...document.querySelectorAll("button.index-card")];
    const placeholder = Shared.$("activeMainCardPlaceholder");
    const slots = new Map();

    if (placeholder) {
      for (const mainCardId of Object.values(this.cardMap)) {
        const element = Shared.$(mainCardId);
        if (element) {
          const marker = document.createComment(mainCardId);
          element.before(marker);
          slots.set(mainCardId, marker);
          const details = element.matches("details") ? element : element.querySelector("details");
          if (details) {
            details.open = true;
            const summary = details.querySelector(":scope > summary");
            if (summary) {
              summary.addEventListener("click", (event) => event.preventDefault());
            }
          }
        }
      }
    }

    const showCard = (activeCard) => {
      for (const item of cards) {
        item.setAttribute("aria-pressed", String(item === activeCard));
      }
      if (!placeholder) {
        return;
      }

      const activeMainCardId = this.cardMap[activeCard.id];
      for (const [mainCardId, marker] of slots.entries()) {
        const element = Shared.$(mainCardId);
        if (!element) {
          continue;
        }
        if (mainCardId === activeMainCardId) {
          element.hidden = false;
          placeholder.appendChild(element);
        } else {
          element.hidden = true;
          marker.after(element);
        }
      }
    };

    for (const card of cards) {
      card.addEventListener("click", () => showCard(card));
    }

    const defaultCard =
      cards.find((card) => card.getAttribute("aria-pressed") === "true") ||
      Shared.$("temperatureIndexCard");
    if (defaultCard) {
      showCard(defaultCard);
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
