import Link from "next/link";
import { guideCta } from "@/content/cta";
import { guides, guidesHref, type Guide } from "@/content/guides";
import { Breadcrumbs } from "./Breadcrumbs";
import { CallToAction } from "./CallToAction";
import { CardGlow } from "./CardGlow";
import styles from "./GuidePage.module.css";

/** One guide: a title, a card for each section, a link to the next guide and the way to the quiz. */
export function GuidePage({ guide }: { guide: Guide }) {
  // The last guide has no next one.
  const next = guides[guides.indexOf(guide) + 1] as Guide | undefined;

  return (
    <>
      <section className="section" aria-labelledby="guide-title">
        <div className="container">
          <Breadcrumbs
            items={[{ label: "Home", href: "/" }, { label: "Guides", href: guidesHref }, { label: guide.label }]}
          />
          <h1 id="guide-title" className="page-title">
            {guide.title}
          </h1>
          <p className="section-lead">{guide.lead}</p>

          <div className={styles.grid}>
            {guide.sections.map((section) => (
              <article key={section.title} className={`${styles.card} reveal`}>
                <CardGlow />
                <h2 className={styles.title}>{section.title}</h2>
                <p className={styles.body}>{section.body}</p>
                <ul className={styles.points}>
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {section.wikipedia && (
                  <a href={section.wikipedia} target="_blank" rel="noopener noreferrer" className={styles.source}>
                    Read more on Wikipedia&nbsp;<span aria-hidden="true">↗</span>
                    <span className="visually-hidden"> about {section.title} (opens in a new tab)</span>
                  </a>
                )}
              </article>
            ))}
          </div>

          {next && (
            <nav aria-label="More guides" className={styles.more}>
              <Link href={next.href} className="btn btn-ghost">
                Next guide: {next.label} <span className="btn-arrow" aria-hidden="true">→</span>
              </Link>
            </nav>
          )}
        </div>
      </section>
      <CallToAction cta={guideCta} />
    </>
  );
}
