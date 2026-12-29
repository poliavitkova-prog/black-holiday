import Link from "next/link";
import type { Cta } from "@/content/cta";
import { Eyebrow } from "./Eyebrow";
import { CardGlow } from "./CardGlow";
import styles from "./CallToAction.module.css";

/** The box at the end of a page that leads to the quiz. */
export function CallToAction({ cta }: { cta: Cta }) {
  return (
    <section className={styles.section} aria-labelledby="cta-title">
      <div className="container">
        <div className={`${styles.panel} reveal`}>
          <CardGlow />
          <Eyebrow>Ready?</Eyebrow>
          <h2 id="cta-title" className={styles.title}>
            {cta.title}
          </h2>
          <p className={styles.lead}>{cta.lead}</p>
          <div className={styles.actions}>
            <Link href="/plan" className="btn btn-primary">
              {cta.button} <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
            <Link href={cta.link.href} className="btn btn-ghost">
              {cta.link.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
