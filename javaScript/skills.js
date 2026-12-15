import { SKILLS } from "./data.js";

let currentFilter = "all";
let currentView = "grid";
let hasEnteredSkills = false;

function renderSkillsGrid() {
  const grid = document.getElementById("skills-grid");
  if (!grid) return;

  const filtered =
    currentFilter === "all"
      ? SKILLS
      : SKILLS.filter((s) => s.category === currentFilter);

  grid.innerHTML = filtered
    .map(
      (skill) => `
      <article class="skill-card" data-percent="${skill.percent}">
        <div class="skill-head">
          <div class="skill-icon-title">
            <span class="skill-icon"><i class="${skill.icon}" aria-hidden="true"></i></span>
            <h3>${skill.name}</h3>
          </div>
          <span class="skill-level">${skill.level}</span>
        </div>

        <div class="skill-bar-row">
          <div class="progress" aria-label="${skill.name} proficiency ${skill.percent}%">
            <div class="progress-bar" style="width: ${hasEnteredSkills ? skill.percent : 0}%"></div>
          </div>
          <span class="skill-percent">${hasEnteredSkills ? skill.percent : 0}%</span>
        </div>

        <div class="skill-tags">
          ${skill.tags.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
      </article>
    `
    )
    .join("");

  if (hasEnteredSkills) {
    animateSkillBars();
  }
}

function animateSkillBars() {
  const cards = document.querySelectorAll("#skills-grid .skill-card");
  cards.forEach((card) => {
    const target = Number(card.dataset.percent || 0);
    const bar = card.querySelector(".progress-bar");
    const label = card.querySelector(".skill-percent");
    if (!bar || !label) return;

    requestAnimationFrame(() => {
      bar.style.width = `${target}%`;
    });

    const duration = 850;
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const val = Math.round((1 - Math.pow(1 - p, 3)) * target);
      label.textContent = `${val}%`;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

function renderRadarChart() {
  const wrap = document.getElementById("radar-svg-container");
  const legend = document.getElementById("radar-legend");
  if (!wrap || !legend) return;

  const items = SKILLS;
  const cx = 180;
  const cy = 180;
  const maxR = 122;
  const levels = 4;
  const angleStep = (Math.PI * 2) / items.length;

  const ringPolygons = Array.from({ length: levels }, (_, lvlIdx) => {
    const r = ((lvlIdx + 1) / levels) * maxR;
    const pts = items
      .map((_, i) => {
        const angle = i * angleStep - Math.PI / 2;
        return `${(cx + r * Math.cos(angle)).toFixed(1)},${(
          cy +
          r * Math.sin(angle)
        ).toFixed(1)}`;
      })
      .join(" ");
    return `<polygon points="${pts}" fill="none" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3" />`;
  }).join("");

  const axes = items
    .map((item, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const x = cx + maxR * Math.cos(angle);
      const y = cy + maxR * Math.sin(angle);
      const lx = cx + (maxR + 24) * Math.cos(angle);
      const ly = cy + (maxR + 24) * Math.sin(angle);
      return `
        <line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="var(--border-subtle)" stroke-width="1" />
        <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" fill="var(--text-secondary)" font-size="11" font-weight="600" text-anchor="middle" dominant-baseline="middle">${item.name}</text>
      `;
    })
    .join("");

  const dataPoints = items.map((item, i) => {
    const angle = i * angleStep - Math.PI / 2;
    const r = (item.percent / 100) * maxR;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
      item,
    };
  });

  const dataPolygon = dataPoints
    .map((pt) => `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`)
    .join(" ");

  const dots = dataPoints
    .map(
      (pt) =>
        `<circle cx="${pt.x.toFixed(1)}" cy="${pt.y.toFixed(1)}" r="4.5" fill="var(--accent)" stroke="var(--bg-surface)" stroke-width="2"><title>${pt.item.name}: ${pt.item.percent}%</title></circle>`
    )
    .join("");

  wrap.innerHTML = `
    <svg viewBox="0 0 360 360" role="img" aria-label="Skill proficiency radar chart">
      ${ringPolygons}
      ${axes}
      <polygon points="${dataPolygon}" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="2.2" />
      ${dots}
    </svg>
  `;

  legend.innerHTML = items
    .map(
      (s) => `
      <div class="radar-legend-item">
        <span><i class="${s.icon}" aria-hidden="true"></i> ${s.name}</span>
        <strong class="mono">${s.percent}%</strong>
      </div>
    `
    )
    .join("");
}

export function initSkills() {
  renderSkillsGrid();
  renderRadarChart();

  const filters = document.getElementById("skill-filters");
  filters?.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    currentFilter = btn.dataset.filter || "all";
    filters
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.toggle("active", b === btn));
    if (currentView !== "grid") {
      switchView("grid");
    } else {
      renderSkillsGrid();
    }
  });

  const gridBtn = document.getElementById("view-grid-btn");
  const radarBtn = document.getElementById("view-radar-btn");
  const gridEl = document.getElementById("skills-grid");
  const radarPanel = document.getElementById("skills-radar-panel");

  function switchView(view) {
    currentView = view;
    const isGrid = view === "grid";
    gridBtn?.classList.toggle("active", isGrid);
    gridBtn?.setAttribute("aria-pressed", String(isGrid));
    radarBtn?.classList.toggle("active", !isGrid);
    radarBtn?.setAttribute("aria-pressed", String(!isGrid));
    gridEl?.classList.toggle("hidden", !isGrid);
    radarPanel?.classList.toggle("hidden", isGrid);
    if (isGrid) renderSkillsGrid();
  }

  gridBtn?.addEventListener("click", () => switchView("grid"));
  radarBtn?.addEventListener("click", () => switchView("radar"));

  const section = document.getElementById("Skills");
  if (section && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          hasEnteredSkills = true;
          animateSkillBars();
          observer.disconnect();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(section);
  } else {
    hasEnteredSkills = true;
    animateSkillBars();
  }
}
