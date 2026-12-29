import { testimonials } from "@/content/testimonials";
import { CardGlow } from "./CardGlow";
import { FeedbackForm } from "./FeedbackForm";
// The same cards as on the home page, so they stay in step.
import cards from "./Features.module.css";
import styles from "./Feedback.module.css";

/** The message form and approved testimonials. It lives in app/layout.tsx, so it's at the bottom of every page. */
export function Feedback() {
  return (
    <section id="message" className="section" aria-labelledby="message-title">
      <div className="container">
        <h2 id="message-title" className="section-title">
          Leave me a message
        </h2>
        <p className="section-lead">
          Tell me what would make Black Holiday better, or share what you think of it.
        </p>
        <FeedbackForm />

        {testimonials.length > 0 && (
          <>
            <h3 className={styles.sharedTitle}>What visitors say</h3>
            <ul className={cards.grid}>
              {testimonials.map((entry) => (
                <li key={`${entry.name}-${entry.message}`} className={`${cards.card} reveal`}>
                  <CardGlow />
                  <blockquote className={styles.message}>{entry.message}</blockquote>
                  <p className={styles.author}>
                    {entry.name}
                    {entry.location && <span className={styles.location}>, {entry.location}</span>}
                  </p>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </section>
  );
}
