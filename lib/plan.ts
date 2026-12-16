import type { Key } from "./i18n";
// All URLs are part of the editorial publication, away from retired tool routes.
export const pages = {
  mrt: [
    "Halal food near me by MRT station",
    "Choose your nearest MRT station to find Singapore food guides. Results are grouped by station, without tracking your location.",
    "halal-food-paya-lebar",
  ],
  malls: [
    "Halal food by shopping mall",
    "Find a shopping centre, see which station serves the area and open the guide for that mall.",
    "halal-food-suntec-marina-square",
  ],
  breakfast: [
    "Singapore breakfast finder",
    "Compare breakfast and brunch by start time, station and dish, with branch references and links to opening hours.",
    "best-halal-breakfast-singapore",
  ],
  buffets: [
    "Compare halal buffets in Singapore",
    "Choose between a hotel spread, steamboat and high tea. Compare two quotes for your group, including the extras.",
    "halal-buffet-guide-singapore",
  ],
  "ramadan-2027": [
    "Ramadan 2027 in Singapore",
    "Plan an iftar at home or a meal out, check the Singapore calendar and keep track of what to book.",
    "doa-buka-puasa-niat-puasa",
  ],
  catering: [
    "Halal catering calculator",
    "Check a quote in Singapore dollars. See how the minimum order, delivery and setup change the cost per guest.",
    "halal-catering-singapore-guide",
  ],
  "food-trails": [
    "Singapore neighbourhood food trails",
    "Choose a starting point and follow a short route. Save the stops you want to try and share them with a friend.",
    "geylang-serai-market-halal-food",
  ],
  weekends: [
    "Weekend dining itineraries",
    "Plan Saturday or Sunday around a family swim, a flight arrival or a walk through Kampong Gelam.",
    "downtown-east-halal-food",
  ],
  "outlet-checks": [
    "Dated halal outlet checks",
    "See which branches our guides matched to the MUIS directory, when they were checked and where to repeat the check.",
    "bedok-mall-halal-food",
  ],
  "my-list": [
    "My saved places",
    "Collect places from different guides on this browser and copy the list to share with friends.",
    "halal-food-jewel-changi-airport",
  ],
} as const;
export type PageKey = keyof typeof pages;
export const keys = Object.keys(pages) as PageKey[];
export const href = (id: PageKey) => "/plan/" + id;
export const isPage = (key: string): key is PageKey => Object.hasOwn(pages, key);
export type Format =
  | "breakfast"
  | "area"
  | "airport"
  | "catering"
  | "restaurants"
  | "cuisine"
  | "explain"
  | "season"
  | "life"
  | "review";
export function formatFor(slug: string, category: string): Format {
  switch (slug) {
    case "best-halal-breakfast-singapore":
      return "breakfast";
    case "prayer-rooms-changi-airport":
      return "airport";
    case "halal-catering-singapore-guide":
      return "catering";
    case "doa-buka-puasa-niat-puasa":
      return "season";
  }
  switch (category) {
    case "areas-malls":
      return "area";
    case "restaurants-cafes":
      return "restaurants";
    case "cuisines":
      return "cuisine";
    case "halal-questions":
    case "halal-basics":
      return "explain";
    case "seasonal-events":
      return "season";
    default:
      return "life";
  }
}
export function suggestions(format: Format): PageKey[] {
  switch (format) {
    case "area":
      return ["mrt", "malls", "outlet-checks"];
    case "airport":
      return ["weekends", "mrt"];
    case "breakfast":
      return ["breakfast", "food-trails"];
    case "restaurants":
    case "review":
      return ["breakfast", "buffets", "weekends"];
    case "cuisine":
      return ["food-trails", "malls"];
    case "explain":
      return ["outlet-checks", "malls"];
    case "season":
    case "catering":
      return ["ramadan-2027", "catering", "buffets"];
    default:
      return ["weekends", "food-trails"];
  }
}
export type Place = {
  id: string;
  name: string;
  location: string;
  detail: string;
  group: string;
  slug: string;
  checked?: string;
  menu?: string;
  ref?: string;
  station?: string;
  source?: string;
  section?: number;
  claim?: string;
  hours?: string;
};
export type StopGuide = { slug: string; label: string; checked: string; places: Place[] };
export type Area = { station: string; mall: string; slug: string; note: string };
export type Trail = {
  title: string;
  description: string;
  steps: { heading: string; text: string; slug: string; place?: Place }[];
};
export type Panel =
  | {kind:"markets"}
  | { kind: "topic"; places: Place[]; slug: string }
  | { kind: "breakfast"; places: Place[]; article?: boolean }
  | { kind: "stations" | "malls"; areas: Area[] }
  | { kind: "floors"; guide: StopGuide; byMall: boolean }
  | { kind: "log"; guides: StopGuide[] }
  | { kind: "trails"; routes: Trail[]; weekend: boolean }
  | { kind: "checklist"; items: Key[]; title: Key }
  | { kind: "airport" | "catering" | "buffets" }
  | { kind: "saved"; places: Place[] }
  | { kind: "bookmark"; place: Place };
