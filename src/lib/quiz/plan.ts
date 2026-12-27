// Turns quiz answers into a festival plan using plain, readable rules. No AI involved:
// every number and tip below comes from a fixed table you can read and change.

import { findCountry, needsFlight } from "./countries";
import { closestMonth, recommendFestivals, type FestivalMatch } from "./match";
import { labelFor, type Answers } from "./questions";

export type BudgetStatus = "comfortable" | "tight" | "over" | "open";

export interface BudgetLine {
  label: string;
  amount: number;
  note?: string;
}

export interface TravelOption {
  mode: string;
  label: string;
  /** Rough cost per person, return trip. */
  cost: number;
  time: string;
  /** False when the mode can't really get you there (e.g. driving from another continent). */
  realistic: boolean;
  /** The option used for the budget estimate: your choice, or the cheapest if you haven't chosen. */
  recommended: boolean;
  /** The cheapest option that works. */
  cheapest: boolean;
  /** Not picked by the user, but added because nothing they picked works. */
  added: boolean;
  pros: string[];
  cons: string[];
  tips: string[];
}

export interface Plan {
  title: string;
  blurb: string;
  facts: { label: string; value: string }[];
  festivals: FestivalMatch;
  /** The festival the rest of the plan is built around. */
  selectedId: string | null;
  /** True when the person picked a travel option themselves. */
  travelChosen: boolean;
  warnings: string[];
  budget: {
    lines: BudgetLine[];
    total: number;
    limit: number | null;
    status: BudgetStatus;
    message: string;
    savings: string[];
  };
  timeline: { when: string; what: string }[];
  travel: TravelOption[];
  packing: { group: string; items: string[] }[];
  crewTips: string[];
}

/* ---------- Lookup tables (rough per-person estimates in euros) ---------- */

type Month =
  | "january" | "february" | "march" | "april" | "may" | "june"
  | "july" | "august" | "september" | "october" | "november" | "december"
  | "flexible";
type Season = "winter" | "spring" | "summer" | "autumn" | "any";
type Origin = "local" | "neighbour" | "continent" | "overseas";
type TravelMode = "drive" | "train" | "fly" | "bus";

const SEASON: Record<Month, Season> = {
  december: "winter", january: "winter", february: "winter",
  march: "spring", april: "spring", may: "spring",
  june: "summer", july: "summer", august: "summer",
  september: "autumn", october: "autumn", november: "autumn",
  flexible: "any",
};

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

/**
 * Base travel cost for a trip to a neighbouring country. Driving is a total for the car,
 * shared by up to 5 people; the rest are per person.
 */
const TRAVEL_BASE: Record<TravelMode, { cost: number; sharedBy: number; label: string }> = {
  drive: { cost: 180, sharedBy: 5, label: "Fuel, tolls and parking" },
  train: { cost: 140, sharedBy: 1, label: "Train tickets (return)" },
  fly: { cost: 270, sharedBy: 1, label: "Flights with checked bag (return)" },
  bus: { cost: 90, sharedBy: 1, label: "Group bus (return)" },
};

/** How much further (and pricier) than a neighbouring-country trip. */
const DISTANCE_FACTOR: Record<Origin, number> = {
  local: 0.5,
  neighbour: 1,
  continent: 1.6,
  overseas: 3,
};

const TRAVEL_TIME: Record<TravelMode, Record<Origin, string>> = {
  drive: { local: "2–5 hours", neighbour: "5–9 hours", continent: "10–20 hours", overseas: "Not possible" },
  train: { local: "2–5 hours", neighbour: "5–10 hours", continent: "10–24 hours", overseas: "Not possible" },
  fly: {
    local: "About 1 hour, plus airport time",
    neighbour: "1–2 hours, plus airport time",
    continent: "2–4 hours, plus airport time",
    overseas: "8–14 hours, plus airport time",
  },
  bus: { local: "3–6 hours", neighbour: "6–11 hours", continent: "12–24 hours", overseas: "Not possible" },
};

const TRAVEL_INFO: Record<TravelMode, { pros: string[]; cons: string[]; tips: string[] }> = {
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
    tips: ["Buy gas and bulky camping gear at your destination.", "Power banks go in hand luggage, not checked bags."],
  },
  bus: {
    pros: ["The party starts on the way", "Cheap per person", "No one has to drive"],
    cons: ["Fixed departure times", "Needs someone to organise it"],
    tips: ["Collect money for the bus early.", "Bring snacks and a neck pillow."],
  },
};

const FOOD_PER_DAY = 40;

const roundTo10 = (value: number) => Math.round(value / 10) * 10;

const first = (answers: Answers, key: keyof Answers, fallback: string) => answers[key]?.[0] ?? fallback;

function joinList(items: string[], last = "&"): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} ${last} ${items[items.length - 1]}`;
}

function travelOption(
  mode: TravelMode,
  origin: Origin,
  crewSize: number,
  added: boolean,
  flyOnly: boolean,
): TravelOption {
  const base = TRAVEL_BASE[mode];
  const sharing = Math.min(crewSize, base.sharedBy);
  const realistic = mode === "fly" || (origin !== "overseas" && !flyOnly);
  const info = TRAVEL_INFO[mode];

  const cons = realistic
    ? [...info.cons]
    : [
        origin === "overseas"
          ? "Can't get you to another continent: only useful for the last stretch after you land"
          : "There's sea in the way: only useful for the last stretch after you land",
      ];
  if (mode === "fly" && origin === "local") cons.unshift("Over short distances, flying rarely saves time once you count the airport");
  if ((mode === "drive" || mode === "bus") && origin === "continent") cons.unshift("A long trip: plan a stop overnight or share the driving");

  return {
    mode,
    label: labelFor("travel", mode),
    cost: roundTo10((base.cost * DISTANCE_FACTOR[origin]) / sharing),
    time: TRAVEL_TIME[mode][origin],
    realistic,
    recommended: false,
    cheapest: false,
    added,
    pros: realistic ? info.pros : [],
    cons,
    tips: realistic ? info.tips : [],
  };
}

/* ---------- The rules ---------- */

/**
 * Builds the plan. By default it's built around the top festival pick; pass `festivalId`
 * to build it around one of the other picks instead, and `travelMode` to budget with a
 * travel option of your choice instead of the cheapest one.
 */
export function buildPlan(answers: Answers, festivalId?: string | null, travelMode?: string | null): Plan {
  const genres = answers.genres?.length ? answers.genres : ["black"];
  const month = first(answers, "month", "flexible") as Month;
  const lengthKey = first(answers, "length", "weekend") as keyof typeof LENGTH;
  const budgetKey = first(answers, "budget", "300-700");
  const home = findCountry(first(answers, "home", ""));
  const radius = first(answers, "origin", "neighbour") as Origin;
  const modes = (answers.travel?.length ? answers.travel : ["train"]) as TravelMode[];
  const stayKey = first(answers, "stay", "tent") as keyof typeof STAY;
  const crewKey = first(answers, "crew", "duo");
  const priority = first(answers, "priority", "front");

  const length = LENGTH[lengthKey];
  const stay = STAY[stayKey];
  const crewSize = CREW_SIZE[crewKey] ?? 1;
  const limit = BUDGET_LIMIT[budgetKey] ?? null;
  const warnings: string[] = [];

  /* Festivals: the top pick drives distance, season and the rest of the plan. */
  const match = recommendFestivals(answers);
  const top = match.picks.find((pick) => pick.festival.id === festivalId) ?? match.picks[0];
  const isTopPick = top === match.picks[0];
  const festival = top?.festival;
  // Travel is priced for the top pick when we know where you live, otherwise for the furthest you'd go.
  const origin: Origin = top?.distance ?? radius;
  // The festival can be a month before or after the one you picked, so plan for its own month.
  const tripMonth = (festival ? closestMonth(festival, month) : month) as Month;
  const season = SEASON[tripMonth] ?? "any";

  /* Travel: compare every mode they picked and use the cheapest one that works. */
  const flyOnly = Boolean(home && festival && needsFlight(home.value, festival.country));
  const travel = modes.map((mode) => travelOption(mode, origin, crewSize, false, flyOnly));
  if (!travel.some((option) => option.realistic)) {
    travel.push(travelOption("fly", origin, crewSize, true, flyOnly));
    warnings.push(
      origin === "overseas"
        ? "Going to another continent means flying. We've added flights to your plan and budget."
        : `Getting to ${festival?.name ?? "the festival"} from ${home?.label ?? "home"} means flying. We've added flights to your plan and budget.`,
    );
  }
  const workable = travel.filter((option) => option.realistic);
  const cheapest = workable.reduce((best, option) => (option.cost < best.cost ? option : best));
  cheapest.cheapest = true;
  // Use the option you picked, if it can get you there; otherwise the cheapest one.
  const picked = workable.find((option) => option.mode === travelMode);
  const travelChosen = Boolean(picked);
  const chosen = picked ?? cheapest;
  chosen.recommended = true;
  const flying = chosen.mode === "fly";

  // A one-day trip by plane, or to a hotel, still needs a night somewhere.
  const nights = length.nights === 0 && (flying || stayKey === "hotel") ? 1 : length.nights;

  if (festival?.setting === "cruise") {
    warnings.push(
      `${festival.name} is a cruise from ${festival.city}. The budget below uses normal festival prices, so expect to pay a lot more. Check cabin prices on the official website.`,
    );
  } else if (festival && !festival.camping && (stayKey === "tent" || stayKey === "campervan")) {
    warnings.push(`${festival.name} has no campsite. Book a hotel nearby, or look at the other picks.`);
  }

  /* Budget */
  const lines: BudgetLine[] = [];
  lines.push({ label: `Festival ticket (${length.word})`, amount: length.ticket });

  const sharedCar = chosen.mode === "drive" ? Math.min(crewSize, TRAVEL_BASE.drive.sharedBy) : 1;
  lines.push({
    label: TRAVEL_BASE[chosen.mode as TravelMode].label,
    amount: chosen.cost,
    note: [
      top?.distance && festival ? `priced for travel to ${festival.name}` : "priced for the furthest you'd go",
      travelChosen ? "the way you chose to travel" : workable.length > 1 ? "cheapest of your travel options" : "",
      sharedCar > 1 ? `split between ${sharedCar} people per car` : "",
    ]
      .filter(Boolean)
      .join(", "),
  });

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
    if (flying && origin !== "overseas") savings.push("Take the train or share a car instead of flying.");
    if (origin === "continent" || origin === "overseas") savings.push("Pick a festival closer to home: travel is a big part of your costs.");
    if (chosen.mode === "drive" && crewSize < 4) savings.push("Fill the car: four people make fuel and parking much cheaper each.");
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
  const edition = priorityWord[priority] ?? "your edition";
  const title = festival
    ? `${festival.name}: your ${joinList(genreLabels)} ${length.word}`
    : `Your ${joinList(genreLabels)} ${length.word}: ${edition}`;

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
  const seasonTip: Record<Season, string> = {
    summer: "Summer is open-air season, so you'll have the most festivals to choose from.",
    winter: "Winter is indoor season: club and arena festivals with no mud.",
    spring: "Spring has a good mix of indoor festivals and the first open-airs.",
    autumn: "Autumn brings the last open-airs and lots of indoor festivals.",
    any: "Being flexible gives you the widest choice of festivals.",
  };
  const priorityTip: Record<string, string> = {
    front: "Check the running order early and plan when to queue for the barrier.",
    discover: "Leave gaps in your schedule for smaller stages: that's where new favourites hide.",
    party: "Pick a festival with a lively campsite and pitch near your friends.",
    comfort: "Choose a festival with good facilities and plan breaks between bands.",
  };
  const known = home && home.continent !== "Other";
  const whereTip: Record<Origin, string> = {
    local: known ? `Your hunting ground: festivals in ${home.label}.` : "Your hunting ground: festivals close to home.",
    neighbour: known
      ? `Your hunting ground: ${home.label} and the countries next to it.`
      : "Your hunting ground: your country and the ones next to it.",
    continent: known ? `Anywhere in ${home.continent} is on the table.` : "Anywhere on your continent is on the table.",
    overseas: "The whole world is on the table.",
  };
  const festivalIntro =
    festival && top
      ? `${isTopPick ? "Our top pick" : "Your pick"}: ${festival.name} in ${festival.city}, ${top.countryLabel}, usually in ${top.monthsLabel}.`
      : whereTip[radius];
  const blurb = [festivalIntro, seasonTip[season], priorityTip[priority]].filter(Boolean).join(" ");

  const facts = [
    { label: "When", value: labelFor("month", month) },
    { label: "Length", value: labelFor("length", lengthKey) },
    { label: "From", value: home?.label ?? "Not set" },
    { label: "Range", value: labelFor("origin", radius) },
    { label: "Travel", value: joinList(travel.filter((t) => !t.added).map((t) => t.label), "or") },
    { label: "Sleeping", value: labelFor("stay", stayKey) },
    { label: "Crew", value: labelFor("crew", crewKey) },
  ];

  /* Timeline */
  const monthName = month === "flexible" ? "your festival month" : labelFor("month", month);
  const timeline: { when: string; what: string }[] = [];
  timeline.push({
    when: "Now",
    what: festival
      ? `Check ${festival.name}'s official website for this year's dates and line-up, and grab early-bird tickets.`
      : month === "flexible"
        ? "Shortlist two or three festivals that fit your genres, then pick a date."
        : `Shortlist festivals in ${monthName} and grab early-bird tickets.`,
  });
  // Once you've chosen how to travel, the timeline only covers that option.
  const plannedModes = travelChosen ? [chosen] : workable;
  if (plannedModes.some((t) => t.mode === "fly")) {
    timeline.push({ when: "As soon as dates are set", what: "Compare flights: prices rise as the festival gets closer." });
  }
  if (stayKey === "hotel" || stayKey === "glamping" || stayKey === "campervan") {
    timeline.push({ when: "3 months before", what: `Book your ${labelFor("stay", stayKey).toLowerCase()}: they sell out first.` });
  }
  if (plannedModes.some((t) => t.mode === "train")) {
    timeline.push({ when: "8–10 weeks before", what: "Check train times and book as soon as sales open." });
  }
  if (!travelChosen && workable.length > 1) {
    timeline.push({ when: "6 weeks before", what: `Decide how you're travelling: ${joinList(workable.map((t) => t.label.toLowerCase()), "or")}.` });
  }
  if (travelChosen && chosen.mode === "bus") {
    timeline.push({ when: "5 weeks before", what: "Book the bus and collect everyone's share of the cost." });
  }
  if (crewSize > 1) {
    timeline.push({ when: "1 month before", what: "Agree on a shared budget and who pays for what." });
  }
  if (travelChosen && chosen.mode === "drive") {
    timeline.push({ when: "2 weeks before", what: "Check the car, plan the route and agree who drives when." });
  }
  timeline.push({ when: "1 week before", what: "Check the running order and mark your must-see bands." });
  timeline.push({ when: "2 days before", what: "Pack, charge everything and download your tickets." });
  if (nights > 0 && lengthKey !== "day") {
    timeline.push({ when: "Arrival day", what: stayKey === "tent" ? "Arrive early to get a good camping spot." : "Check in, find the stages and the closest food." });
  }
  timeline.push({
    when: lengthKey === "day" ? "Festival day" : "Festival days",
    what: priority === "front" ? "Queue early for your headliners and stay hydrated." : "Enjoy the bands and take breaks between sets.",
  });
  timeline.push({ when: "After", what: crewSize > 1 ? "Settle shared costs and share your photos." : "Rest your ears and start planning the next one." });

  /* Packing */
  const packing: Plan["packing"] = [
    {
      group: "Essentials",
      items: ["Ticket (on your phone and printed)", "ID and bank card", "Earplugs", "Power bank and cable", "Refillable water bottle"],
    },
  ];
  if (origin !== "local") packing[0].items.push("Passport or ID card for the border", "Travel insurance details");

  const stayItems: Record<string, string[]> = {
    tent: ["Tent and pegs", "Sleeping bag and mat", "Head torch", "Gaffer tape", "Camping chair"],
    campervan: ["Pitch booking confirmation", "Cooking gas and a pan", "Camping chairs", "Fairy lights to find your van at night"],
    glamping: ["Sleeping bag liner", "Padlock for your tent", "Slippers for the walk to the showers"],
    hotel: ["Hotel booking confirmation", "Comfy shoes for the walk back", "A small day bag"],
  };
  packing.push({ group: `For your ${labelFor("stay", stayKey).toLowerCase()}`, items: stayItems[stayKey] });

  // Follows the travel option in the budget: your choice, or the cheapest one.
  const journeyItems: Record<TravelMode, string[]> = {
    drive: ["Driving licence and car papers", "Phone mount and charger for the car", "Snacks and water for the road"],
    train: ["Train tickets (on your phone and printed)", "Snacks for the journey", "A bag you can lift onto the luggage rack"],
    bus: ["Bus tickets and pickup time", "Neck pillow", "Snacks and water for the ride"],
    fly: ["Boarding passes", "Check the airline's bag size and liquid rules", "Tent pegs, tools and knives go in checked luggage"],
  };
  packing.push({ group: `For the journey (${chosen.label.toLowerCase()})`, items: journeyItems[chosen.mode as TravelMode] });

  const weather: Record<Season, string[]> = {
    summer: ["Sunscreen", "Cap or hat", "Electrolyte tablets", "Light rain jacket"],
    spring: ["Rain poncho", "Warm hoodie for the evenings", "Waterproof boots"],
    autumn: ["Rain poncho", "Warm hoodie for the evenings", "Waterproof boots"],
    winter: ["Warm jacket for the queue outside", "Hat and gloves", "Coins or card for the cloakroom", "Layers you can take off inside"],
    any: ["Rain poncho", "Sunscreen", "Warm hoodie for the evenings"],
  };
  const weatherItems = [...weather[season]];
  if ((stayKey === "tent" || stayKey === "campervan") && season !== "winter") weatherItems.push("Wellies for a muddy campsite");
  packing.push({ group: "Weather", items: weatherItems });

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
    festivals: match,
    selectedId: festival?.id ?? null,
    travelChosen,
    warnings,
    budget: { lines, total, limit, status, message, savings },
    timeline,
    travel,
    packing,
    crewTips: crewTipsBySize[crewKey] ?? [],
  };
}

/** A plain-text version of the plan, for copying and sharing with the crew. */
export function planToText(plan: Plan): string {
  const lines: string[] = [];
  lines.push(`BLACK HOLIDAY: ${plan.title}`, "", plan.blurb, "");
  lines.push(plan.facts.map((fact) => `${fact.label}: ${fact.value}`).join(" | "), "");

  if (plan.festivals.picks.length) {
    lines.push("FESTIVAL PICKS (check official sites for this year's dates)");
    for (const pick of plan.festivals.picks) {
      lines.push(`- ${pick.festival.name}, ${pick.festival.city}, ${pick.countryLabel}: usually ${pick.monthsLabel} (${pick.festival.url})`);
    }
    lines.push("");
  }

  if (plan.warnings.length) {
    lines.push("HEADS-UP");
    for (const warning of plan.warnings) lines.push(`- ${warning}`);
    lines.push("");
  }

  lines.push("BUDGET (per person, rough estimate)");
  for (const line of plan.budget.lines) lines.push(`- ${line.label}: €${line.amount}`);
  lines.push(`Total: about €${plan.budget.total}${plan.budget.limit ? ` of €${plan.budget.limit}` : ""}`);
  lines.push(plan.budget.message, "");

  lines.push("TIMELINE");
  for (const step of plan.timeline) lines.push(`- ${step.when}: ${step.what}`);
  lines.push("");

  lines.push("TRAVEL");
  for (const option of plan.travel) {
    if (!option.realistic) {
      lines.push(`- ${option.label}: not possible for this trip`);
      continue;
    }
    const tag = option.added
      ? " (added: the only way there)"
      : option.recommended
        ? plan.travelChosen
          ? " (your choice)"
          : " (cheapest that works)"
        : "";
    lines.push(`- ${option.label}${tag}: about €${option.cost} per person, ${option.time.toLowerCase()}`);
  }
  lines.push("");

  lines.push("PACKING");
  for (const group of plan.packing) lines.push(`${group.group}: ${group.items.join(", ")}`);
  lines.push("");

  lines.push("CREW");
  for (const tip of plan.crewTips) lines.push(`- ${tip}`);

  return lines.join("\n");
}
