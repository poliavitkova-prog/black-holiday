import Link from "next/link";
import { questions } from "@/lib/quiz/questions";
import { Eyebrow } from "./Eyebrow";
import { CardGlow } from "./CardGlow";
import styles from "./CallToAction.module.css";

export function CallToAction() {
  return (
    <section className={styles.section} aria-labelledby="cta-title">
      <div className="container">
        <div className={styles.panel}>
          <CardGlow />
          <Eyebrow>Ready?</Eyebrow>
          <h2 id="cta-title" className={styles.title}>
            Your next festival is closer than you think.
          </h2>
          <p className={styles.lead}>
            {questions.length} questions, about three minutes, one plan to download as a PDF. Grab your crew and get
            started.
          </p>
          <div className={styles.actions}>
            <Link href="/plan" className="btn btn-primary">
              Start planning <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
            <Link href="/faq" className="btn btn-ghost">
              Read the FAQ
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
