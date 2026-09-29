// Light / dark theme: light by default, dark only when the user picks it (stored per browser).
// new key: the old "mobstore_theme" was saved automatically from the system setting, not chosen by the user
const THEME_KEY = "mobstore_theme_choice";

export const getInitialTheme = () => {
  try {
    localStorage.removeItem("mobstore_theme");
    if (localStorage.getItem(THEME_KEY) === "dark") return "dark";
  } catch {
    // storage blocked — use the default
  }
  return "light";
};

// save = false applies the theme without remembering it as the user's choice
export const applyTheme = (theme, save = true) => {
  document.documentElement.dataset.theme = theme;
  if (!save) return;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore — theme still applies for this visit
  }
};
