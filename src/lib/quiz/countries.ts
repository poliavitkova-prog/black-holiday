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
