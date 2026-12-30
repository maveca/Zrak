"use strict";

(() => {
  const { $ } = Shared;

  const themeChoice = $("themeChoice");
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");

  function setTheme(theme) {
    if (!["light", "dark", "system"].includes(theme)) {
      theme = "system";
    }
    document.documentElement.dataset.theme = theme;
    themeChoice.value = theme;
    themeMeta.content =
      theme === "dark" || (theme === "system" && systemTheme.matches) ? "#202725" : "#f4f2e9";
  }

  let savedTheme = "system";
  try {
    savedTheme = localStorage.getItem("zrakTheme") || "system";
  } catch {}
  setTheme(savedTheme);
  themeChoice.addEventListener("change", () => {
    const theme = themeChoice.value;
    setTheme(theme);
    try {
      localStorage.setItem("zrakTheme", theme);
    } catch {}
  });
  systemTheme.addEventListener("change", () => {
    if ((document.documentElement.dataset.theme || "system") === "system") {
      setTheme("system");
    }
  });
})();
