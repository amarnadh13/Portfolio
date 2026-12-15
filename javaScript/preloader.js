let activeAnimFrame = null;
let holdTimer = null;
let exitTimer = null;
let activeRunToken = 0;

function waitForReadyPaint() {
  const fontWait = document.fonts?.ready
    ? Promise.race([
        document.fonts.ready,
        new Promise((resolve) => setTimeout(resolve, 400)),
      ])
    : Promise.resolve();

  return fontWait.then(
    () =>
      new Promise((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(resolve));
      })
  );
}

export function runPreloader(waitPaint = false) {
  const preloader = document.getElementById("preloader");
  const stage = document.getElementById("loader-stage");
  const waveGroup = document.getElementById("fuel-level-group");
  const percentEl = document.getElementById("fuel-percent");
  const skipBtn = document.getElementById("preloader-skip");

  if (!preloader || !waveGroup || !stage) return;

  const runToken = ++activeRunToken;
  if (activeAnimFrame) cancelAnimationFrame(activeAnimFrame);
  if (holdTimer) clearTimeout(holdTimer);
  if (exitTimer) clearTimeout(exitTimer);

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const duration = reducedMotion ? 250 : 2600;
  const holdDuration = reducedMotion ? 0 : 250;
  const zoomDuration = reducedMotion ? 220 : 900;
  const startY = 212;
  const endY = 42;

  preloader.classList.remove("is-exiting", "is-hidden");
  stage.classList.remove("is-zooming");
  document.body.classList.add("preloader-lock");
  waveGroup.setAttribute("transform", `translate(0, ${startY})`);
  if (percentEl) percentEl.textContent = "loading... 0 %";

  let dismissed = false;
  const onKey = (e) => {
    if (e.key === "Escape" || e.key === " " || e.key === "Enter") {
      if (!preloader.classList.contains("is-hidden")) {
        e.preventDefault();
        triggerExit();
      }
    }
  };

  function triggerExit() {
    if (dismissed || runToken !== activeRunToken) return;
    dismissed = true;
    window.removeEventListener("keydown", onKey);
    if (activeAnimFrame) cancelAnimationFrame(activeAnimFrame);
    if (holdTimer) clearTimeout(holdTimer);

    waveGroup.setAttribute("transform", `translate(0, ${endY})`);
    if (percentEl) percentEl.textContent = "loading... 100 %";

    stage.classList.add("is-zooming");
    preloader.classList.add("is-exiting");

    exitTimer = setTimeout(() => {
      if (runToken !== activeRunToken) return;
      preloader.classList.add("is-hidden");
      document.body.classList.remove("preloader-lock");
    }, zoomDuration);
  }

  skipBtn?.addEventListener("click", triggerExit, { once: true });
  window.addEventListener("keydown", onKey);

  const startLoop = () => {
    if (dismissed || runToken !== activeRunToken) return;
    let elapsed = 0;
    let prevTime = performance.now();

    const tick = (now) => {
      if (dismissed || runToken !== activeRunToken) return;
      const dt = Math.min(34, Math.max(0, now - prevTime));
      prevTime = now;
      elapsed = Math.min(duration, elapsed + dt);

      const raw = elapsed / duration;
      // Quadratic ease-in-out
      const eased =
        raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;

      const currentY = startY - eased * (startY - endY);
      waveGroup.setAttribute("transform", `translate(0, ${currentY.toFixed(2)})`);

      const pct = Math.round(eased * 100);
      if (percentEl) percentEl.textContent = `loading... ${pct} %`;

      if (raw < 1) {
        activeAnimFrame = requestAnimationFrame(tick);
      } else {
        holdTimer = setTimeout(triggerExit, holdDuration);
      }
    };

    activeAnimFrame = requestAnimationFrame(tick);
  };

  if (waitPaint) {
    waitForReadyPaint().then(startLoop);
  } else {
    requestAnimationFrame(startLoop);
  }
}

export function initPreloader() {
  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  const params = new URLSearchParams(window.location.search);
  if (params.get("skip_intro") === "true") {
    const preloader = document.getElementById("preloader");
    preloader?.classList.add("is-hidden");
    document.body.classList.remove("preloader-lock");
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    runPreloader(true);
  }

  const replayBtn = document.getElementById("replay-intro-btn");
  replayBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "instant" });
    runPreloader(false);
  });
}
