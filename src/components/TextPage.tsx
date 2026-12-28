import { Breadcrumbs } from "./Breadcrumbs";
import styles from "./TextPage.module.css";

interface TextPageProps {
  title: string;
  lead: string;
  sections: { title: string; body: string }[];
}

/** A plain page of headings and text, for the legal pages. */
export function TextPage({ title, lead, sections }: TextPageProps) {
  return (
    <section className="section" aria-labelledby="text-page-title">
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: title }]} />
        <h1 id="text-page-title" className="section-title">
          {title}
        </h1>
        <p className="section-lead">{lead}</p>

        <div className={styles.sections}>
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className={styles.title}>{section.title}</h2>
              <p className={styles.body}>{section.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
