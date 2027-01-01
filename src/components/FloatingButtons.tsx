"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { goToTop, HomeLink, smoothUnlessReduced, useStartHomeAtTop } from "./HomeLink";
import { LogoMark } from "./Logo";
import styles from "./FloatingButtons.module.css";

/** How far down (in pixels) the page has to be scrolled before "back to top" shows. */
const SHOW_AFTER = 600;

/**
 * The round buttons in the bottom corner: "back to top", which appears once you've scrolled
 * down, and "back to home" with the logo. On the home page itself, the home button appears
 * together with "back to top"; on other pages it's always there.
 */
export function FloatingButtons() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  useStartHomeAtTop();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > SHOW_AFTER);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const showHome = !onHome || scrolled;

  // Hidden buttons stay out of the tab order and away from screen readers, and so does the whole
  // group while it's empty.
  return (
    <nav className={styles.group} aria-label="Shortcuts" aria-hidden={!showHome}>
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

      <HomeLink
        className={`${styles.fab} ${styles.home} ${showHome ? styles.visible : ""}`}
        aria-label="Back to home"
        aria-hidden={!showHome}
        tabIndex={showHome ? 0 : -1}
      >
        <LogoMark height={36} />
        <span className={styles.tooltip} aria-hidden="true">
          Back to home
        </span>
      </HomeLink>
    </nav>
  );
}
