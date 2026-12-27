import Link from "next/link";
import { navLinks } from "@/content/landing";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import styles from "./Header.module.css";

interface HeaderProps {
  /** The planner page gets a way back home where the landing page has "Start planning". */
  variant?: "landing" | "planner";
}

export function Header({ variant = "landing" }: HeaderProps) {
  const onLanding = variant === "landing";

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <Logo />

        <nav aria-label="Main" className={styles.nav}>
          <ul className={styles.links}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.link}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          {onLanding ? (
            <Link href="/plan" className={`btn btn-primary ${styles.cta}`}>
              Start planning
            </Link>
          ) : (
            <Link href="/" className={`btn btn-ghost ${styles.cta}`}>
              <span aria-hidden="true">←</span> Back to home
            </Link>
          )}
          <MobileMenu showPlanLink={onLanding} />
        </div>
      </div>
    </header>
  );
}
