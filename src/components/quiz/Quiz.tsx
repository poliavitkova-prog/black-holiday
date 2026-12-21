"use client";

import { useEffect, useRef, useState } from "react";
import { buildPlan } from "@/lib/quiz/plan";
import { isAnswered, questions, type Answers } from "@/lib/quiz/questions";
import { PlanResult } from "./PlanResult";
import styles from "./Quiz.module.css";

export function Quiz() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [finished, setFinished] = useState(false);
  const [showError, setShowError] = useState(false);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const hasInteracted = useRef(false);

  const question = questions[step];
  const selected = answers[question.id] ?? [];
  const isLast = step === questions.length - 1;
  const progress = ((step + (finished ? 1 : 0)) / questions.length) * 100;

  // Move focus to the new question so keyboard and screen-reader users know where they are.
  useEffect(() => {
    if (!hasInteracted.current) return;
    headingRef.current?.focus();
  }, [step, finished]);

  function toggle(value: string) {
    setShowError(false);
    setAnswers((current) => {
      const existing = current[question.id] ?? [];
      if (question.type === "single") return { ...current, [question.id]: [value] };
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

  function restart() {
    hasInteracted.current = true;
    setAnswers({});
    setStep(0);
    setFinished(false);
    window.scrollTo({ top: 0 });
  }

  function editAnswers() {
    hasInteracted.current = true;
    setFinished(false);
    setStep(0);
    window.scrollTo({ top: 0 });
  }

  if (finished) {
    return (
      <PlanResult
        plan={buildPlan(answers)}
        headingRef={headingRef}
        onRestart={restart}
        onEdit={editAnswers}
      />
    );
  }

  const errorId = `${question.id}-error`;
  const helpId = `${question.id}-help`;

  return (
    <div className={styles.quiz}>
      <div className={styles.progressWrap}>
        <p className={styles.progressText} aria-live="polite">
          <span className={styles.progressLabel}>Question</span> {step + 1}
          <span className={styles.progressTotal}> / {questions.length}</span>
        </p>
        <div className={styles.progressTrack} aria-hidden="true">
          <div className={styles.progressBar} style={{ width: `${Math.max(progress, 4)}%` }} />
        </div>
      </div>

      <form className={styles.card} onSubmit={goNext} noValidate>
        <fieldset
          className={styles.fieldset}
          aria-describedby={showError ? `${helpId} ${errorId}` : helpId}
          aria-invalid={showError || undefined}
        >
          <legend className={styles.legend}>
            <h1 ref={headingRef} tabIndex={-1} className={styles.prompt}>
              {question.prompt}
            </h1>
          </legend>
          <p id={helpId} className={styles.help}>
            {question.help}
          </p>

          <div className={styles.options} key={question.id}>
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

          {showError && (
            <p id={errorId} className={styles.error} role="alert">
              {question.type === "multi" ? "Pick at least one option to continue." : "Pick an option to continue."}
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
