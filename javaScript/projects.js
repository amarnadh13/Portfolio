import { PROFILE, PROJECTS } from "./data.js";

const CARD_STAGGER = [
  { tilt: "-2.5deg", drop: 0 },
  { tilt: "1.8deg", drop: 1 },
  { tilt: "-1.5deg", drop: 0 },
  { tilt: "2.8deg", drop: 1 },
];

let currentFilter = "all";
let activeProject = null;
let currentSlide = 0;
let autoSlideTimer = null;
let isPlaying = true;

function renderProjectsGrid() {
  const grid = document.getElementById("project-grid");
  if (!grid) return;

  const list = Object.values(PROJECTS).filter(
    (project) => currentFilter === "all" || project.category === currentFilter
  );

  const cols = Math.min(4, Math.max(1, list.length));
  grid.style.setProperty("--tile-count", String(Math.max(1, list.length)));
  grid.style.setProperty("--cols", String(cols));

  const track = document.getElementById("projects-pin-track");
  track?.classList.toggle("is-multi-row", list.length > 4);

  grid.innerHTML = list
    .map((project, idx) => {
      const { tilt, drop } = CARD_STAGGER[idx % CARD_STAGGER.length];
      const title = project.shortTitle || project.title;
      const subtitle =
        project.subtitle ||
        `${project.categoryLabel} · ${(project.techStack || []).slice(0, 2).join(" · ")}`;
      const cover = project.cover || project.images?.[0]?.src || "";
      return `
      <li
        class="wtile is-in"
        style="--i: ${idx}; --tilt: ${tilt}; --drop: ${drop};"
      >
        <button
          type="button"
          class="wtile-frame"
          data-project="${project.id}"
          data-slide="0"
          data-project-title="${title}"
          aria-label="Open ${title} case study"
        >
          <img src="${cover}" alt="${title}" />
          <span class="wtile-arrow" aria-hidden="true">
            <svg viewBox="0 0 12 12" fill="none">
              <path
                d="M2.5 9.5L9.5 2.5M9.5 2.5H3.5M9.5 2.5V8.5"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
          <div class="wtile-overlay">
            <div class="wtile-meta">
              <h4>${title}</h4>
              <span>${subtitle}</span>
            </div>
          </div>
        </button>
      </li>
    `;
    })
    .join("");
}

export function openProjectModal(projectId, startIndex = 0) {
  const project = PROJECTS[projectId];
  const modal = document.getElementById("projectModal");
  if (!project || !modal) return;

  activeProject = project;
  currentSlide = Math.min(Math.max(0, startIndex), project.images.length - 1);
  isPlaying = true;

  document.getElementById("modalCategory").textContent = project.categoryLabel;
  document.getElementById("modalTitle").textContent = project.title;
  document.getElementById("modalSummary").textContent = project.summary;

  const liveLink = document.getElementById("modalLiveLink");
  const liveLabel = document.getElementById("modalLiveLabel");
  if (liveLink) liveLink.href = project.liveUrl;
  if (liveLabel) liveLabel.textContent = project.liveLabel;

  const stackEl = document.getElementById("modalStack");
  if (stackEl) {
    stackEl.innerHTML = project.techStack.map((t) => `<span>${t}</span>`).join("");
  }

  const highlightsEl = document.getElementById("modalHighlights");
  if (highlightsEl) {
    highlightsEl.innerHTML = project.highlights
      .map((item) => `<li>${item}</li>`)
      .join("");
  }

  const thumbsEl = document.getElementById("modalThumbs");
  if (thumbsEl) {
    thumbsEl.innerHTML = project.images
      .map(
        (img, idx) => `
        <button type="button" class="thumb-btn ${idx === 0 ? "active" : ""}" data-index="${idx}" aria-label="View ${img.caption}">
          <img src="${img.src}" alt="${img.caption}" />
        </button>
      `
      )
      .join("");
  }

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  updateSlideView();
  startAutoSlide();
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  stopAutoSlide();
}

function updateSlideView() {
  if (!activeProject) return;
  const imgEl = document.getElementById("modalImage");
  const captionEl = document.getElementById("modalCaption");
  const counterEl = document.getElementById("modalCounter");
  const thumbs = document.querySelectorAll("#modalThumbs .thumb-btn");
  const item = activeProject.images[currentSlide];

  if (imgEl && item) {
    delete imgEl.dataset.fallbackApplied;
    imgEl.style.opacity = "0.4";
    imgEl.src = item.src;
    imgEl.alt = item.caption;
    imgEl.onload = () => {
      imgEl.style.opacity = "1";
    };
  }
  if (captionEl && item) captionEl.textContent = item.caption;
  if (counterEl) {
    counterEl.textContent = `${currentSlide + 1} / ${activeProject.images.length}`;
  }

  thumbs.forEach((btn, idx) => {
    btn.classList.toggle("active", idx === currentSlide);
    if (idx === currentSlide) {
      btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    }
  });
}

function changeSlide(step) {
  if (!activeProject) return;
  const len = activeProject.images.length;
  currentSlide = (currentSlide + step + len) % len;
  updateSlideView();
}

function startAutoSlide() {
  stopAutoSlide();
  const btn = document.getElementById("modalPlayPause");
  if (btn) btn.innerHTML = '<i class="fa-solid fa-pause"></i>';
  if (!isPlaying) return;
  autoSlideTimer = setInterval(() => changeSlide(1), 4500);
}

function stopAutoSlide() {
  if (autoSlideTimer) {
    clearInterval(autoSlideTimer);
    autoSlideTimer = null;
  }
}

function togglePlayPause() {
  isPlaying = !isPlaying;
  const btn = document.getElementById("modalPlayPause");
  if (isPlaying) {
    startAutoSlide();
  } else {
    stopAutoSlide();
    if (btn) btn.innerHTML = '<i class="fa-solid fa-play"></i>';
  }
}

async function initGitHubRepos() {
  const subtitle = document.getElementById("gh-subtitle");
  if (!subtitle) return;

  const cacheKey = `gh_user_${PROFILE.handle}`;
  try {
    const cached = sessionStorage.getItem(cacheKey);
    if (cached) {
      const data = JSON.parse(cached);
      if (typeof data?.public_repos === "number") {
        subtitle.textContent = `@${PROFILE.handle} · ${data.public_repos} public repositories`;
        return;
      }
    }

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3000);
    const res = await fetch(`https://api.github.com/users/${PROFILE.handle}`, {
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!res.ok) return;
    const data = await res.json();
    if (typeof data?.public_repos === "number") {
      sessionStorage.setItem(cacheKey, JSON.stringify(data));
      subtitle.textContent = `@${PROFILE.handle} · ${data.public_repos} public repositories`;
    }
  } catch {
    // Keep clean @amarnadh13 subtitle offline
  }
}

export function initProjects() {
  renderProjectsGrid();
  initGitHubRepos();

  const filters = document.getElementById("project-filters");
  filters?.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    currentFilter = btn.dataset.filter || "all";
    filters
      .querySelectorAll(".filter-btn")
      .forEach((b) => b.classList.toggle("active", b === btn));
    renderProjectsGrid();
  });

  const grid = document.getElementById("project-grid");
  grid?.addEventListener("click", (e) => {
    const card = e.target.closest("[data-project]");
    if (card) {
      const slide = Number(card.dataset.slide || 0);
      openProjectModal(card.dataset.project, slide);
    }
  });

  const modal = document.getElementById("projectModal");
  modal?.querySelector(".close-btn")?.addEventListener("click", closeProjectModal);
  modal?.querySelector(".prev")?.addEventListener("click", () => changeSlide(-1));
  modal?.querySelector(".next")?.addEventListener("click", () => changeSlide(1));
  document
    .getElementById("modalPlayPause")
    ?.addEventListener("click", togglePlayPause);

  document.getElementById("modalThumbs")?.addEventListener("click", (e) => {
    const thumb = e.target.closest(".thumb-btn");
    if (!thumb) return;
    currentSlide = Number(thumb.dataset.index || 0);
    updateSlideView();
  });

  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeProjectModal();
  });

  document.addEventListener("keydown", (e) => {
    if (!modal?.classList.contains("open")) return;
    if (e.key === "ArrowRight") changeSlide(1);
    if (e.key === "ArrowLeft") changeSlide(-1);
    if (e.key === "Escape") closeProjectModal();
    if (e.key === " " && document.activeElement?.tagName !== "BUTTON") {
      e.preventDefault();
      togglePlayPause();
    }
  });

  const modalImage = document.getElementById("modalImage");
  let startX = 0;
  modalImage?.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
  });
  modalImage?.addEventListener("touchend", (e) => {
    const diff = startX - e.changedTouches[0].clientX;
    if (diff > 50) changeSlide(1);
    if (diff < -50) changeSlide(-1);
  });
}
