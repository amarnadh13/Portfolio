import { initPreloader } from "./preloader.js";
import { initTheme } from "./theme.js";
import { initNavbar } from "./navbar.js";
import { initTyping } from "./typing.js";
import { initSkills } from "./skills.js";
import { initSections } from "./sections.js";
import { initProjects } from "./projects.js";
import { initTerminal } from "./terminal.js";
import { initCommandPalette } from "./commandPalette.js";
import { initContactAndResume } from "./contact.js";
import { initScrollEffects } from "./scrollEffects.js";
import { initAssistant } from "./assistant.js";
import { initUI } from "./ui.js";

function initPortfolio() {
  initPreloader();
  initTheme();
  initNavbar();
  initTyping();
  initSkills();
  initSections();
  initProjects();
  initTerminal();
  initCommandPalette();
  initContactAndResume();
  initScrollEffects();
  initAssistant();
  initUI();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPortfolio);
} else {
  initPortfolio();
}
