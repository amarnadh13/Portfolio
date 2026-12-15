import { PROFILE, PROJECTS, SKILLS } from "./data.js";
import { openProjectModal } from "./projects.js";
import { openContactModal, openResumeModal } from "./contact.js";

export function initAssistant() {
  const fab = document.getElementById("bot-fab");
  const drawer = document.getElementById("bot-drawer");
  const closeBtn = document.getElementById("bot-close");
  const messages = document.getElementById("bot-messages");
  const form = document.getElementById("bot-form");
  const input = document.getElementById("bot-input");
  const quickChips = document.getElementById("bot-chips");
  if (!fab || !drawer || !messages || !form || !input) return;

  function appendMessage(text, sender = "bot", action = null) {
    const bubble = document.createElement("div");
    bubble.className = `bot-msg ${sender}`;
    const p = document.createElement("p");
    p.textContent = text;
    bubble.appendChild(p);

    if (action) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "bot-action-btn";
      btn.textContent = action.label;
      btn.addEventListener("click", () => {
        setOpen(false);
        action.handler();
      });
      bubble.appendChild(btn);
    }

    messages.appendChild(bubble);
    messages.scrollTop = messages.scrollHeight;
  }

  function setOpen(open) {
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    fab.setAttribute("aria-expanded", String(open));
    if (open) {
      setTimeout(() => input.focus(), 40);
    }
  }

  function answerQuery(raw) {
    const q = raw.toLowerCase();
    if (
      q.includes("ai") ||
      q.includes("outlier") ||
      q.includes("mercor") ||
      q.includes("micro") ||
      q.includes("annotat") ||
      q.includes("label") ||
      q.includes("prompt") ||
      q.includes("earn") ||
      q.includes("achiev")
    ) {
      appendMessage(
        "As an achievement outside software engineering, Amarnadh earned ~$1,000 across Outlier, Mercor, and micro1 through AI prompt evaluation, data labeling, data annotation, and dual-model comparison.",
        "bot",
        {
          label: "View Achievements",
          handler: () => {
            document.getElementById("about-tab-credentials")?.click();
            document
              .getElementById("About")
              ?.scrollIntoView({ behavior: "smooth" });
          },
        }
      );
      return;
    }
    if (q.includes("experience") || q.includes("intern") || q.includes("journey")) {
      appendMessage(
        "Amarnadh is training in Java Full Stack & Gen AI at Codegnan IT Solutions and completed web development internships at JMonks and Edu Skills.",
        "bot",
        {
          label: "View Experience",
          handler: () => {
            document.getElementById("about-tab-journey")?.click();
            document
              .getElementById("About")
              ?.scrollIntoView({ behavior: "smooth" });
          },
        }
      );
      return;
    }
    if (q.includes("skill") || q.includes("tech") || q.includes("stack")) {
      const top = SKILLS.map((s) => `${s.name} (${s.percent}%)`).join(", ");
      appendMessage(`Amarnadh's core stack includes: ${top}.`);
      return;
    }
    if (q.includes("bill") || q.includes("spring") || q.includes("java")) {
      appendMessage(PROJECTS.project1.summary, "bot", {
        label: "Open Billing Software Gallery",
        handler: () => openProjectModal("project1"),
      });
      return;
    }
    if (q.includes("apex") || q.includes("figma") || q.includes("design") || q.includes("project")) {
      appendMessage(
        "Amar has built a full-stack Spring Boot Billing Software app and the Apex English Institute Figma UI prototype.",
        "bot",
        {
          label: "Open Apex Figma Case Study",
          handler: () => openProjectModal("project2"),
        }
      );
      return;
    }
    if (q.includes("resume") || q.includes("cv") || q.includes("download")) {
      appendMessage("You can preview or download Amar's PDF resume directly.", "bot", {
        label: "Preview Resume PDF",
        handler: () => openResumeModal(),
      });
      return;
    }
    if (
      q.includes("edu") ||
      q.includes("college") ||
      q.includes("cgpa") ||
      q.includes("cert") ||
      q.includes("yuva") ||
      q.includes("achiev")
    ) {
      appendMessage(
        "B.Tech CSE (2022–2026, CGPA 7.37/10.0) at Chalapathi Institute of Engineering & Technology. Certified by AWS Academy, Forage, NPTEL & Edu Skills, and selected for Yuva Sangam (Delhi).",
        "bot",
        {
          label: "View Achievements",
          handler: () => {
            document.getElementById("about-tab-credentials")?.click();
            document
              .getElementById("About")
              ?.scrollIntoView({ behavior: "smooth" });
          },
        }
      );
      return;
    }
    if (
      q.includes("hire") ||
      q.includes("contact") ||
      q.includes("work") ||
      q.includes("job") ||
      q.includes("role") ||
      q.includes("email") ||
      q.includes("phone")
    ) {
      appendMessage(
        `Reach Amarnadh at ${PROFILE.email} or +91 ${PROFILE.phone}, or send a message directly through the contact form!`,
        "bot",
        {
          label: "Open Contact Form",
          handler: () => openContactModal(),
        }
      );
      return;
    }

    appendMessage(
      "Ask about Amarnadh's skills, Billing Software, Apex Figma UI, resume, or job availability—or click a quick prompt below!"
    );
  }

  appendMessage(
    "Hi! I'm Amar's portfolio guide. Ask about his skills, projects, or resume."
  );

  fab.addEventListener("click", () => {
    setOpen(!drawer.classList.contains("open"));
  });

  closeBtn?.addEventListener("click", () => setOpen(false));

  quickChips?.addEventListener("click", (e) => {
    const chip = e.target.closest("button[data-q]");
    if (!chip) return;
    const prompt = chip.dataset.q;
    appendMessage(prompt, "user");
    answerQuery(prompt);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = input.value.trim();
    if (!val) return;
    appendMessage(val, "user");
    input.value = "";
    answerQuery(val);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("open")) {
      setOpen(false);
    }
  });
}
