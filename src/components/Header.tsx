import Link from "next/link";
import { navLinks } from "@/content/landing";
import { Logo } from "./Logo";
import styles from "./Header.module.css";

interface HeaderProps {
  /** The planner page shows only the logo and a way back, not the landing-page sections. */
  variant?: "landing" | "planner";
}

export function Header({ variant = "landing" }: HeaderProps) {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Logo />

        {variant === "landing" ? (
          <>
            <nav aria-label="Main" className={styles.nav}>
              <ul className={styles.links}>
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className={styles.link}>
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <Link href="/plan" className={`btn btn-primary ${styles.cta}`}>
              Start planning
            </Link>
          </>
        ) : (
          <Link href="/" className={`btn btn-ghost ${styles.cta}`}>
            <span aria-hidden="true">←</span> Back to home
          </Link>
        )}
      </div>
    </header>
  );
}
