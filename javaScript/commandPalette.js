import { PROFILE, PROJECTS } from "./data.js";
import { toggleTheme } from "./theme.js";
import { openProjectModal } from "./projects.js";
import { copyToClipboard } from "./ui.js";
import { openContactModal, openResumeModal } from "./contact.js";
import { runPreloader } from "./preloader.js";
import { scrollToSection } from "./scrollEffects.js";

export function initCommandPalette() {
  const overlay = document.getElementById("command-palette");
  const openBtn = document.getElementById("open-palette-btn");
  const input = document.getElementById("palette-input");
  const resultsEl = document.getElementById("palette-results");
  if (!overlay || !input || !resultsEl) return;

  let selectedIndex = 0;
  let visibleCommands = [];

  const allCommands = [
    {
      group: "Navigation",
      icon: "fa-solid fa-house",
      title: "Go to Home",
      meta: "#Home",
      action: () => scrollToSection("#Home"),
    },
    {
      group: "Navigation",
      icon: "fa-solid fa-user",
      title: "Go to About",
      meta: "#About",
      action: () => scrollToSection("#About"),
    },
    {
      group: "Navigation",
      icon: "fa-solid fa-code",
      title: "Go to Skills",
      meta: "#Skills",
      action: () => scrollToSection("#Skills"),
    },
    {
      group: "Navigation",
      icon: "fa-solid fa-layer-group",
      title: "Go to Projects",
      meta: "#Projects",
      action: () => scrollToSection("#Projects"),
    },
    {
      group: "Navigation",
      icon: "fa-solid fa-envelope",
      title: "Go to Contact",
      meta: "#Contact",
      action: () => scrollToSection("#Contact"),
    },
    {
      group: "Projects",
      icon: "fa-solid fa-receipt",
      title: `Open ${PROJECTS.project1.shortTitle}`,
      meta: "9 Screens",
      action: () => openProjectModal("project1"),
    },
    {
      group: "Projects",
      icon: "fa-brands fa-figma",
      title: `Open ${PROJECTS.project2.shortTitle}`,
      meta: "8 Screens",
      action: () => openProjectModal("project2"),
    },
    {
      group: "Actions",
      icon: "fa-solid fa-paper-plane",
      title: "Send a Message",
      meta: "Contact",
      action: () => openContactModal(),
    },
    {
      group: "Actions",
      icon: "fa-regular fa-file-pdf",
      title: "Preview Resume / CV",
      meta: "PDF",
      action: () => openResumeModal(),
    },
    {
      group: "Actions",
      icon: "fa-regular fa-copy",
      title: "Copy GitHub URL",
      meta: `@${PROFILE.handle}`,
      action: () =>
        copyToClipboard(`https://github.com/${PROFILE.handle}`, "GitHub URL"),
    },
    {
      group: "Appearance",
      icon: "fa-solid fa-circle-half-stroke",
      title: "Toggle Dark / Light Mode",
      meta: "Theme",
      action: () => toggleTheme(true),
    },
    {
      group: "Appearance",
      icon: "fa-solid fa-rotate-right",
      title: "Replay AMARNADH Intro",
      meta: "Preloader",
      action: () => {
        window.scrollTo({ top: 0, behavior: "instant" });
        runPreloader();
      },
    },
  ];

  function openPalette() {
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    input.value = "";
    selectedIndex = 0;
    renderResults("");
    setTimeout(() => input.focus(), 30);
  }

  function closePalette() {
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function renderResults(query) {
    const q = query.trim().toLowerCase();
    visibleCommands = allCommands.filter(
      (cmd) =>
        !q ||
        cmd.title.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q) ||
        cmd.meta.toLowerCase().includes(q)
    );

    if (visibleCommands.length === 0) {
      resultsEl.innerHTML =
        '<p class="palette-group-label">No matching commands found.</p>';
      return;
    }

    selectedIndex = Math.min(selectedIndex, visibleCommands.length - 1);
    const groups = [...new Set(visibleCommands.map((c) => c.group))];
    let runningIdx = 0;

    resultsEl.innerHTML = groups
      .map((grp) => {
        const itemsHtml = visibleCommands
          .filter((c) => c.group === grp)
          .map((cmd) => {
            const idx = runningIdx++;
            return `
              <button
                type="button"
                class="palette-item ${idx === selectedIndex ? "selected" : ""}"
                data-cmd-idx="${idx}"
                role="option"
                aria-selected="${idx === selectedIndex}"
              >
                <span class="palette-item-left">
                  <i class="${cmd.icon}" aria-hidden="true"></i>
                  <span>${cmd.title}</span>
                </span>
                <span class="palette-item-meta mono">${cmd.meta}</span>
              </button>
            `;
          })
          .join("");

        return `<div class="palette-group-label">${grp}</div>${itemsHtml}`;
      })
      .join("");
  }

  function executeCommand(idx) {
    const cmd = visibleCommands[idx];
    if (!cmd) return;
    closePalette();
    cmd.action();
  }

  openBtn?.addEventListener("click", openPalette);

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) closePalette();
  });

  resultsEl.addEventListener("click", (e) => {
    const item = e.target.closest(".palette-item");
    if (!item) return;
    executeCommand(Number(item.dataset.cmdIdx));
  });

  input.addEventListener("input", () => {
    selectedIndex = 0;
    renderResults(input.value);
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      if (visibleCommands.length) {
        selectedIndex = (selectedIndex + 1) % visibleCommands.length;
        renderResults(input.value);
      }
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (visibleCommands.length) {
        selectedIndex =
          (selectedIndex - 1 + visibleCommands.length) % visibleCommands.length;
        renderResults(input.value);
      }
    } else if (e.key === "Enter") {
      e.preventDefault();
      executeCommand(selectedIndex);
    } else if (e.key === "Escape") {
      closePalette();
    }
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (overlay.classList.contains("open")) {
        closePalette();
      } else {
        openPalette();
      }
    } else if (e.key === "Escape" && overlay.classList.contains("open")) {
      closePalette();
    }
  });
}
