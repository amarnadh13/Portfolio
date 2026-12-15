import { CREDENTIALS, FAQS, JOURNEY } from "./data.js";

function renderJourney() {
  const container = document.getElementById("about-journey-panel");
  if (!container) return;

  container.innerHTML = JOURNEY.map(
    (item) => `
    <article class="journey-card surface-card">
      <span class="journey-phase mono">${item.phase}</span>
      <h3>${item.title}</h3>
      <span class="journey-meta mono">${item.meta}</span>
      <p>${item.description}</p>
    </article>
  `
  ).join("");
}

function renderCredentials() {
  const container = document.getElementById("about-credentials-panel");
  if (!container) return;

  container.innerHTML = CREDENTIALS.map(
    (item) => `
    <article class="journey-card surface-card">
      <span class="journey-phase mono">${item.badge}</span>
      <h3>${item.title}</h3>
      <span class="journey-meta mono">${item.subtitle}</span>
      <p>${item.detail}</p>
    </article>
  `
  ).join("");
}

function initAboutTabs() {
  const tabs = {
    story: {
      btn: document.getElementById("about-tab-story"),
      panel: document.getElementById("about-story-panel"),
    },
    journey: {
      btn: document.getElementById("about-tab-journey"),
      panel: document.getElementById("about-journey-panel"),
    },
    credentials: {
      btn: document.getElementById("about-tab-credentials"),
      panel: document.getElementById("about-credentials-panel"),
    },
    terminal: {
      btn: document.getElementById("about-tab-terminal"),
      panel: document.getElementById("about-terminal-panel"),
    },
  };

  if (!tabs.story.btn || !tabs.story.panel) return;

  function setTab(mode) {
    Object.entries(tabs).forEach(([key, { btn, panel }]) => {
      const active = key === mode;
      btn?.classList.toggle("active", active);
      btn?.setAttribute("aria-selected", String(active));
      panel?.classList.toggle("hidden", !active);
    });
    if (mode === "terminal") {
      document.getElementById("terminal-input")?.focus();
    }
  }

  Object.entries(tabs).forEach(([key, { btn }]) => {
    btn?.addEventListener("click", () => setTab(key));
  });
}

function renderFaq() {
  const list = document.getElementById("faq-list");
  if (!list) return;

  list.innerHTML = FAQS.map(
    (item) => `
    <div class="faq-item">
      <button type="button" class="faq-question" aria-expanded="false">
        <span>${item.q}</span>
        <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
      </button>
      <div class="faq-answer">
        <p>${item.a}</p>
      </div>
    </div>
  `
  ).join("");

  list.addEventListener("click", (e) => {
    const btn = e.target.closest(".faq-question");
    if (!btn) return;
    const item = btn.closest(".faq-item");
    const answer = item?.querySelector(".faq-answer");
    if (!item || !answer) return;

    const isOpen = item.classList.contains("open");
    list.querySelectorAll(".faq-item").forEach((other) => {
      other.classList.remove("open");
      other.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
      const otherAns = other.querySelector(".faq-answer");
      if (otherAns) otherAns.style.maxHeight = null;
    });

    if (!isOpen) {
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }
  });
}

export function initSections() {
  renderJourney();
  renderCredentials();
  initAboutTabs();
  renderFaq();
}
