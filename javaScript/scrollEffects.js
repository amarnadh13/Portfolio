import { MARQUEE_ITEMS } from "./data.js";

function clamp(val, min, max) {
  return Math.min(max, Math.max(min, val));
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

function getDocumentTop(el) {
  let top = 0;
  let cur = el;
  while (cur) {
    top += cur.offsetTop;
    cur = cur.offsetParent;
  }
  return top;
}

export function scrollToSection(hash) {
  if (!hash || hash === "#Home") {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  if (hash === "#Projects" && window.innerWidth >= 860) {
    const track = document.getElementById("projects-pin-track");
    if (track) {
      const vh = window.innerHeight || 800;
      const trackTop = getDocumentTop(track);
      const pinEnd = trackTop + track.offsetHeight - vh * 1.08;
      window.scrollTo({ top: Math.max(0, pinEnd), behavior: "smooth" });
      return;
    }
  }

  const target = document.querySelector(hash);
  if (target) {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

function splitWaveText(el) {
  const rawText = el.textContent.trim();
  const words = rawText.split(/\s+/);
  el.textContent = "";

  const chars = [];
  words.forEach((word, wIdx) => {
    const wordSpan = document.createElement("span");
    wordSpan.className = "gw-word";

    for (const ch of word) {
      const charSpan = document.createElement("span");
      charSpan.className = "gw-char";
      charSpan.textContent = ch;
      wordSpan.appendChild(charSpan);
      chars.push(charSpan);
    }

    el.appendChild(wordSpan);
    if (wIdx < words.length - 1) {
      el.appendChild(document.createTextNode(" "));
    }
  });

  return chars;
}

export function initScrollEffects() {
  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const waveEls = Array.from(
    document.querySelectorAll("[data-gradient-wave-text]")
  ).map((el) => ({
    el,
    chars: splitWaveText(el),
  }));

  if (reducedMotion) {
    waveEls.forEach(({ chars }) =>
      chars.forEach((c) => c.classList.add("is-lit"))
    );
  }

  const workStrip = document.getElementById("work-strip");
  workStrip?.classList.add("in");

  const marqueeTrack = document.getElementById("scroll-marquee-track");
  if (marqueeTrack) {
    const block = MARQUEE_ITEMS.map(
      (item) =>
        `<span class="marquee-item">${item}</span><span class="marquee-dot" aria-hidden="true">/</span>`
    ).join("");
    marqueeTrack.innerHTML = `<div class="marquee-group">${block}</div><div class="marquee-group" aria-hidden="true">${block}</div>`;
  }

  const heroSection = document.getElementById("Home");
  const heroCopy = document.getElementById("hero-copy");
  const heroPortrait = document.getElementById("hero-portrait");
  const heroBgWord = document.getElementById("hero-bg-word");
  const heroStageCaption = document.getElementById("hero-stage-caption");

  const aboutMedia = document.querySelector(".about-media-card");
  const aboutCopy = document.querySelector(".about-copy");

  const projectsTrack = document.getElementById("projects-pin-track");
  const wstripHead = document.getElementById("wstrip-head");

  let smoothScroll = window.scrollY;
  let lastScroll = window.scrollY;
  let marqueeX = 0;
  let marqueeDir = -1;
  let velocityBoost = 0;

  const updateFrame = () => {
    const currentScroll = window.scrollY;
    const delta = currentScroll - lastScroll;
    lastScroll = currentScroll;

    if (Math.abs(delta) > 0.4) {
      marqueeDir = delta > 0 ? -1 : 1;
      velocityBoost = Math.min(9, Math.abs(delta) * 0.22);
    } else {
      velocityBoost *= 0.91;
    }

    if (Math.abs(currentScroll - smoothScroll) > 1200) {
      smoothScroll = currentScroll;
    } else {
      smoothScroll += (currentScroll - smoothScroll) * 0.16;
    }

    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;

    if (!reducedMotion) {
      // 1. Hero Sticky Expanding Showcase (Desktop >= 900px)
      if (heroSection && heroCopy && heroPortrait) {
        if (vw >= 900) {
          const heroRange = Math.max(1, heroSection.offsetHeight - vh);
          const heroRaw = clamp(smoothScroll / heroRange, 0, 1);
          const moveP = easeOutCubic(clamp(heroRaw / 0.72, 0, 1));

          heroCopy.style.transform = `translate3d(0, ${(-68 * moveP).toFixed(
            1
          )}px, 0)`;
          heroCopy.style.opacity = String(clamp(1 - moveP * 1.25, 0, 1));

          const visualWrap = heroPortrait.parentElement;
          const wrapRect = visualWrap?.getBoundingClientRect();
          const wrapCenterX = wrapRect
            ? wrapRect.left + wrapRect.width / 2
            : vw * 0.72;
          const shiftToCenter = (vw / 2 - wrapCenterX) * moveP;
          const scale = 1 + 0.14 * moveP;

          heroPortrait.style.transform = `translate3d(${shiftToCenter.toFixed(
            1
          )}px, ${(-8 * moveP).toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
          const tlbr = Math.round(36 - 14 * moveP);
          const trbl = Math.round(90 - 68 * moveP);
          heroPortrait.style.borderRadius = `${tlbr}px ${trbl}px ${tlbr}px ${trbl}px`;

          if (heroBgWord) {
            const bgShift = 160 * (1 - moveP);
            heroBgWord.style.transform = `translate3d(${bgShift.toFixed(
              1
            )}px, -50%, 0)`;
            heroBgWord.style.opacity = String((moveP * 0.16).toFixed(3));
          }

          if (heroStageCaption) {
            const capOp = clamp((moveP - 0.55) / 0.45, 0, 1);
            heroStageCaption.style.opacity = String(capOp.toFixed(3));
            heroStageCaption.style.transform = `translate3d(0, ${(
              (1 - capOp) *
              12
            ).toFixed(1)}px, 0)`;
          }
        } else {
          heroCopy.style.transform = "";
          heroCopy.style.opacity = "";
          heroPortrait.style.transform = "";
          heroPortrait.style.borderRadius = "";
          if (heroBgWord) heroBgWord.style.opacity = "0";
          if (heroStageCaption) heroStageCaption.style.opacity = "0";
        }
      }

      // 2. Gradient-Wave Text & About Parallax Arrival
      waveEls.forEach(({ el, chars }) => {
        const rect = el.getBoundingClientRect();
        const startY = vh * 0.88;
        const endY = vh * 0.34;
        const progress = clamp((startY - rect.top) / (startY - endY), 0, 1);
        const litCount = Math.round(progress * chars.length);
        chars.forEach((c, idx) => {
          c.classList.toggle("is-lit", idx < litCount);
        });
        el.style.transform = `translate3d(${((1 - progress) * 24).toFixed(
          1
        )}px, 0, 0)`;
      });

      if (aboutMedia && aboutCopy) {
        const rect = aboutMedia.getBoundingClientRect();
        const p = easeOutCubic(clamp((vh * 0.92 - rect.top) / (vh * 0.52), 0, 1));
        aboutMedia.style.transform = `translate3d(${((1 - p) * -32).toFixed(
          1
        )}px, ${((1 - p) * 44).toFixed(1)}px, 0)`;
        aboutCopy.style.transform = `translate3d(0, ${((1 - p) * 38).toFixed(
          1
        )}px, 0)`;
      }

      // 3. Projects Sticky Pinned Stage: Moving BG Text + Staggered Cards -> Lock
      if (projectsTrack && wstripHead) {
        const tiles = document.querySelectorAll("#project-grid .wtile");
        if (vw >= 860) {
          const trackTop = getDocumentTop(projectsTrack);
          const pinStart = trackTop - vh * 0.42;
          const pinEnd = trackTop + projectsTrack.offsetHeight - vh * 1.1;
          const rawP = clamp(
            (smoothScroll - pinStart) / Math.max(1, pinEnd - pinStart),
            0,
            1
          );
          const p = easeOutCubic(rawP);

          const headY = 120 * (1 - p);
          const headScale = 0.85 + 0.15 * p;
          wstripHead.style.transform = `translate3d(0, ${headY.toFixed(
            1
          )}px, 0) scale(${headScale.toFixed(3)})`;
          wstripHead.style.opacity = String((0.18 + 0.74 * p).toFixed(3));

          tiles.forEach((tile, idx) => {
            const startDrop = 120 + (idx % 4) * 55;
            const yShift = startDrop * (1 - p);
            const extraRot = (idx % 2 === 0 ? -4 : 4) * (1 - p);
            tile.style.transform = `translate3d(0, ${yShift.toFixed(
              1
            )}px, 0) rotate(${extraRot.toFixed(2)}deg)`;
            tile.style.opacity = String(clamp(p * 1.45, 0.25, 1).toFixed(2));
          });
        } else {
          wstripHead.style.transform = "";
          wstripHead.style.opacity = "";
          tiles.forEach((tile) => {
            tile.style.transform = "";
            tile.style.opacity = "";
          });
        }
      }

      // 4. Direction & Velocity-Reactive Tech Marquee
      if (marqueeTrack) {
        const baseSpeed = 0.6;
        marqueeX += marqueeDir * (baseSpeed + velocityBoost);
        const halfWidth = marqueeTrack.scrollWidth / 2;
        if (halfWidth > 0) {
          if (marqueeX <= -halfWidth) marqueeX += halfWidth;
          if (marqueeX > 0) marqueeX -= halfWidth;
          marqueeTrack.style.transform = `translate3d(${marqueeX.toFixed(
            2
          )}px, 0, 0)`;
        }
      }
    }

    requestAnimationFrame(updateFrame);
  };

  requestAnimationFrame(updateFrame);
}
