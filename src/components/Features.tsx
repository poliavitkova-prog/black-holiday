import Link from "next/link";
import { features } from "@/content/landing";
import { Eyebrow } from "./Eyebrow";
import { CardGlow } from "./CardGlow";
import { Icon } from "./Icon";
import styles from "./Features.module.css";

export function Features() {
  return (
    <section id="features" className="section" aria-labelledby="features-title">
      <div className="container">
        <Eyebrow pointing>What you get</Eyebrow>
        <h2 id="features-title" className="section-title">
          Everything you need. <span className="gradient-text">Nothing you don&apos;t.</span>
        </h2>
        <p className="section-lead">
          Your answers become a clear, practical plan, built to get you to the front row with money left for merch.
        </p>

        <ul className={styles.grid}>
          {features.map((feature) => (
            <li key={feature.title} className={`${styles.card} ${styles.clickable} card-clickable reveal`}>
              <CardGlow />
              <span className={styles.icon} aria-hidden="true">
                <Icon name={feature.icon} />
              </span>
              <h3 className={styles.title}>
                <Link href={feature.link.href} className={styles.cardLink}>
                  {feature.title}
                </Link>
              </h3>
              <p className={styles.body}>{feature.body}</p>
              <span className={styles.more} aria-hidden="true">
                {feature.link.label} <span className={styles.arrow}>→</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
