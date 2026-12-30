"use strict";

(() => {
  const { $ } = Shared;

  function updateCalendarClock(now = new Date()) {
    const pad = (value) => String(value).padStart(2, "0");
    const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
    const time = new Intl.DateTimeFormat("sl-SI", { hour: "2-digit", minute: "2-digit" }).format(
      now,
    );
    const dateLabel = new Intl.DateTimeFormat("sl-SI", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(now);
    $("calendarTime").textContent = time;
    $("calendarTime").dateTime = `${date}T${time}`;
    $("calendarDate").textContent =
      dateLabel.charAt(0).toLocaleUpperCase("sl-SI") + dateLabel.slice(1);
    $("calendarDate").dateTime = date;
    renderCalendarMonth(now);
  }
  let calendarMonthOffset = 0;
  let renderedCalendarDate = "";

  function renderCalendarMonth(now) {
    const firstDay = new Date(now.getFullYear(), now.getMonth() + calendarMonthOffset, 1);
    const year = firstDay.getFullYear();
    const month = firstDay.getMonth();
    const today = calendarMonthOffset === 0 ? now.getDate() : 0;
    const renderKey = `${year}-${month}-${today}`;
    if (renderKey === renderedCalendarDate) {
      return;
    }
    renderedCalendarDate = renderKey;
    const monthName = new Intl.DateTimeFormat("sl-SI", { month: "long", year: "numeric" }).format(
      firstDay,
    );
    const monthHeader = document.createElement("div");
    monthHeader.className = "calendar-month-header";
    const previous = document.createElement("button");
    previous.id = "calendarPrevious";
    previous.type = "button";
    previous.className = "calendar-nav";
    previous.dataset.monthOffset = "-1";
    previous.setAttribute("aria-label", "Prejšnji mesec");
    previous.textContent = "‹";
    const heading = document.createElement("h3");
    heading.className = "calendar-month-title";
    heading.id = "calendarMonthTitle";
    heading.setAttribute("aria-live", "polite");
    heading.textContent = monthName.charAt(0).toLocaleUpperCase("sl-SI") + monthName.slice(1);
    const next = document.createElement("button");
    next.id = "calendarNext";
    next.type = "button";
    next.className = "calendar-nav";
    next.dataset.monthOffset = "1";
    next.setAttribute("aria-label", "Naslednji mesec");
    next.textContent = "›";
    monthHeader.append(previous, heading, next);
    const table = document.createElement("table");
    table.className = "calendar-grid";
    table.setAttribute("aria-label", `Koledar za ${monthName}`);
    const head = document.createElement("thead");
    const headerRow = document.createElement("tr");
    const weekdays = [
      ["Pon", "Ponedeljek"],
      ["Tor", "Torek"],
      ["Sre", "Sreda"],
      ["Čet", "Četrtek"],
      ["Pet", "Petek"],
      ["Sob", "Sobota"],
      ["Ned", "Nedelja"],
    ];
    for (const [shortName, fullName] of weekdays) {
      const cell = document.createElement("th");
      cell.scope = "col";
      cell.setAttribute("aria-label", fullName);
      cell.textContent = shortName;
      headerRow.append(cell);
    }
    head.append(headerRow);
    const body = document.createElement("tbody");
    const offset = (firstDay.getDay() + 6) % 7;
    const dayCount = new Date(year, month + 1, 0).getDate();
    const slotCount = Math.ceil((offset + dayCount) / 7) * 7;
    let row;
    for (let slot = 0; slot < slotCount; slot++) {
      if (slot % 7 === 0) {
        row = document.createElement("tr");
        body.append(row);
      }
      const cell = document.createElement("td");
      const day = slot - offset + 1;
      if (day >= 1 && day <= dayCount) {
        const cellDate = new Date(year, month, day);
        const date = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
        const dayLabel = new Intl.DateTimeFormat("sl-SI", {
          day: "numeric",
          month: "long",
          year: "numeric",
        }).format(cellDate);
        const dayElement = document.createElement("time");
        dayElement.dateTime = date;
        dayElement.textContent = String(day);
        dayElement.setAttribute("aria-label", dayLabel);
        if (day === today) {
          dayElement.className = "is-today";
          dayElement.setAttribute("aria-current", "date");
        }
        cell.append(dayElement);
      }
      row.append(cell);
    }
    table.append(head, body);
    $("calendarMonth").replaceChildren(monthHeader, table);
  }

  $("calendarMonth").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-month-offset]");
    if (!button) {
      return;
    }
    const offset = Number(button.dataset.monthOffset);
    if (!Number.isFinite(offset)) {
      return;
    }
    calendarMonthOffset += offset;
    renderedCalendarDate = "";
    renderCalendarMonth(new Date());
    $(offset < 0 ? "calendarPrevious" : "calendarNext").focus();
  });

  function scheduleCalendarClock() {
    const now = Date.now();
    updateCalendarClock(new Date(now));
    setTimeout(scheduleCalendarClock, 60_000 - (now % 60_000));
  }

  scheduleCalendarClock();
})();
