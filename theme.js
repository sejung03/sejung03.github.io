const themeButton = document.querySelector("#theme");
const root = document.documentElement;

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute("aria-pressed", String(theme === "dark"));
}

let initialTheme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
try {
  const savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme === "dark" || savedTheme === "light") initialTheme = savedTheme;
} catch {
  // Local file viewing and restricted browser settings can disable storage.
}

applyTheme(initialTheme);
themeButton.hidden = false;

themeButton.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
  try {
    localStorage.setItem("portfolio-theme", nextTheme);
  } catch {
    // The selected theme still applies to the current page.
  }
});
