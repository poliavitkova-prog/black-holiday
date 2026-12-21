import { steps } from "@/content/landing";
import styles from "./HowItWorks.module.css";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section" aria-labelledby="how-title">
      <div className="container">
        <p className="eyebrow">{"// how it works"}</p>
        <h2 id="how-title" className="section-title">
          Three steps from &ldquo;we should go&rdquo; to &ldquo;we&apos;re going&rdquo;.
        </h2>

        <ol className={styles.steps}>
          {steps.map((step) => (
            <li key={step.number} className={styles.step}>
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
