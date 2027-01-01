import Link from "next/link";
import { navLinks } from "@/content/landing";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Header.module.css";

/** The sticky bar at the top. It lives in app/layout.tsx, so it's the same on every page. */
export function Header() {
  return (
    <header className={styles.header}>
      {/* Focus target for the back-to-top button and the home links. */}
      <div id="top" tabIndex={-1} className="visually-hidden">
        Top of page
      </div>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <div className={`container ${styles.inner}`}>
        <Logo />

        <nav aria-label="Main" className={styles.nav}>
          <ul className={styles.links}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href} className={styles.link}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className={styles.actions}>
          <ThemeToggle />
          <Link href="/plan" className={`btn btn-primary ${styles.cta}`}>
            Start planning
          </Link>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
