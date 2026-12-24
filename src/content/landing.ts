// All copy for the landing page lives here, so wording can change without touching layout code.

import { questions } from "@/lib/quiz/questions";

export const navLinks = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#questions", label: "Questions" },
  { href: "/#features", label: "What you get" },
  { href: "/#faq", label: "FAQ" },
] as const;

export const heroStats = [
  { value: String(questions.length), label: "quick questions" },
  { value: "~3 min", label: "to finish" },
  { value: "0", label: "sign-ups needed" },
] as const;

export const steps = [
  {
    number: "01",
    title: "Answer a few questions",
    body: "Tell us what you listen to, when you're free, what you can spend and how you like to sleep at a festival.",
  },
  {
    number: "02",
    title: "Get your festival and plan",
    body: "Black Holiday picks the festivals that fit you best, then plans the trip: timeline, budget, travel and a packing checklist.",
  },
  {
    number: "03",
    title: "Go to the show",
    body: "Share the plan with your crew, book what you need and spend your energy in the pit, not in spreadsheets.",
  },
] as const;

export const features = [
  {
    icon: "calendar",
    title: "Festival picks",
    body: "Your top three festival matches for your genres, month and travel range, with a timeline built around the best one.",
  },
  {
    icon: "wallet",
    title: "Budget breakdown",
    body: "Your budget split into tickets, travel, food and merch, with a buffer for that extra shirt.",
  },
  {
    icon: "route",
    title: "Travel options",
    body: "Pros and cons for driving, trains, flights or a crew bus, matched to how you answered.",
  },
  {
    icon: "checklist",
    title: "Packing checklist",
    body: "Earplugs, rain poncho, power bank: a list tuned to where you sleep and how long you stay.",
  },
  {
    icon: "users",
    title: "Crew-friendly",
    body: "Plans that work for a solo trip or a whole horde, with costs you can split fairly.",
  },
  {
    icon: "shield",
    title: "Simple and private",
    body: "No account, no tracking, no AI. Just straightforward rules and your own answers.",
  },
] as const;

export type FeatureIcon = (typeof features)[number]["icon"];

export const faqs = [
  {
    question: "Does Black Holiday use AI?",
    answer:
      "Not yet, and on purpose. The planner uses simple, transparent rules based on your answers, so you always know why it suggests something.",
  },
  {
    question: "Do I need an account?",
    answer:
      "No. You can answer the questions and see your plan without signing up or sharing an email address. Your last plan is remembered in your browser, and you can download it as a PDF with clickable links and a tickable packing list.",
  },
  {
    question: "Does it book tickets or travel for me?",
    answer:
      "No. Black Holiday helps you plan and decide. You book tickets, travel and places to stay yourself, wherever you prefer.",
  },
  {
    question: "Which festivals can it recommend?",
    answer:
      "A hand-picked list of well-known metal festivals, mostly in Europe, from huge open-airs to small indoor fests. Dates change every year, so always check the festival's official website before booking.",
  },
  {
    question: "Is it only for big festivals?",
    answer:
      "Not at all. The list mixes small, specialist festivals with huge multi-stage events, and the questions help find the right size for you.",
  },
] as const;
