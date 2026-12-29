import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CallToAction } from "@/components/CallToAction";
import { CardGlow } from "@/components/CardGlow";
import { Icon } from "@/components/Icon";
// The same cards as on the home page, so they stay in step.
import cards from "@/components/Features.module.css";
import { guidesCta } from "@/content/cta";
import { guides } from "@/content/guides";

export const metadata: Metadata = {
  title: "Guides — Black Holiday",
  description: "Short guides to metal festivals: the subgenres, your first festival, and staying safe in the pit.",
};

export default function GuidesPage() {
  return (
    <>
      <section className="section" aria-labelledby="guides-title">
        <div className="container">
          <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Guides" }]} />
          <h1 id="guides-title" className="page-title">
            Know before you go.
          </h1>
          <p className="section-lead">
            Short guides to the music, the mud and the pit. Read them before you plan, or on the way there.
          </p>

          <ul className={cards.grid}>
            {guides.map((guide) => (
              <li key={guide.href} className={`${cards.card} ${cards.clickable} card-clickable reveal`}>
                <CardGlow />
                <span className={cards.icon} aria-hidden="true">
                  <Icon name={guide.icon} />
                </span>
                <h2 className={cards.title}>
                  <Link href={guide.href} className={cards.cardLink}>
                    {guide.label}
                  </Link>
                </h2>
                <p className={cards.body}>{guide.summary}</p>
                <span className={cards.more} aria-hidden="true">
                  Read the guide <span className={cards.arrow}>→</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CallToAction cta={guidesCta} />
    </>
  );
}
