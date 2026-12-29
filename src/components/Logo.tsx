import { useId } from "react";
import { HomeLink } from "./HomeLink";
import styles from "./Logo.module.css";

const HAND = "#E2E8F0";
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
      className={className}
      viewBox="12 2 96 154"
      width={Math.round((height * 96) / 154)}
      height={height}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#818CF8" />
          <stop offset="100%" stopColor="#F472B6" />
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
          fill={HAND}
        />
        {/* Two folded fingers */}
        <path d="M47.5 53V84M72.5 53V84" stroke={HAND} strokeWidth="21" strokeLinecap="round" />
      </g>

      {/* Compass */}
      <circle {...COMPASS} r="22" fill="#0F172A" stroke={`url(#${gradient})`} strokeWidth="5" />
      <path d="M60 92v4M60 126v4M41 111h4M75 111h4" stroke="#94A3B8" strokeWidth="2.5" />
      <g transform="rotate(35 60 111)">
        <path d="M60 94L66.5 111H53.5Z" fill="#F472B6" />
        <path d="M60 128L53.5 111H66.5Z" fill="#34D399" />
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
