import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CardGlow } from "@/components/CardGlow";
import { Eyebrow } from "@/components/Eyebrow";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { LogoMark } from "@/components/Logo";
// The same styles as the landing page sections, so both pages stay in step.
import cards from "@/components/Features.module.css";
import hero from "@/components/Hero.module.css";
import timeline from "@/components/HowItWorks.module.css";
import { background, bio, name, projects } from "@/content/about";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: `About ${name} — Black Holiday`,
  description: `Meet ${name}, the person behind Black Holiday: background and projects.`,
};

export default function AboutPage() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <section className={`${hero.hero} ${styles.hero}`} aria-labelledby="about-title">
          <div className={hero.backdrop} aria-hidden="true" />
          <div className="container">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About" }]} />
            <div className={hero.grid}>
              <div className={hero.copy}>
                <h1 id="about-title" className={styles.title}>
                  About <span className="gradient-text">{name}</span>
                </h1>
                <p className={hero.lead}>{bio}</p>
                <div className={hero.actions}>
                  <a href="#projects" className="btn btn-primary">
                    See my projects
                  </a>
                  <a href="#background" className="btn btn-ghost">
                    Read my background
                  </a>
                </div>
              </div>
              <div className={styles.mark} aria-hidden="true">
                <LogoMark height={300} />
              </div>
            </div>
          </div>
        </section>

        <section id="background" className="section" aria-labelledby="background-title">
          <div className="container">
            <Eyebrow>Background</Eyebrow>
            <h2 id="background-title" className="section-title">
              How I got here.
            </h2>
            <ol className={timeline.steps}>
              {background.map((item, index) => (
                <li key={item.title} className={timeline.step}>
                  <CardGlow />
                  <span className={timeline.number} aria-hidden="true">
                    {index + 1}
                  </span>
                  <h3 className={timeline.title}>{item.title}</h3>
                  <p className={timeline.body}>{item.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="projects" className="section" aria-labelledby="projects-title">
          <div className="container">
            <Eyebrow>Projects</Eyebrow>
            <h2 id="projects-title" className="section-title">
              Things I&apos;ve made.
            </h2>
            <ul className={cards.grid}>
              {projects.map((project) => (
                <li key={project.title} className={cards.card}>
                  <CardGlow />
                  <h3 className={styles.cardTitle}>{project.title}</h3>
                  <p className={cards.body}>{project.body}</p>
                  {project.link.href.startsWith("/") ? (
                    <Link href={project.link.href} className={`btn btn-ghost ${styles.projectLink}`}>
                      {project.link.label}
                    </Link>
                  ) : (
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`btn btn-ghost ${styles.projectLink}`}
                    >
                      {project.link.label}
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
