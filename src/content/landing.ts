// The menu and the copy for the home and FAQ pages live here, so wording can change without touching layout code.

import { questions } from "@/lib/quiz/questions";
import { guidesHref } from "./guides";

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/questions", label: "The questions" },
  { href: guidesHref, label: "Guides" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About" },
] as const;

export const heroStats = [
  { value: String(questions.length), label: "quick questions" },
  { value: "~3 min", label: "to finish" },
  { value: "0", label: "sign-ups needed" },
] as const;

export const features = [
  {
    icon: "calendar",
    title: "Festival picks",
    body: "Your top three festival matches for your genres, month and travel range, with a timeline built around the best one.",
    link: { href: "/how-it-works#festivals", label: "See how it works" },
  },
  {
    icon: "wallet",
    title: "Budget breakdown",
    body: "Your budget split into tickets, travel, food and merch, with a buffer for that extra shirt.",
    link: { href: "/how-it-works#budget", label: "See how it works" },
  },
  {
    icon: "route",
    title: "Travel options",
    body: "Pros and cons for driving, trains, flights or a crew bus, matched to how you answered.",
    link: { href: "/how-it-works#travel", label: "See how it works" },
  },
  {
    icon: "checklist",
    title: "Packing checklist",
    body: "Earplugs, rain poncho, power bank: a list tuned to where you sleep, how you travel and the season. Tick it off in the PDF.",
    link: { href: "/how-it-works#packing", label: "See how it works" },
  },
  {
    icon: "users",
    title: "Crew-friendly",
    body: "Plans that work for a solo trip or a whole horde, with costs you can split fairly.",
    link: { href: "/how-it-works#budget", label: "See how it works" },
  },
  {
    icon: "shield",
    title: "Simple and private",
    body: "No account, no tracking, no AI. Your plan stays in your browser, and you can download it as a PDF to keep.",
    link: { href: "/privacy", label: "Read about privacy" },
  },
] as const;

export const faqs = [
  {
    question: "Does Black Holiday use AI?",
    answer:
      "Not yet, and on purpose. The planner uses simple, transparent rules based on your answers, so you always know why it suggests something.",
  },
  {
    question: "Do I need an account?",
    answer:
      "No. You can answer the questions and see your plan without signing up or sharing an email address.",
  },
  {
    question: "How do I keep my plan without an account?",
    answer:
      "Download it as a PDF: festival names link to their official websites, and you can tick off the packing list right in the file. Your last plan is also remembered in this browser: each visit starts a fresh plan, and you can open the last one again unless you clear your browser data or press Start over.",
  },
  {
    question: "Does it book tickets or travel for me?",
    answer:
      "No. Black Holiday helps you plan and decide. You book tickets, travel and places to stay yourself, wherever you prefer.",
  },
  {
    question: "Which festivals can it recommend?",
    answer:
      "A hand-picked list of well-known metal festivals, mostly in Europe but also in the Americas and Asia, from huge open-airs to small indoor fests. Dates change every year, so always check the festival's official website before booking.",
  },
  {
    question: "Is it only for big festivals?",
    answer:
      "Not at all. The list mixes small, specialist festivals with huge multi-stage events, and the questions help find the right size for you.",
  },
] as const;
