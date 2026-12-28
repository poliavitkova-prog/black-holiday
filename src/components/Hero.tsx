import Link from "next/link";
import { heroStats } from "@/content/landing";
import { recommendFestivals } from "@/lib/quiz/match";
import { questions, type Answers, type QuestionId } from "@/lib/quiz/questions";
import { Eyebrow } from "./Eyebrow";
import { CardGlow } from "./CardGlow";
import { LogoMark } from "./Logo";
import styles from "./Hero.module.css";

// Example answers for the example card. The card shows three of them; the top pick is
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
  { id: "genres", answer: "Black, doom and thrash" },
  { id: "budget", answer: "€300–700" },
  { id: "stay", answer: "In a tent" },
];

const exampleLines = shown.map(({ id, answer }) => ({
  id,
  answer,
  prompt: questions.find((question) => question.id === id)?.prompt,
}));

const topPick = recommendFestivals(exampleAnswers).picks[0];

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.backdrop} aria-hidden="true" />

      <div className={`container ${styles.grid}`}>
        <div className={styles.copy}>
          <Eyebrow pointing>Metal festival planner</Eyebrow>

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
            <Link href="/how-it-works" className="btn btn-ghost">
              See how it works
            </Link>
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

        <figure className={styles.example} aria-labelledby="example-title">
          <CardGlow />
          <figcaption id="example-title" className={styles.exampleTitle}>
            You answer, we find the festival
          </figcaption>

          <dl className={styles.answers}>
            {exampleLines.map((line) => (
              <div key={line.id}>
                <dt className={styles.question}>{line.prompt}</dt>
                <dd className={styles.answer}>{line.answer}</dd>
              </div>
            ))}
          </dl>

          {topPick && (
            <div className={styles.pick}>
              <LogoMark height={64} />
              <div>
                <p className={styles.pickLabel}>Your top pick</p>
                <p className={styles.pickName}>{topPick.festival.name}</p>
                <p className={styles.pickWhere}>
                  {topPick.festival.city}, {topPick.countryLabel}
                </p>
              </div>
            </div>
          )}
        </figure>
      </div>
    </section>
  );
}
