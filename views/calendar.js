"use strict";

document.getElementById("calendarCard").innerHTML = /* HTML */ `
  <summary class="hero-summary">
    <div class="calendar-row">
      <div class="calendar-copy">
        <div class="name" id="calendarTitle">Koledar</div>
        <time class="calendar-date" id="calendarDate">Nalaganje datuma …</time>
      </div>
      <div class="calendar-value-row">
        <time class="value calendar-time" id="calendarTime">--:--</time>
        <span class="expand-icon" aria-hidden="true"></span>
      </div>
    </div>
  </summary>
  <section class="calendar-month" id="calendarMonth"></section>
`;
