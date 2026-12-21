"use client";

import { useState } from "react";
import { planToText, type Plan } from "@/lib/quiz/plan";
import styles from "./PlanResult.module.css";

interface PlanResultProps {
  plan: Plan;
  headingRef: React.RefObject<HTMLHeadingElement | null>;
  onRestart: () => void;
  onEdit: () => void;
}

const STATUS_LABEL: Record<Plan["budget"]["status"], string> = {
  comfortable: "Fits your budget",
  tight: "Tight fit",
  over: "Over budget",
  open: "No limit",
};

export function PlanResult({ plan, headingRef, onRestart, onEdit }: PlanResultProps) {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const { budget } = plan;

  async function copyPlan() {
    try {
      await navigator.clipboard.writeText(planToText(plan));
      setCopyState("copied");
    } catch {
      setCopyState("failed");
    }
    window.setTimeout(() => setCopyState("idle"), 2500);
  }

  return (
    <article className={styles.result} aria-labelledby="plan-title">
      <header className={styles.header}>
        <p className="eyebrow">{"// your plan is ready"}</p>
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

        <div className={styles.toolbar}>
          <button type="button" className="btn btn-primary" onClick={copyPlan}>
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
          </p>
        </div>
      </header>

      <div className={styles.grid}>
        {/* Budget */}
        <section className={`${styles.panel} ${styles.wide}`} aria-labelledby="budget-title">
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

        {/* Travel */}
        <section className={styles.panel} aria-labelledby="travel-title">
          <h2 id="travel-title" className={styles.panelTitle}>
            Getting there: {plan.travel.mode.toLowerCase()}
          </h2>
          <div className={styles.proCon}>
            <div>
              <h3 className={styles.subTitle}>Good</h3>
              <ul className={`${styles.list} ${styles.pros}`}>
                {plan.travel.pros.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={styles.subTitle}>Watch out</h3>
              <ul className={`${styles.list} ${styles.cons}`}>
                {plan.travel.cons.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <h3 className={styles.subTitle}>Tips</h3>
          <ul className={styles.list}>
            {plan.travel.tips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>

        {/* Packing */}
        <section className={`${styles.panel} ${styles.wide}`} aria-labelledby="packing-title">
          <h2 id="packing-title" className={styles.panelTitle}>
            Packing checklist
          </h2>
          <p className={styles.panelLead}>Tick things off as you pack. Ticks aren&apos;t saved.</p>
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
        </section>

        {/* Crew */}
        <section className={`${styles.panel} ${styles.wide}`} aria-labelledby="crew-title">
          <h2 id="crew-title" className={styles.panelTitle}>
            Crew tips
          </h2>
          <ul className={styles.list}>
            {plan.crewTips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
