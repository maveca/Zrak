"use strict";

document.getElementById("uvCard").insertAdjacentHTML(
  "beforeend",
  /* HTML */ `
    <section class="metric sun-position-card" aria-labelledby="sunPositionTitle">
      <div class="position-card-title" id="sunPositionTitle">Položaj sonca</div>
      <section
        class="sun-timeline"
        id="sunTimeline"
        aria-label="Časovnica sončnega vzhoda in zahoda"
      >
        <div class="sun-timeline-heading">
          <span>Trenutni čas</span>
          <span class="sun-timeline-current" id="sunCurrent">Zdaj —</span>
        </div>
        <div class="sun-timeline-track" id="sunTimelineTrack">
          <span class="sun-timeline-daylight" id="sunTimelineDaylight" aria-hidden="true"></span>
          <span class="sun-timeline-solar-marker" id="sunriseMarker" aria-hidden="true"></span>
          <span class="sun-timeline-solar-marker" id="sunsetMarker" aria-hidden="true"></span>
          <span class="sun-timeline-marker" id="sunTimelineMarker" aria-hidden="true"></span>
        </div>
        <div class="sun-timeline-event-labels" id="sunTimelineEventLabels">
          <span class="sun-timeline-event-label" id="sunriseTime">Vzhod —</span>
          <span class="sun-timeline-event-label" id="sunsetTime">Zahod —</span>
        </div>
        <div class="sun-timeline-labels">
          <span>00:00</span>
          <span>23:59</span>
        </div>
        <p class="sun-timeline-message" id="sunTimelineMessage" hidden></p>
      </section>
    </section>
  `,
);
