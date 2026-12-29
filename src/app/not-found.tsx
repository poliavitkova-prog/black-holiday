import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { HomeLink } from "@/components/HomeLink";
import { LogoMark } from "@/components/Logo";
// The same styles as the top of the home page, so they stay in step.
import hero from "@/components/Hero.module.css";
import styles from "./not-found.module.css";

export const metadata: Metadata = {
  title: "Page not found — Black Holiday",
  description: "This page doesn't exist. Head back home or start planning your metal festival trip.",
};

/** Shown for every address that doesn't match a page. Next.js sends it with a 404 status. */
export default function NotFound() {
  return (
    <section className={`${hero.hero} ${styles.hero}`} aria-labelledby="not-found-title">
      <div className={hero.backdrop} aria-hidden="true" />
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Page not found" }]} />
        <div className={hero.grid}>
          <div className={hero.copy}>
            <h1 id="not-found-title" className="page-title">
              This page is <span className="gradient-text">off the map.</span>
            </h1>
            <p className={hero.lead}>
              We couldn&apos;t find the page you were looking for. The link may be old, or the address may have a typo.
              Let&apos;s get you back to the festival.
            </p>
            <div className={hero.actions}>
              <HomeLink className="btn btn-primary">
                Back to home <span className="btn-arrow" aria-hidden="true">→</span>
              </HomeLink>
              <Link href="/plan" className="btn btn-ghost">
                Start planning
              </Link>
            </div>
          </div>

          {/* "404", with the logo's hand and compass as the zero */}
          <div className={styles.code} aria-hidden="true">
            <span className="gradient-text">4</span>
            <LogoMark height={220} className={styles.mark} />
            <span className="gradient-text">4</span>
          </div>
        </div>
      </div>
    </section>
  );
}
