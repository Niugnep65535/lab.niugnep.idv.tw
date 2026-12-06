
(() => {
  const themeSelect = document.getElementById("theme-select");
  const root = document.documentElement;
  const THEME_COOKIE = "page-theme";
  const COLOR_COOKIE = "page-color";
  const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  function getCookie(name) {
    const prefix = `${name}=`;
    const cookie = document.cookie
      .split(";")
      .map((entry) => entry.trim())
      .find((entry) => entry.startsWith(prefix));

    return cookie ? decodeURIComponent(cookie.slice(prefix.length)) : null;
  }

  function setCookie(name, value) {
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Lax${secure}`;
  }

  function restoreTheme() {
    try {
      const savedTheme = getCookie(THEME_COOKIE);
      const savedColor = getCookie(COLOR_COOKIE);
      const savedOption = Array.from(themeSelect.options).find(
        (option) => option.dataset.theme === savedTheme && option.dataset.color === savedColor
      );

      if (savedOption) {
        savedOption.selected = true;
        return;
      }
    } catch {}

    try {
      const previousSelection = localStorage.getItem("niugnep-blog-theme-selection");
      if (previousSelection) themeSelect.value = previousSelection;
      if (themeSelect.selectedIndex < 0) themeSelect.selectedIndex = 0;
    } catch {}
  }

  function applyTheme() {
    const selectedOption = themeSelect.selectedOptions[0];
    const theme = selectedOption.dataset.theme;
    const colorPreference = selectedOption.dataset.color;
    let color = colorPreference;

    if (colorPreference === "system") {
      color = media.matches ? "dark" : "light";
    }

    root.setAttribute("data-theme", theme);
    root.setAttribute("data-color", color);
    setCookie(THEME_COOKIE, theme);
    setCookie(COLOR_COOKIE, colorPreference);
  }

  restoreTheme();
  applyTheme();

  themeSelect.addEventListener("change", applyTheme);

  media.addEventListener("change", () => {
    if (themeSelect.selectedOptions[0].dataset.color === "system") {
      applyTheme();
    }
  });
})();
