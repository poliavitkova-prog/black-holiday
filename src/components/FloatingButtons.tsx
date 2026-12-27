"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LogoMark } from "./Logo";
import styles from "./FloatingButtons.module.css";

/** How far down (in pixels) the page has to be scrolled before "back to top" shows. */
const SHOW_AFTER = 600;

/** Moves keyboard focus to the top too, so the next Tab lands on the skip link and header. */
function goToTop(behavior: ScrollBehavior) {
  window.scrollTo({ top: 0, behavior });
  document.getElementById("top")?.focus({ preventScroll: true });
}

function smoothUnlessReduced(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth";
}

/**
 * The round buttons in the bottom corner: "back to top", which appears once you've scrolled
 * down, and "back to home" with the logo. On the landing page itself, the home button appears
 * together with "back to top"; on other pages it's always there.
 */
export function FloatingButtons() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const goingHome = useRef(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > SHOW_AFTER);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Next.js can keep the old scroll position on a new page; "home" should start at the top.
  useEffect(() => {
    if (!goingHome.current || pathname !== "/") return;
    goingHome.current = false;
    goToTop("instant");
  }, [pathname]);

  function goHome(event: { preventDefault: () => void }) {
    if (!onHome) {
      goingHome.current = true;
      return;
    }
    // Already home: scroll up and drop any #section from the address.
    event.preventDefault();
    window.history.replaceState(null, "", "/");
    goToTop(smoothUnlessReduced());
  }

  const showHome = !onHome || scrolled;

  // Hidden buttons stay out of the tab order and away from screen readers.
  return (
    <div className={styles.group}>
      <button
        type="button"
        className={`${styles.fab} ${styles.top} ${scrolled ? styles.visible : ""}`}
        onClick={() => goToTop(smoothUnlessReduced())}
        aria-label="Back to top"
        aria-hidden={!scrolled}
        tabIndex={scrolled ? 0 : -1}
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
        <span className={styles.tooltip} aria-hidden="true">
          Back to top
        </span>
      </button>

      <Link
        href="/"
        className={`${styles.fab} ${styles.home} ${showHome ? styles.visible : ""}`}
        onNavigate={goHome}
        aria-label="Back to home"
        aria-hidden={!showHome}
        tabIndex={showHome ? 0 : -1}
      >
        <LogoMark height={36} />
        <span className={styles.tooltip} aria-hidden="true">
          Back to home
        </span>
      </Link>
    </div>
  );
}
