// Picks festivals from festivals.ts that fit the quiz answers. Plain scoring rules, no AI:
// each rule below adds or removes points, and the highest scores win.

import { distanceBetween, findCountry, type Distance } from "./countries";
import { festivals, type Festival, type Vibe } from "./festivals";
import { labelFor, type Answers } from "./questions";

export interface FestivalPick {
  festival: Festival;
  score: number;
  countryLabel: string;
  /** Null when we don't know the home country. */
  distance: Distance | null;
  monthsLabel: string;
  reasons: string[];
  watchOuts: string[];
  /** True when it matches both your month and your travel range. */
  exact: boolean;
}

export interface FestivalMatch {
  picks: FestivalPick[];
  /** Explains when nothing matched everything and the rules had to loosen up. */
  note: string | null;
}

const RANK: Record<Distance, number> = { local: 0, neighbour: 1, continent: 2, overseas: 3 };

const DISTANCE_LABEL: Record<Distance, string> = {
  local: "In your country",
  neighbour: "In a neighbouring country",
  continent: "On your continent",
  overseas: "On another continent",
};

const VIBE_REASON: Record<string, string> = {
  front: "Big headliners worth queuing for",
  discover: "Lots of bands to discover",
  party: "Known for its campsite party",
  comfort: "Comfortable, with good facilities",
};

const MAX_PICKS = 3;
/** Festivals further than this many months from the one you picked are never shown. */
const MONTH_WINDOW = 1;
/** Points taken off a close match that happens in the month before or after yours. */
const MONTH_PENALTY = 3;
/** Points taken off a close match that is further than you wanted to travel. */
const RANGE_PENALTY = 4;

const MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];

/** Months between two months, the short way round: December and January are 1 apart. */
function monthsApart(a: string, b: string): number {
  const gap = Math.abs(MONTHS.indexOf(a) - MONTHS.indexOf(b));
  return Math.min(gap, 12 - gap);
}

/** The month to plan a festival for: the one it happens in that's closest to the month you picked. */
export function closestMonth(festival: Festival, month: string): string {
  if (month === "flexible") return festival.months[0];
  return festival.months.reduce((best, m) => (monthsApart(m, month) < monthsApart(best, month) ? m : best));
}

function joinAnd(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

export function recommendFestivals(answers: Answers): FestivalMatch {
  const genres = answers.genres ?? [];
  const month = answers.month?.[0] ?? "flexible";
  const length = answers.length?.[0] ?? "weekend";
  const homeValue = answers.home?.[0];
  const home = findCountry(homeValue);
  const knownHome = home && home.continent !== "Other" ? home.value : null;
  const radius = (answers.origin?.[0] ?? "neighbour") as Distance;
  const stay = answers.stay?.[0] ?? "tent";
  const priority = (answers.priority?.[0] ?? "front") as Vibe;
  const camping = stay === "tent" || stay === "campervan";

  // Only your month and the ones right before and after it.
  const inSeason = festivals.filter(
    (festival) => month === "flexible" || monthsApart(closestMonth(festival, month), month) <= MONTH_WINDOW,
  );

  const scored = inSeason.map((festival) => {
    const distance = knownHome ? distanceBetween(knownHome, festival.country) : null;
    const reasons: string[] = [];
    const watchOuts: string[] = [];
    let score = 0;

    // Genres: the more of yours it covers, the better. Specialist festivals get a small boost.
    const shared = genres.filter((genre) => festival.genres.includes(genre));
    if (shared.length > 0) {
      score += shared.length * 3 + (shared.length / festival.genres.length) * 2;
      reasons.push(`Strong on ${joinAnd(shared.map((g) => labelFor("genres", g).toLowerCase()))}`);
    } else {
      score -= 3;
      watchOuts.push("Not much of your favourite genres");
    }

    // What matters most.
    if (festival.vibes.includes(priority)) {
      score += festival.vibes[0] === priority ? 4 : 3;
      reasons.push(priority === "party" && !festival.camping ? "Known for its party atmosphere" : VIBE_REASON[priority]);
    }
    if (priority === "front" && (festival.size === "huge" || festival.size === "big")) score += 1;
    if (priority === "discover" && (festival.size === "small" || festival.size === "medium")) score += 1;
    if (priority === "comfort" && festival.setting !== "open-air") score += 1;

    // Where you sleep. On a cruise the cabin comes with the ticket.
    if (festival.setting === "cruise") {
      if (camping) score -= 4;
      watchOuts.push("A cruise: you sleep in a cabin, and it costs far more than a normal festival");
    } else if (camping) {
      if (festival.camping) {
        score += 2;
        reasons.push("Campsite on site");
      } else {
        score -= 4;
        watchOuts.push("No campsite: you'd need a hotel");
      }
    } else if (stay === "hotel" && festival.setting !== "open-air") {
      score += 1;
      reasons.push("Indoor or city festival: hotels nearby");
    } else if (stay === "glamping" && festival.camping && (festival.size === "huge" || festival.size === "big")) {
      score += 1;
      reasons.push("Big enough to offer glamping");
    }

    // How long you want to stay.
    if (length === "full" && festival.days >= 4) score += 2;
    if (length === "weekend" && festival.days >= 2 && festival.days <= 4) score += 1;
    if (length === "day" && festival.days <= 2) score += 1;
    if (length === "full" && festival.days < 3) watchOuts.push(`Only about ${festival.days} days long`);

    // Closer is a little better.
    if (distance) {
      score += (3 - RANK[distance]) * 0.75;
      reasons.unshift(DISTANCE_LABEL[distance]);
    }

    const pick: FestivalPick = {
      festival,
      score,
      countryLabel: findCountry(festival.country)?.label ?? festival.country,
      distance,
      monthsLabel: festival.months.map((m) => labelFor("month", m)).join(" or "),
      reasons,
      watchOuts,
      exact: false,
    };
    const inRange = distance === null || RANK[distance] <= RANK[radius];
    const inMonth = month === "flexible" || festival.months.includes(month);
    pick.exact = inRange && inMonth;
    if (!inMonth) pick.watchOuts.unshift(`Usually in ${pick.monthsLabel}, not ${labelFor("month", month)}`);
    if (!inRange) pick.watchOuts.unshift("Further than you wanted to travel");
    return { pick, inRange, inMonth };
  });

  // Exact matches come first. Close matches fill the rest, ranked by score minus a small
  // penalty for each rule they miss; poor matches (score of zero or less) are left out.
  const exact = scored
    .map((entry) => entry.pick)
    .filter((pick) => pick.exact)
    .sort((a, b) => b.score - a.score || a.festival.name.localeCompare(b.festival.name));
  const picks: FestivalPick[] = exact.slice(0, MAX_PICKS);
  const closeness = (entry: (typeof scored)[number]) =>
    entry.pick.score - (entry.inMonth ? 0 : MONTH_PENALTY) - (entry.inRange ? 0 : RANGE_PENALTY);
  const close = scored
    .filter((entry) => !entry.pick.exact)
    .sort((a, b) => closeness(b) - closeness(a) || a.pick.festival.name.localeCompare(b.pick.festival.name));
  for (const entry of close) {
    if (picks.length >= MAX_PICKS) break;
    // Always show at least one festival, even if nothing scores well.
    if (entry.pick.score > 0 || picks.length === 0) picks.push(entry.pick);
  }

  const shownInRange = scored.some((entry) => entry.inRange && picks.includes(entry.pick));
  return { picks, note: matchNote(month, exact.length, picks.length, shownInRange) };
}

/** Says so when fewer than three festivals fit exactly, and what was shown instead. */
function matchNote(month: string, exactCount: number, shown: number, shownInRange: boolean): string | null {
  if (exactCount >= MAX_PICKS) return null;
  const flexible = month === "flexible";
  const monthName = labelFor("month", month);
  const few = shown < MAX_PICKS && !flexible ? ` We don't know many festivals around ${monthName}.` : "";

  if (exactCount > 0) {
    const count = exactCount === 1 ? "One festival matches" : `${exactCount} festivals match`;
    const rules = flexible ? "your range" : "your month and range";
    return `${count} ${rules} exactly.${shown > exactCount ? " We've added close matches too." : ""}${few}`;
  }
  if (flexible) return "None of our festivals are within your range, so we've looked further away.";
  if (shownInRange) {
    return `None of our festivals in your range usually happen in ${monthName}, so we've looked at the month before and after.${few}`;
  }
  return `We found no good match in your range around ${monthName}, so we've looked further away.${few}`;
}
