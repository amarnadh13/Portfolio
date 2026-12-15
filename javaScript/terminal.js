import { PROFILE, SKILLS, PROJECTS } from "./data.js";
import { toggleTheme } from "./theme.js";
import { openProjectModal } from "./projects.js";

export function initTerminal() {
  const output = document.getElementById("terminal-output");
  const form = document.getElementById("terminal-form");
  const input = document.getElementById("terminal-input");
  const clearBtn = document.getElementById("terminal-clear-btn");
  const chips = document.querySelector(".terminal-quick-chips");
  if (!output || !form || !input) return;

  const history = [];
  let historyIdx = -1;

  function appendLine(text, cls = "") {
    const line = document.createElement("div");
    line.className = `term-line ${cls}`.trim();
    line.textContent = text;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  }

  function printWelcome() {
    output.innerHTML = "";
    appendLine("Welcome to AmarShell v2.0 — interactive developer profile.", "success");
    appendLine("Type 'help' or click a quick command chip below.", "muted");
  }

  const commands = {
    help() {
      appendLine("Available commands:", "success");
      appendLine("  whoami   - Identity, education & role");
      appendLine("  ai       - Outlier, Mercor & micro1 AI evaluation achievement");
      appendLine("  edu      - Education, certifications & Yuva Sangam");
      appendLine("  skills   - Core tech stack & proficiency");
      appendLine("  projects - Featured builds (+ preview project1 / project2)");
      appendLine("  goals    - Career direction & contact info");
      appendLine("  social   - Links to LinkedIn & GitHub");
      appendLine("  theme    - Toggle dark / light theme");
      appendLine("  contact  - Open contact message modal");
      appendLine("  clear    - Reset terminal output");
    },
    whoami() {
      appendLine(`${PROFILE.name} ("${PROFILE.shortName}")`, "success");
      appendLine(`Role: ${PROFILE.roleStatus}`);
      appendLine(`Location: ${PROFILE.location}`);
      appendLine(`Email: ${PROFILE.email} | Phone: +91 ${PROFILE.phone}`);
    },
    ai() {
      appendLine("AI Model Evaluation Achievement:", "success");
      appendLine("  • Platforms: Outlier, Mercor, micro1");
      appendLine("  • Milestone: ~$1,000 USD earned");
      appendLine(
        "  • Scope: Prompt evaluation, data labeling, data annotation & side-by-side dual-model response comparison."
      );
    },
    edu() {
      appendLine("Education, Certifications & Achievements:", "success");
      appendLine(
        "  • B.Tech CSE (2022–2026) — Chalapathi Institute of Engineering & Technology (CGPA: 7.37/10.0)"
      );
      appendLine(
        "  • Certs: AWS Academy (Cloud & Data), Forage, NPTEL (Java, Cloud), Edu Skills (Web, AI-ML, Full Stack)"
      );
      appendLine(
        "  • Achievement: Selected for Yuva Sangam (Govt. of India exchange, Delhi; interacted with AICTE Chairman)"
      );
    },
    skills() {
      appendLine("Core Skill Proficiency:", "success");
      SKILLS.forEach((s) => {
        const filled = Math.round(s.percent / 10);
        const bar = "#".repeat(filled) + "-".repeat(10 - filled);
        appendLine(`  ${s.name.padEnd(11, " ")} [${bar}] ${s.percent}%`);
      });
    },
    projects() {
      appendLine("Featured Projects:", "success");
      Object.values(PROJECTS).forEach((p, idx) => {
        appendLine(`  ${idx + 1}. ${p.shortTitle} (${p.categoryLabel})`);
      });
      appendLine("Tip: run 'open project1' or 'open project2' to inspect!", "muted");
    },
    goals() {
      appendLine("Engineering Focus:", "success");
      appendLine(
        "  • Crafting responsive, user-centered UI/UX in Figma & modern CSS."
      );
      appendLine(
        "  • Growing into a full-stack developer with Java, Spring Boot & SQL."
      );
      appendLine("  • Building impactful real-world web software.");
    },
    social() {
      appendLine("Connect with Amarnadh:", "success");
      PROFILE.socials.forEach((s) => {
        appendLine(`  ${s.name.padEnd(10, " ")} -> ${s.url}`);
      });
    },
    theme() {
      toggleTheme(true);
      appendLine("Theme toggled!", "success");
    },
    contact() {
      document.getElementById("open-contact")?.click();
      appendLine("Opened contact modal.", "success");
    },
    clear() {
      printWelcome();
    },
  };

  function runCommand(raw) {
    const trimmed = raw.trim();
    if (!trimmed) return;

    history.unshift(trimmed);
    historyIdx = -1;

    appendLine(`$ ${trimmed}`, "cmd");
    const lower = trimmed.toLowerCase();

    if (lower === "open project1" || lower === "project1") {
      openProjectModal("project1");
      appendLine("Opening Billing Software case study...", "success");
      return;
    }
    if (lower === "open project2" || lower === "project2") {
      openProjectModal("project2");
      appendLine("Opening Apex English Institute UI case study...", "success");
      return;
    }

    if (commands[lower]) {
      commands[lower]();
    } else {
      appendLine(`Command not found: '${trimmed}'. Type 'help'.`, "muted");
    }
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    runCommand(input.value);
    input.value = "";
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      historyIdx = Math.min(history.length - 1, historyIdx + 1);
      input.value = history[historyIdx];
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx > 0) {
        historyIdx--;
        input.value = history[historyIdx];
      } else {
        historyIdx = -1;
        input.value = "";
      }
    }
  });

  chips?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-cmd]");
    if (!btn) return;
    runCommand(btn.dataset.cmd);
  });

  clearBtn?.addEventListener("click", printWelcome);
  printWelcome();
}
