import Link from "next/link";
import styles from "./Logo.module.css";

export function Logo() {
  return (
    <Link href="/" className={styles.logo} aria-label="Black Holiday home">
      <svg
        className={styles.mark}
        viewBox="0 0 32 32"
        width="32"
        height="32"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <linearGradient id="logo-gradient" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#F472B6" />
          </linearGradient>
        </defs>
        <rect x="1" y="1" width="30" height="30" rx="8" fill="none" stroke="url(#logo-gradient)" strokeWidth="2" />
        {/* A stylised lightning bolt */}
        <path d="M18 6 9 18h6l-2 8 10-13h-6l1-7Z" fill="url(#logo-gradient)" />
      </svg>
      <span className={styles.text}>
        black<span className={styles.dot}>_</span>holiday
      </span>
    </Link>
  );
}
