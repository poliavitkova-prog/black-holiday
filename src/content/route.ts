// The stops on the How it works page. They explain how the planner decides, never what it would
// pick: the answers stay in the quiz. Keep them in step with the rules in lib/quiz.

import type { IconName } from "@/components/Icon";
import { questions } from "@/lib/quiz/questions";
import { firstFestival, pitAndSafety } from "./guides";

interface RouteStop {
  /** Also the link to the stop, as in /how-it-works#budget. */
  id: string;
  /** "logo" is the horns-up hand, for the end of the route. */
  icon: IconName | "logo";
  /** The short name on the map. */
  label: string;
  title: string;
  body: string;
  points: string[];
  link?: { href: string; label: string };
}

export const routeStops: readonly RouteStop[] = [
  {
    id: "questions",
    icon: "question",
    label: "Questions",
    title: "Answer a few questions",
    body: `The route starts with you. ${questions.length} quick questions cover what you listen to, when you're free, what you can spend and how you like to sleep at a festival.`,
    points: [
      "There are no wrong answers, and you don't need an account.",
      "Every later stop uses these answers, and nothing else about you.",
    ],
    link: { href: "/questions", label: "See the questions" },
  },
  {
    id: "festivals",
    icon: "calendar",
    label: "Festivals",
    title: "Find your festivals",
    body: "Your answers are compared with a hand-picked list of metal festivals. Each one gets points for how well it fits, and the best three make your plan.",
    points: [
      "Festivals in your month and travel range come first. Close matches only fill the gaps.",
      "Points come from your genres, what matters most to you, where you sleep, how long you stay and how close it is.",
      "Each pick tells you why it fits and what to watch out for.",
    ],
  },
  {
    id: "budget",
    icon: "wallet",
    label: "Budget",
    title: "Add up the budget",
    body: "Next, the planner estimates what the trip costs per person and compares it with what you want to spend.",
    points: [
      "It counts the ticket, travel, sleeping and food, plus a buffer for merch and surprises.",
      "Your crew size decides how shared costs, like a car or a room, are split.",
      "If money is tight, it suggests ways to save.",
    ],
  },
  {
    id: "travel",
    icon: "route",
    label: "Travel",
    title: "Choose how to get there",
    body: "The planner looks at the ways you'd like to travel and checks which ones work between your home and the festival.",
    points: [
      "Options that can't get you there, like driving across an ocean, are ruled out.",
      "The rest are compared on cost, time, pros and cons.",
      "Your budget uses the cheapest one until you choose another.",
    ],
  },
  {
    id: "packing",
    icon: "checklist",
    label: "Packing",
    title: "Pack your bag",
    body: "The last stop is a checklist. It starts with what everyone needs, then adds what your trip calls for.",
    points: [
      "It depends on where you sleep, how you travel, the season and what matters most to you.",
      "Download the plan as a PDF and tick things off as you pack.",
    ],
    link: { href: firstFestival.href, label: "First time? See what to expect" },
  },
  {
    id: "show",
    icon: "logo",
    label: "The show",
    title: "Enjoy your Black Holiday!",
    body: "You've reached the end of the route, and the start of the good part. Horns up!",
    points: [
      "Share the plan with your crew and book what you need.",
      "Then spend your energy in the pit, not in spreadsheets.",
    ],
    link: { href: pitAndSafety.href, label: "Read up on the pit" },
  },
];
