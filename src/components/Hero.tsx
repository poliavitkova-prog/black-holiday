import Image from "next/image";
import Link from "next/link";
import { heroStats } from "@/content/landing";
// Photo by Diane Picchiottino on Unsplash, free to use under the Unsplash License:
// https://unsplash.com/photos/6F5ct471oRk
import heroPhoto from "@/images/hero.jpg";
import { CardGlow } from "./CardGlow";
import { Eyebrow } from "./Eyebrow";
import styles from "./Hero.module.css";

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

        <div className={styles.photo}>
          <CardGlow />
          {/* Loads lazily, so small screens, where it is hidden, never download it. */}
          <Image
            src={heroPhoto}
            alt="A guitarist in green stage light lifts a guitar above a crowd throwing the horns."
            sizes="(min-width: 1260px) 340px, 27vw"
            placeholder="blur"
            className={styles.photoImage}
          />
        </div>
      </div>
    </section>
  );
}
