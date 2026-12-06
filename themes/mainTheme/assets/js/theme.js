
(() => {
  const themeSelect = document.getElementById("theme-select");
  const root = document.documentElement;
  const SELECTION_KEY = "niugnep-blog-theme-selection";
  const LEGACY_THEME_KEY = "niugnep-blog-theme-name";
  const LEGACY_COLOR_KEY = "niugnep-blog-theme";
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  function getSavedSelection() {
    try {
      const selection = localStorage.getItem(SELECTION_KEY);
      if (selection) return selection;

      const legacyColor = localStorage.getItem(LEGACY_COLOR_KEY);
      if (legacyColor) return legacyColor;

      const legacyTheme = localStorage.getItem(LEGACY_THEME_KEY);
      if (legacyTheme === "none") return "none";
      if (legacyTheme === "catppuccin") return "system";
    } catch {
      // Keep the markup's default selection when storage is unavailable.
    }
    return themeSelect.value;
  }

  function applyTheme() {
    const selectedOption = themeSelect.selectedOptions[0];
    const theme = selectedOption.dataset.theme;
    const colorPreference = selectedOption.dataset.color;
    let color = colorPreference;

    if (colorPreference === "system") {
      color = media.matches ? "mocha" : "latte";
    }

    root.setAttribute("data-theme", theme);
    root.setAttribute("data-color", color);
  }

  themeSelect.value = getSavedSelection();
  if (themeSelect.selectedIndex < 0) themeSelect.selectedIndex = 0;

  applyTheme();

  themeSelect.addEventListener("change", () => {
    try {
      localStorage.setItem(SELECTION_KEY, themeSelect.value);
    } catch {}
    applyTheme();
  });

  media.addEventListener("change", () => {
    if (themeSelect.selectedOptions[0].dataset.color === "system") {
      applyTheme();
    }
  });
})();
