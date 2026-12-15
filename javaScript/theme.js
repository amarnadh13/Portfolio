import { showToast } from "./ui.js";

const THEME_KEY = "theme";

export function getActiveTheme() {
  return document.documentElement.getAttribute("data-theme") || "dark";
}

export function setTheme(mode, announce = false) {
  const next = mode === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem(THEME_KEY, next);
  updateThemeIcon();

  if (announce) {
    showToast(`Switched to ${next} mode`, "info");
  }
}

export function toggleTheme(announce = true) {
  setTheme(getActiveTheme() === "dark" ? "light" : "dark", announce);
}

function updateThemeIcon() {
  const themeToggle = document.getElementById("theme-toggle");
  const icon = themeToggle?.querySelector("i");
  if (!icon) return;

  icon.className =
    getActiveTheme() === "dark" ? "fa-solid fa-sun" : "fa-regular fa-moon";
}

export function initTheme() {
  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  const savedTheme =
    localStorage.getItem("theme") || (prefersDark ? "dark" : "light");
  setTheme(savedTheme, false);

  const themeToggle = document.getElementById("theme-toggle");
  themeToggle?.addEventListener("click", () => toggleTheme(true));
}
