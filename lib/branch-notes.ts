import type { BlogPost } from "./blog";
import type { Place } from "./plan";
export const checked = "2026-12-16";
export const register = "https://halal.muis.gov.sg/halal/establishments";
export const breakfast = "best-halal-breakfast-singapore";
// Matched by trading name AND unit. These dates describe a lookup, not a validity period.
type Note = [
  name: string,
  location: string,
  station: string,
  ref: string,
  detail: string,
  hours: string,
  source: string,
  group?: string,
];
const data: Record<string, Note> = {
  crave: [
    "CRAVE",
    "Jurong Point 1 · 1 Jurong West Central 2 #B1-03",
    "Boon Lay",
    "EEBN21050012334",
    "Nasi lemak. Use the JP1 counter for an early takeaway.",
    "Daily from 7am",
    "https://sg.linkreit.com/malls/jurong-point/stores/crave/",
    "7am",
  ],
  arab: [
    "All Things Delicious",
    "34 Arab Street #01-01",
    "Bugis",
    "EERX21070012654",
    "Scrambled eggs on sourdough from S$16.90 on the ordering menu. Check the dine-in price separately.",
    "From 8am. Check the café’s closure notices.",
    "https://allthingsdelicious.sg/pages/our-location",
    "8am",
  ],
  vadai: [
    "The Original Vadai",
    "Geylang Serai Market · 1 Geylang Serai #02-166",
    "Paya Lebar",
    "EEHK20220000859",
    "Prawn vadai · S$1.60 on the online menu. Counter prices may differ.",
    "Tue–Sun 8am–3.45pm. Check market cleaning dates.",
    "https://theoriginalvadai.sg/index.php?route=information/contact",
    "8am",
  ],
  pasirRis: [
    "Tim Hortons",
    "Pasir Ris Mall · 7 Pasir Ris Central #02-64",
    "Pasir Ris",
    "EERT26020000007",
    "Meet for coffee on Level 2 by Pasir Ris MRT. Allow time to travel from the mall to Downtown East.",
    "Daily from 8am",
    "https://timhortons.sg/restaurants",
    "8am",
  ],
  plq: [
    "Sukiya",
    "PLQ Mall · 10 Paya Lebar Road #B1-15/16",
    "Paya Lebar",
    "EERT25100000140",
    "A rice bowl for a savoury start. Use the PLQ Mall basement.",
    "Daily from 8am",
    "https://www.payalebarquarter.com/directory/mall/sukiya/",
    "8am",
  ],
  jewel: [
    "A&W",
    "Jewel · 78 Airport Boulevard #B2-209",
    "Changi Airport",
    "EERN21110013210",
    "Waffles on the public side of the airport. Allow time to clear immigration if connecting.",
    "Daily from 8am",
    "https://www.jewelchangiairport.com/en/dine/a-w.html",
    "8am",
  ],
  polar: [
    "Polar Puffs & Cakes",
    "Jurong Point 1 · 1 Jurong West Central 2 #B1-11",
    "Boon Lay",
    "EEBN20040011251",
    "A pastry for the train ride home or a cake for collection. Confirm the design and pickup time.",
    "Daily from 8.30am",
    "https://sg.linkreit.com/malls/jurong-point/stores/polar-puffs-and-cakes/",
    "8.30am",
  ],
  good: [
    "Good Bites",
    "Bishan Sports Hall · 5 Bishan Street 14 #03-01",
    "Bishan",
    "EERN21060012501",
    "Use the weekend brunch menu. Weekday opening hours are different.",
    "Sat, Sun and public holidays · brunch 9am–4pm",
    "https://www.goodbites.com.sg/",
    "Weekend 9am",
  ],
  dim: [
    "The Dim Sum Place",
    "The Centrepoint · 176 Orchard Road #B1-07",
    "Somerset",
    "EERT20220000951",
    "DSP egg tarts · S$6.90 on the restaurant menu. Check the portion size before sharing.",
    "Mon–Thu from 10.30am · Fri–Sun from 10am",
    "https://www.thedimsumplace.sg/our-menu/",
    "10am+",
  ],
  tree: [
    "The Tree Cafe",
    "100AM · 100 Tras Street #01-01",
    "Tanjong Pagar",
    "EERT26050000057",
    "For late brunch only. The branch page lists an 11.30am opening, so confirm the breakfast menu before travelling.",
    "Listed hours 11.30am–9.30pm",
    "https://www.thetreecafesg.com/location-100am",
    "10am+",
  ],
  bbq: [
    "Seoul Garden",
    "Marina Square · 6 Raffles Boulevard #03-210",
    "Promenade",
    "EERN21120013323",
    "Korean grill and hotpot at one table. Ask which buffet tier includes your preferred cuts.",
    "",
    "https://www.marinasquare.com.sg/stores/205",
  ],
  steak: [
    "Steak 99",
    "Plaza Singapura · 68 Orchard Road #04-65",
    "Dhoby Ghaut",
    "EERT26010000086",
    "Lava stone steak. Ask about the weight and included sides before comparing prices.",
    "",
    "https://www.capitaland.com/sg/en/shop/malls/stores/steak-99.html",
  ],
  mala: [
    "Add More Mala Hot Pot",
    "Bukit Canberra Hawker Centre · 21 Canberra Link #01-49",
    "Sembawang",
    "EEHK20240000124",
    "Use stall 49. Confirm the minimum weight and separate meat and vegetable rates before filling your bowl.",
    "",
    "https://bukitcanberrahc.sg/",
  ],
  ramen: [
    "Ichikokudo",
    "Suntec City · 3 Temasek Boulevard #B1-135",
    "Esplanade",
    "EERN22020013483",
    "Hokkaido ramen in the North Wing. Use the basement unit number when meeting friends.",
    "",
    "https://www.ichikokudo.com/locations",
  ],
};
export const menu: Record<string, string> = {
  arab: "https://restaurant.allthingsdelicious.sg/collections/all-day-breakfast",
  vadai: "https://theoriginalvadai.sg/",
  dim: data.dim[6],
};
export const morning = Object.keys(data).filter((k) => data[k][7]);
export const picks: Record<string, string[]> = {
  "halal-cakes-bakeries-singapore": ["polar", "arab"],
  "best-halal-cafes-singapore": ["arab", "good", "tree"],
  "halal-food-orchard-road": ["dim", "steak"],
  "halal-food-suntec-marina-square": ["ramen", "bbq"],
  "halal-dim-sum-singapore": ["dim"],
  "halal-steak-singapore": ["steak"],
  "halal-korean-food-singapore": ["bbq"],
  "halal-korean-bbq-singapore": ["bbq"],
  "halal-steamboat-hotpot-singapore": ["bbq"],
  "halal-buffet-guide-singapore": ["bbq"],
  "halal-mala-singapore": ["mala"],
  "halal-food-bugis-arab-street": ["arab"],
};
export function pick(key: string, slug: string): Place {
  const [name, location, station, ref, detail, hours, source, group] = data[key];
  return {
    id: "branch|" + ref,
    slug,
    name,
    location,
    station,
    ref,
    detail,
    hours,
    source,
    menu: menu[key],
    group: group || "",
    checked: slug === breakfast ? "2026-12-26" : checked,
  };
}
export function byTopic(slug: string) {
  return (picks[slug] || []).map((k) => pick(k, slug));
}
export function allChoices(posts: BlogPost[]) {
  const seen = new Map<string, Place>();
  for (const post of posts.filter((p) => !p.noindex))
    for (const place of byTopic(post.slug)) seen.set(place.id, place);
  return [...seen.values()];
}
export const evidence: Record<string, [string, string, string, string][]> = {
  "halal-food-nex-serangoon": [
    [
      "Mr Bean",
      "#B2-04",
      "EESB20250000014",
      "Serangoon"
    ],
    [
      "Stuff’d",
      "#B2-47A",
      "EEBN21110012924",
      "Serangoon"
    ],
    [
      "Pepper Lunch",
      "#B1-45",
      "EERT20240001173",
      "Serangoon"
    ],
    [
      "Swensen’s",
      "#02-07/08",
      "EERN21050012409",
      "Serangoon"
    ],
    [
      "Pepper Lunch Express",
      "#04-36/37",
      "EEHK20250000573",
      "Serangoon"
    ]
  ],
  "halal-food-vivocity-harbourfront": [
    [
      "Stuff’d",
      "#B2-K17",
      "EESB20250000115",
      "HarbourFront"
    ],
    [
      "Polar Puffs & Cakes",
      "#B2-K5",
      "EESB20250000678",
      "HarbourFront"
    ],
    [
      "Encik Tan",
      "#B2-45",
      "EERT25120000006",
      "HarbourFront"
    ],
    [
      "Poulét",
      "#01-175",
      "EERN21110013064",
      "HarbourFront"
    ],
    [
      "Swensen’s Unlimited",
      "#02-117",
      "EERT20250000409",
      "HarbourFront"
    ]
  ],
  "bedok-mall-halal-food": [
    ["Old Chang Kee", "#B2-K4", "EEBN20090011408", "Bedok"],
    ["CRAVE", "#B2-22", "EEHN21050012344", "Bedok"],
    ["Sanook Kitchen", "#B2-44", "EERN21040012310", "Bedok"],
    ["Encik Tan", "#B1-41/42", "EERN22010013414", "Bedok"],
    ["Swensen’s", "#01-77", "EERN21060012439", "Bedok"],
  ],
  "halal-food-jewel-changi-airport": [
    ["A&W", "#B2-209", "EERN21110013210", "Changi Airport"],
    ["Poulet Bijou", "#01-227", "EERT20220000431", "Changi Airport"],
    ["Tambuah Mas", "#03-225/226", "EERT20250000509", "Changi Airport"],
  ],
  "jurong-point-halal-food": [
    ["Crave", "#B1-03", "EEBN21050012334", "Boon Lay"],
    ["Polar Puffs & Cakes", "#B1-11", "EEBN20040011251", "Boon Lay"],
    ["Nando’s", "#02-32/33", "EERN21110013071", "Boon Lay"],
    ["Swensen’s", "#B1-64", "EERN21050012407", "Boon Lay"],
    ["Sanook Kitchen", "#B1-65/66/67", "EERN21040012315", "Boon Lay"],
  ],
  "geylang-serai-market-halal-food": [
    ["TAKDeNAMA", "#02-110", "EEHK20220000456", "Paya Lebar"],
    ["The Original Vadai", "#02-166", "EEHK20220000859", "Paya Lebar"],
    ["Evertop", "#01-210", "EEHK25100000040", "Paya Lebar"],
    ["Fishball Noodle (S1)", "#01-210", "EEHK20230000279", "Paya Lebar"],
  ],
  "downtown-east-halal-food": [
    ["Swensen’s", "#02-121/122", "EERN21050012414", "Pasir Ris"],
  ],
  "halal-food-paya-lebar": [
    ["Sukiya", "#B1-15/16", "EERT25100000140", "Paya Lebar"],
    ["Sanook Kitchen", "#03-28/29", "EERT20220001029", "Paya Lebar"],
    ["Fitra Chicken Rice", "#B1-51", "EEHK26110000124", "Paya Lebar"],
    ["Halim’s Fish Soup", "#B1-51", "EEHK26060000044", "Paya Lebar"],
    ["Crave", "#B1-45", "EERN21050012398", "Paya Lebar"],
    ["Thunder Tea Rice", "#B1-162/163", "EERT20240001003", "Paya Lebar"],
    ["Swensen’s", "#02-136/137", "EERN21060012434", "Paya Lebar"],
  ],
};
const bedokSources:Record<string,string> = {
  EEBN20090011408:"old-chang-kee", EEHN21050012344:"crave-stuff-d",
  EERN21040012310:"sanook-kitchen", EERN22010013414:"encik-tan", EERN21060012439:"swensen-s",
};
export function branchMatch(slug: string, name: string, unit: string) {
  const record = evidence[slug]?.find(([n, u]) => n === name && unit === u);
  return record ? { id: "branch|" + record[2], ref: record[2], station: record[3], checked: (slug === "downtown-east-halal-food" || slug === "halal-food-nex-serangoon" || slug === "halal-food-vivocity-harbourfront") ? "2026-12-26" : checked,
    ...(bedokSources[record[2]] ? {source:"https://www.capitaland.com/sg/malls/bedokmall/en/stores/"+bedokSources[record[2]]+".html"} : {}) } : undefined;
}
