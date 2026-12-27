import { faqs } from "@/content/landing";
import { Eyebrow } from "./Eyebrow";
import { CardGlow } from "./CardGlow";
import styles from "./Faq.module.css";

export function Faq() {
  return (
    <section id="faq" className="section" aria-labelledby="faq-title">
      <div className={`container ${styles.layout}`}>
        <div>
          <Eyebrow>FAQ</Eyebrow>
          <h2 id="faq-title" className="section-title">
            Questions? Fair.
          </h2>
          <p className="section-lead">The short answers to what people ask first.</p>
        </div>

        <div className={styles.list}>
          {faqs.map((faq) => (
            <div key={faq.question} className={styles.card}>
              <CardGlow />
              <details className={styles.item}>
                <summary className={styles.summary}>
                  <span>{faq.question}</span>
                  <span className={styles.icon} aria-hidden="true" />
                </summary>
                <p className={styles.answer}>{faq.answer}</p>
              </details>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
