import Link from "next/link";
import { Fragment } from "react";
import { heroStats } from "@/content/landing";
import { recommendFestivals } from "@/lib/quiz/match";
import { questions, type Answers, type QuestionId } from "@/lib/quiz/questions";
import styles from "./Hero.module.css";

// Example answers for the terminal card. The card shows three of them; the top pick is
// worked out from all of them with the real matching rules, so it never goes out of date.
const exampleAnswers: Answers = {
  genres: ["black", "doom", "thrash"],
  month: ["august"],
  length: ["weekend"],
  budget: ["300-700"],
  home: ["norway"],
  origin: ["neighbour"],
  travel: ["drive"],
  stay: ["tent"],
  crew: ["small"],
  priority: ["discover"],
};

const shown: { id: QuestionId; answer: string }[] = [
  { id: "genres", answer: "black, doom, thrash" },
  { id: "budget", answer: "€300–700" },
  { id: "stay", answer: "tent" },
];

const exampleLines = shown.map(({ id, answer }) => {
  const index = questions.findIndex((question) => question.id === id);
  return { id, answer, number: index + 1, prompt: questions[index].prompt };
});

const topPick = recommendFestivals(exampleAnswers).picks[0];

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
            then turns your answers into a plan you can actually use and download as a PDF.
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

            {exampleLines.map((line) => (
              <Fragment key={line.id}>
                <p className={styles.question}>
                  <span className={styles.qNum}>
                    [{line.number}/{questions.length}]
                  </span>{" "}
                  {line.prompt}
                </p>
                <p>
                  <span className={styles.answer}>›</span> {line.answer}
                </p>
              </Fragment>
            ))}

            <p className={`${styles.dim} ${styles.gap}`}>Matching festivals… done.</p>
            {topPick && (
              <p>
                <span className={styles.prompt}>→</span> Top pick:{" "}
                <span className={styles.pick}>{topPick.festival.name}</span>, {topPick.festival.city},{" "}
                {topPick.countryLabel}
                <span className={styles.cursor} aria-hidden="true" />
              </p>
            )}
          </div>

          <figcaption className={styles.caption}>
            <span className={styles.badge}>no AI</span> Simple rules, honest results.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
