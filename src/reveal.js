import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Sections and cards fade up as they scroll into view (styles: .mbReveal in index.css).
// Only items present when a page (or its filters) changes are animated; anything that
// shows up later simply appears, so nothing can stay hidden.
const TARGETS = [
  ".homeSection:not(.heroSection)",
  ".shopGrid .productCard",
  ".searchGrid .productCard",
  ".pdRelatedGrid .productCard",
  ".cartSuggestGrid .productCard",
  ".wishGrid > *",
  ".catBrandGrid > *",
  ".catBudgetGrid > *",
  ".catFeatureGrid > *",
  ".abPurposeCard",
  ".abBrandGrid > *",
].join(",");

// one observer for the whole visit, so items still waiting below the fold keep working
// when only the filters or page number change
let observer = null;
const getObserver = () => {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        observer.unobserve(el);
        el.classList.add("mbShown");
        // once it has faded in, hand the element back to its own styles (hover effects etc.)
        const delay = parseInt(el.style.transitionDelay, 10) || 0;
        setTimeout(() => {
          el.classList.remove("mbReveal", "mbShown");
          el.style.transitionDelay = "";
        }, 700 + delay);
      });
    },
    { threshold: 0.01 }
  );
  return observer;
};

export function RevealOnScroll() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    document.querySelectorAll(TARGETS).forEach((el) => {
      if (el.dataset.revealed) return;
      el.dataset.revealed = "1";
      // cards in a row come in one after another
      const index = Array.prototype.indexOf.call(el.parentElement?.children || [], el);
      el.style.transitionDelay = `${(Math.max(index, 0) % 4) * 70}ms`;
      el.classList.add("mbReveal");
      getObserver().observe(el);
    });
  }, [pathname, search]);

  return null;
}
