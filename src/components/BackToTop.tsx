"use client";

import { useEffect, useState } from "react";
import styles from "./BackToTop.module.css";

/** How far down (in pixels) the page has to be scrolled before the button shows. */
const SHOW_AFTER = 600;

/**
 * Floating "back to top" button. It appears once you've scrolled down, scrolls smoothly
 * back up (instantly if the person prefers reduced motion), and moves keyboard focus to
 * the top of the page so the next Tab lands on the skip link and header again.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > SHOW_AFTER);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  function scrollToTop() {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    document.getElementById("top")?.focus({ preventScroll: true });
  }

  return (
    <button
      type="button"
      className={`${styles.fab} ${visible ? styles.visible : ""}`}
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      // Hidden buttons stay out of the tab order and away from screen readers.
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false">
        <path
          d="M12 19V5M5 12l7-7 7 7"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}
