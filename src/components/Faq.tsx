import { faqs } from "@/content/landing";
import { Breadcrumbs } from "./Breadcrumbs";
import { CardGlow } from "./CardGlow";
import styles from "./Faq.module.css";

export function Faq() {
  return (
    <section className="section" aria-labelledby="faq-title">
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
        <h1 id="faq-title" className="page-title">
          Frequently asked <span className="gradient-text">questions</span>
        </h1>
        <p className="section-lead">Questions? Fair. Here are the short answers to what people ask first.</p>

        <div className={styles.list}>
          {faqs.map((faq) => (
            <div key={faq.question} className={`${styles.card} card-clickable reveal`}>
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
