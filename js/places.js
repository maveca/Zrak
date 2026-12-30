"use strict";

const Places = (() => {
  const { $ } = Shared;

  const fallback = { lat: 46.0569, lon: 14.5058, name: "Ljubljana" };

  function savedLocation() {
    try {
      const saved = JSON.parse(localStorage.getItem("airLocation"));
      if (Number.isFinite(saved?.lat) && Number.isFinite(saved?.lon)) {
        return saved;
      }
    } catch {}
    return fallback;
  }

  function savedName({ lat, lon }) {
    const saved = savedLocation();
    if (lat === saved.lat && lon === saved.lon && saved.place) {
      return saved.place;
    }
    if (lat === fallback.lat && lon === fallback.lon) {
      return fallback.name;
    }
    return "Zadnja lokacija";
  }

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
      $("location").textContent = savedName({ lat, lon });
      console.error("Imena trenutne lokacije ni bilo mogoče pridobiti.", error);
    }
  }

  function locate({ isCurrent, hasLocation, onLocation }) {
    const loc = savedLocation();
    const savedPlace = savedName(loc);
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

  return { locate, savedLocation, savedName };
})();
