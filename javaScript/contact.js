import { PROFILE } from "./data.js";
import { showToast } from "./ui.js";

let selectedTopic = "Job / Internship";
let emailjsInitialized = false;

function ensureEmailJsInit() {
  if (!emailjsInitialized && typeof emailjs !== "undefined") {
    emailjs.init("qI4s2MLTVYabUlZ1i");
    emailjsInitialized = true;
  }
}

export function openContactModal() {
  const modal = document.getElementById("contact-modal");
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  setTimeout(() => document.getElementById("name")?.focus(), 40);
}

const PDFJS_CDN =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
const PDFJS_WORKER =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

let pdfJsPromise = null;
let resumeRenderState = "idle";

function loadPdfJs() {
  if (window.pdfjsLib) return Promise.resolve(window.pdfjsLib);
  if (pdfJsPromise) return pdfJsPromise;

  pdfJsPromise = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = PDFJS_CDN;
    script.async = true;
    script.crossOrigin = "anonymous";

    const timer = setTimeout(() => {
      reject(new Error("PDF.js load timeout"));
    }, 8000);

    script.onload = () => {
      clearTimeout(timer);
      if (window.pdfjsLib) {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = PDFJS_WORKER;
        resolve(window.pdfjsLib);
      } else {
        reject(new Error("pdfjsLib unavailable"));
      }
    };
    script.onerror = () => {
      clearTimeout(timer);
      reject(new Error("Failed to load PDF.js"));
    };
    document.head.appendChild(script);
  });

  return pdfJsPromise;
}

async function renderResumePdf() {
  if (resumeRenderState === "rendered" || resumeRenderState === "loading") {
    return;
  }

  const wrap = document.getElementById("resume-viewer-wrap");
  const statusEl = document.getElementById("resume-pdf-status");
  const pagesEl = document.getElementById("resume-pdf-pages");
  const fallbackEl = document.getElementById("resume-fallback-sheet");
  if (!wrap || !pagesEl) return;

  resumeRenderState = "loading";
  if (statusEl) {
    statusEl.classList.remove("hidden");
    statusEl.textContent = "Loading actual resume PDF...";
  }

  try {
    const pdfjsLib = await loadPdfJs();
    const pdf = await pdfjsLib.getDocument(PROFILE.resumeUrl).promise;

    await new Promise((r) => requestAnimationFrame(r));
    const availableWidth = Math.max(320, wrap.clientWidth - 40);
    const dpr = Math.min(window.devicePixelRatio || 1.5, 2);

    pagesEl.innerHTML = "";
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      const page = await pdf.getPage(pageNum);
      const baseViewport = page.getViewport({ scale: 1 });
      const cssScale = Math.min(2.2, availableWidth / baseViewport.width);
      const viewport = page.getViewport({ scale: cssScale * dpr });

      const canvas = document.createElement("canvas");
      canvas.className = "resume-pdf-canvas";
      canvas.width = Math.round(viewport.width);
      canvas.height = Math.round(viewport.height);
      canvas.style.width = `${Math.round(viewport.width / dpr)}px`;
      canvas.style.height = `${Math.round(viewport.height / dpr)}px`;
      canvas.setAttribute(
        "aria-label",
        `Resume page ${pageNum} of ${pdf.numPages}`
      );

      pagesEl.appendChild(canvas);
      const ctx = canvas.getContext("2d");
      await page.render({ canvasContext: ctx, viewport }).promise;
    }

    fallbackEl?.classList.add("hidden");
    if (statusEl) {
      statusEl.textContent = `Guntur_Amarnadh_Resume.pdf · ${pdf.numPages} page${
        pdf.numPages > 1 ? "s" : ""
      }`;
    }
    resumeRenderState = "rendered";
  } catch {
    resumeRenderState = "failed";
    if (statusEl) {
      statusEl.textContent =
        "Live PDF canvas preview unavailable offline — showing formatted CV summary (use Open Tab / Download for raw PDF).";
    }
    pagesEl.innerHTML = "";
    fallbackEl?.classList.remove("hidden");
  }
}

export function openResumeModal() {
  const modal = document.getElementById("resume-modal");
  if (!modal) return;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  renderResumePdf();
}

export function initContactAndResume() {
  ensureEmailJsInit();
  window.addEventListener("load", ensureEmailJsInit, { once: true });

  const contactModal = document.getElementById("contact-modal");
  const contactForm = document.getElementById("contact-form");
  const feedback = document.getElementById("form-feedback");
  const submitBtn = document.getElementById("contact-submit");
  const msgInput = document.getElementById("message");
  const charCount = document.getElementById("char-count");
  const topicsWrap = document.getElementById("contact-topics");

  function closeContactModal() {
    if (!contactModal) return;
    contactModal.classList.remove("open");
    contactModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    contactForm?.reset();
    if (charCount) charCount.textContent = "0 / 1000";
    if (feedback) {
      feedback.textContent = "";
      feedback.className = "form-feedback";
    }
  }

  document
    .querySelectorAll("#open-contact, #open-contact-2")
    .forEach((btn) => btn.addEventListener("click", openContactModal));

  document
    .getElementById("modal-close")
    ?.addEventListener("click", closeContactModal);
  document
    .getElementById("modal-cancel")
    ?.addEventListener("click", closeContactModal);

  contactModal?.addEventListener("click", (e) => {
    if (e.target === contactModal) closeContactModal();
  });

  topicsWrap?.addEventListener("click", (e) => {
    const chip = e.target.closest(".topic-chip");
    if (!chip) return;
    selectedTopic = chip.dataset.topic || "General Inquiry";
    topicsWrap
      .querySelectorAll(".topic-chip")
      .forEach((b) => b.classList.toggle("active", b === chip));
  });

  msgInput?.addEventListener("input", () => {
    if (charCount) {
      charCount.textContent = `${msgInput.value.length} / 1000`;
    }
  });

  contactForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!feedback) return;

    const name = document.getElementById("name")?.value.trim() || "";
    const email = document.getElementById("email")?.value.trim() || "";
    const rawMsg = msgInput?.value.trim() || "";

    if (!name || !email || !rawMsg) {
      feedback.textContent = "Please fill in your name, email, and message.";
      feedback.className = "form-feedback error";
      return;
    }

    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRx.test(email)) {
      feedback.textContent = "Please enter a valid email address.";
      feedback.className = "form-feedback error";
      return;
    }

    if (typeof emailjs === "undefined") {
      feedback.textContent =
        "Email service is unavailable right now. Please try LinkedIn.";
      feedback.className = "form-feedback error";
      return;
    }

    const data = {
      name,
      email,
      message: `[Topic: ${selectedTopic}]\n\n${rawMsg}`,
    };

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML =
        '<i class="fa-solid fa-spinner fa-spin"></i><span>Sending...</span>';
    }
    feedback.textContent = "Sending your message...";
    feedback.className = "form-feedback";

    ensureEmailJsInit();
    try {
      await emailjs.send("service_oj07aki", "template_7une0lm", data);
      await emailjs.send("service_oj07aki", "template_i9c6zxl", data);

      feedback.textContent = "Message sent successfully! Check your inbox for confirmation.";
      feedback.className = "form-feedback success";
      showToast("Message sent successfully!", "success");
      setTimeout(closeContactModal, 1300);
    } catch {
      feedback.textContent = "Failed to send right now. Please try again or message via LinkedIn.";
      feedback.className = "form-feedback error";
      showToast("Failed to send message.", "error");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML =
          '<i class="fa-solid fa-paper-plane"></i><span>Send Message</span>';
      }
    }
  });

  // Resume Modal
  const resumeModal = document.getElementById("resume-modal");
  const closeResumeModal = () => {
    if (!resumeModal) return;
    resumeModal.classList.remove("open");
    resumeModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  document
    .querySelectorAll("#hero-resume-btn, #about-preview-resume, #contact-resume-btn")
    .forEach((btn) => btn.addEventListener("click", openResumeModal));

  document
    .getElementById("resume-modal-close")
    ?.addEventListener("click", closeResumeModal);

  resumeModal?.addEventListener("click", (e) => {
    if (e.target === resumeModal) closeResumeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (contactModal?.classList.contains("open")) closeContactModal();
      if (resumeModal?.classList.contains("open")) closeResumeModal();
    }
  });
}
