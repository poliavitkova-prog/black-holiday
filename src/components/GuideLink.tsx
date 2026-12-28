import Link from "next/link";
import type { Guide } from "@/content/guides";
import styles from "./GuideLink.module.css";

interface GuideLinkProps {
  guide: Guide;
  children: React.ReactNode;
  /** For the quiz and the plan, so your answers stay open behind the guide. */
  newTab?: boolean;
}

/** A text link from another page to a guide. */
export function GuideLink({ guide, children, newTab = false }: GuideLinkProps) {
  if (newTab) {
    return (
      <a href={guide.href} target="_blank" rel="noopener" className={styles.link}>
        {children}&nbsp;<span aria-hidden="true">↗</span>
        <span className="visually-hidden"> (opens in a new tab)</span>
      </a>
    );
  }
  return (
    <Link href={guide.href} className={styles.link}>
      {children}&nbsp;<span aria-hidden="true">→</span>
    </Link>
  );
}
