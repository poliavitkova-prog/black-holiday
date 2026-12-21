// Turns quiz answers into a festival plan using plain, readable rules. No AI involved:
// every number and tip below comes from a fixed table you can read and change.

import { labelFor, type Answers } from "./questions";

export type BudgetStatus = "comfortable" | "tight" | "over" | "open";

export interface BudgetLine {
  label: string;
  amount: number;
  note?: string;
}

export interface Plan {
  title: string;
  blurb: string;
  facts: { label: string; value: string }[];
  budget: {
    lines: BudgetLine[];
    total: number;
    limit: number | null;
    status: BudgetStatus;
    message: string;
    savings: string[];
  };
  timeline: { when: string; what: string }[];
  travel: { mode: string; pros: string[]; cons: string[]; tips: string[] };
  packing: { group: string; items: string[] }[];
  crewTips: string[];
}

/* ---------- Lookup tables (rough per-person estimates in euros) ---------- */

const CREW_SIZE: Record<string, number> = { solo: 1, duo: 2, small: 4, horde: 8 };

const BUDGET_LIMIT: Record<string, number | null> = {
  "under-300": 300,
  "300-700": 700,
  "700-1200": 1200,
  unlimited: null,
};

const LENGTH = {
  day: { festivalDays: 1, nights: 0, ticket: 90, word: "day" },
  weekend: { festivalDays: 3, nights: 3, ticket: 200, word: "weekend" },
  full: { festivalDays: 5, nights: 5, ticket: 280, word: "full festival" },
} as const;

/** Price per night for one unit (a pitch, a tent, a room) and how many people share it. */
const STAY = {
  tent: { label: "Camping", perNight: 6, sharedBy: 1, note: "camping is often included with the ticket" },
  campervan: { label: "Campervan pitch and hire", perNight: 120, sharedBy: 4, note: "split between up to 4 people" },
  glamping: { label: "Glamping tent", perNight: 140, sharedBy: 2, note: "split between up to 2 people" },
  hotel: { label: "Hotel room", perNight: 130, sharedBy: 2, note: "split between up to 2 people" },
} as const;

/** Travel cost per person, or a total that is shared (for driving). */
const TRAVEL = {
  drive: { perPerson: 0, sharedTotal: 180, sharedBy: 5, label: "Fuel, tolls and parking" },
  train: { perPerson: 140, sharedTotal: 0, sharedBy: 1, label: "Train tickets (return)" },
  fly: { perPerson: 270, sharedTotal: 0, sharedBy: 1, label: "Flights with checked bag" },
  bus: { perPerson: 90, sharedTotal: 0, sharedBy: 1, label: "Group bus (return)" },
} as const;

const FOOD_PER_DAY = 40;

const roundTo10 = (value: number) => Math.round(value / 10) * 10;

const first = (answers: Answers, key: keyof Answers, fallback: string) => answers[key]?.[0] ?? fallback;

function joinList(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} & ${items[items.length - 1]}`;
}

/* ---------- The rules ---------- */

export function buildPlan(answers: Answers): Plan {
  const genres = answers.genres?.length ? answers.genres : ["black"];
  const month = first(answers, "month", "flexible") as "june" | "july" | "august" | "flexible";
  const lengthKey = first(answers, "length", "weekend") as keyof typeof LENGTH;
  const budgetKey = first(answers, "budget", "300-700");
  const stayKey = first(answers, "stay", "tent") as keyof typeof STAY;
  const travelKey = first(answers, "travel", "train") as keyof typeof TRAVEL;
  const crewKey = first(answers, "crew", "duo");
  const priority = first(answers, "priority", "front");

  const length = LENGTH[lengthKey];
  const stay = STAY[stayKey];
  const travel = TRAVEL[travelKey];
  const crewSize = CREW_SIZE[crewKey] ?? 1;
  const limit = BUDGET_LIMIT[budgetKey] ?? null;

  // A one-day trip by plane, or to a hotel, still needs a night somewhere.
  const nights = length.nights === 0 && (travelKey === "fly" || stayKey === "hotel") ? 1 : length.nights;

  /* Budget */
  const lines: BudgetLine[] = [];
  lines.push({ label: `Festival ticket (${length.word})`, amount: length.ticket });

  if (travel.sharedTotal > 0) {
    const sharing = Math.min(crewSize, travel.sharedBy);
    lines.push({
      label: travel.label,
      amount: roundTo10(travel.sharedTotal / sharing),
      note: sharing > 1 ? `split between ${sharing} people per car` : undefined,
    });
  } else {
    lines.push({ label: travel.label, amount: travel.perPerson });
  }

  if (nights > 0) {
    const sharing = Math.min(crewSize, stay.sharedBy);
    lines.push({
      label: `${stay.label} (${nights} ${nights === 1 ? "night" : "nights"})`,
      amount: roundTo10((stay.perNight * nights) / sharing),
      note: stay.sharedBy === 1 ? stay.note : sharing > 1 ? stay.note : "no one to split with",
    });
  }

  lines.push({
    label: `Food and drinks (${length.festivalDays} ${length.festivalDays === 1 ? "day" : "days"})`,
    amount: FOOD_PER_DAY * length.festivalDays,
  });

  const subtotal = lines.reduce((sum, line) => sum + line.amount, 0);
  lines.push({ label: "Merch and a safety buffer", amount: Math.max(40, roundTo10(subtotal * 0.1)) });

  const total = lines.reduce((sum, line) => sum + line.amount, 0);

  let status: BudgetStatus = "open";
  let message = "No budget limit, so the plan leans towards comfort. Treat yourself.";
  if (limit !== null) {
    const ratio = total / limit;
    if (ratio <= 0.85) {
      status = "comfortable";
      message = `About €${limit - total} left over. That's room for extra merch or an upgrade.`;
    } else if (ratio <= 1) {
      status = "tight";
      message = "It fits, but only just. Keep the buffer for surprises.";
    } else {
      status = "over";
      message = `About €${total - limit} over your budget. Some swaps below can close the gap.`;
    }
  }

  const savings: string[] = [];
  if (status === "tight" || status === "over") {
    if (travelKey === "fly") savings.push("Take the train or share a car instead of flying.");
    if (travelKey === "drive" && crewSize < 4) savings.push("Fill the car: four people make fuel and parking much cheaper each.");
    if (stayKey === "hotel" || stayKey === "glamping") savings.push("Switch to a tent: camping is often included with the ticket.");
    if (stayKey === "campervan" && crewSize < 4) savings.push("Share the campervan with more people, or bring a tent instead.");
    if (lengthKey === "full") savings.push("Go for a weekend instead of the full festival.");
    savings.push("Look for early-bird tickets: they're often a lot cheaper.");
    savings.push("Bring breakfast and snacks from a supermarket rather than buying everything on site.");
  }

  /* Title and blurb */
  const genreLabels = genres.map((genre) => labelFor("genres", genre).toLowerCase());
  const priorityWord: Record<string, string> = {
    front: "front-row edition",
    discover: "discovery edition",
    party: "campsite party edition",
    comfort: "comfort edition",
  };
  const title = `Your ${joinList(genreLabels)} ${length.word}: ${priorityWord[priority] ?? "your edition"}`;

  const styleTips: string[] = [];
  if (genres.some((g) => g === "black" || g === "doom")) {
    styleTips.push("Look for festivals with dark, atmospheric line-ups and stages that come alive after sunset.");
  }
  if (genres.some((g) => g === "death" || g === "thrash")) {
    styleTips.push("Fast, heavy line-ups mean big pits, so festivals with tight running orders suit you.");
  }
  if (genres.some((g) => g === "power" || g === "prog")) {
    styleTips.push("Big-stage festivals with long sets and strong production will get the most out of your bands.");
  }
  const priorityTip: Record<string, string> = {
    front: "Check the running order early and plan when to queue for the barrier.",
    discover: "Leave gaps in your schedule for smaller stages: that's where new favourites hide.",
    party: "Pick a festival with a lively campsite and pitch near your friends.",
    comfort: "Choose a festival with good facilities and plan breaks between bands.",
  };
  const blurb = [styleTips[0], priorityTip[priority]].filter(Boolean).join(" ");

  const facts = [
    { label: "When", value: labelFor("month", month) },
    { label: "Length", value: labelFor("length", lengthKey) },
    { label: "Sleeping", value: labelFor("stay", stayKey) },
    { label: "Travel", value: labelFor("travel", travelKey) },
    { label: "Crew", value: labelFor("crew", crewKey) },
  ];

  /* Timeline */
  const monthName = month === "flexible" ? "your festival month" : labelFor("month", month);
  const timeline: { when: string; what: string }[] = [];
  timeline.push({
    when: "Now",
    what:
      month === "flexible"
        ? "Shortlist two or three festivals that fit your genres, then pick a date."
        : `Shortlist festivals in ${monthName} and grab early-bird tickets.`,
  });
  if (travelKey === "fly") {
    timeline.push({ when: "As soon as dates are set", what: "Book flights: prices rise as the festival gets closer." });
  }
  if (stayKey === "hotel" || stayKey === "glamping" || stayKey === "campervan") {
    timeline.push({ when: "3 months before", what: `Book your ${labelFor("stay", stayKey).toLowerCase()}: they sell out first.` });
  }
  if (travelKey === "train") {
    timeline.push({ when: "8–10 weeks before", what: "Book train tickets as soon as sales open." });
  }
  if (crewSize > 1) {
    timeline.push({ when: "1 month before", what: "Agree on a shared budget and who pays for what." });
  }
  timeline.push({ when: "1 week before", what: "Check the running order and mark your must-see bands." });
  timeline.push({ when: "2 days before", what: "Pack, charge everything and download your tickets." });
  if (nights > 0 && lengthKey !== "day") {
    timeline.push({ when: "Arrival day", what: stayKey === "tent" ? "Arrive early to get a good camping spot." : "Check in, find the stages and the closest food." });
  }
  timeline.push({
    when: lengthKey === "day" ? "Festival day" : "Festival days",
    what: priority === "front" ? "Queue early for your headliners and stay hydrated." : "Enjoy the bands and take breaks in the shade.",
  });
  timeline.push({ when: "After", what: crewSize > 1 ? "Settle shared costs and share your photos." : "Rest your ears and start planning the next one." });

  /* Travel */
  const travelInfo: Record<string, Omit<Plan["travel"], "mode">> = {
    drive: {
      pros: ["Bring as much gear as you like", "Cheap when the car is full", "Leave when you want"],
      cons: ["Someone has to stay sober to drive", "Parking can be far from the campsite"],
      tips: ["Agree on a driver for the trip home before you arrive.", "Pack the car the night before."],
    },
    train: {
      pros: ["Relaxed and low-stress", "Better for the planet", "Everyone can have a drink"],
      cons: ["Limited luggage", "Last stretch may need a shuttle bus"],
      tips: ["Check whether the festival runs a shuttle from the station.", "Pack light: a backpack and a small trolley are easiest."],
    },
    fly: {
      pros: ["Fastest for long distances", "Opens up festivals in other countries"],
      cons: ["Camping gear adds baggage costs", "Gas canisters aren't allowed on planes"],
      tips: ["Buy gas and bulky camping gear at your destination.", "Check power bank rules: they go in hand luggage."],
    },
    bus: {
      pros: ["The party starts on the way", "Cheap per person", "No one has to drive"],
      cons: ["Fixed departure times", "Needs someone to organise it"],
      tips: ["Collect money for the bus early.", "Bring snacks and a neck pillow."],
    },
  };
  const travelPlan = { mode: labelFor("travel", travelKey), ...travelInfo[travelKey] };

  /* Packing */
  const packing: Plan["packing"] = [
    {
      group: "Essentials",
      items: ["Ticket (on your phone and printed)", "ID and bank card", "Earplugs", "Power bank and cable", "Refillable water bottle"],
    },
  ];

  const stayItems: Record<string, string[]> = {
    tent: ["Tent and pegs", "Sleeping bag and mat", "Head torch", "Gaffer tape", "Camping chair"],
    campervan: ["Pitch booking confirmation", "Cooking gas and a pan", "Camping chairs", "Fairy lights to find your van at night"],
    glamping: ["Sleeping bag liner", "Padlock for your tent", "Slippers for the walk to the showers"],
    hotel: ["Hotel booking confirmation", "Comfy shoes for the walk back", "A small day bag"],
  };
  packing.push({ group: `For your ${labelFor("stay", stayKey).toLowerCase()}`, items: stayItems[stayKey] });

  const weather: string[] = [];
  if (month === "june" || month === "flexible") weather.push("Rain poncho", "Warm hoodie for the evenings");
  if (month === "july" || month === "august" || month === "flexible") weather.push("Sunscreen", "Cap or hat", "Electrolyte tablets");
  if (stayKey === "tent" || stayKey === "campervan") weather.push("Wellies or waterproof boots");
  packing.push({ group: "Weather", items: weather });

  const extras: Record<string, string[]> = {
    front: ["Sturdy boots", "Earplugs with filters", "A small, flat bag for the barrier"],
    discover: ["Running order saved offline", "Notebook or notes app for new bands"],
    party: ["Flag or banner to find your camp", "Card games", "Speaker (with fresh batteries)"],
    comfort: ["Small cushion or seat pad", "Wet wipes", "Spare socks"],
  };
  packing.push({ group: "For how you festival", items: extras[priority] ?? [] });

  /* Crew */
  const crewTipsBySize: Record<string, string[]> = {
    solo: [
      "Join the festival's community groups to find camp neighbours before you go.",
      "Share your location with someone at home.",
      "Solo means you set the schedule: see every band you want.",
    ],
    duo: [
      "Pick a meeting point in case phones die.",
      "Split shared costs (room, fuel) as you go so no one is left out of pocket.",
    ],
    small: [
      "Use one shared note or kitty app for costs.",
      "Pick a meeting point near a landmark, not 'by the main stage'.",
      "Agree which bands you'll see together and which you'll split up for.",
    ],
    horde: [
      "Give people jobs: driver, cook, camp boss, money keeper.",
      "Book a group camping area early so you can pitch together.",
      "Make a group chat just for logistics, separate from the memes.",
    ],
  };

  return {
    title,
    blurb,
    facts,
    budget: { lines, total, limit, status, message, savings },
    timeline,
    travel: travelPlan,
    packing,
    crewTips: crewTipsBySize[crewKey] ?? [],
  };
}

/** A plain-text version of the plan, for copying and sharing with the crew. */
export function planToText(plan: Plan): string {
  const lines: string[] = [];
  lines.push(`BLACK HOLIDAY: ${plan.title}`, "", plan.blurb, "");
  lines.push(plan.facts.map((fact) => `${fact.label}: ${fact.value}`).join(" | "), "");

  lines.push("BUDGET (per person, rough estimate)");
  for (const line of plan.budget.lines) lines.push(`- ${line.label}: €${line.amount}`);
  lines.push(`Total: about €${plan.budget.total}${plan.budget.limit ? ` of €${plan.budget.limit}` : ""}`);
  lines.push(plan.budget.message, "");

  lines.push("TIMELINE");
  for (const step of plan.timeline) lines.push(`- ${step.when}: ${step.what}`);
  lines.push("");

  lines.push(`TRAVEL: ${plan.travel.mode}`);
  for (const tip of plan.travel.tips) lines.push(`- ${tip}`);
  lines.push("");

  lines.push("PACKING");
  for (const group of plan.packing) lines.push(`${group.group}: ${group.items.join(", ")}`);
  lines.push("");

  lines.push("CREW");
  for (const tip of plan.crewTips) lines.push(`- ${tip}`);

  return lines.join("\n");
}
