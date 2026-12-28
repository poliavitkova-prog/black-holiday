import { questions } from "@/lib/quiz/questions";
import { guidesHref } from "./guides";

export interface Cta {
  title: string;
  lead: string;
  /** The main button. It always opens the quiz. */
  button: string;
  /** The quieter button next to it. */
  link: { href: string; label: string };
}

/** The box at the end of How it works. */
export const howItWorksCta: Cta = {
  title: "You know the route. Now walk it.",
  lead: `The first stop is ${questions.length} quick questions. About three minutes later, your plan is ready to download as a PDF.`,
  button: "Start planning",
  link: { href: "/faq", label: "Read the FAQ" },
};

/** The box at the end of the Guides page. */
export const guidesCta: Cta = {
  title: "Enough reading. Time to get loud.",
  lead: "Tell us your music, your dates and your budget, and we'll look for festivals that fit. No sign-up needed.",
  button: "Find my festival",
  link: { href: "/how-it-works", label: "See how it works" },
};

/** The box at the end of each guide. */
export const guideCta: Cta = {
  title: "You're ready for the pit. Is your plan?",
  lead: "Get a budget, a way to travel and a packing list made for your trip, then share it all with your crew.",
  button: "Build my plan",
  link: { href: guidesHref, label: "See all guides" },
};
