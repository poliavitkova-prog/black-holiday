"use client";

import { useCallback, useState } from "react";
import { currentTheme, saveTheme, showTheme } from "@/lib/theme";
import { Toast, type ToastMessage } from "./Toast";
import styles from "./ThemeToggle.module.css";

const lightJoke = {
  kind: "info",
  title: "Metal doesn't like the light.",
  body: "But we know festivals start early. The moon button brings back the night.",
  autoClose: true,
} satisfies Omit<ToastMessage, "id">;

/**
 * Switches between light and dark: a sun in dark mode, a moon in light mode. Both are always in
 * the page and CSS shows the right one, so the icon is correct before React has loaded.
 */
export function ThemeToggle() {
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const closeToast = useCallback(() => setToast(null), []);

  const toggle = () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    showTheme(next);
    saveTheme(next);
    setToast(next === "light" ? { ...lightJoke, id: Date.now() } : null);
  };

  return (
    <>
      <button type="button" className={styles.toggle} onClick={toggle}>
        <span className={styles.toLight}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
            <g fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
            </g>
          </svg>
          <span className="visually-hidden">Switch to light mode</span>
        </span>
        <span className={styles.toDark}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" focusable="false">
            <path
              d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          </svg>
          <span className="visually-hidden">Switch to dark mode</span>
        </span>
      </button>
      <Toast message={toast} onClose={closeToast} />
    </>
  );
}
