import { steps } from "@/content/landing";
import { Breadcrumbs } from "./Breadcrumbs";
import { CardGlow } from "./CardGlow";
import styles from "./HowItWorks.module.css";

export function HowItWorks() {
  return (
    <section className="section" aria-labelledby="how-title">
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "How it works" }]} />
        <h1 id="how-title" className="section-title">
          Three steps from &ldquo;we should go&rdquo; to &ldquo;we&apos;re going&rdquo;.
        </h1>

        <ol className={styles.steps}>
          {steps.map((step) => (
            <li key={step.number} className={styles.step}>
              <CardGlow />
              <span className={styles.number} aria-hidden="true">
                {step.number}
              </span>
              <h2 className={styles.title}>{step.title}</h2>
              <p className={styles.body}>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
