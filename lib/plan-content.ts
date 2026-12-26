import { branchMatch, checked, breakfast, morning, pick } from "./branch-notes";
import "server-only";
import type { BlogPost } from "./blog";
import { guideStops } from "./guide-stops";
import type { Area, Place, StopGuide, Trail } from "./plan";
const names: Record<string, string> = {
  "bedok-mall-halal-food": "Bedok Mall",
  "geylang-serai-market-halal-food": "Geylang Serai Market",
  "halal-food-paya-lebar": "Paya Lebar",
  "downtown-east-halal-food": "Downtown East",
  "jurong-point-halal-food": "Jurong Point",
  "halal-food-jewel-changi-airport": "Jewel Changi Airport",
};
export function checkedGuide(post: BlogPost): StopGuide | undefined {
  const data = guideStops(post),
    label = names[post.slug];
  if (!data || !label || post.noindex) return;
  const places = data.sections.flatMap((section) =>
    section.stops.map(([name, unit, detail]) => ({
      id: [post.slug, section.label, name, unit].join("|"),
      name,
      location: [label, section.label, unit].join(" · "),
      detail,
      group: section.label,
      slug: post.slug,
      ...branchMatch(post.slug, name, unit),
    })),
  );
  if (places.some((p) => !p.ref)) return;
  return { slug: post.slug, label, checked: post.slug === "downtown-east-halal-food" ? data.checked : checked, places };
}
export function logbook(posts: BlogPost[]) {
  return posts
    .flatMap((p) => {
      const g = checkedGuide(p);
      return g ? [g] : [];
    })
    .sort((a, b) => b.checked.localeCompare(a.checked) || a.label.localeCompare(b.label));
}
export function breakfastPlaces(p?: BlogPost): Place[] {
  if (!p || p.noindex || p.slug !== breakfast || p.dateModified !== "2026-12-26") return [];
  return morning.flatMap((key, i) => {
    const place = pick(key, breakfast);
    return p.sections[i + 1]?.h2.includes(place.name) ? [{ ...place, section: i + 2 }] : [];
  });
}
import { access } from "./stations";
export function areas(posts: BlogPost[], mall: boolean): Area[] {
  const visible = new Set(posts.filter((p) => !p.noindex).map((p) => p.slug));
  return access
    .filter(([, place, slug]) => visible.has(slug) && (!mall || place !== "Arab Street & Kampong Gelam"))
    .map(([station, mall, slug, note]) => ({ station, mall, slug, note }))
    .sort((a, b) => (mall ? a.mall.localeCompare(b.mall) : a.station.localeCompare(b.station)));
}
type RouteSpec = [string, string, [string, string, string, string?][]];
const trailSpecs: RouteSpec[] = [
  [
    "Kampong Gelam on foot",
    "Start at Bugis MRT and finish on Arab Street. Plan a breakfast and a walk around Sultan Mosque.",
    [
      [
        "Start at Sultan Mosque",
        "Walk towards the mosque from Bugis MRT to get your bearings.",
        "halal-food-bugis-arab-street",
      ],
      [
        "Breakfast on Arab Street",
        "Look for number 34 for shakshouka or French toast.",
        "best-halal-breakfast-singapore",
        "All Things Delicious",
      ],
      [
        "Finish near the mosque",
        "Check visitor arrangements before entering Sultan Mosque.",
        "halal-food-bugis-arab-street",
      ],
    ],
  ],
  [
    "Geylang Serai by floor",
    "Start at 1 Geylang Serai. Check the market cleaning dates in the guide before setting out.",
    [
      [
        "Upstairs for fried rice",
        "On Level 2, use the stall number to find TAKDeNAMA.",
        "geylang-serai-market-halal-food",
        "TAKDeNAMA",
      ],
      [
        "A snack for the walk",
        "Look along the same floor for the prawn vadai counter.",
        "geylang-serai-market-halal-food",
        "The Original Vadai",
      ],
      [
        "Downstairs for noodles",
        "If the food centre is closed, check the separate eating house and confirm service at the stall.",
        "geylang-serai-market-halal-food",
        "Fishball Noodle (S1)",
      ],
    ],
  ],
  [
    "Paya Lebar across three malls",
    "Use the station as your meeting point. Choose one main, then meet for dessert.",
    [
      ["A bowl at PLQ", "Start on B1 if you want beef and rice.", "halal-food-paya-lebar", "Sukiya"],
      [
        "Fish soup at the Square",
        "For a lighter alternative, find stall 3 in Bagus.",
        "halal-food-paya-lebar",
        "Halim’s Fish Soup",
      ],
      [
        "Ice cream at SingPost Centre",
        "Follow the signs for Exit A, then head to Level 2.",
        "halal-food-paya-lebar",
        "Swensen’s",
      ],
    ],
  ],
];
const weekends: RouteSpec[] = [
  [
    "Family day at Downtown East",
    "Start by Pasir Ris MRT and meet again at E!Hub after the swim.",
    [
      [
        "Before the swim",
        "Meet on Level 2 of Pasir Ris Mall for coffee. Downtown East is a separate stop.",
        "best-halal-breakfast-singapore",
        "Tim Hortons",
      ],
      [
        "At the park",
        "Check the opening hours and ask about re-entry before leaving for lunch.",
        "downtown-east-halal-food",
      ],
      [
        "Dinner after the park",
        "Meet at E!Hub on Level 2 for a meal or ice cream.",
        "downtown-east-halal-food",
        "Swensen’s",
      ],
    ],
  ],
  [
    "Meeting an arrival at Jewel",
    "Keep the meal on the public side, especially if part of the group is not travelling.",
    [
      [
        "An early arrival",
        "Head to B2 for waffles and check the current opening time before leaving home.",
        "halal-food-jewel-changi-airport",
        "A&W",
      ],
      [
        "A sit-down lunch",
        "Meet on Level 1 for roast chicken near the Terminal 1 connection.",
        "halal-food-jewel-changi-airport",
        "Poulet Bijou",
      ],
      [
        "Before your flight",
        "Only travellers who can enter departure transit can reach the terminal prayer rooms.",
        "prayer-rooms-changi-airport",
      ],
    ],
  ],
  [
    "Weekend brunch in the city",
    "Pick one brunch spot before noon. Keep a second option for a late start.",
    [
      [
        "Start at Bugis",
        "Meet on Arab Street for eggs on sourdough.",
        "best-halal-breakfast-singapore",
        "All Things Delicious",
      ],
      [
        "A later table",
        "For a later start near Somerset, try dim sum at The Centrepoint instead.",
        "best-halal-breakfast-singapore",
        "The Dim Sum Place",
      ],
      [
        "After brunch",
        "If you chose Somerset, follow Orchard Road towards Dhoby Ghaut.",
        "halal-food-orchard-road",
      ],
    ],
  ],
];
export function itineraries(posts: BlogPost[], weekend: boolean): Trail[] {
  const breakfast = breakfastPlaces(posts.find((p) => p.slug === "best-halal-breakfast-singapore"));
  const choices = [...breakfast, ...logbook(posts).flatMap((g) => g.places)];
  return (weekend ? weekends : trailSpecs).flatMap(([title, description, rows]) => {
    const steps = rows.flatMap(([heading, text, slug, name]) => {
      if (!posts.some((p) => !p.noindex && p.slug === slug)) return [];
      const place = choices.find((p) => p.slug === slug && p.name === name);
      return name && !place ? [] : [{ heading, text, slug, place }];
    });
    return steps.length === rows.length ? [{ title, description, steps }] : [];
  });
}
export const articleChoice = (p: BlogPost): Place => ({
  name: p.title,
  slug: p.slug,
  group: "",
  id: "story|" + p.slug,
  location: "",
  detail: "",
});
