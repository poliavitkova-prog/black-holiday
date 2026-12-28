import { Breadcrumbs } from "./Breadcrumbs";
import styles from "./TextPage.module.css";

export interface TextSection {
  title: string;
  /** One paragraph, or a list of them. */
  body: string | string[];
  /** Other websites to read more on. */
  links?: { label: string; href: string }[];
}

interface TextPageProps {
  title: string;
  lead: string;
  sections: TextSection[];
}

/** A plain page of headings and text, for the legal pages. */
export function TextPage({ title, lead, sections }: TextPageProps) {
  return (
    <section className="section" aria-labelledby="text-page-title">
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: title }]} />
        <h1 id="text-page-title" className="page-title">
          {title}
        </h1>
        <p className="section-lead">{lead}</p>

        <div className={styles.sections}>
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className={styles.title}>{section.title}</h2>
              {[section.body].flat().map((paragraph) => (
                <p key={paragraph} className={styles.body}>
                  {paragraph}
                </p>
              ))}
              {section.links && (
                <ul className={styles.links}>
                  {section.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} target="_blank" rel="noopener noreferrer" className={styles.link}>
                        {link.label}
                        <span className="visually-hidden"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
