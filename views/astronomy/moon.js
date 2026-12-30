"use strict";

document.getElementById("uvCard").insertAdjacentHTML(
  "beforeend",
  /* HTML */ `
    <section class="metric moon-position-card" aria-labelledby="moonPositionTitle">
      <div class="position-card-title" id="moonPositionTitle">Položaj lune</div>
      <div class="moon-phase" id="moonPhase" role="img" aria-label="Faza lune se pridobiva">
        <span class="moon-phase-icon" id="moonPhaseIcon" aria-hidden="true">◯</span>
        <div class="moon-phase-copy">
          <div class="name">Lunina mena</div>
          <div class="moon-phase-name" id="moonPhaseName">Pridobivam fazo lune …</div>
        </div>
        <span class="moon-phase-illumination" id="moonIllumination">Osvetlitev —</span>
      </div>
      <section
        class="sun-timeline"
        id="moonTimeline"
        aria-label="Časovnica luninega vzhoda in zahoda"
      >
        <div class="sun-timeline-heading">
          <span>Trenutni čas</span>
          <span class="sun-timeline-current" id="moonCurrent">Zdaj —</span>
        </div>
        <div class="sun-timeline-track" id="moonTimelineTrack">
          <span
            class="moon-timeline-daylight"
            id="moonTimelineDaylightEarly"
            aria-hidden="true"
            hidden
          ></span>
          <span
            class="moon-timeline-daylight"
            id="moonTimelineDaylightLate"
            aria-hidden="true"
            hidden
          ></span>
          <span class="moon-timeline-marker" id="moonriseMarker" aria-hidden="true" hidden></span>
          <span class="moon-timeline-marker" id="moonsetMarker" aria-hidden="true" hidden></span>
          <span class="sun-timeline-marker" id="moonNowMarker" aria-hidden="true"></span>
        </div>
        <div
          class="sun-timeline-event-labels moon-timeline-event-labels"
          id="moonTimelineEventLabels"
          hidden
        >
          <span class="sun-timeline-event-label" id="moonriseTime"></span>
          <span class="sun-timeline-event-label" id="moonsetTime"></span>
        </div>
        <div class="sun-timeline-labels">
          <span>00:00</span>
          <span>23:59</span>
        </div>
        <p class="sun-timeline-message" id="moonTimelineMessage">Pridobivam lunine čase …</p>
      </section>
    </section>
  `,
);
