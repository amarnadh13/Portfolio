import { scrollToSection } from "./scrollEffects.js";

export function initNavbar() {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");
  const navLinkEls = document.querySelectorAll(".nav-link");

  function setMenuOpen(isOpen) {
    hamburger?.setAttribute("aria-expanded", String(isOpen));
    navLinks?.classList.toggle("open", isOpen);
    const icon = hamburger?.querySelector("i");
    if (icon) {
      icon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
    }
  }

  hamburger?.addEventListener("click", (e) => {
    e.stopPropagation();
    const expanded = hamburger.getAttribute("aria-expanded") === "true";
    setMenuOpen(!expanded);
  });

  navLinkEls.forEach((link) => {
    link.addEventListener("click", (e) => {
      if (link.hash) {
        e.preventDefault();
        scrollToSection(link.hash);
      }
      setMenuOpen(false);
    });
  });

  document.addEventListener("click", (e) => {
    if (
      navLinks?.classList.contains("open") &&
      !e.target.closest("#nav-links") &&
      !e.target.closest("#hamburger")
    ) {
      setMenuOpen(false);
    }
  });

  function onScrollActive() {
    const fromTop = window.scrollY + 140;

    navLinkEls.forEach((link) => {
      if (!link.hash) return;
      const section = document.querySelector(link.hash);
      if (!section) return;

      const inBounds =
        section.offsetTop <= fromTop &&
        section.offsetTop + section.offsetHeight > fromTop;

      link.classList.toggle("active", inBounds);
    });
  }

  window.addEventListener("scroll", onScrollActive, { passive: true });
  onScrollActive();
}
