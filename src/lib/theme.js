/**
 * Theme system: "system" | "light" | "dark".
 * "system" (the default) follows the OS color-scheme preference.
 */

export const THEMES = ["system", "light", "dark"];

export const STORAGE_KEY = "theme";

export const getStoredTheme = () => {
  const t = localStorage.getItem(STORAGE_KEY);
  return THEMES.includes(t) ? t : "system";
};

export const systemPrefersDark = () =>
  window.matchMedia("(prefers-color-scheme: dark)").matches;

export const resolveTheme = (theme = getStoredTheme()) => {
  if (theme === "dark") return "dark";
  if (theme === "light") return "light";
  return systemPrefersDark() ? "dark" : "light";
};

let animTimer = null;

const applyCssTransition = (root, dark) => {
  root.classList.add("theme-animating");
  root.classList.toggle("dark", dark);
  window.clearTimeout(animTimer);
  animTimer = window.setTimeout(() => root.classList.remove("theme-animating"), 320);
};

export const applyTheme = () => {
  const root = document.documentElement;
  const dark = resolveTheme() === "dark";
  root.style.colorScheme = dark ? "dark" : "light";
  if (typeof document.startViewTransition === "function") {
    document.startViewTransition(() => {
      root.classList.toggle("dark", dark);
    });
  } else {
    applyCssTransition(root, dark);
  }
  return dark;
};

export const setTheme = (theme) => {
  localStorage.setItem(STORAGE_KEY, theme);
  return applyTheme();
};
