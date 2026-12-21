import Link from "next/link";
import { heroStats } from "@/content/landing";
import { questions } from "@/lib/quiz/questions";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.backdrop} aria-hidden="true" />

      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <p className="eyebrow">
            <span className={styles.pulse} aria-hidden="true" />
            {"// metal festival planner"}
          </p>

          <h1 id="hero-title" className={styles.title}>
            Plan your metal festival holiday <span className="gradient-text">without the chaos.</span>
          </h1>

          <p className={styles.lead}>
            Black Holiday asks you a handful of simple questions about your music, dates, budget and crew,
            then turns your answers into a plan you can actually use.
          </p>

          <div className={styles.actions}>
            <Link href="/plan" className="btn btn-primary">
              Start planning <span className="btn-arrow" aria-hidden="true">→</span>
            </Link>
            <a href="#how-it-works" className="btn btn-ghost">
              See how it works
            </a>
          </div>

          <dl className={styles.stats}>
            {heroStats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dt className={styles.statLabel}>{stat.label}</dt>
                <dd className={styles.statValue}>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className={styles.terminal} aria-label="Example of the Black Holiday questions">
          <div className={styles.terminalBar} aria-hidden="true">
            <span className={styles.dotRed} />
            <span className={styles.dotYellow} />
            <span className={styles.dotGreen} />
            <span className={styles.terminalTitle}>plan.sh</span>
          </div>

          <div className={styles.terminalBody}>
            <p>
              <span className={styles.prompt}>$</span> black-holiday --start
            </p>
            <p className={styles.dim}>Loading questions… done.</p>

            <p className={styles.question}>
              <span className={styles.qNum}>[1/{questions.length}]</span> Which subgenres get you moving?
            </p>
            <p>
              <span className={styles.answer}>›</span> black, doom, thrash
            </p>

            <p className={styles.question}>
              <span className={styles.qNum}>[2/{questions.length}]</span> What&apos;s your total budget?
            </p>
            <p>
              <span className={styles.answer}>›</span> €300–700
            </p>

            <p className={styles.question}>
              <span className={styles.qNum}>[3/{questions.length}]</span> Where do you want to sleep?
            </p>
            <p>
              <span className={styles.answer}>›</span> tent<span className={styles.cursor} aria-hidden="true" />
            </p>
          </div>

          <figcaption className={styles.caption}>
            <span className={styles.badge}>no AI</span> Simple rules, honest results.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
