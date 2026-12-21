// Countries people can start from, grouped by continent for the dropdown.
// Add more here; the plan only uses the name and the continent.

export interface Country {
  value: string;
  label: string;
  continent: string;
}

export const countries: readonly Country[] = [
  ...[
    "Austria", "Belgium", "Bulgaria", "Croatia", "Czechia", "Denmark", "Estonia", "Finland",
    "France", "Germany", "Greece", "Hungary", "Iceland", "Ireland", "Italy", "Latvia",
    "Lithuania", "Luxembourg", "Netherlands", "Norway", "Poland", "Portugal", "Romania",
    "Serbia", "Slovakia", "Slovenia", "Spain", "Sweden", "Switzerland", "Ukraine", "United Kingdom",
  ].map((label) => ({ label, continent: "Europe" })),
  ...["Canada", "Mexico", "United States"].map((label) => ({ label, continent: "North America" })),
  ...["Argentina", "Brazil", "Chile", "Colombia"].map((label) => ({ label, continent: "South America" })),
  ...["India", "Japan", "Singapore", "South Korea"].map((label) => ({ label, continent: "Asia" })),
  ...["Australia", "New Zealand"].map((label) => ({ label, continent: "Oceania" })),
  ...["South Africa"].map((label) => ({ label, continent: "Africa" })),
  { label: "Somewhere else", continent: "Other" },
].map((country) => ({
  ...country,
  value: country.label.toLowerCase().replace(/\s+/g, "-"),
}));

export function findCountry(value: string | undefined): Country | undefined {
  return countries.find((country) => country.value === value);
}

/**
 * Countries you can reach by land or a short bridge, tunnel or ferry. Only countries in the
 * list above are included. Each pair is written once and works both ways.
 */
const NEIGHBOUR_PAIRS: [string, string][] = [
  ["austria", "germany"], ["austria", "czechia"], ["austria", "slovakia"], ["austria", "hungary"],
  ["austria", "slovenia"], ["austria", "italy"], ["austria", "switzerland"],
  ["belgium", "france"], ["belgium", "luxembourg"], ["belgium", "germany"], ["belgium", "netherlands"],
  ["bulgaria", "romania"], ["bulgaria", "serbia"], ["bulgaria", "greece"],
  ["croatia", "slovenia"], ["croatia", "hungary"], ["croatia", "serbia"],
  ["czechia", "germany"], ["czechia", "poland"], ["czechia", "slovakia"],
  ["denmark", "germany"], ["denmark", "sweden"],
  ["estonia", "latvia"], ["estonia", "finland"],
  ["finland", "sweden"], ["finland", "norway"],
  ["france", "luxembourg"], ["france", "germany"], ["france", "switzerland"], ["france", "italy"],
  ["france", "spain"], ["france", "united-kingdom"],
  ["germany", "poland"], ["germany", "switzerland"], ["germany", "luxembourg"], ["germany", "netherlands"],
  ["hungary", "slovakia"], ["hungary", "ukraine"], ["hungary", "romania"], ["hungary", "serbia"],
  ["hungary", "slovenia"],
  ["ireland", "united-kingdom"],
  ["italy", "switzerland"], ["italy", "slovenia"],
  ["latvia", "lithuania"],
  ["lithuania", "poland"],
  ["norway", "sweden"],
  ["poland", "slovakia"], ["poland", "ukraine"],
  ["portugal", "spain"],
  ["romania", "ukraine"], ["romania", "serbia"],
  ["slovakia", "ukraine"],
  ["canada", "united-states"], ["mexico", "united-states"],
  ["argentina", "chile"], ["argentina", "brazil"], ["brazil", "colombia"],
];

export type Distance = "local" | "neighbour" | "continent" | "overseas";

/** How far apart two countries are, in the same steps as the travel-radius question. */
export function distanceBetween(from: string, to: string): Distance {
  if (from === to) return "local";
  if (NEIGHBOUR_PAIRS.some(([a, b]) => (a === from && b === to) || (a === to && b === from))) return "neighbour";
  const a = findCountry(from);
  const b = findCountry(to);
  if (a && b && a.continent === b.continent && a.continent !== "Other") return "continent";
  return "overseas";
}

/** Island countries where only flying is a realistic way to reach another country. */
const FLY_ONLY = new Set(["iceland", "japan", "australia", "new-zealand"]);

/** True when you can't realistically drive, take a train or a bus between the two countries. */
export function needsFlight(from: string, to: string): boolean {
  if (from === to) return false;
  return FLY_ONLY.has(from) || FLY_ONLY.has(to);
}
