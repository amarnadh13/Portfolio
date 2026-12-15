import { PROFILE } from "./data.js";

/**
 * Show a non-blocking floating toast notification.
 */
export function showToast(message, type = "info") {
  const container = document.getElementById("toast-container");
  if (!container) return;

  const iconMap = {
    success: "fa-solid fa-circle-check",
    error: "fa-solid fa-circle-exclamation",
    info: "fa-solid fa-circle-info",
  };

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="${iconMap[type] || iconMap.info}" aria-hidden="true"></i><span></span>`;
  toast.querySelector("span").textContent = message;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(8px)";
    toast.style.transition = "all 0.2s ease";
    setTimeout(() => toast.remove(), 220);
  }, 2800);
}

/**
 * Copy arbitrary text to clipboard with toast feedback.
 */
export async function copyToClipboard(text, label = "Link") {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const tmp = document.createElement("textarea");
      tmp.value = text;
      tmp.style.position = "fixed";
      tmp.style.opacity = "0";
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      tmp.remove();
    }
    showToast(`${label} copied to clipboard!`, "success");
  } catch {
    showToast(`Could not copy ${label.toLowerCase()}.`, "error");
  }
}

function escapeXml(str = "") {
  return String(str).replace(/[<>&'"]/g, (ch) => {
    switch (ch) {
      case "<":
        return "&lt;";
      case ">":
        return "&gt;";
      case "&":
        return "&amp;";
      case "'":
        return "&apos;";
      case '"':
        return "&quot;";
      default:
        return ch;
    }
  });
}

export function buildImageFallback(
  kind = "project",
  title = "",
  subtitle = "",
  showText = true
) {
  const safeTitle = escapeXml(title || "Preview");
  const safeSub = escapeXml(subtitle || "Visual preview");

  let svg = "";
  if (kind === "portrait") {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 450">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0f172a"/>
          <stop offset="100%" stop-color="#071428"/>
        </linearGradient>
        <linearGradient id="acc" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#0072b1"/>
          <stop offset="60%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#4ade80"/>
        </linearGradient>
      </defs>
      <rect width="400" height="450" fill="url(#bg)"/>
      <circle cx="200" cy="175" r="76" fill="url(#acc)" opacity="0.18"/>
      <circle cx="200" cy="175" r="58" fill="url(#acc)"/>
      <text x="200" y="191" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-weight="800" font-size="40">GA</text>
      <text x="200" y="295" text-anchor="middle" fill="#f8fafc" font-family="sans-serif" font-weight="700" font-size="21">Guntur Amarnadh</text>
      <text x="200" y="324" text-anchor="middle" fill="#4ade80" font-family="sans-serif" font-weight="600" font-size="14">Web Designer &amp; Developer</text>
    </svg>`;
  } else if (kind === "avatar") {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 220">
      <rect width="360" height="220" rx="16" fill="#071428"/>
      <rect x="44" y="32" width="272" height="140" rx="12" fill="#0f172a" stroke="#1e293b"/>
      <circle cx="66" cy="50" r="5" fill="#ef4444"/>
      <circle cx="82" cy="50" r="5" fill="#f59e0b"/>
      <circle cx="98" cy="50" r="5" fill="#4ade80"/>
      <rect x="66" y="74" width="120" height="10" rx="5" fill="#38bdf8"/>
      <rect x="66" y="96" width="210" height="8" rx="4" fill="#334155"/>
      <rect x="66" y="114" width="170" height="8" rx="4" fill="#334155"/>
      <rect x="66" y="132" width="140" height="8" rx="4" fill="#4ade80" opacity="0.75"/>
      <text x="180" y="198" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="13">&lt;Design + Full-Stack /&gt;</text>
    </svg>`;
  } else {
    svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 460">
      <rect width="800" height="460" fill="#071428"/>
      <rect x="56" y="42" width="688" height="376" rx="18" fill="#0f172a" stroke="#38bdf8" stroke-opacity="0.35" stroke-width="2"/>
      <rect x="56" y="42" width="688" height="42" rx="18" fill="#0b1324"/>
      <circle cx="88" cy="63" r="6" fill="#ef4444"/>
      <circle cx="110" cy="63" r="6" fill="#f59e0b"/>
      <circle cx="132" cy="63" r="6" fill="#4ade80"/>
      <rect x="92" y="114" width="240" height="14" rx="7" fill="#38bdf8"/>
      <rect x="92" y="146" width="420" height="10" rx="5" fill="#334155"/>
      <rect x="92" y="170" width="320" height="10" rx="5" fill="#1e293b"/>
      <rect x="92" y="210" width="185" height="110" rx="12" fill="#071428" stroke="#1e293b"/>
      <rect x="298" y="210" width="185" height="110" rx="12" fill="#071428" stroke="#1e293b"/>
      <rect x="504" y="210" width="198" height="110" rx="12" fill="#071428" stroke="#1e293b"/>
      ${
        showText
          ? `<text x="400" y="366" text-anchor="middle" fill="#f8fafc" font-family="sans-serif" font-weight="700" font-size="22">${safeTitle}</text>
      <text x="400" y="394" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="14">${safeSub}</text>`
          : ""
      }
    </svg>`;
  }

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function applyFallbackToImg(img) {
  if (!img || img.dataset.fallbackApplied === "1") return;
  img.dataset.fallbackApplied = "1";

  const alt = img.getAttribute("alt") || "";
  if (img.closest(".portrait-frame")) {
    img.src = buildImageFallback("portrait");
  } else if (img.closest(".about-media-card")) {
    img.src = buildImageFallback("avatar");
  } else {
    const isCardTile = Boolean(img.closest(".wtile-frame"));
    const title =
      img.closest("[data-project-title]")?.dataset.projectTitle ||
      img.closest(".project-card")?.querySelector("h3")?.textContent ||
      document.getElementById("modalTitle")?.textContent ||
      "Project Preview";
    img.src = buildImageFallback(
      "project",
      title,
      alt || "Interactive Screen",
      !isCardTile
    );
  }
}

function initImageFallbacks() {
  document.addEventListener(
    "error",
    (e) => {
      if (e.target && e.target.tagName === "IMG") {
        applyFallbackToImg(e.target);
      }
    },
    true
  );

  document.querySelectorAll("img").forEach((img) => {
    if (img.complete && img.naturalWidth === 0) {
      applyFallbackToImg(img);
    }
  });
}

function initScrollIndicators() {
  const topProgressBar = document.getElementById("scroll-progress");
  const backToTop = document.querySelector(".back-to-top");
  const ring = document.getElementById("back-to-top-ring");
  const circumference = 2 * Math.PI * 20;

  const updateScroll = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const ratio =
      docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;

    if (topProgressBar) {
      topProgressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
    }

    if (backToTop) {
      backToTop.classList.toggle("active", scrollTop > 220);
    }

    if (ring) {
      ring.style.strokeDasharray = `${circumference}`;
      ring.style.strokeDashoffset = `${circumference * (1 - ratio)}`;
    }
  };

  window.addEventListener("scroll", updateScroll, { passive: true });
  updateScroll();
}

function initButtonRipples() {
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".ripple-btn");
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const ripple = document.createElement("span");
    const size = Math.max(rect.width, rect.height);
    ripple.className = "btn-ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left}px`;
    ripple.style.top = `${e.clientY - rect.top}px`;

    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 580);
  });
}

function initLiveClock() {
  const el = document.getElementById("live-clock");
  if (!el) return;

  const update = () => {
    try {
      el.textContent = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
    } catch {
      el.textContent = new Date().toLocaleTimeString();
    }
  };

  update();
  setInterval(update, 15000);
}

function initCopyLinkButton() {
  const btn = document.getElementById("copy-portfolio-link");
  btn?.addEventListener("click", () => {
    const targetUrl = window.location.href.startsWith("http")
      ? window.location.href
      : `https://github.com/${PROFILE.handle}`;
    copyToClipboard(targetUrl, "Portfolio link");
  });
}

function initFooterYear() {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

export function initUI() {
  const initAosSafe = () => {
    if (typeof AOS !== "undefined") {
      AOS.init({
        duration: 500,
        once: true,
        offset: 15,
        disable: () =>
          window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      });
    }
  };

  initAosSafe();
  window.addEventListener("load", initAosSafe, { once: true });

  initImageFallbacks();
  initScrollIndicators();
  initButtonRipples();
  initLiveClock();
  initCopyLinkButton();
  initFooterYear();
}
