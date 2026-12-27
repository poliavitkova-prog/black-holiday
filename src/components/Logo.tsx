import Link from "next/link";
import { useId } from "react";
import styles from "./Logo.module.css";

const HAND = "#E2E8F0";
const THUMB = "M37 98C37 83 43 77 54 77H79";
const COMPASS = { cx: 60, cy: 128 };

/**
 * The logo mark: a "horns up" hand holding a compass. The gaps between the parts are cut out
 * with masks, so they show whatever is behind the logo. The browser-tab icon (app/icon.svg)
 * is a simpler version of the same drawing, and lib/quiz/pdf.ts draws it in the PDF header.
 */
export function LogoMark({ height = 45, className }: { height?: number; className?: string }) {
  const id = useId();
  const gradient = `${id}-gradient`;
  const palmMask = `${id}-palm`;
  const fingerMask = `${id}-fingers`;
  const thumbMask = `${id}-thumb`;

  const area = { maskUnits: "userSpaceOnUse", x: 0, y: 0, width: 120, height: 160 } as const;
  const keepAll = <rect width="120" height="160" fill="#fff" />;
  const cutThumb = <path d={THUMB} fill="none" stroke="#000" strokeWidth="26" strokeLinecap="round" />;
  const cutCompass = <circle {...COMPASS} r="32" fill="#000" />;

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
        <mask id={palmMask} {...area}>
          {keepAll}
          {cutThumb}
          {cutCompass}
        </mask>
        <mask id={fingerMask} {...area}>
          {keepAll}
          {cutThumb}
        </mask>
        <mask id={thumbMask} {...area}>
          {keepAll}
          {cutCompass}
        </mask>
      </defs>

      {/* Palm with the two raised fingers */}
      <path
        mask={`url(#${palmMask})`}
        d="M14 13a9.5 9.5 0 0 1 19 0V76H87V13a9.5 9.5 0 0 1 19 0V98C106 118 96 134 82 146H38C24 134 14 118 14 98Z"
        fill={HAND}
      />
      {/* Two folded fingers, held down by the thumb */}
      <path
        mask={`url(#${fingerMask})`}
        d="M50 45V72M70 45V72"
        stroke={HAND}
        strokeWidth="15"
        strokeLinecap="round"
      />
      <path
        mask={`url(#${thumbMask})`}
        d={THUMB}
        fill="none"
        stroke={HAND}
        strokeWidth="16"
        strokeLinecap="round"
      />

      {/* Compass */}
      <circle {...COMPASS} r="24.5" fill="#0F172A" stroke={`url(#${gradient})`} strokeWidth="5" />
      <path d="M60 107v4M60 145v4M39 128h4M77 128h4" stroke="#94A3B8" strokeWidth="2.5" />
      <g transform="rotate(35 60 128)">
        <path d="M60 109L67 128H53Z" fill="#F472B6" />
        <path d="M60 147L53 128H67Z" fill="#34D399" />
      </g>
    </svg>
  );
}

export function Logo() {
  return (
    <Link href="/" className={styles.logo} aria-label="Black Holiday home">
      <LogoMark className={styles.mark} />
      <span className={styles.text}>Black Holiday</span>
    </Link>
  );
}
