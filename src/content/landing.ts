// All copy for the landing page lives here, so wording can change without touching layout code.

export const navLinks = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#questions", label: "Questions" },
  { href: "#features", label: "What you get" },
  { href: "#faq", label: "FAQ" },
] as const;

export const heroStats = [
  { value: "8", label: "quick questions" },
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
    title: "Get your plan",
    body: "Black Holiday turns your answers into a clear plan: dates, budget split, travel and a packing checklist.",
  },
  {
    number: "03",
    title: "Go to the show",
    body: "Share the plan with your crew, book what you need and spend your energy in the pit, not in spreadsheets.",
  },
] as const;

export const questions = [
  {
    id: "genre",
    prompt: "Which subgenres get you moving?",
    options: ["Black", "Death", "Doom", "Thrash", "Power", "Prog"],
  },
  {
    id: "dates",
    prompt: "When can you get away?",
    options: ["June", "July", "August", "Flexible"],
  },
  {
    id: "budget",
    prompt: "What's your total budget?",
    options: ["Under €300", "€300–700", "€700–1,200", "Sky's the limit"],
  },
  {
    id: "stay",
    prompt: "Where do you want to sleep?",
    options: ["Tent", "Campervan", "Glamping", "Hotel nearby"],
  },
  {
    id: "travel",
    prompt: "How do you want to get there?",
    options: ["Drive", "Train", "Fly", "Bus with the crew"],
  },
  {
    id: "crew",
    prompt: "Who's coming along?",
    options: ["Solo", "Duo", "Small crew", "Whole horde"],
  },
] as const;

export const features = [
  {
    icon: "calendar",
    title: "Date-ready timeline",
    body: "A day-by-day outline from travel day to the last encore, so nothing sneaks up on you.",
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
      "No. You can answer the questions and see your plan without signing up or sharing an email address.",
  },
  {
    question: "Does it book tickets or travel for me?",
    answer:
      "No. Black Holiday helps you plan and decide. You book tickets, travel and places to stay yourself, wherever you prefer.",
  },
  {
    question: "Is it only for big festivals?",
    answer:
      "Not at all. The questions work just as well for a small open-air weekend as for a huge multi-stage event.",
  },
] as const;
