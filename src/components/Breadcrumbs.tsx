import Link from "next/link";
import { HomeLink } from "./HomeLink";
import styles from "./Breadcrumbs.module.css";

interface Crumb {
  label: string;
  /** A page to go to, or an action for a step on the same page. The last crumb has neither. */
  href?: string;
  onClick?: () => void;
}

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumbs}>
      <ol className={styles.list}>
        {items.map((item) => (
          <li key={item.label} className={styles.item}>
            {item.href === "/" ? (
              <HomeLink className={styles.link}>{item.label}</HomeLink>
            ) : item.href ? (
              <Link href={item.href} className={styles.link}>
                {item.label}
              </Link>
            ) : item.onClick ? (
              <button type="button" onClick={item.onClick} className={styles.link}>
                {item.label}
              </button>
            ) : (
              <span aria-current="page">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
