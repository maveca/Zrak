"use strict";

const PhotoEffects = (() => {
  const { $, format } = Shared;

  const { rainfallLevel, snowfallLevel } = Conditions;
  // Vrstni red določa, kateri oblaki se prikažejo pri manjši oblačnosti.
  const cloudPositions = [
    [0, 0],
    [50, 0],
    [12, 24],
    [60, 24],
    [0, 48],
    [50, 48],
    [12, 72],
    [60, 72],
    [25, 0],
    [75, 0],
    [-12, 24],
    [36, 24],
    [25, 48],
    [75, 48],
    [-12, 72],
    [36, 72],
  ];
  const clouds = $("photoCloudEffect");
  for (const [left, top] of cloudPositions) {
    const puff = document.createElement("span");
    puff.className = "photo-cloud-puff";
    puff.style.setProperty("--cloud-left", left + "%");
    puff.style.setProperty("--cloud-top", top + "%");
    puff.hidden = true;
    clouds.append(puff);
  }

  const rainProfiles = [
    { opacity: 0.17, duration: 2.5 },
    { opacity: 0.25, duration: 1.7 },
    { opacity: 0.38, duration: 1.1 },
    { opacity: 0.52, duration: 0.68 },
  ];
  const snowProfiles = [
    { opacity: 0.34, duration: 10 },
    { opacity: 0.56, duration: 6 },
    { opacity: 0.84, duration: 3 },
  ];

  function updateWeatherPhoto(
    { precipitation, visibilityMeters, intervalMinutes, code, cloudCover },
    overrides,
  ) {
    const photo = $("weatherPhoto");
    const amount = Number.isFinite(precipitation) ? Math.max(0, precipitation) : NaN;
    const weatherThunderstorm = code === 95 || code === 96 || code === 99;
    const hailing = overrides.hailing ?? (code === 96 || code === 99);
    const hailLevel = overrides.hailLevel ?? (code === 99 ? 2 : 1);
    const snowing = overrides.snowing ?? [71, 73, 75, 77, 85, 86].includes(code);
    const thundery = overrides.thundery ?? weatherThunderstorm;
    const raining =
      overrides.raining ??
      (!snowing &&
        ((code >= 51 && code <= 67) ||
          (code >= 80 && code <= 82) ||
          weatherThunderstorm ||
          (Number.isFinite(amount) && amount > 0)));
    const snowLevel = overrides.snowLevel ?? snowfallLevel(code, amount);
    const rainLevel = overrides.rainLevel ?? rainfallLevel(code, amount);
    const rainProfile = rainProfiles[rainLevel - 1];
    const snowProfile = snowProfiles[snowLevel - 1];
    photo.classList.toggle("is-raining", raining);
    photo.classList.toggle("is-drizzling", raining && rainLevel === 1);
    photo.classList.toggle("is-light-raining", raining && rainLevel === 2);
    photo.classList.toggle("is-heavy-raining", raining && rainLevel === 4);
    photo.classList.toggle("is-snowing", snowing);
    photo.classList.toggle("is-light-snowing", snowing && snowLevel === 1);
    photo.classList.toggle("is-heavy-snowing", snowing && snowLevel === 3);
    photo.classList.toggle("is-hailing", hailing);
    photo.classList.toggle("is-heavy-hailing", hailing && hailLevel === 2);
    photo.classList.toggle("is-thundery", thundery);
    photo.style.setProperty("--rain-opacity", rainProfile.opacity.toFixed(2));
    photo.style.setProperty("--rain-duration", `${rainProfile.duration}s`);
    photo.style.setProperty("--snow-opacity", snowProfile.opacity.toFixed(2));
    photo.style.setProperty("--snow-duration", `${snowProfile.duration}s`);
    photo.style.setProperty("--hail-opacity", hailLevel === 2 ? "0.82" : "0.58");
    photo.style.setProperty("--hail-duration", hailLevel === 2 ? "0.32s" : "0.55s");
    const visibility =
      Number.isFinite(visibilityMeters) && visibilityMeters >= 0 ? visibilityMeters / 1000 : NaN;
    const fogRaw = Number.isFinite(visibility)
      ? Math.max(0, Math.min(1, (2.5 - visibility) / 2.5))
      : 0;
    const fogIntensity = fogRaw * fogRaw;
    photo.style.setProperty("--fog-blur", `${(fogIntensity * 6).toFixed(1)}px`);
    photo.style.setProperty("--fog-opacity", `${(fogIntensity * 0.35).toFixed(2)}`);
    const cloudiness = Number.isFinite(cloudCover) ? Math.max(0, Math.min(100, cloudCover)) : NaN;
    const cloudDarkening = Number.isFinite(cloudiness)
      ? Math.max(0, Math.min(1, (cloudiness - 85) / 15))
      : 0;
    const cloudColor = [224, 231, 238].map((light, index) =>
      Math.round(light + ([90, 97, 104][index] - light) * cloudDarkening),
    );
    photo.style.setProperty("--cloud-color", `rgb(${cloudColor.join(",")})`);
    const cloudPuffs = clouds.children;
    const cloudCount = Number.isFinite(cloudiness)
      ? Math.round((cloudiness / 100) * cloudPuffs.length)
      : 0;
    Array.from(cloudPuffs).forEach((puff, index) => {
      puff.hidden = index >= cloudCount;
    });
    photo.classList.toggle("is-overcast", Number.isFinite(cloudiness) && cloudiness >= 99.5);
    const intervalLabel = Number.isFinite(intervalMinutes)
      ? ` / ${format(intervalMinutes, 0)} min`
      : "";
    $("photoPrecipitation").textContent = Number.isFinite(amount)
      ? `Padavine: ${format(amount, 2)} mm${intervalLabel}`
      : "Padavine: ni na voljo";
    $("photoVisibility").textContent = Number.isFinite(visibility)
      ? `Vidljivost: ${format(visibility, 1)} km`
      : "Vidljivost: ni na voljo";
    $("photoCloudiness").textContent = Number.isFinite(cloudiness)
      ? `Oblačnost: ${format(cloudiness, 0)}%`
      : "Oblačnost: ni na voljo";
  }

  return { updateWeatherPhoto };
})();
