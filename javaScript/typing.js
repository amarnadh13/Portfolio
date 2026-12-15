import { PROFILE } from "./data.js";

export function initTyping() {
  const typingElement = document.querySelector(".typing");
  if (!typingElement) return;

  const words = PROFILE.typingTitles;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    typingElement.textContent = words[0];
    return;
  }

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const currentWord = words[wordIndex];

    if (!deleting) {
      charIndex++;
      typingElement.textContent = currentWord.slice(0, charIndex);
      if (charIndex === currentWord.length) {
        deleting = true;
        setTimeout(tick, 1500);
        return;
      }
      setTimeout(tick, 95);
    } else {
      charIndex--;
      typingElement.textContent = currentWord.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        setTimeout(tick, 260);
        return;
      }
      setTimeout(tick, 55);
    }
  }

  tick();
}
