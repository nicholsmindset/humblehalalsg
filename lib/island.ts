import {brands,pairs} from "./brand-guides";
import {mallChecks,neighbourhoods,reportGuide,regionalUrl,reports} from "./reporting";
import type { Area, Place, StopGuide } from "./plan";
import { guideIndex, normalize } from "./guide-search";
import type { BlogPost } from "./blog";
import { stationCodes } from "./rail-data";
import { areas, logbook } from "./plan-content";

export const northArticle = "halal-food-northpoint-causeway-point";
export const lookupDay = "2026-12-16";
export const islandPath = (slug: string) =>
  slug.startsWith("/plan/") ? slug : "/blog/" + slug;
export type District = {
  id: string;
  label: string;
  start: string;
  idea: string;
  compare: string;
  tip: string;
  guides: [slug: string, title: string, why: string][];
  trail: [string, string];
};
export const districts: District[] = [
  {
    id: "central",
    label: "Central",
    start: "Bishan · Orchard · Bugis · Marina Bay",
    idea: "Change trains at Bishan for a snack, meet for dim sum at Somerset or plan a long lunch near the bay.",
    compare: "An easy meeting point",
    tip: "If friends are coming by different lines, give them the mall name and unit. At City Hall the same station serves both Raffles City and Funan. On Orchard Road, naming the right station can save a long walk.",
    guides: [
      [
        "halal-food-orchard-road",
        "Somerset or Dhoby Ghaut?",
        "The Centrepoint for dim sum, Plaza Singapura for a steak. Pick the station before the restaurant.",
      ],
      [
        "halal-food-bugis-arab-street",
        "Breakfast around Arab Street",
        "Start at Bugis, then walk towards Sultan Mosque. Use the street number for the café.",
      ],
      [
        "halal-food-suntec-marina-square",
        "Suntec City or Marina Square?",
        "For ramen at Suntec, include the wing. For a shared grill, meet on level 3 at Marina Square.",
      ],
      [
        "halal-food-funan-raffles-city",
        "Two options from City Hall",
        "Raffles City is above the station. Leave time to walk if your group prefers Funan.",
      ],
      [
        "halal-food-vivocity-harbourfront",
        "Before crossing to Sentosa",
        "Plan a mainland meal at VivoCity before continuing to the island.",
      ],
    ],
    trail: ["/plan/food-trails", "Walk through Kampong Gelam"],
  },
  {
    id: "east",
    label: "East",
    start: "Marine Parade · Paya Lebar · Tampines · Pasir Ris",
    idea: "Choose between a station lunch, a hawker stop and a meal before the water park. Allow extra time if you are flying.",
    compare: "Two places called Pasir Ris",
    tip: "Pasir Ris Mall is by the train station. Downtown East is a separate trip. Tell your group which one you mean before sending a unit number. For a market breakfast, check the cleaning calendar first.",
    guides: [
      [
        "bedok-mall-halal-food",
        "Bedok Mall, floor by floor",
        "Compare the B2 takeaway counters with the family restaurant upstairs.",
      ],
      [
        "halal-food-paya-lebar",
        "Three malls at Paya Lebar",
        "Choose PLQ Mall for a beef bowl, Paya Lebar Square for fish soup or SingPost Centre for ice cream.",
      ],
      [
        "geylang-serai-market-halal-food",
        "Geylang Serai Market",
        "Look up the stall number and check cleaning dates before going for vadai.",
      ],
      [
        "halal-food-tampines",
        "Tampines town centre",
        "Use the building name to distinguish Tampines Mall, Tampines 1 and Century Square.",
      ],
      [
        "downtown-east-halal-food",
        "A day at Downtown East",
        "Meet for lunch or ice cream at E!Hub after a swim.",
      ],
      [
        "halal-food-jewel-changi-airport",
        "Meeting an arrival at Jewel",
        "Keep the meal on the public side when part of your group is not flying.",
      ],
    ],
    trail: ["/plan/hawkers#market-m011", "Check Geylang Serai market notices"],
  },
  {
    id: "north-east",
    label: "North-East",
    start: "Serangoon · Punggol",
    idea: "Compare a quick interchange lunch at NEX with a family meal at Waterway Point. Both are on the North East Line.",
    compare: "Pick the right Punggol stop",
    tip: "For Waterway Point, meet at Punggol station. Punggol Coast is a different stop. If someone is coming on the Circle Line, meeting at Serangoon removes a change of trains for them.",
    guides: [
      [
        "halal-food-nex-serangoon",
        "NEX above Serangoon interchange",
        "Agree on a floor before heading up from the Circle or North East line.",
      ],
    ],
    trail: ["/plan/weekends", "Plan a family weekend"],
  },
  {
    id: "north",
    label: "North",
    start: "Yishun · Woodlands · Sembawang",
    idea: "Meet in Yishun for coffee and cake, choose a restaurant in Woodlands or work out the cost of a mala bowl in Sembawang.",
    compare: "Choose a wing or a floor",
    tip: "Northpoint City spans two addresses. At Causeway Point, a street-level takeaway and a group dinner upstairs can share a postcode. Include the full unit when you send the meeting point.",
    guides: [
      [
        northArticle,
        "Northpoint City and Causeway Point",
        "Compare the two station malls by branch and use each restaurant’s own last-order time.",
      ],
      [
        "halal-mala-singapore",
        "Build a bowl at Bukit Canberra",
        "Check the stall rate and minimum first. Use the calculator before choosing the weight.",
      ],
    ],
    trail: ["/plan/hawkers#market-n011", "Check Bukit Canberra notices"],
  },
  {
    id: "west",
    label: "West",
    start: "Clementi · Jurong East · Boon Lay",
    idea: "Compare five western malls along the East West Line, from takeaway at Jurong Point to Korean barbecue in Clementi.",
    compare: "How much walking suits the group?",
    tip: "At Jurong East, JEM sits beside the station and Westgate is another option. Allow more walking time for IMM. At Boon Lay, JP1 and JP2 both have a basement, so a floor number alone can send friends to the wrong counter.",
    guides: [
      [
        "halal-food-jurong-east",
        "JEM, Westgate or IMM?",
        "Compare the three malls before setting off. If your group splits up, use Jurong East MRT as the meeting point.",
      ],
      [
        "jurong-point-halal-food",
        "Find the right half of Jurong Point",
        "For an early takeaway use JP1. For dinner, compare the options across both wings.",
      ],
    ],
    trail: ["/plan/buffets", "Compare two buffet quotes"],
  },
];
export const regionPath = (id: string) => "/plan/regions/" + id;
export const mallPath = (id: string) => "/plan/malls/" + id;
export type Branch = [
  name: string,
  unit: string,
  ref: string,
  detail: string,
  source: string,
  hours?: string,
];
type Store = {
  name: string;
  id: string;
  region: string;
  station: string;
  location: string;
  how: string;
  access: string;
  pick: string;
  family: string;
  services: string;
  prayer: [string, string, string];
  near: [string, string];
  rows: Branch[];
};
const ww = "https://www.waterwaypoint.com.sg/stores/",
  cm = "https://theclementimall.com/stores/",
  pp = "https://www.parkwayparade.com.sg/store-directory/",
  pr = "https://pasirrismall.com.sg/shop/";
export const centres: Store[] = [
  {
    id: "junction-8",
    name: "Junction 8",
    region: "central",
    station: "Bishan",
    location: "9 Bishan Place 579837",
    how: "Between Bishan MRT and the bus interchange. Use B1 for the takeaway counters or Level 1 for a table.",
    access: "https://www.capitaland.com/sg/malls/junction8/en/concierge.html",
    pick: "Collect pastries and curry puffs on the same basement stop. For a family meal, meet one floor up at Swensen’s. Good Bites is at Bishan Sports Hall, a separate destination.",
    family:
      "Nursing rooms are listed on B1, L2 and L3. Check the concierge notice for changes on L1.",
    services: "https://www.capitaland.com/sg/malls/junction8/en/concierge.html",
    prayer: ["An-Nahdhah", "9A Bishan Street 14", "an-nahdhah"],
    near: ["/plan/breakfast", "Weekend brunch in Bishan"],
    rows: [
      [
        "Old Chang Kee",
        "#B1-12",
        "EEBN20090011395",
        "Curry puffs to take away. Look for unit 12, without a K.",
        "https://www.capitaland.com/sg/malls/junction8/en/stores/old-chang-kee.html",
      ],
      [
        "Polar Puffs & Cakes",
        "#B1-K2",
        "EEBX20030010671",
        "Pastries or a cake collection at the kiosk. Confirm collection time before setting off.",
        "https://www.capitaland.com/sg/malls/junction8/en/stores/polar-puffs-cakes.html",
      ],
      [
        "Swensen’s Restaurant",
        "#01-39",
        "EERN21050012408",
        "A sit-down option for a main course and ice cream on Level 1.",
        "https://www.capitaland.com/sg/malls/junction8/en/stores/swensen-s.html",
        "11am–10.30pm daily",
      ],
      [
        "KFC",
        "#01-21",
        "EERN21110013007",
        "Fried chicken on Level 1, near the other quick-service counters.",
        "https://www.capitaland.com/sg/malls/junction8/en/stores/kfc.html",
      ],
    ],
  },
  {
    id: "waterway-point",
    name: "Waterway Point",
    region: "north-east",
    station: "Punggol",
    location: "83 Punggol Central 828761",
    how: "Use Exit A at Punggol MRT. Check the East or West Wing before taking a lift.",
    access: "https://www.waterwaypoint.com.sg/visit",
    pick: "For a group in the West Wing, compare chicken on Level 1 and Thai food on B1. For noodles, head to the East Wing. A B2 meeting point needs a wing name too.",
    family:
      "Happy Park is on Level 2. Check the family page for wet play arrangements. Customer service is on Level 2 in the West Wing.",
    services: "https://www.waterwaypoint.com.sg/family",
    prayer: ["Al-Islah", "30 Punggol Field", "al-islah"],
    near: [
      "/blog/halal-food-nex-serangoon",
      "Another North East Line meeting point",
    ],
    rows: [
      [
        "Encik Tan",
        "#B2-03",
        "EERN22010013410",
        "East Wing · local dishes two levels below ground.",
        ww + "encik-tan",
        "Listed as 24 hours. Confirm overnight access with the mall.",
      ],
      [
        "Sanook Kitchen",
        "#B1-13",
        "EERT20230000516",
        "West Wing · Thai dishes for a shared meal.",
        ww + "sanook-kitchen",
        "11am–10pm daily",
      ],
      [
        "Daily Chicken",
        "#01-66",
        "EERT26020000086",
        "West Wing · chicken on the ground floor.",
        ww + "daily-chicken",
        "11am–10pm daily",
      ],
      [
        "So Pho",
        "#01-28",
        "EERN21070012673",
        "East Wing · Vietnamese noodles on Level 1.",
        "https://www.sopho.com.sg/stores/",
        "11am–10pm, last order 9.30pm",
      ],
      [
        "Swensen’s Restaurant",
        "#02-35",
        "EERN21050012413",
        "West Wing · a sit-down meal or ice cream on the same level as the play area.",
        "https://swensens.com.sg/singapore/",
        "11am–10.30pm daily",
      ],
    ],
  },
  {
    id: "clementi-mall",
    name: "The Clementi Mall",
    region: "west",
    station: "Clementi",
    location: "3155 Commonwealth Avenue West 129588",
    how: "Linked to Clementi MRT and the bus interchange. Takeaway counters are on B1, with restaurant options on levels 4 and 5.",
    access: "https://theclementimall.com/visit-us/",
    pick: "Ha-Jun Korean and So Pho sit at consecutive unit numbers on Level 4. For a buffet, head up one floor to Seoul Garden. The B1 snack counters use K numbers.",
    family:
      "The mall lists nursing rooms on levels 3, 4 and 5. For a group with a pushchair, arrange to meet on the same floor as your restaurant.",
    services: "https://theclementimall.com/visit-us/",
    prayer: ["Darussalam", "3002 Commonwealth Avenue West", "darussalam"],
    near: ["/blog/halal-food-jurong-east", "Compare JEM, Westgate and IMM"],
    rows: [
      [
        "Munchi Pancakes",
        "#B1-K7",
        "EESB25100000127",
        "A pancake to take away from the basement kiosk.",
        cm + "munchi-pancakes/",
      ],
      [
        "Old Chang Kee",
        "#B1-K11",
        "EEBN20090011403",
        "Curry puffs at kiosk K11. Keep the K in the unit number.",
        cm + "old-chang-kee/",
      ],
      [
        "KFC",
        "#B1-32/33",
        "EERN21110013053",
        "Fried chicken at the double unit on B1.",
        cm + "kfc/",
      ],
      [
        "Ha-Jun Korean",
        "#04-33",
        "EERN22020013475",
        "A Korean meal on Level 4. Look for 33, not 33A.",
        cm + "ha-jun/",
      ],
      [
        "So Pho",
        "#04-34",
        "EERT26090000015",
        "Vietnamese noodles next door. This match is specific to unit 34.",
        cm + "so-pho/",
        "11am–10pm, last order 9.30pm",
      ],
      [
        "Seoul Garden",
        "#05-18",
        "EERT20230001301",
        "Tabletop grill and hotpot. Confirm the seating window before booking.",
        cm + "seoul-garden/",
      ],
    ],
  },
  {
    id: "parkway-parade",
    name: "Parkway Parade",
    region: "east",
    station: "Marine Parade",
    location: "80 Marine Parade Road 449269",
    how: "Use Exit 1 at Marine Parade MRT for the mall. The station and the shopping centre have different names.",
    access: "https://www.parkwayparade.com.sg/concierge/getting-here/",
    pick: "Stay on Level 1 for a takeaway, a sizzling plate or Thai dishes to share. For a sit-down meal with ice cream, meet downstairs by the double unit on B1.",
    family:
      "Nursing rooms are listed from B1 to L3. Ask the Level 2 concierge about hearing assistance. Check the current services list before relying on equipment hire.",
    services: "https://www.parkwayparade.com.sg/concierge/centre-services/",
    prayer: [
      "Abdul Aleem Siddique",
      "90 Lorong K Telok Kurau",
      "abdul-aleem-siddique",
    ],
    near: ["/blog/bedok-mall-halal-food", "Compare Bedok Mall by floor"],
    rows: [
      [
        "Swensen’s Restaurant",
        "#B1-33/34",
        "EERN21060012438",
        "The basement double unit for a family meal and ice cream.",
        pp + "swensens/",
        "11am–10.30pm daily",
      ],
      [
        "Old Chang Kee",
        "#01-14",
        "EEBN20090011388",
        "Takeaway snacks on Level 1.",
        pp + "old-chang-kee/",
        "10am–9pm daily",
      ],
      [
        "Sanook Kitchen",
        "#01-17",
        "EERN21040012311",
        "Thai dishes to share, also on Level 1.",
        pp + "sanook-kitchen/",
        "11am–10pm daily",
      ],
      [
        "Pepper Lunch",
        "#01-35A",
        "EERT20230000793",
        "A hot plate at 35A. Include the letter when sending the unit.",
        pp + "pepper-lunch/",
        "10am–10pm daily",
      ],
    ],
  },
  {
    id: "pasir-ris-mall",
    name: "Pasir Ris Mall",
    region: "east",
    station: "Pasir Ris",
    location: "7 Pasir Ris Central 519612",
    how: "Use Pasir Ris MRT. Set the meeting point to 7 Pasir Ris Central to avoid confusion with White Sands or Downtown East.",
    access: "https://pasirrismall.com.sg/explore-pasir-ris-mall/getting-here/",
    pick: "For coffee near the play areas choose Level 2. For a takeaway meet on Level 1. The café on B2 has its own unit. At a food court, look up the individual stall before ordering.",
    family:
      "Playgrounds are on Level 2 in the Central Greenway. The family facilities page lists nursing rooms on B2, B1 and Level 2.",
    services:
      "https://pasirrismall.com.sg/explore-pasir-ris-mall/family-favourites/",
    prayer: ["Al-Istighfar", "2 Pasir Ris Walk", "al-istighfar"],
    near: [
      "/blog/downtown-east-halal-food",
      "Eating before or after Wild Wild Wet",
    ],
    rows: [
      [
        "The Tree Cafe",
        "#B2-35",
        "EERT20250000794",
        "A café meal in a separate basement unit. Hours at 100AM do not apply here.",
        pr + "the-tree-cafe/",
      ],
      [
        "Lee Wee & Brothers",
        "#01-21",
        "EESB20240000773",
        "A takeaway counter on Level 1. Specify Pasir Ris Mall when collecting.",
        pr + "lee-wee-brothers/",
      ],
      [
        "Tim Hortons",
        "#02-64",
        "EERT26020000007",
        "Coffee on Level 2. Confirm holiday service before an early trip.",
        "https://timhortons.sg/restaurants",
        "Listed hours 8am–9.30pm",
      ],
    ],
  },
];
export const northern: Branch[] = [
  [
    "Cat & the Fiddle",
    "#01-155",
    "EEBN21120013009",
    "South Wing · cheesecake for collection.",
    "https://www.northpointcity.com.sg/stores/cat-and-the-fiddle",
  ],
  [
    "Kopi & Tarts",
    "#01-151",
    "EERT20230001123",
    "South Wing · coffee and tarts on the ground floor.",
    "https://www.northpointcity.com.sg/content/frasersexperience/npc/en/stores/kopi-and-tarts.html",
  ],
  [
    "Geláre",
    "#02-114",
    "EERN21020012129",
    "South Wing · a dessert stop upstairs.",
    "https://www.gelare.com.sg/contact-us/",
    "11.30am–9.30pm · last order 9pm",
  ],
  [
    "Old Chang Kee",
    "#01-K11",
    "EEBN20090011402",
    "A takeaway kiosk on Level 1.",
    "https://www.oldchangkee.com/outlets.htm",
  ],
  [
    "Swensen’s Restaurant",
    "#02-08/09",
    "EERN21060012440",
    "Family meals and ice cream on Level 2.",
    "https://swensens.com.sg/outlets/swensens-causeway-point/",
  ],
  [
    "Bali Thai Restaurant",
    "#05-05",
    "EERN21070012698",
    "Thai and Indonesian dishes for sharing on Level 5.",
    "https://www.balithai.com.sg/stores/",
    "11.30am–10pm · last order 9.30pm",
  ],
];
export function branch(
  row: Branch,
  slug: string,
  station: string,
  label: string,
  location: string,
  byMall = false,
): Place {
  const [name, unit, ref, detail, source, hours] = row;
  const floor = unit.slice(1).split("-")[0];
  return {
    name,
    ref,
    id: "branch|" + ref,
    slug,
    station,
    location: label + " · " + unit + " · " + location,
    group: byMall ? label : floor.startsWith("B") ? floor : "L" + Number(floor),
    detail,
    source,
    checked: slug === mallPath("waterway-point") ? "2026-12-26" : lookupDay,
    ...(hours ? { hours } : {}),
  };
}
export const northGuide: StopGuide = {
  slug: northArticle,
  label: "Northpoint City and Causeway Point",
  checked: lookupDay,
  places: northern.map((row, i) =>
    i < 3
      ? branch(
          row,
          northArticle,
          "Yishun",
          "Northpoint City",
          "1 Northpoint Drive 768019",
          true,
        )
      : branch(
          row,
          northArticle,
          "Woodlands",
          "Causeway Point",
          "1 Woodlands Square 738099",
          true,
        ),
  ),
};
export const centreGuide = (s: Store): StopGuide => ({
  label: s.name,
  slug: mallPath(s.id),
  checked: s.id === "waterway-point" ? "2026-12-26" : lookupDay,
  places: s.rows.map((r) =>
    branch(r, mallPath(s.id), s.station, s.name, s.location),
  ),
});
export const activeChecks = (posts: BlogPost[]) =>
  [
    ...logbook(posts), ...mallChecks,...posts.flatMap(p=>reportGuide(p)??[]),
    ...centres.map(centreGuide),
    ...(posts.some((p) => p.slug === northArticle && !p.noindex)
      ? [northGuide]
      : []),
  ].sort((a, b) => a.label.localeCompare(b.label));
export function destinations(posts: BlogPost[], mall: boolean): Area[] {
  return [
    ...areas(posts, mall),
 ...neighbourhoods.map(m=>({mall:m.name,station:m.station,slug:regionalUrl(m),note:m.approach})),
 ...posts.flatMap(p=>!p.noindex?(reports[p.slug]||[]).filter(m=>["Bugis+","Bugis Junction","Our Tampines Hub","The Centrepoint"].includes(m.name)).map(m=>({mall:m.name,station:m.station,slug:p.slug,note:m.approach})):[]),
    ...centres.map((s) => ({
      mall: s.name,
      station: s.station,
      slug: mallPath(s.id),
      note: s.how,
    })),
  ].sort((a, b) =>
    mall ? a.mall.localeCompare(b.mall) : a.station.localeCompare(b.station),
  );
}
export const islandUrls = [
  "/plan/regions",
  "/plan/hawkers",
  ...districts.map((r) => regionPath(r.id)),
  ...centres.map((c) => mallPath(c.id)),
];
export function discoveryIndex(posts: BlogPost[]) {
  const index = guideIndex(posts);
  const choices = destinations(posts, false);
  for (const p of index) {
    const names = choices
      .filter((a) => a.slug === p.slug)
      .map((a) => stationCodes(a.station));
    p.terms += " " + normalize(names.join(" "));
    const buildings=reports[p.slug];
 if(buildings){
 const aliases=buildings.flatMap(m=>[normalize(m.name),normalize(m.station)]);
 p.places=[...(p.places||[]),...aliases];
 p.terms+=" "+normalize([...aliases,...buildings.flatMap(m=>m.options.flatMap(o=>[o.name,o.detail,o.unit])),...(p.slug==="halal-food-bugis-arab-street"?["bugis plus all things delicious"]:[])].join(" "));
 }
 if (p.slug === northArticle)
      p.terms += " " + normalize(northern.map((b) => b[0]).join(" "));
  }
  const entries: ReturnType<typeof guideIndex> = [
    ...pairs.map(p=>({slug:p.path,title:p.name,terms:normalize(p.name+" comparison vs halal singapore"),places:[normalize(p.name)]})),
    ...brands.map(b=>({
      slug:b.path,title:b.question,places:[normalize(b.name),normalize(b.slug)],
      terms:normalize(b.question+" "+b.slug+" halal certified singapore "+b.name.replaceAll(" ",""))
    })),
    ...index,
 ...neighbourhoods.map(m=>({
 slug:regionalUrl(m),title:m.name+" · "+m.station+" MRT",
 places:[m.name,m.station,stationCodes(m.station)].map(normalize),
 terms:normalize([m.name,m.station,m.address,stationCodes(m.station),"halal food singapore",m.name==="The Shoppes at Marina Bay Sands"?"MBS":"",...m.options.map(o=>o.name+" "+o.detail)].join(" "))
 })),
    ...centres.map((s) => ({
      slug: mallPath(s.id),
      title: s.name + " · " + s.station + " MRT",
      places: [s.station, s.name, stationCodes(s.station)].map(normalize),
      terms: normalize(
        [
          s.station,
          s.name,
          stationCodes(s.station),
          s.location,
          "halal food singapore",
          ...s.rows.map((r) => r[0] + " " + r[3]),
        ].join(" "),
      ),
    })),
    ...districts.map((r) => ({
      slug: regionPath(r.id),
      title: "Halal food in " + r.label + " Singapore",
      places: [normalize(r.label), normalize(r.label + " Singapore")],
      terms: normalize(r.label + " Singapore halal food region"),
    })),
    {
      slug: "/plan/hawkers",
      title: "Hawker centres and market closures",
      places: [
        "hawker centres",
        "market",
        "market closure",
        "market closures",
        "hawker centre cleaning",
      ],
      terms:
        "food market markets hawker hawkers centre centres cleaning closure closures dates singapore halal",
    },
  ];
  for (const entry of entries) {
    const stations = new Set(choices.filter((a) => a.slug === entry.slug).map((a) => a.station));
    if (stations.size) entry.stations = [...stations];
    // Matching uses unordered keywords. Deduplicate repeated descriptions and
    // keep individual serialized string fields short for static preview readers.
    const chunks: string[] = [];
    let chunk = "";
    for (const word of new Set(entry.terms.split(" "))) {
      if (!word) continue;
      if (chunk.length + word.length >= 880) {
        chunks.push(chunk);
        chunk = "";
      }
      chunk += (chunk ? " " : "") + word;
    }
    chunks.push(chunk);
    entry.terms = chunks[0];
    if (chunks.length > 1) entry.extraTerms = chunks.slice(1);
  }
  return entries;
}
