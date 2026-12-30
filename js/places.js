"use strict";

const Places = (() => {
  const { $ } = Shared;

  const fallback = { lat: 46.0569, lon: 14.5058, name: "Ljubljana" };

  async function showPlace(lat, lon, isCurrent) {
    try {
      const place = await Api.reverseGeocode(lat, lon);
      if (!isCurrent()) {
        return;
      }
      if (!place) {
        throw new Error("Povratno geokodiranje ni vrnilo imena kraja.");
      }
      $("location").textContent = place;
      try {
        localStorage.setItem("airLocation", JSON.stringify({ lat, lon, place }));
      } catch {}
    } catch (error) {
      if (!isCurrent()) {
        return;
      }
      $("location").textContent = "Kraja ni mogoče določiti";
      console.error("Imena trenutne lokacije ni bilo mogoče pridobiti.", error);
    }
  }

  function locate({ isCurrent, hasLocation, onLocation }) {
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem("airLocation") || "null");
    } catch {}
    const loc = saved || fallback;
    const savedPlace =
      loc.place && loc.place !== "Tvoja lokacija" ? loc.place : loc.name || fallback.name;
    if (!hasLocation) {
      $("location").textContent = savedPlace;
    }

    function useSavedPlace() {
      if (!isCurrent()) {
        return;
      }
      $("location").textContent = savedPlace;
      onLocation(loc.lat, loc.lon);
    }
    if (!navigator.geolocation) {
      useSavedPlace();
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (p) => {
        if (!isCurrent()) {
          return;
        }
        const { latitude: lat, longitude: lon } = p.coords;
        $("location").textContent = "Določam kraj …";
        onLocation(lat, lon);
        showPlace(lat, lon, isCurrent);
      },
      useSavedPlace,
      { enableHighAccuracy: false, timeout: 7000, maximumAge: 900000 },
    );
  }

  return { locate };
})();
