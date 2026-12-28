// Suggestions for the location field on the feedback form. The list is part of the site, so
// nothing people type is sent to a search service. They can also type a place that isn't here.

/** Every country and territory, as ISO codes. The browser turns them into English names. */
const COUNTRY_CODES =
  "AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BL BM BN BO BQ BR BS BT BW BY BZ CA CC CD CF CG CH CI CK CL CM CN CO CR CU CV CW CX CY CZ DE DJ DK DM DO DZ EC EE EG EH ER ES ET FI FJ FK FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IO IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MF MG MH MK ML MM MN MO MP MQ MR MS MT MU MV MW MX MY MZ NA NC NE NF NG NI NL NO NP NR NU NZ OM PA PE PF PG PH PK PL PM PN PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SH SI SJ SK SL SM SN SO SR SS ST SV SX SY SZ TC TD TG TH TJ TK TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WF WS YE YT ZA ZM ZW".split(" ");

/** Larger cities, by country code. Add more here. */
const CITIES: Record<string, string[]> = {
  AR: ["Buenos Aires", "Córdoba", "Rosario"],
  AT: ["Vienna", "Graz", "Linz", "Salzburg", "Innsbruck"],
  AU: ["Sydney", "Melbourne", "Brisbane", "Perth", "Adelaide", "Canberra"],
  BE: ["Brussels", "Antwerp", "Ghent", "Liège"],
  BG: ["Sofia", "Plovdiv", "Varna", "Burgas", "Ruse"],
  BR: ["São Paulo", "Rio de Janeiro", "Belo Horizonte", "Brasília", "Curitiba", "Porto Alegre"],
  CA: ["Toronto", "Montreal", "Vancouver", "Calgary", "Ottawa", "Quebec City", "Edmonton"],
  CH: ["Zurich", "Geneva", "Basel", "Bern", "Lausanne"],
  CL: ["Santiago", "Valparaíso"],
  CO: ["Bogotá", "Medellín", "Cali"],
  CY: ["Nicosia", "Limassol"],
  CZ: ["Prague", "Brno", "Ostrava", "Plzeň"],
  DE: ["Berlin", "Hamburg", "Munich", "Cologne", "Frankfurt", "Stuttgart", "Leipzig", "Dresden", "Dortmund", "Essen", "Düsseldorf", "Bremen", "Hanover", "Nuremberg"],
  DK: ["Copenhagen", "Aarhus", "Odense", "Aalborg"],
  EE: ["Tallinn", "Tartu"],
  ES: ["Madrid", "Barcelona", "Valencia", "Seville", "Bilbao", "Zaragoza", "Málaga"],
  FI: ["Helsinki", "Tampere", "Turku", "Oulu", "Espoo"],
  FR: ["Paris", "Lyon", "Marseille", "Toulouse", "Nantes", "Bordeaux", "Lille", "Strasbourg", "Rennes"],
  GB: ["London", "Birmingham", "Manchester", "Glasgow", "Edinburgh", "Leeds", "Liverpool", "Bristol", "Sheffield", "Newcastle", "Nottingham", "Cardiff", "Belfast"],
  GR: ["Athens", "Thessaloniki", "Patras"],
  HR: ["Zagreb", "Split", "Rijeka"],
  HU: ["Budapest", "Debrecen", "Szeged"],
  ID: ["Jakarta", "Bandung", "Surabaya"],
  IE: ["Dublin", "Cork", "Galway", "Limerick"],
  IL: ["Tel Aviv", "Haifa"],
  IN: ["Mumbai", "Delhi", "Bengaluru", "Kolkata", "Chennai", "Hyderabad", "Pune"],
  IS: ["Reykjavík", "Akureyri"],
  IT: ["Rome", "Milan", "Turin", "Bologna", "Florence", "Naples", "Venice", "Genoa"],
  JP: ["Tokyo", "Osaka", "Nagoya", "Kyoto", "Sapporo", "Fukuoka"],
  KR: ["Seoul", "Busan", "Incheon"],
  LT: ["Vilnius", "Kaunas", "Klaipėda"],
  LU: ["Luxembourg City"],
  LV: ["Riga", "Daugavpils"],
  MK: ["Skopje"],
  MX: ["Mexico City", "Guadalajara", "Monterrey", "Puebla"],
  NL: ["Amsterdam", "Rotterdam", "The Hague", "Utrecht", "Eindhoven", "Tilburg", "Groningen", "Nijmegen"],
  NO: ["Oslo", "Bergen", "Trondheim", "Stavanger", "Kristiansand", "Tromsø", "Drammen", "Fredrikstad"],
  NZ: ["Auckland", "Wellington", "Christchurch"],
  PE: ["Lima"],
  PL: ["Warsaw", "Kraków", "Łódź", "Wrocław", "Poznań", "Gdańsk", "Katowice"],
  PT: ["Lisbon", "Porto", "Braga", "Coimbra"],
  RO: ["Bucharest", "Cluj-Napoca", "Timișoara", "Iași", "Sibiu", "Brașov"],
  RS: ["Belgrade", "Novi Sad", "Niš"],
  SE: ["Stockholm", "Gothenburg", "Malmö", "Uppsala", "Umeå", "Linköping", "Örebro", "Norrköping"],
  SI: ["Ljubljana", "Maribor"],
  SK: ["Bratislava", "Košice"],
  TR: ["Istanbul", "Ankara", "Izmir"],
  UA: ["Kyiv", "Lviv", "Kharkiv", "Odesa", "Dnipro"],
  US: ["New York", "Los Angeles", "Chicago", "Houston", "San Francisco", "Seattle", "Portland", "Denver", "Austin", "Dallas", "Boston", "Philadelphia", "Atlanta", "Miami", "Detroit", "Minneapolis", "Phoenix", "San Diego", "Las Vegas", "Tampa", "Washington, D.C."],
  ZA: ["Johannesburg", "Cape Town", "Durban", "Pretoria"],
};

/** Other names people may type for a country. */
const OTHER_NAMES: Record<string, string> = {
  AE: "UAE",
  CZ: "Czech Republic",
  GB: "UK Great Britain England Scotland Wales Northern Ireland",
  NL: "Holland",
  TR: "Turkey",
  US: "USA America",
};

interface Place {
  label: string;
  /** What the search looks in: simplified words, with the name itself first. */
  search: string;
}

/** Lower case without accents, so "malmo" finds Malmö and "lodz" finds Łódź. */
function simplify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/ø/g, "o")
    .replace(/ł/g, "l")
    .replace(/[^\p{Letter}\p{Number}]+/gu, " ")
    .trim();
}

let places: Place[] | undefined;

/** Built on the first search, so it costs nothing until someone uses the field. */
function allPlaces(): Place[] {
  if (places) return places;
  const names = new Intl.DisplayNames("en", { type: "region" });
  const countries: Place[] = [];
  const cities: Place[] = [];
  for (const code of COUNTRY_CODES) {
    const country = names.of(code) ?? code;
    countries.push({ label: country, search: simplify(`${country} ${OTHER_NAMES[code] ?? ""}`) });
    for (const city of CITIES[code] ?? []) {
      const label = `${city}, ${country}`;
      cities.push({ label, search: simplify(label) });
    }
  }
  const byLabel = (a: Place, b: Place) => a.label.localeCompare(b.label, "en");
  places = [...countries.sort(byLabel), ...cities.sort(byLabel)];
  return places;
}

/** Places with a word that starts with the text. Names that start with it come first. */
export function searchLocations(text: string, limit = 6): string[] {
  const query = simplify(text);
  if (!query) return [];
  const starts: string[] = [];
  const contains: string[] = [];
  for (const { label, search } of allPlaces()) {
    if (search.startsWith(query)) starts.push(label);
    else if (search.includes(` ${query}`)) contains.push(label);
  }
  return [...starts, ...contains].slice(0, limit);
}
