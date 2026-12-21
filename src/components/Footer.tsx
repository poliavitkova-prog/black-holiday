import { navLinks } from "@/content/landing";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.brand}>
          <Logo />
          <p className={styles.tagline}>Plan the trip. Live the riff.</p>
        </div>

        <nav aria-label="Footer">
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
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>© Black Holiday</p>
        <p className={styles.mono}>built with Next.js · no AI inside</p>
      </div>
    </footer>
  );
}
