"use client";

import Link from "next/link";
import { useCallback, useRef, useState } from "react";
import { accessKey, formEndpoint } from "@/content/feedback";
import { CardGlow } from "./CardGlow";
import { LocationInput } from "./LocationInput";
import { Toast, type ToastMessage } from "./Toast";
import styles from "./FeedbackForm.module.css";

/** What the visitor wants to send. Only testimonials can ever be shown on the site. */
type Kind = "improvement" | "testimonial";

const kinds: Record<Kind, { label: string; question: string }> = {
  improvement: { label: "Improvement feedback", question: "What should we improve?" },
  testimonial: { label: "Testimonial", question: "What would you like to say about Black Holiday?" },
};

const messages = {
  sending: { kind: "info", title: "Sending your message…" },
  sentImprovement: {
    kind: "success",
    title: "Thank you!",
    body: "Your feedback is on its way. It's only for me and won't be published.",
    autoClose: true,
  },
  sentTestimonial: {
    kind: "success",
    title: "Thank you!",
    body: "Your testimonial is on its way. It only goes on the site if you allowed it and I've read it.",
    autoClose: true,
  },
  demo: {
    kind: "info",
    title: "That was a demo.",
    body: "Your message wasn't sent or saved, because this form isn't connected yet.",
    autoClose: true,
  },
  blank: { kind: "error", title: "Something's missing.", body: "Please fill in your first name or alias, and your message." },
  failed: {
    kind: "error",
    title: "Your message wasn't sent.",
    body: "Your text is still here, so please try again in a moment.",
  },
} satisfies Record<string, Omit<ToastMessage, "id">>;

/**
 * Sends messages to Web3Forms, which emails them on. Nothing is published automatically, and
 * improvement feedback is never published.
 * Without an access key it's a demo: it can be filled in, but sends nothing and says so.
 */
export function FeedbackForm() {
  const [kind, setKind] = useState<Kind | "">("");
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const kindRef = useRef<HTMLSelectElement>(null);

  function show(name: keyof typeof messages) {
    setToast((current) => ({ ...messages[name], id: (current?.id ?? 0) + 1 }));
  }

  const closeToast = useCallback(() => {
    // The close button disappears with the toast, so don't leave keyboard users without a place on the page.
    if (document.activeElement?.closest("[role=status]")) kindRef.current?.focus({ preventScroll: true });
    setToast(null);
  }, []);

  async function send(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const isBlank = (field: string) => !String(data.get(field) ?? "").trim();
    // The browser checks for empty fields, but accepts ones with only spaces.
    if (isBlank("Name or alias") || isBlank("Message")) {
      show("blank");
      return;
    }
    if (!accessKey) {
      show("demo");
      return;
    }
    // Only a testimonial with the box ticked may be shown. Say "No" otherwise, so the email is never unclear.
    if (kind !== "testimonial" || !data.has("May be shown")) data.set("May be shown", "No");

    setSending(true);
    show("sending");
    try {
      const response = await fetch(formEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(Object.fromEntries(data)),
      });
      const result: { success?: boolean } = await response.json();
      if (response.ok && result.success) {
        form.reset();
        // The form closes again, so move focus to the part that stays.
        kindRef.current?.focus({ preventScroll: true });
        setKind("");
        show(kind === "testimonial" ? "sentTestimonial" : "sentImprovement");
      } else {
        show("failed");
      }
    } catch {
      show("failed");
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      {/* The action and method are only used if someone sends the form before JavaScript has loaded. */}
      {/* autoComplete="off" asks the browser not to remember what people type here. */}
      <form
        className={styles.card}
        action={accessKey ? formEndpoint : undefined}
        method="post"
        autoComplete="off"
        onSubmit={send}
      >
        <CardGlow />
        {!accessKey && (
          <p className={styles.notice}>This form is a demo for now. You can try it, but nothing is sent or saved.</p>
        )}

        <input type="hidden" name="access_key" value={accessKey} />
        <input type="hidden" name="subject" value={`New Black Holiday message: ${kind ? kinds[kind].label : "feedback"}`} />
        {/* A trap for spam bots: people never see it, and Web3Forms drops messages that tick it. */}
        <input type="checkbox" name="botcheck" className={styles.trap} tabIndex={-1} autoComplete="off" aria-hidden="true" />

        <div>
          <label htmlFor="feedback-kind" className={styles.label}>
            What would you like to send?
          </label>
          <div className={styles.selectWrap}>
            <select
              ref={kindRef}
              id="feedback-kind"
              name="Type"
              required
              value={kind && kinds[kind].label}
              onChange={(event) => {
                const label = event.target.value;
                setKind(label === kinds.testimonial.label ? "testimonial" : label ? "improvement" : "");
              }}
              aria-describedby="feedback-kind-hint"
              className={`${styles.input} ${styles.select}`}
            >
              <option value="">Choose one</option>
              {Object.values(kinds).map(({ label }) => (
                <option key={label}>{label}</option>
              ))}
            </select>
            <span className={styles.selectArrow} aria-hidden="true" />
          </div>
          <p id="feedback-kind-hint" className={styles.hint}>
            {kind === "improvement"
              ? "Only I read this. It's never published."
              : kind === "testimonial"
                ? "I may show this on the site, but only if you allow it below."
                : "Improvement feedback stays private. A testimonial can be shown on the site if you allow it."}
          </p>
        </div>

        {/* Opens once a type is chosen. Hidden rather than removed, so typed text isn't lost. */}
        <div className={styles.fields} hidden={!kind}>
          <div className={styles.row}>
            <div>
              <label htmlFor="feedback-name" className={styles.label}>
                First name or alias
              </label>
              <input
                id="feedback-name"
                name="Name or alias"
                type="text"
                autoComplete="off"
                maxLength={40}
                required
                className={styles.input}
              />
            </div>
            <div>
              <label htmlFor="feedback-location" className={styles.label}>
                Location <span className={styles.optional}>(optional)</span>
              </label>
              <LocationInput
                id="feedback-location"
                name="Location"
                aria-describedby="feedback-location-hint"
                className={styles.input}
              />
              <p id="feedback-location-hint" className={styles.hint}>
                City or country only, not your address. Pick a suggestion or type your own.
              </p>
            </div>
          </div>

          <div>
            <label htmlFor="feedback-message" className={styles.label}>
              {kind ? kinds[kind].question : "Your message"}
            </label>
            <textarea
              id="feedback-message"
              name="Message"
              autoComplete="off"
              rows={6}
              maxLength={1000}
              required
              aria-describedby="feedback-message-hint"
              className={styles.input}
            />
            <p id="feedback-message-hint" className={`${styles.hint} ${styles.hintBelow}`}>
              Please keep personal details out of your message, such as full names, addresses, phone numbers or health
              information, whether they&apos;re yours or someone else&apos;s.
            </p>
          </div>

          {kind === "testimonial" && (
            <label className={styles.consent}>
              <input type="checkbox" name="May be shown" value="Yes" className={styles.checkbox} />
              <span>You may show my name or alias, location and testimonial on this site.</span>
            </label>
          )}

          {accessKey && (
            <p className={styles.hint}>
              Your message is sent through Web3Forms. Read more on the{" "}
              <Link href="/privacy" className={styles.link}>
                privacy page
              </Link>
              .
            </p>
          )}

          {/* aria-disabled rather than disabled, so the button keeps keyboard focus while sending. */}
          <button type="submit" className={`btn btn-primary ${styles.button}`} aria-disabled={sending}>
            {sending ? "Sending…" : accessKey ? "Send message" : "Try the demo"}
          </button>
        </div>
      </form>
      <Toast message={toast} onClose={closeToast} />
    </>
  );
}
