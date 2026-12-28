// The testimonials shown below the message form. They are edited in Pages CMS (see .pages.yml),
// which saves them in testimonials.json.

import saved from "./testimonials.json";

export interface Testimonial {
  /** First name or alias, as the visitor wrote it. */
  name: string;
  location?: string;
  message: string;
}

/** What the file may hold. Pages CMS can leave out or empty any field. */
type Saved = { [Key in "name" | "location" | "message"]?: string | null } & { allowed?: boolean | null };

/** Only complete testimonials that the visitor allowed. While there are none, the section is left out. */
export const testimonials: Testimonial[] = (saved as Saved[]).flatMap(({ name, location, message, allowed }) =>
  allowed === true && name?.trim() && message?.trim()
    ? [{ name: name.trim(), location: location?.trim() || undefined, message: message.trim() }]
    : [],
);
