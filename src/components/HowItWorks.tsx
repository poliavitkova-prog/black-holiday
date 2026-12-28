import { Breadcrumbs } from "./Breadcrumbs";
import { Route } from "./Route";

export function HowItWorks() {
  return (
    <section className="section" aria-labelledby="how-title">
      <div className="container">
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "How it works" }]} />
        <h1 id="how-title" className="page-title">
          The route from &ldquo;we should go&rdquo; to &ldquo;we&apos;re going&rdquo;.
        </h1>
        <p className="section-lead">
          Every plan makes the same five stops on the way to the show. Pick one to see what happens there.
        </p>
        <Route />
      </div>
    </section>
  );
}
