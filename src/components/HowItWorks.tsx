import { steps } from "@/content/landing";
import { Eyebrow } from "./Eyebrow";
import { CardGlow } from "./CardGlow";
import styles from "./HowItWorks.module.css";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section" aria-labelledby="how-title">
      <div className="container">
        <Eyebrow>How it works</Eyebrow>
        <h2 id="how-title" className="section-title">
          Three steps from &ldquo;we should go&rdquo; to &ldquo;we&apos;re going&rdquo;.
        </h2>

        <ol className={styles.steps}>
          {steps.map((step) => (
            <li key={step.number} className={styles.step}>
              <CardGlow />
              <span className={styles.number} aria-hidden="true">
                {step.number}
              </span>
              <h3 className={styles.title}>{step.title}</h3>
              <p className={styles.body}>{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
