import { useId } from "react";
import { HomeLink } from "./HomeLink";
import styles from "./Logo.module.css";

// Theme colours go in style, because var() isn't reliable in plain SVG attributes.
const HAND = "var(--color-text)";
const COMPASS = { cx: 60, cy: 111 };

/**
 * The logo mark: a "horns up" hand with a compass in its palm. The gap around the compass is cut out
 * with a mask, so it shows whatever is behind the logo. The browser-tab icon (app/icon.svg)
 * is a simpler version of the same drawing, and lib/quiz/pdf.ts draws it in the PDF header.
 */
export function LogoMark({ height = 45, className }: { height?: number; className?: string }) {
  const id = useId();
  const gradient = `${id}-gradient`;
  const handMask = `${id}-hand`;

  return (
    <svg
      className={`${styles.drawing} ${className ?? ""}`}
      viewBox="12 2 96 154"
      width={Math.round((height * 96) / 154)}
      height={height}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" style={{ stopColor: "var(--fill-primary)" }} />
          <stop offset="100%" style={{ stopColor: "var(--fill-accent)" }} />
        </linearGradient>
        <mask id={handMask} maskUnits="userSpaceOnUse" x="0" y="0" width="120" height="160">
          <rect width="120" height="160" fill="#fff" />
          <circle {...COMPASS} r="28" fill="#000" />
        </mask>
      </defs>

      <g mask={`url(#${handMask})`}>
        {/* Palm with the two raised fingers */}
        <path
          d="M14 13a9.5 9.5 0 0 1 19 0V76H87V13a9.5 9.5 0 0 1 19 0V98C106 118 96 134 82 146H38C24 134 14 118 14 98Z"
          style={{ fill: HAND }}
        />
        {/* Two folded fingers */}
        <path d="M47.5 53V84M72.5 53V84" style={{ stroke: HAND }} strokeWidth="21" strokeLinecap="round" />
      </g>

      {/* Compass */}
      <circle {...COMPASS} r="22" style={{ fill: "var(--color-bg)" }} stroke={`url(#${gradient})`} strokeWidth="5" />
      <path d="M60 92v4M60 126v4M41 111h4M75 111h4" style={{ stroke: "var(--color-muted)" }} strokeWidth="2.5" />
      <g transform="rotate(35 60 111)">
        <path d="M60 94L66.5 111H53.5Z" style={{ fill: "var(--fill-accent)" }} />
        <path d="M60 128L53.5 111H66.5Z" style={{ fill: "var(--fill-secondary)" }} />
      </g>
    </svg>
  );
}

export function Logo() {
  return (
    <HomeLink className={styles.logo} aria-label="Black Holiday home">
      <LogoMark className={styles.mark} />
      <span className={styles.text}>Black Holiday</span>
    </HomeLink>
  );
}
