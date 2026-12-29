import Link from "next/link";
import { subgenres } from "@/content/guides";
import { questions } from "@/lib/quiz/questions";
import { Breadcrumbs } from "./Breadcrumbs";
import { CardGlow } from "./CardGlow";
import { GuideLink } from "./GuideLink";
import styles from "./QuestionPreview.module.css";

/** Long dropdown lists (like countries) only show a few examples. */
const PREVIEW_LIMIT = 4;

export function QuestionPreview() {
  return (
    <section className={`section ${styles.section}`} aria-labelledby="questions-title">
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "The questions" }]} />
        <h1 id="questions-title" className="page-title">
          The {questions.length} questions we&apos;ll ask.
        </h1>
        <p className="section-lead">
          No essays, no forms that go on forever. Pick the answers that fit and the planner does the rest.
        </p>

        <ul className={styles.grid}>
          {questions.map((question, index) => (
            <li key={question.id} className={`${styles.card} reveal`}>
              <CardGlow />
              <p className={styles.step}>Question {index + 1}</p>
              <h2 className={styles.prompt}>{question.prompt}</h2>
              <ul className={styles.options} aria-label={`Answers for: ${question.prompt}`}>
                {(question.type === "select" ? question.options.slice(0, PREVIEW_LIMIT) : question.options).map(
                  (option) => (
                    <li key={option.value} className={styles.option}>
                      {option.label}
                    </li>
                  ),
                )}
                {question.type === "select" && question.options.length > PREVIEW_LIMIT && (
                  <li className={styles.option}>+{question.options.length - PREVIEW_LIMIT} more</li>
                )}
              </ul>
              {question.id === "genres" && <GuideLink guide={subgenres}>Compare the subgenres</GuideLink>}
            </li>
          ))}
        </ul>

        <div className={styles.note}>
          <Link href="/plan" className="btn btn-primary">
            Answer the questions <span className="btn-arrow" aria-hidden="true">→</span>
          </Link>
          <p>Takes about three minutes. No sign-up: download your plan as a PDF.</p>
        </div>
      </div>
    </section>
  );
}
