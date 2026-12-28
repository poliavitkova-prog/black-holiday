// The questions the planner asks. Used by both the quiz and the preview on /questions,
// so there is a single source of truth.

import { countries } from "./countries";

export type QuestionId =
  | "genres"
  | "month"
  | "length"
  | "budget"
  | "home"
  | "origin"
  | "travel"
  | "stay"
  | "crew"
  | "priority";

export interface Option {
  value: string;
  label: string;
  /** Groups options in a dropdown (e.g. countries by continent). */
  group?: string;
}

export interface Question {
  id: QuestionId;
  prompt: string;
  help: string;
  /** "multi" lets people pick more than one option; "select" is a dropdown for long lists. */
  type: "single" | "multi" | "select";
  options: readonly Option[];
}

/** Every answer is stored as a list of option values, even for single-choice questions. */
export type Answers = Partial<Record<QuestionId, string[]>>;

export const questions: readonly Question[] = [
  {
    id: "genres",
    prompt: "Which subgenres get you moving?",
    help: "Pick as many as you like.",
    type: "multi",
    options: [
      { value: "black", label: "Black" },
      { value: "death", label: "Death" },
      { value: "doom", label: "Doom" },
      { value: "thrash", label: "Thrash" },
      { value: "power", label: "Power" },
      { value: "prog", label: "Prog" },
    ],
  },
  {
    id: "month",
    prompt: "When can you get away?",
    help: "We'll also look one month before and after. Open-airs are mostly in summer.",
    type: "single",
    options: [
      { value: "january", label: "January" },
      { value: "february", label: "February" },
      { value: "march", label: "March" },
      { value: "april", label: "April" },
      { value: "may", label: "May" },
      { value: "june", label: "June" },
      { value: "july", label: "July" },
      { value: "august", label: "August" },
      { value: "september", label: "September" },
      { value: "october", label: "October" },
      { value: "november", label: "November" },
      { value: "december", label: "December" },
      { value: "flexible", label: "Flexible" },
    ],
  },
  {
    id: "length",
    prompt: "How long do you want to stay?",
    help: "Counting festival days, not travel days.",
    type: "single",
    options: [
      { value: "day", label: "One day" },
      { value: "weekend", label: "A weekend (2–3 days)" },
      { value: "full", label: "The full fest (4+ days)" },
    ],
  },
  {
    id: "budget",
    prompt: "What's your total budget?",
    help: "Per person, for everything: ticket, travel, stay, food and merch.",
    type: "single",
    options: [
      { value: "under-300", label: "Under €300" },
      { value: "300-700", label: "€300–700" },
      { value: "700-1200", label: "€700–1,200" },
      { value: "unlimited", label: "Sky's the limit" },
    ],
  },
  {
    id: "home",
    prompt: "Where are you starting from?",
    help: "The country you'll travel from.",
    type: "select",
    options: countries.map((country) => ({ value: country.value, label: country.label, group: country.continent })),
  },
  {
    id: "origin",
    prompt: "How far are you willing to travel?",
    help: "We'll estimate travel for the furthest you'd go, so the budget doesn't surprise you.",
    type: "single",
    options: [
      { value: "local", label: "Stay in my country" },
      { value: "neighbour", label: "Up to a neighbouring country" },
      { value: "continent", label: "Anywhere on my continent" },
      { value: "overseas", label: "Even another continent" },
    ],
  },
  {
    id: "travel",
    prompt: "How do you want to get there?",
    help: "Pick every option you're open to. We'll compare them.",
    type: "multi",
    options: [
      { value: "drive", label: "Drive" },
      { value: "train", label: "Train" },
      { value: "fly", label: "Fly" },
      { value: "bus", label: "Bus with the crew" },
    ],
  },
  {
    id: "stay",
    prompt: "Where do you want to sleep?",
    help: "Or not sleep. We won't judge.",
    type: "single",
    options: [
      { value: "tent", label: "Tent" },
      { value: "campervan", label: "Campervan" },
      { value: "glamping", label: "Glamping" },
      { value: "hotel", label: "Hotel nearby" },
    ],
  },
  {
    id: "crew",
    prompt: "Who's coming along?",
    help: "This changes how costs can be split.",
    type: "single",
    options: [
      { value: "solo", label: "Solo" },
      { value: "duo", label: "Duo" },
      { value: "small", label: "Small crew (3–5)" },
      { value: "horde", label: "Whole horde (6+)" },
    ],
  },
  {
    id: "priority",
    prompt: "What matters most to you?",
    help: "The plan leans towards this.",
    type: "single",
    options: [
      { value: "front", label: "Front row for the headliners" },
      { value: "discover", label: "Discovering new bands" },
      { value: "party", label: "Campsite party" },
      { value: "comfort", label: "Comfort and rest" },
    ],
  },
];

export function isAnswered(question: Question, answers: Answers): boolean {
  return (answers[question.id]?.length ?? 0) > 0;
}

export function isComplete(answers: Answers): boolean {
  return questions.every((question) => isAnswered(question, answers));
}

export function labelFor(questionId: QuestionId, value: string): string {
  const question = questions.find((q) => q.id === questionId);
  return question?.options.find((option) => option.value === value)?.label ?? value;
}
