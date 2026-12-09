const root = document.documentElement;

// Use an available option as the fallback so an outdated saved value cannot
// leave the page without a matching theme stylesheet.
const defaultTheme = { theme: "simple", color: "beta" };
const savedTheme = localStorage.getItem("niugneps-theme");
const savedColor = localStorage.getItem("niugneps-color");
const isKnownTheme = savedTheme === defaultTheme.theme && savedColor === defaultTheme.color;

root.dataset.theme = isKnownTheme ? savedTheme : defaultTheme.theme;
root.dataset.color = isKnownTheme ? savedColor : defaultTheme.color;

// The dialog markup is parsed after this script, so connect its controls once
// the document is ready.
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("theme-toggle");
  const dialog = document.getElementById("theme-dialog");
  const closeButton = dialog?.querySelector(".theme-dialog__close");
  const options = dialog?.querySelectorAll("[data-theme-choice][data-color-choice]");

  if (!toggle || !dialog || !options?.length) return;

  const updateSelectedTheme = () => {
    options.forEach((option) => {
      const isSelected = option.dataset.themeChoice === root.dataset.theme
        && option.dataset.colorChoice === root.dataset.color;
      option.setAttribute("aria-pressed", String(isSelected));
    });
  };

  toggle.addEventListener("click", () => dialog.showModal());
  closeButton?.addEventListener("click", () => dialog.close());

  options.forEach((option) => {
    option.addEventListener("click", () => {
      const theme = option.dataset.themeChoice;
      const color = option.dataset.colorChoice;
      if (!theme || !color) return;

      root.dataset.theme = theme;
      root.dataset.color = color;
      localStorage.setItem("niugneps-theme", theme);
      localStorage.setItem("niugneps-color", color);
      updateSelectedTheme();
      dialog.close();
    });
  });

  // Clicking the backdrop dismisses the native dialog without selecting a theme.
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  updateSelectedTheme();
});
