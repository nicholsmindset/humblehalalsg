import type { BlogPost } from "./blog";

type Stop = readonly [name: string, unit: string, detail: string];
type Guide = {
  kind: "floor" | "mall";
  checked: string;
  sections: { label: string; stops: Stop[] }[];
};

// Reading aids for the published guides, never a live status or a new verification.
// The publishing preflight separately checks the reviewed claims and outlet identities.
const summaries: Record<string, Guide> = {
  "halal-food-nex-serangoon": {
  "kind": "floor",
  "checked": "2026-12-26",
  "sections": [
    {
      "label": "B2",
      "stops": [
        [
          "Mr Bean",
          "#B2-04",
          "Soya drink"
        ],
        [
          "Stuff’d",
          "#B2-47A",
          "Wrap or bowl"
        ]
      ]
    },
    {
      "label": "B1",
      "stops": [
        [
          "Pepper Lunch",
          "#B1-45",
          "Restaurant"
        ]
      ]
    },
    {
      "label": "L2",
      "stops": [
        [
          "Swensen’s",
          "#02-07/08",
          "Dinner and ice cream"
        ]
      ]
    },
    {
      "label": "L4",
      "stops": [
        [
          "Pepper Lunch Express",
          "#04-36/37",
          "Food Junction · S18"
        ]
      ]
    }
  ]
},
  "halal-food-vivocity-harbourfront": {
  "kind": "floor",
  "checked": "2026-12-26",
  "sections": [
    {
      "label": "B2",
      "stops": [
        [
          "Polar Puffs & Cakes",
          "#B2-K5",
          "Pastries"
        ],
        [
          "Stuff’d",
          "#B2-K17",
          "Wraps"
        ],
        [
          "Encik Tan",
          "#B2-45",
          "Curry rice"
        ]
      ]
    },
    {
      "label": "L1",
      "stops": [
        [
          "Poulét",
          "#01-175",
          "Roast chicken"
        ]
      ]
    },
    {
      "label": "L2",
      "stops": [
        [
          "Swensen’s Unlimited",
          "#02-117",
          "Buffet"
        ]
      ]
    }
  ]
},
  "downtown-east-halal-food":{
    kind:"mall",checked:"2026-12-26",
    sections:[
      {label:"E!Hub",stops:[["Swensen’s","#02-121/122","Hot meals and ice cream"]]}
    ]
  },
  "jurong-point-halal-food":{
    kind:"mall",checked:"2026-12-07",
    sections:[
      {label:"JP1",stops:[["Crave","#B1-03","Nasi lemak"],["Polar Puffs & Cakes","#B1-11","Curry puffs"],["Nando’s","#02-32/33","Peri-peri chicken"]]},
      {label:"JP2",stops:[["Swensen’s","#B1-64","Mains and dessert"],["Sanook Kitchen","#B1-65/66/67","Thai dishes to share"]]}
    ]
  },
  "halal-food-jewel-changi-airport":{
    kind:"floor",checked:"2026-12-06",
    sections:[
      {label:"B2",stops:[["A&W","#B2-209","Burgers and waffles"]]},
      {label:"L1",stops:[["Poulet Bijou","#01-227","Roast chicken"]]},
      {label:"L3",stops:[["Tambuah Mas","#03-225/226","Indonesian dishes"]]}
    ]
  },
  "bedok-mall-halal-food": {
    kind: "floor",
    checked: "2026-12-16",
    sections: [
      {
        label: "B2",
        stops: [
          ["Old Chang Kee", "#B2-K4", "Curry puffs"],
          ["CRAVE", "#B2-22", "Nasi lemak"],
          ["Sanook Kitchen", "#B2-44", "Thai dishes to share"],
        ],
      },
      { label: "B1", stops: [["Encik Tan", "#B1-41/42", "Fishball noodles"]] },
      { label: "L1", stops: [["Swensen’s", "#01-77", "Family meals and ice cream"]] },
    ],
  },
  "halal-food-paya-lebar": {
    kind: "mall",
    checked: "2026-12-07",
    sections: [
      {
        label: "PLQ Mall",
        stops: [
          ["Sukiya", "#B1-15/16", "Beef bowls"],
          ["Sanook Kitchen", "#03-28/29", "Thai dishes to share"],
        ],
      },
      {
        label: "Paya Lebar Square",
        stops: [
          ["Fitra Chicken Rice", "#B1-51", "Bagus, stall 9"],
          ["Halim’s Fish Soup", "#B1-51", "Bagus, stall 3"],
          ["Crave", "#B1-45", "Takeaway counter"],
        ],
      },
      {
        label: "SingPost Centre",
        stops: [
          ["Thunder Tea Rice", "#B1-162/163", "Hakka lei cha"],
          ["Swensen’s", "#02-136/137", "Mains and ice cream"],
        ],
      },
    ],
  },
  "geylang-serai-market-halal-food": {
    kind: "floor",
    checked: "2026-12-11",
    sections: [
      {
        label: "L2",
        stops: [
          ["TAKDeNAMA", "#02-110", "Nasi goreng"],
          ["The Original Vadai", "#02-166", "Prawn vadai"],
        ],
      },
      {
        label: "L1",
        stops: [
          ["Evertop", "#01-210", "Chicken rice at Mr Teh Tarik"],
          ["Fishball Noodle (S1)", "#01-210", "Stall 1 at Mr Teh Tarik"],
        ],
      },
    ],
  },
};

export function guideStops(post: BlogPost) {
  const summary = summaries[post.slug];
  if (!summary || post.noindex) return;
  const text = [post.answer, ...post.sections.flatMap((section) => [...(section.body ?? []), ...(section.bullets ?? [])])]
    .join(" ")
    .toLowerCase();
  const date = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Singapore",
  }).format(new Date(summary.checked));
  if (!text.includes("muis") || !text.includes(date.toLowerCase())) return;
  if (
    !summary.sections.every((group) =>
      group.stops.every(
        ([name, unit]) => text.includes(name.toLowerCase()) && text.includes(unit.toLowerCase()),
      ),
    )
  )
    return;
  return summary;
}
