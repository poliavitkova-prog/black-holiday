import { questions } from "@/content/landing";
import styles from "./QuestionPreview.module.css";

export function QuestionPreview() {
  return (
    <section id="questions" className={`section ${styles.section}`} aria-labelledby="questions-title">
      <div className="container">
        <div className={styles.header}>
          <div>
            <p className="eyebrow">{"// the questions"}</p>
            <h2 id="questions-title" className="section-title">
              A sneak peek at what we&apos;ll ask.
            </h2>
            <p className="section-lead">
              No essays, no forms that go on forever. Pick the answers that fit and the planner does the rest.
            </p>
          </div>
        </div>

        <ul className={styles.grid}>
          {questions.map((question, index) => (
            <li key={question.id} className={styles.card}>
              <p className={styles.step}>
                Question {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className={styles.prompt}>{question.prompt}</h3>
              <ul className={styles.options} aria-label={`Example answers for: ${question.prompt}`}>
                {question.options.map((option) => (
                  <li key={option} className={styles.option}>
                    {option}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>

        <p className={styles.note}>
          <span className={styles.noteTag}>coming soon</span>
          The interactive planner is being built right now. These are the questions it will ask.
        </p>
      </div>
    </section>
  );
}
