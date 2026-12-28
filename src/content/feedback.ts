// Everything about the feedback section that changes: where the form sends messages, and the testimonials shown.

/**
 * The form's ID on Formspree: the last part of the endpoint, https://formspree.io/f/<this part>.
 * It isn't a secret. While it's empty, the form is a demo that sends nothing.
 */
export const formspreeId = "";

export const formspreeEndpoint = formspreeId ? `https://formspree.io/f/${formspreeId}` : null;

export interface Testimonial {
  /** First name or alias, as the visitor wrote it. */
  name: string;
  /** City or country. Leave it out if the visitor did. */
  location?: string;
  message: string;
}

/**
 * Testimonials shown below the form, newest first. Only add messages that arrived with
 * "Type: Testimonial" and "May be shown: Yes". Improvement feedback is never published.
 * While the list is empty, that part is left out.
 *
 * Example: { name: "Name or alias", location: "Country", message: "What they wrote." }
 */
export const testimonials: Testimonial[] = [];
