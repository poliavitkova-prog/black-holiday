// Everything about the feedback section that changes: where the form sends messages, and the testimonials shown.

/**
 * The access key from Web3Forms, which emails the messages on. It stands in for the email address
 * and is meant to be public. If it's empty, the form is a demo that sends nothing.
 */
export const accessKey: string = "4f498340-03a9-407d-a873-42dff00a3519";

export const formEndpoint = "https://api.web3forms.com/submit";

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
