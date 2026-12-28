import type {BlogPost} from "./blog";
type Choice = readonly [destination: string, label: string, when: RegExp];
const onward: Record<string, Choice> = {
 "jurong-point-halal-food":["halal-food-jurong-east","Going to Jurong East? Compare Jem, Westgate and IMM",/Boon Lay|Jurong East/i],
 "halal-steak-singapore":["halal-food-orchard-road","Find the Plaza Singapura steak branch from Dhoby Ghaut",/Plaza Singapura|steak cut/i],
 "halal-korean-bbq-singapore":["halal-food-suntec-marina-square","Find the Level 3 grill at Marina Square",/Marina Square|Seoul Garden|buffet/i],
 "halal-buffet-guide-singapore":["halal-food-suntec-marina-square","Check the Marina Square weekday lunch calculation",/Marina Square|Seoul Garden|grill/i],
 "best-halal-breakfast-singapore":["halal-food-bugis-arab-street","Compare Arab Street with the two Bugis malls",/All Things Delicious/],
 "downtown-east-halal-food":["halal-food-tampines","Swimming at Our Tampines Hub instead? Find dinner after training",/swim|pool|water park/i],
 "best-halal-cafes-singapore":["halal-food-bugis-arab-street","Find the breakfast address on Arab Street",/Arab Street|All Things Delicious|Kampong/i],
 "halal-korean-food-singapore":["halal-food-tampines","Check Namu Bulgogi’s last order at Tampines 1",/bulgogi|Korean|grill/i]
};
// These are editorial decisions per section, not a general keyword auto-linker.
// Prefer a matching heading. Fall back to an explicit mention in the prose.
const context: Record<string, Choice[]> = {
  "halal-food-jewel-changi-airport": [
    ["prayer-rooms-changi-airport","Find the right prayer room before or after immigration",/prayer stop/i],
  ],
  "prayer-rooms-changi-airport": [
    ["halal-food-jewel-changi-airport","Plan a meal on Jewel’s public side",/at Jewel/i],
  ],
  "halal-airline-meals-singapore": [
    ["halal-snacks-singapore","Compare individually packed backups for the journey",/pack a practical backup/i],
  ],
  "best-halal-breakfast-singapore": [
    ["halal-food-jewel-changi-airport","Check Jewel’s opening times before an early flight",/A&W.*Changi/i],
    ["geylang-serai-market-halal-food","Compare the market and eating house at Geylang Serai",/vadai.*Paya Lebar/i],
  ],
  "halal-food-paya-lebar": [
    ["geylang-serai-market-halal-food","Going to the market instead? Find 1 Geylang Serai",/which mall/i],
  ],
  "halal-food-bugis-arab-street": [
    ["mediterranean-food-singapore","What to ask before ordering a Mediterranean platter",/Haji Lane/i],
  ],
  "halal-food-jurong-east": [
    ["halal-vietnamese-food-singapore","Ordering pho? Check the broth separately from the topping",/So Pho|Vietnamese/i],
  ],
  "halal-food-suntec-marina-square": [
    ["halal-sushi-japanese-singapore","What to check in a bowl of ramen",/ramen|Ichikokudo/i],
  ],
  "halal-food-funan-raffles-city": [
    ["halal-food-suntec-marina-square","Continuing to Marina Square? Compare the approaches",/Raffles City$/i],
  ],
  "halal-food-nex-serangoon": [
    ["halal-food-vivocity-harbourfront","Heading down the North East Line? Compare a meal at HarbourFront",/getting there/i],
  ],
  "halal-food-vivocity-harbourfront": [
    ["halal-food-nex-serangoon","Meeting further up the North East Line? Check NEX at Serangoon",/getting there/i],
  ],
  "halal-food-northpoint-causeway-point": [
    ["nasi-ambeng-delivery-singapore","Check costs and portions before ordering a shared rice platter",/Northpoint City, Yishun/i],
  ],
  "halal-food-delivery-singapore": [
    ["nasi-padang-singapore-guide","Choose dishes for a nasi padang order",/nasi padang/i],
    ["nasi-ambeng-delivery-singapore","Compare nasi ambeng portions and delivery charges",/family meals/i],
  ],
  "halal-catering-singapore-guide": [
    ["halal-holiday-season-food-singapore","Check a year-end meal quote for twelve against a minimum of fifteen",/booking peak dates/i],
    ["aqiqah-singapore-guide","What to ask an aqiqah provider before booking",/aqiqah/i],
    ["malay-wedding-cost-singapore","Fit the catering quote into a wedding budget",/what to budget/i],
  ],
  "halal-imported-groceries-singapore": [
    ["halal-chocolate-singapore","Check the centres in an assorted chocolate box",/similar chocolat/i],
  ],
  "halal-office-potluck-singapore": [
    ["halal-snacks-singapore","Count individually packed snacks for a group",/balance the menu/i],
  ],
  "halal-ice-cream-singapore": [
    ["halal-desserts-singapore-guide","Compare other desserts for a birthday gathering",/birthday order/i],
  ],
  "halal-holiday-season-food-singapore": [
    ["halal-catering-singapore-guide","Check what the caterer includes in the quote",/price the seats/i],
  ],
  "halal-desserts-singapore-guide": [
    ["halal-food-northpoint-causeway-point","Yishun or Woodlands? Compare Northpoint City and Causeway Point",/Northpoint/i],
    ["halal-ice-cream-singapore","Check the tub, cone and toppings separately",/what to check in mousse/i],
  ],
  "halal-high-tea-singapore": [
    ["halal-fine-dining-singapore","Comparing a celebration dinner instead? Check the booking terms",/occasion and budget/i],
  ],
  "halal-buffet-guide-singapore": [
    ["halal-high-tea-singapore","Compare an afternoon tea set with a buffet",/types of halal buffet/i],
  ],
  "halal-fine-dining-singapore": [
    ["halal-high-tea-singapore","Consider afternoon tea for an earlier celebration",/occasion|celebration|birthday/i],
  ],
  "halal-steak-singapore": [
    ["halal-meat-singapore-guide","Cooking at home? Compare cuts by usable weight",/cuts|steak|weight/i],
  ],
  "halal-steamboat-hotpot-singapore": [
    ["halal-mala-singapore","Compare soup with dry mala and check the price by weight",/mala|soup/i],
  ],
  "halal-korean-bbq-singapore": [
    ["halal-mookata-singapore","Compare cooking on a Korean grill and a mookata dome",/what to order/i],
  ],
  "halal-mala-singapore": [
    ["halal-steamboat-hotpot-singapore","Check the broth when sharing a hotpot",/mala hotpot/i],
  ],
  "halal-food-tampines": [
    ["halal-western-food-singapore","Compare Western mains, sides and portions",/fish and chips/i],
  ],
  "nasi-ambeng-delivery-singapore": [
    ["halal-peranakan-food-singapore","Ordering shared dishes instead? Plan a Peranakan meal for four",/how many pieces reach each table/i],
  ],
  "malay-wedding-cost-singapore": [
    ["malay-wedding-customs-checklist","Match your spending plan to the ceremonies",/money actually goes/i],
  ],
  "malay-wedding-customs-checklist": [
    ["songkok-kopiah-singapore","Choosing a songkok for the wedding",/guest etiquette/i],
  ],
  "waktu-solat-singapore": [
    ["doa-buka-puasa-niat-puasa","Breaking the fast at Maghrib? Read the guide to doa buka puasa",/Maghrib/i],
    ["doa-qunut-guide","When is qunut recited during Subuh?",/five daily prayers/i],
    ["doa-dhuha-guide","Check the Dhuha window after sunrise",/today.s waktu solat/i],
  ],
  "doa-selepas-solat": [
    ["doa-dhuha-guide","Read about the supplication after Dhuha",/where to learn/i],
  ],
  "doa-dhuha-guide": [
    ["doa-selepas-solat","A guide to recitations after prayer",/after solat Dhuha/i],
  ],
  "how-to-check-muis-halal-certification": [
    ["what-is-halal-singapore","How halal, ownership and certification differ",/certificate|scheme/i],
  ],
  "halal-hawker-centre-guide-singapore": [
    ["what-is-halal-singapore","Understand halal terms on food signs",/different descriptions/i],
  ],
};

// Only add these links when the publication supplies the live article list.
// Editors can stage either side first. The slug check does not certify a venue.
const followUp: Record<string, Choice> = {
  "halal-food-nex-serangoon": ["how-to-check-muis-halal-certification", "How to check a food court stall separately", /Food Junction/i],
  "halal-food-vivocity-harbourfront": ["halal-buffet-guide-singapore", "What to check before booking a buffet", /buffet lasts|buffet for/i],
  "halal-high-tea-singapore": ["how-to-check-muis-halal-certification", "Check which kitchen a certificate covers", /check the lounge|verify the venue/i],
  "halal-catering-singapore-guide": ["how-to-check-muis-halal-certification", "How to verify the catering kitchen", /kitchen will prepare|choose your caterer/i],
};

const pathOf = (href: string) =>
  href.replace(/^https?:\/\/(?:www\.)?humblehalal\.com(?=\/)/i, "").split(/[?#]/)[0].replace(/\/$/, "");

// Show dining links only when the destination is in the published article list.
const diningLinks: Record<string, Choice[]> = {
  "halal-food-orchard-road": [
    ["halal-food-ion-orchard", "Find six ION Orchard stops on B3 and B4", /^Orchard MRT for three B4 collections$/i],
  ],
  "halal-food-tampines": [
    ["halal-food-24-hours-singapore", "Check which noodles are available after midnight at the Hub", /^Dinner after a swim at Our Tampines Hub$/i],
    ["new-halal-restaurants-singapore", "See when IM QALB takes its last order at Tampines Mall", /^Tampines Mall for a family lunch$/i],
  ],
  "swensens-unlimited-vivocity-child-buffet-prices": [
    ["best-halal-restaurants-singapore", "Compare breakfast, brunch and family lunch options", /^Which sitting keeps the family under S\$150\?$/i],
  ],
  "halal-food-bugis-arab-street": [
    ["halal-ramen-singapore", "Eating later? Check the ramen kitchen on North Bridge Road", /^The 15 minutes that change a dinner plan$/i],
  ],
  "halal-food-suntec-marina-square": [
    ["halal-thai-food-singapore", "Choose between two Thai kitchens on B1 at Suntec", /^A gap between sessions at Suntec$/i],
  ],
  "halal-pen-cai-singapore": [
    ["halal-seafood-zi-char-singapore", "For a smaller table, price three zi char dishes for four", /^Eight seats and six scallops$/i],
  ],
};

const seasonLinks: Record<string, readonly [string, string, string]> = {
  "halal-catering-singapore-guide": [
    "halal-yusheng-singapore",
    "Check the order minimum for one yusheng platter",
    "What to budget for delivery and GST"
  ],
  "halal-office-potluck-singapore": [
    "halal-cny-reunion-dinner-singapore",
    "Plan a reunion dinner for eight in a small flat",
    "Balance the menu with a worked example"
  ],
  "halal-imported-groceries-singapore": [
    "halal-pen-cai-singapore",
    "Check the stock and sauces in a pen cai order",
    "Read the ingredients in context"
  ],
  "ramadan-singapore-2026-guide": [
    "ramadan-bazaars-singapore",
    "See the reported 2027 Ramadan bazaar dates",
    "A bazaar stall can move between editions"
  ],
  "halal-food-delivery-singapore": [
    "ramadan-tingkat-singapore",
    "Compare eight and ten Ramadan deliveries",
    "Halal tingkat and recurring meal delivery"
  ],
  "halal-buffet-guide-singapore": [
    "iftar-buffets-singapore",
    "Compare the iftar bill for nine and ten adults",
    "What to check before you book"
  ],
  "halal-food-orchard-road": [
    "halal-food-plaza-singapura",
    "Find four Plaza Singapura outlets by floor",
    "Dhoby Ghaut for dinner before changing trains"
  ],
  "halal-food-vivocity-harbourfront": [
    "swensens-unlimited-vivocity-child-buffet-prices",
    "Compare the family buffet bill as children grow older",
    "What two adults and an eight-year-old pay for lunch"
  ]
};

export function guideContext(post: BlogPost, _index?: number, live?: BlogPost[]): BlogPost {
  if (post.noindex) return post;
  // Keep the previous season’s archive out of the everyday prayer guide.
  if (post.slug === "doa-buka-puasa-niat-puasa") {
    return {...post, sections: post.sections.map(s => !s.links ? s : {...s, links: s.links.map(link =>
      pathOf(link.href) === "/blog/ramadan-singapore-2026-guide"
        ? {href:"/plan/ramadan-2027", label:"Plan Ramadan 2027 in Singapore"}
        : link)})};
  }
  const routes = [...(onward[post.slug] ? [onward[post.slug]] : []), ...(context[post.slug] ?? [])];
  if (live && followUp[post.slug]) routes.push(followUp[post.slug]);
  if (live) routes.push(...(diningLinks[post.slug] ?? []));
  const seasonal = seasonLinks[post.slug];
  if (live && seasonal) {
    const [destination, title, heading] = seasonal;
    const exact = new RegExp("^" + heading.replace(/[^a-z0-9 ]/gi, c => "\\" + c) + "$", "i");
    routes.push([destination, title, exact]);
  }
  if (!routes.length) return post;
  const sections = [...post.sections];
  for (const [slug, label, match] of routes) {
    if (slug === post.slug || (live && !live.some(p => p.slug === slug && !p.noindex))) continue;
    const href = "/blog/" + slug;
    if (sections.some(s => s.links?.some(l => pathOf(l.href) === href))) continue;
    let i = sections.findIndex(s => match.test(s.h2));
    if (i === -1) i = sections.findIndex(s => match.test([...(s.body ?? []), ...(s.bullets ?? [])].join(" ")));
    if (i === -1) continue;
    const existing = sections[i].links ?? [];
    // Keep a compact mobile link list without removing editorial choices.
    if (slug === followUp[post.slug]?.[0] && existing.length >= 3) continue;
    if (existing.filter(l => pathOf(l.href).startsWith("/blog/")).length >= 4) continue;
    sections[i] = { ...sections[i], links: [...existing, { label, href }] };
  }
  return { ...post, sections };
}
