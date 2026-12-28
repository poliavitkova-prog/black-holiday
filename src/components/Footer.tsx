import { footerColumns, socialLinks, tagline, type SocialIcon } from "@/content/footer";
import { Logo } from "./Logo";
import { NavLink } from "./NavLink";
import styles from "./Footer.module.css";

// Simple stroke icons, drawn on a 24×24 grid.
const iconPaths: Record<SocialIcon, React.ReactNode> = {
  github: (
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  ),
};

/** The footer. It lives in app/layout.tsx, so it's the same on every page. */
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <Logo />
          <p className={styles.tagline}>{tagline}</p>

          <ul className={styles.socials} aria-label="Social media">
            {socialLinks.map((link) => (
              <li key={link.icon}>
                <a href={link.href} target="_blank" rel="noopener noreferrer" className={styles.social}>
                  <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                  >
                    {iconPaths[link.icon]}
                  </svg>
                  <span className="visually-hidden">{link.label} (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav aria-label="Footer" className={styles.columns}>
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h2 className={styles.columnTitle}>{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <NavLink href={link.href} className={styles.link}>
                      {link.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      <div className={`container ${styles.bottom}`}>
        <p>© Black Holiday</p>
      </div>
    </footer>
  );
}
