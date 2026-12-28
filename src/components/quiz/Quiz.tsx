"use client";

import { useEffect, useRef, useState } from "react";
import { buildPlan } from "@/lib/quiz/plan";
import { isAnswered, questions, type Answers, type Option } from "@/lib/quiz/questions";
import { clearPlan, loadPlan, savePlan, type SavedPlan } from "@/lib/quiz/storage";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PlanResult } from "./PlanResult";
import { CardGlow } from "@/components/CardGlow";
import { GuideLink } from "@/components/GuideLink";
import { subgenres } from "@/content/guides";
import styles from "./Quiz.module.css";

export function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [finished, setFinished] = useState(false);
  const [showError, setShowError] = useState(false);
  const [festivalId, setFestivalId] = useState<string | null>(null);
  const [travelMode, setTravelMode] = useState<string | null>(null);
  /** Set when the plan on screen was restored from this browser, to say so. */
  const [restoredAt, setRestoredAt] = useState<string | null>(null);
  /** The last plan saved in this browser, offered on the first question instead of opening by itself. */
  const [savedPlan, setSavedPlan] = useState<SavedPlan | null>(null);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasInteracted = useRef(false);

  const question = questions[step];
  const selected = answers[question.id] ?? [];
  const isLast = step === questions.length - 1;
  const progress = ((step + (finished ? 1 : 0)) / questions.length) * 100;

  // Every visit starts at question 1. If a plan is saved in this browser, offer to open it.
  useEffect(() => {
    // Reading localStorage can only happen after the first render in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSavedPlan(loadPlan());
  }, []);

  // Keep the saved plan up to date with the festival and travel choices.
  useEffect(() => {
    if (finished) savePlan({ answers, festivalId, travelMode });
  }, [finished, answers, festivalId, travelMode]);

  // Move focus to the new question so keyboard and screen-reader users know where they are.
  useEffect(() => {
    if (!hasInteracted.current) return;
    headingRef.current?.focus();
  }, [step, finished]);

  function toggle(value: string) {
    setShowError(false);
    setAnswers((current) => {
      const existing = current[question.id] ?? [];
      if (question.type !== "multi") return { ...current, [question.id]: [value] };
      const next = existing.includes(value) ? existing.filter((v) => v !== value) : [...existing, value];
      return { ...current, [question.id]: next };
    });
  }

  function goNext(event: React.FormEvent) {
    event.preventDefault();
    hasInteracted.current = true;
    if (!isAnswered(question, answers)) {
      setShowError(true);
      return;
    }
    if (isLast) {
      setSavedPlan(null);
      setRestoredAt(null);
      setFinished(true);
      window.scrollTo({ top: 0 });
    } else {
      setStep(step + 1);
    }
  }

  function goBack() {
    hasInteracted.current = true;
    setShowError(false);
    setStep(Math.max(0, step - 1));
  }

  function openSavedPlan() {
    if (!savedPlan) return;
    hasInteracted.current = true;
    setAnswers(savedPlan.answers);
    setFestivalId(savedPlan.festivalId);
    setTravelMode(savedPlan.travelMode);
    setRestoredAt(savedPlan.savedAt);
    setSavedPlan(null);
    setShowError(false);
    setFinished(true);
    window.scrollTo({ top: 0 });
  }

  function restart() {
    hasInteracted.current = true;
    clearPlan();
    setSavedPlan(null);
    setRestoredAt(null);
    setAnswers({});
    setFestivalId(null);
    setTravelMode(null);
    setStep(0);
    setFinished(false);
    window.scrollTo({ top: 0 });
  }

  function editAnswers() {
    hasInteracted.current = true;
    setRestoredAt(null);
    setFestivalId(null);
    setTravelMode(null);
    setFinished(false);
    setStep(0);
    window.scrollTo({ top: 0 });
  }

  if (finished) {
    return (
      <PlanResult
        plan={buildPlan(answers, festivalId, travelMode)}
        onSelectFestival={setFestivalId}
        onSelectTravel={setTravelMode}
        headingRef={headingRef}
        onRestart={restart}
        onEdit={editAnswers}
        restoredAt={restoredAt}
      />
    );
  }

  const errorId = `${question.id}-error`;
  const helpId = `${question.id}-help`;

  return (
    <div className={styles.quiz}>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Questions" }]} />
      <div className={styles.progressWrap}>
        <p className={styles.progressText} aria-live="polite">
          <span className={styles.progressLabel}>Question</span> {step + 1}
          <span className={styles.progressTotal}> / {questions.length}</span>
        </p>
        <div className={styles.progressTrack} aria-hidden="true">
          <div className={styles.progressBar} style={{ width: `${Math.max(progress, 4)}%` }} />
        </div>
      </div>

      {savedPlan && step === 0 && (
        <aside className={styles.savedNote} aria-label="Your last plan">
          <p>
            You have a plan saved in this browser from {formatDate(savedPlan.savedAt)}. Answer the questions for a new
            one, or open the last one.
          </p>
          <button type="button" className="btn btn-ghost" onClick={openSavedPlan}>
            Open my last plan
          </button>
        </aside>
      )}

      <form className={styles.card} onSubmit={goNext} noValidate>
        <CardGlow />
        <fieldset
          className={styles.fieldset}
          aria-describedby={showError ? `${helpId} ${errorId}` : helpId}
          aria-invalid={showError || undefined}
        >
          <legend className={styles.legend}>
            <h1 id={`${question.id}-prompt`} ref={headingRef} tabIndex={-1} className={styles.prompt}>
              {question.prompt}
            </h1>
          </legend>
          <p id={helpId} className={styles.help}>
            {question.help}
          </p>
          {question.id === "genres" && (
            <GuideLink guide={subgenres} newTab>
              Not sure? Compare the subgenres
            </GuideLink>
          )}

          {question.type === "select" ? (
            <div className={styles.selectWrap} key={question.id}>
              <select
                id={`${question.id}-select`}
                className={styles.select}
                value={selected[0] ?? ""}
                onChange={(event) => event.target.value && toggle(event.target.value)}
                aria-labelledby={`${question.id}-prompt`}
                aria-describedby={showError ? `${helpId} ${errorId}` : helpId}
                aria-invalid={showError || undefined}
              >
                <option value="" disabled>
                  Choose a country
                </option>
                {groupOptions(question.options).map(([group, options]) => (
                  <optgroup key={group} label={group}>
                    {options.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <span className={styles.selectArrow} aria-hidden="true" />
            </div>
          ) : (
            <div
              className={`${styles.options} ${question.options.length > 6 ? styles.optionsMany : ""}`}
              key={question.id}
            >
              {question.options.map((option) => {
                const checked = selected.includes(option.value);
                return (
                  <label key={option.value} className={`${styles.option} ${checked ? styles.optionChecked : ""}`}>
                    <input
                      type={question.type === "multi" ? "checkbox" : "radio"}
                      name={question.id}
                      value={option.value}
                      checked={checked}
                      onChange={() => toggle(option.value)}
                      className="visually-hidden"
                    />
                    <span
                      className={`${styles.marker} ${question.type === "multi" ? styles.markerBox : styles.markerRound}`}
                      aria-hidden="true"
                    />
                    <span className={styles.optionLabel}>{option.label}</span>
                  </label>
                );
              })}
            </div>
          )}

          {showError && (
            <p id={errorId} className={styles.error} role="alert">
              {question.type === "multi"
                ? "Pick at least one option to continue."
                : question.type === "select"
                  ? "Choose a country to continue."
                  : "Pick an option to continue."}
            </p>
          )}
        </fieldset>

        <div className={styles.actions}>
          <button type="button" className="btn btn-ghost" onClick={goBack} disabled={step === 0}>
            <span aria-hidden="true">←</span> Back
          </button>
          <button type="submit" className="btn btn-primary">
            {isLast ? "Show my plan" : "Next"} <span className="btn-arrow" aria-hidden="true">→</span>
          </button>
        </div>
      </form>
    </div>
  );
}

/** A short, readable date like "25 December", the same as on the plan. */
function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "an earlier visit";
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "long" });
}

/** Splits options into [group, options] pairs, keeping their order. */
function groupOptions(options: readonly Option[]): [string, Option[]][] {
  const groups = new Map<string, Option[]>();
  for (const option of options) {
    const group = option.group ?? "Other";
    groups.set(group, [...(groups.get(group) ?? []), option]);
  }
  return [...groups.entries()];
}
