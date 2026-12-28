"use client";

import { useState } from "react";
import { planToText, type Plan } from "@/lib/quiz/plan";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Eyebrow } from "@/components/Eyebrow";
import { GuideLink } from "@/components/GuideLink";
import { firstFestival, pitAndSafety } from "@/content/guides";
import { CardGlow } from "@/components/CardGlow";
import styles from "./PlanResult.module.css";

interface PlanResultProps {
  plan: Plan;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onRestart: () => void;
  onEdit: () => void;
  onSelectFestival: (id: string) => void;
  onSelectTravel: (mode: string) => void;
  /** When the plan was restored from this browser (ISO date), to say so. */
  restoredAt: string | null;
}

const STATUS_LABEL: Record<Plan["budget"]["status"], string> = {
  comfortable: "Fits your budget",
  tight: "Tight fit",
  over: "Over budget",
  open: "No limit",
};

const SETTING_LABEL: Record<Plan["festivals"]["picks"][number]["festival"]["setting"], string> = {
  "open-air": "Open-air",
  city: "Open-air in a city",
  indoor: "Indoor",
  cruise: "Cruise ship",
};

export function PlanResult({
  plan,
  headingRef,
  onRestart,
  onEdit,
  onSelectFestival,
  onSelectTravel,
  restoredAt,
}: PlanResultProps) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const [pdfState, setPdfState] = useState<"idle" | "working" | "done" | "failed">("idle");
  const { budget } = plan;
  const selectedFestival = plan.festivals.picks.find((pick) => pick.festival.id === plan.selectedId);
  const chosenTravel = plan.travel.find((option) => option.recommended);

  async function copyPlan() {
    try {
      await navigator.clipboard.writeText(planToText(plan));
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    window.setTimeout(() => setCopyState("idle"), 2500);
  }

  async function downloadPdf() {
    setPdfState("working");
    try {
      // Loaded on demand, so the PDF library isn't part of the page until it's needed.
      const { downloadPlanPdf } = await import("@/lib/quiz/pdf");
      await downloadPlanPdf(plan, { siteUrl: `${window.location.origin}/plan` });
      setPdfState("done");
    } catch {
      setPdfState("failed");
    }
    window.setTimeout(() => setPdfState("idle"), 3500);
  }

  return (
    <article className={styles.result} aria-labelledby="plan-title">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Questions", onClick: onEdit }, { label: "Your plan" }]}
      />
      <header className={styles.header}>
        <Eyebrow>Your plan is ready</Eyebrow>
        <h1 id="plan-title" ref={headingRef} tabIndex={-1} className={styles.title}>
          {plan.title}
        </h1>
        <p className={styles.blurb}>{plan.blurb}</p>

        <dl className={styles.facts}>
          {plan.facts.map((fact) => (
            <div key={fact.label} className={styles.fact}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>

        {plan.warnings.length > 0 && (
          <aside className={styles.warnings} aria-labelledby="warnings-title">
            <h2 id="warnings-title" className={styles.warningsTitle}>
              Heads-up
            </h2>
            <ul className={styles.list}>
              {plan.warnings.map((warning) => (
                <li key={warning}>{warning}</li>
              ))}
            </ul>
          </aside>
        )}

        <div className={styles.toolbar}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={downloadPdf}
            disabled={pdfState === "working"}
            aria-describedby="pdf-help"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false">
              <path
                d="M12 4v11m0 0-4.5-4.5M12 15l4.5-4.5M5 19h14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {pdfState === "working" ? "Making your PDF…" : "Download PDF"}
          </button>
          <button type="button" className="btn btn-ghost" onClick={copyPlan}>
            Copy plan for your crew
          </button>
          <button type="button" className="btn btn-ghost" onClick={onEdit}>
            Change answers
          </button>
          <button type="button" className="btn btn-ghost" onClick={onRestart}>
            Start over
          </button>
          <p className={styles.copyStatus} role="status">
            {copyState === "copied" && "Plan copied. Paste it in your group chat."}
            {copyState === "failed" && "Couldn't copy. Your browser blocked the clipboard."}
            {pdfState === "done" && "PDF downloaded. Festival names link to their websites, and you can tick the packing list."}
            {pdfState === "failed" && "Couldn't make the PDF. Try again, or copy the plan instead."}
          </p>
          <p id="pdf-help" className={styles.saveNote}>
            {restoredAt
              ? `Welcome back: this is the plan you made on ${formatDate(restoredAt)}. `
              : ""}
            Your plan is saved in this browser only, with no account. Download the PDF to keep it anywhere.
          </p>
        </div>
      </header>

      <div className={styles.grid}>
        {/* Festival picks */}
        <section className={`${styles.panel} ${styles.wide}`} aria-labelledby="festivals-title">
          <CardGlow />
          <h2 id="festivals-title" className={styles.panelTitle}>
            Festivals for you
          </h2>
          <p className={styles.panelLead}>
            {plan.festivals.note ? `${plan.festivals.note} ` : "The best matches for your answers. "}
            {plan.festivals.picks.length > 1 &&
              "Pick one and the budget, travel, timeline and packing list below update for it."}
          </p>
          <ol className={styles.festivalGrid}>
            {plan.festivals.picks.map((pick, index) => (
              <li
                key={pick.festival.id}
                className={`${styles.festivalCard} ${pick.festival.id === plan.selectedId ? styles.festivalSelected : ""}`}
              >
                <CardGlow />
                <p className={styles.festivalRank}>{index === 0 ? "Top pick" : pick.exact ? `Option ${index + 1}` : "Close match"}</p>
                <h3 className={styles.festivalName}>
                  <a href={pick.festival.url} target="_blank" rel="noopener noreferrer" className={styles.festivalLink}>
                    {pick.festival.name}
                    <span className={styles.externalIcon} aria-hidden="true">
                      ↗
                    </span>
                    <span className="visually-hidden"> (official website, opens in a new tab)</span>
                  </a>
                </h3>
                <p className={styles.festivalWhere}>
                  {pick.festival.city}, {pick.countryLabel}
                </p>
                <ul className={styles.festivalTags} aria-label="Festival details">
                  <li>Usually {pick.monthsLabel}</li>
                  <li>{SETTING_LABEL[pick.festival.setting]}</li>
                  <li>{pick.festival.camping ? "Campsite" : "No campsite"}</li>
                  <li>About {pick.festival.days} days</li>
                </ul>
                {pick.reasons.length > 0 && (
                  <>
                    <h4 className={styles.subTitle}>Why it fits</h4>
                    <ul className={`${styles.list} ${styles.pros}`}>
                      {pick.reasons.map((reason) => (
                        <li key={reason}>{reason}</li>
                      ))}
                    </ul>
                  </>
                )}
                {pick.watchOuts.length > 0 && (
                  <>
                    <h4 className={styles.subTitle}>Watch out</h4>
                    <ul className={`${styles.list} ${styles.cons}`}>
                      {pick.watchOuts.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </>
                )}
                <div className={styles.festivalAction}>
                  <button
                    type="button"
                    className={`btn ${pick.festival.id === plan.selectedId ? "btn-primary" : "btn-ghost"} ${styles.festivalChoose}`}
                    aria-pressed={pick.festival.id === plan.selectedId}
                    onClick={() => onSelectFestival(pick.festival.id)}
                  >
                    {pick.festival.id === plan.selectedId ? (
                      <>
                        <span aria-hidden="true">✓</span> Planning this one
                      </>
                    ) : (
                      <>
                        Plan this festival
                        <span className="visually-hidden">: {pick.festival.name}</span>
                      </>
                    )}
                  </button>
                  </div>
              </li>
            ))}
          </ol>
          <p className="visually-hidden" role="status">
            {selectedFestival ? `The plan below is for ${selectedFestival.festival.name}.` : ""}
          </p>
          <p className={styles.disclaimer}>
            Months are when each festival usually happens. Dates, line-ups and prices change every year, so check the
            festival&apos;s official website (click its name) before you book.
          </p>
        </section>

        {/* Travel */}
        <section className={`${styles.panel} ${styles.wide}`} aria-labelledby="travel-title">
          <CardGlow />
          <h2 id="travel-title" className={styles.panelTitle}>
            Getting there
          </h2>
          <p className={styles.panelLead}>
            {plan.travel.filter((option) => option.realistic).length > 1
              ? "Your options side by side, per person for a return trip. Pick how you'll travel and the budget, timeline and packing list follow."
              : "Return trip, per person."}
          </p>
          <ul className={styles.travelGrid}>
            {plan.travel.map((option) => (
              <li
                key={option.mode}
                className={`${styles.travelCard} ${option.recommended ? styles.travelPick : ""} ${!option.realistic ? styles.travelOff : ""}`}
              >
                <CardGlow />
                <div className={styles.travelHead}>
                  <h3 className={styles.travelName}>{option.label}</h3>
                  {option.cheapest && !option.added && (
                    <span className={`${styles.status} ${styles.comfortable}`}>Cheapest</span>
                  )}
                  {option.added && <span className={`${styles.status} ${styles.tight}`}>Added: only way there</span>}
                  {!option.realistic && <span className={`${styles.status} ${styles.over}`}>Not possible</span>}
                </div>
                <dl className={styles.travelStats}>
                  <div>
                    <dt>Cost</dt>
                    <dd>{option.realistic ? `about €${option.cost}` : "–"}</dd>
                  </div>
                  <div>
                    <dt>Time</dt>
                    <dd>{option.time}</dd>
                  </div>
                </dl>
                {option.pros.length > 0 && (
                  <>
                    <h4 className={styles.subTitle}>Good</h4>
                    <ul className={`${styles.list} ${styles.pros}`}>
                      {option.pros.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </>
                )}
                <h4 className={styles.subTitle}>Watch out</h4>
                <ul className={`${styles.list} ${styles.cons}`}>
                  {option.cons.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                {option.tips.length > 0 && (
                  <>
                    <h4 className={styles.subTitle}>Tips</h4>
                    <ul className={styles.list}>
                      {option.tips.map((tip) => (
                        <li key={tip}>{tip}</li>
                      ))}
                    </ul>
                  </>
                )}
                {option.realistic && plan.travel.filter((t) => t.realistic).length > 1 && (
                  <div className={styles.festivalAction}>
                    <button
                      type="button"
                      className={`btn ${option.recommended ? "btn-primary" : "btn-ghost"} ${styles.festivalChoose}`}
                      aria-pressed={option.recommended}
                      onClick={() => onSelectTravel(option.mode)}
                    >
                      {option.recommended ? (
                        <>
                          <span aria-hidden="true">✓</span> {plan.travelChosen ? "Travelling this way" : "In the budget"}
                        </>
                      ) : (
                        <>
                          Travel this way
                          <span className="visually-hidden">: {option.label}</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
          <p className="visually-hidden" role="status">
            {plan.travelChosen ? `The budget now uses ${chosenTravel?.label.toLowerCase()}.` : ""}
          </p>
        </section>

        {/* Budget */}
        <section className={`${styles.panel} ${styles.wide}`} aria-labelledby="budget-title">
          <CardGlow />
          <div className={styles.panelHead}>
            <h2 id="budget-title" className={styles.panelTitle}>
              Budget per person
            </h2>
            <span className={`${styles.status} ${styles[budget.status]}`}>{STATUS_LABEL[budget.status]}</span>
          </div>

          <table className={styles.table}>
            <caption className="visually-hidden">Estimated costs per person in euros</caption>
            <thead className="visually-hidden">
              <tr>
                <th scope="col">Item</th>
                <th scope="col">Estimate</th>
              </tr>
            </thead>
            <tbody>
              {budget.lines.map((line) => (
                <tr key={line.label}>
                  <th scope="row">
                    {line.label}
                    {line.note && <span className={styles.lineNote}>{line.note}</span>}
                  </th>
                  <td>€{line.amount}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row">Estimated total</th>
                <td>
                  €{budget.total}
                  {budget.limit !== null && <span className={styles.limit}> of €{budget.limit}</span>}
                </td>
              </tr>
            </tfoot>
          </table>

          {budget.limit !== null && (
            <div className={styles.meter} aria-hidden="true">
              <div
                className={`${styles.meterFill} ${styles[`${budget.status}Fill`]}`}
                style={{ width: `${Math.min(100, (budget.total / budget.limit) * 100)}%` }}
              />
            </div>
          )}

          <p className={styles.message}>{budget.message}</p>

          {budget.savings.length > 0 && (
            <>
              <h3 className={styles.subTitle}>Ways to save</h3>
              <ul className={styles.list}>
                {budget.savings.map((tip) => (
                  <li key={tip}>{tip}</li>
                ))}
              </ul>
            </>
          )}
          <p className={styles.disclaimer}>Rough estimates. Real prices depend on the festival and when you book.</p>
        </section>

        {/* Timeline */}
        <section className={styles.panel} aria-labelledby="timeline-title">
          <CardGlow />
          <h2 id="timeline-title" className={styles.panelTitle}>
            Timeline
          </h2>
          <ol className={styles.timeline}>
            {plan.timeline.map((step) => (
              <li key={step.when} className={styles.timelineItem}>
                <span className={styles.when}>{step.when}</span>
                <span>{step.what}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Crew */}
        <section className={styles.panel} aria-labelledby="crew-title">
          <CardGlow />
          <h2 id="crew-title" className={styles.panelTitle}>
            Crew tips
          </h2>
          <ul className={styles.list}>
            {plan.crewTips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
          <GuideLink guide={pitAndSafety} newTab>
            How to look after each other in the pit
          </GuideLink>
        </section>
        {/* Packing */}
        <section className={`${styles.panel} ${styles.wide}`} aria-labelledby="packing-title">
          <CardGlow />
          <h2 id="packing-title" className={styles.panelTitle}>
            Packing checklist
          </h2>
          <p className={styles.panelLead}>
            Tick things off as you pack. Ticks on this page aren&apos;t saved: download the PDF to tick them off there
            and keep them.
          </p>
          <div className={styles.packingGrid}>
            {plan.packing.map((group) => (
              <fieldset key={group.group} className={styles.packGroup}>
                <legend className={styles.subTitle}>{group.group}</legend>
                <ul className={styles.checklist}>
                  {group.items.map((item) => (
                    <li key={item}>
                      <label className={styles.checkItem}>
                        <input type="checkbox" className={styles.checkbox} />
                        <span>{item}</span>
                      </label>
                    </li>
                  ))}
                </ul>
              </fieldset>
            ))}
          </div>
          <GuideLink guide={firstFestival} newTab>
            First time? See what to expect
          </GuideLink>
        </section>
      </div>
    </article>
  );
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "an earlier visit";
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "long" });
}
