import type { BlogPost } from "./blog";
import { breakfast, pick, morning, checked, register } from "./branch-notes";
const answers: Record<string, string> = {
  "halal-buffet-guide-singapore":
    "For a Korean grill and hotpot buffet, look for Seoul Garden at Marina Square #03-210. For a group, compare the final bill including weekend charges, drinks and the minimum number of paying guests.",
  "halal-cakes-bakeries-singapore":
    "For pickup in the west, Polar Puffs & Cakes is in Jurong Point 1 at #B1-11. In Kampong Gelam, check the collection options at All Things Delicious on Arab Street. Confirm the kitchen separately when ordering a customised cake.",
  "best-halal-cafes-singapore":
    "For an 8am café breakfast, try Arab Street. Good Bites in Bishan lists weekend brunch from 9am. The Tree Cafe at 100AM lists an 11.30am opening, so save that stop for later.",
  "halal-food-orchard-road":
    "For dim sum near Somerset, head to The Centrepoint basement. For steak by Dhoby Ghaut, use Level 4 at Plaza Singapura. Choose the station closest to your meal before starting down Orchard Road.",
  "halal-food-suntec-marina-square":
    "For ramen near Suntec Convention Centre, look for Ichikokudo in the North Wing basement. For a longer group meal, Seoul Garden is on level 3 of Marina Square. Agree on the mall as well as the unit.",
  "halal-dim-sum-singapore":
    "The Centrepoint branch of The Dim Sum Place opens at 10.30am Monday to Thursday and 10am Friday to Sunday. For a group, check how many pieces come in each basket before ordering.",
  "halal-steak-singapore":
    "Steak 99 is on Level 4 at Plaza Singapura by Dhoby Ghaut MRT. Compare cuts by weight and ask whether the price includes sides and sauce.",
  "halal-korean-food-singapore":
    "For Korean barbecue with a shared hotpot, Seoul Garden is on level 3 of Marina Square. Check the buffet tier before booking, particularly if the group wants specific meats or seafood.",
  "halal-korean-bbq-singapore":
    "At Marina Square, Seoul Garden combines a tabletop grill with hotpot. Confirm the sitting length, buffet tier and child rate before reserving a table.",
  "halal-steamboat-hotpot-singapore":
    "For a shared grill and hotpot, look for Seoul Garden at Marina Square. If you want an individual bowl instead, compare the mala guide. Check the broth and dipping sauces at the exact outlet.",
  "halal-mala-singapore":
    "Add More Mala Hot Pot is stall 49 at Bukit Canberra Hawker Centre. Ask how the stall charges for meat and vegetables before filling your bowl. Its directory entry applies to the stall, not the whole centre.",
  "halal-mookata-singapore":
    "For mookata, check the named outlet and ask about the broth, marinades and shared grill. This guide explains the format. We have no confirmed mookata branch to recommend in this edition.",
};
const summaries: Record<string, string> = {
  "halal-buffet-guide-singapore":
    "Compare Singapore hotel buffets and tabletop grills, then work out what two offers would cost for your group.",
  "halal-cakes-bakeries-singapore":
    "From a Jurong Point pickup to an Arab Street celebration cake, plan the serving size, collection window and handover.",
  "best-halal-cafes-singapore":
    "Three cafés, three different starts to the day. Compare breakfast in Kampong Gelam, weekend brunch in Bishan and a later table in Tanjong Pagar.",
  "halal-food-orchard-road":
    "Plan a meal along Orchard Road by station, with a basement dim sum stop at Somerset and a steak option near Dhoby Ghaut.",
  "halal-food-suntec-marina-square":
    "Choose a meeting point around Suntec City or Marina Square using the mall wing, restaurant unit and nearest station.",
  "halal-dim-sum-singapore":
    "Plan a dim sum order for the table, from egg tarts at The Centrepoint to the number of baskets to share.",
  "halal-steak-singapore":
    "Start at Plaza Singapura and learn how to compare a steak’s cut, weight, cooking method and sides.",
  "halal-korean-food-singapore":
    "Choose between a quick rice bowl and a longer Korean barbecue meal, with a Marina Square option for groups.",
  "halal-korean-bbq-singapore":
    "Planning Korean barbecue in Singapore? Compare buffet prices for your group and check the time limit before booking.",
  "halal-steamboat-hotpot-singapore":
    "Pick a broth, decide whether to share a pot and compare the full bill with a grill buffet in Marina Square.",
  "halal-mala-singapore":
    "Find a mala stall in Sembawang and estimate the cost of your bowl from its weight, price per 100g and minimum charge.",
  "halal-mookata-singapore":
    "Learn how a Thai grill and steamboat meal works, which ingredients to ask about and how to check a Singapore branch before booking.",
};
const breakfastPhotos: Record<string, { image: string; imageAlt: string; caption: string }> = {
  crave: {
    image: "/blog/editorial/places/jurong-takeaway.webp",
    imageAlt: "Nasi lemak served on a banana leaf with chicken, cucumber and sambal",
    caption:
      "Nasi lemak is one of the JP1 takeaway choices. This photograph illustrates the dish. The serving at Crave can differ. Photographed 2021. Photo: Jpatokal · CC BY-SA 4.0. Resized to WebP. Source: https://commons.wikimedia.org/wiki/Special:Redirect/page/110640823 · https://creativecommons.org/licenses/by-sa/4.0/",
  },
  plq: {
    image: "/blog/editorial/places/plq-terrace.webp",
    imageAlt: "Covered shopfronts beside the open walkway at Paya Lebar Quarter",
    caption:
      "Enter PLQ Mall at 10 Paya Lebar Road. Photographed 2024. Photo: LN9267 · CC BY-SA 4.0. Resized to WebP. Source: https://commons.wikimedia.org/wiki/Special:Redirect/page/148574745 · https://creativecommons.org/licenses/by-sa/4.0/",
  },
  polar: {
    image: "/blog/editorial/legacy/pastry.webp",
    imageAlt: "Unbaked puff pastry cut to expose parallel laminated layers",
    caption:
      "Puff pastry before baking. Check the recipe and available fillings at the counter. Photograph by Popo le Chien · CC BY-SA 3.0. Resized and converted to WebP. Source: https://commons.wikimedia.org/wiki/File:Pate_feuilletee_2.jpg · https://creativecommons.org/licenses/by-sa/3.0",
  },
  dim: {
    image: "/blog/editorial/legacy/dimsum.webp",
    imageAlt: "Steamed prawn dumplings arranged in a bamboo basket",
    caption:
      "An example of prawn dumplings served in a bamboo basket. This is a dish illustration. Photograph by Maksym Kozlenko · CC BY-SA 4.0. Resized and converted to WebP. Source: https://commons.wikimedia.org/wiki/File:Steamed_prawn_dumplings.jpg · https://creativecommons.org/licenses/by-sa/4.0",
  },
};
export function refresh(p: BlogPost): BlogPost {
  if (["halal-food-orchard-road","halal-food-suntec-marina-square"].includes(p.slug) && p.dateModified===checked) return p;
  const airport = p.slug === "prayer-rooms-changi-airport";
  if (airport || p.slug === breakfast) {
    const photo = p.sections.find((s) =>
      s.image?.endsWith(airport ? "/changi-terminal-two.webp" : "/arabstreet.webp"),
    );
    if (photo?.image && photo.caption)
      p = {
        ...p,
        sections: p.sections.map((s) =>
          s === photo ? { ...s, image: p.image, imageAlt: p.imageAlt, caption: p.imageCredit } : s,
        ),
        image: photo.image,
        socialImage: photo.image,
        imageAlt: photo.imageAlt || p.title,
        imageCredit: photo.caption,
      };
  }
  if (p.slug === breakfast && p.dateModified === "2026-07-16") {
    const dek =
      "Compare ten Singapore breakfast and brunch stops by MRT station and opening time, from nasi lemak at 7am to a late brunch at 100AM.";
    return {
      ...p,
      dek,
      metaDescription: dek,
      metaTitle: "Halal breakfast in Singapore by MRT and opening time",
      dateModified: checked,
      readMins: 5,
      answer:
        "For a 7am start, CRAVE at Jurong Point 1 is the earliest stop on this list. From 8am, compare prata at Downtown East, eggs on Arab Street and vadai at Geylang Serai. For weekend brunch, Good Bites in Bishan starts at 9am.",
      sections: [
        {
          h2: "How to use these opening times",
          body: [
            "A door opening at 8am does not guarantee the full menu is available. Check the branch link for public holidays, last orders and closures. Times below refer to Singapore local time.",
            "We matched each name and unit in the MUIS directory on 16 December 2026. For a food centre, the match covers the individual stall. Check again before travelling.",
          ],
          links: [{ label: "Search MUIS by name or address", href: register }],
        },
        ...morning.map((k, i) => {
          const a = pick(k, breakfast);
          return {
            h2: i + 1 + ". " + a.name + " — " + a.station,
            body: [a.detail],
            ...breakfastPhotos[k],
            ...(k === "vadai"
              ? {
                  image: "/blog/editorial/geylang-serai-market/market-roof.webp",
                  imageAlt: "The patterned gables of Geylang Serai Market seen from the courtyard",
                  caption:
                    "Geylang Serai Market in March 2025. Photo by Chainwit., CC BY 4.0. Cropped and resized for publication. Source: https://commons.wikimedia.org/?curid=162830909 · https://creativecommons.org/licenses/by/4.0/",
                }
              : {}),
            bullets: [a.location, a.hours!, "MUIS reference " + a.ref],
            links: [
              { label: "Branch hours", href: a.source! },
              {
                label: "Directions",
                href:
                  "https://www.google.com/maps/dir/?api=1&destination=" +
                  encodeURIComponent(a.name + " " + a.location + " Singapore"),
              },
              {
                label: "Share on WhatsApp",
                href:
                  "https://wa.me/?text=" +
                  encodeURIComponent(
                    [
                      a.name,
                      a.location,
                      a.hours,
                      "https://www.humblehalal.com/blog/" + breakfast + "#section-" + (i + 2),
                    ].join("\n"),
                  ),
              },
              ...(a.menu ? [{ label: "Menu and prices", href: a.menu }] : []),
            ],
          };
        }),
      ],
      faq: [
        {
          q: "Where can I get breakfast at 7am near an MRT station?",
          a: "The Jurong Point listing for CRAVE at JP1 #B1-03 gives a 7am start. Use Boon Lay MRT.",
        },
        {
          q: "Does 100AM have an early breakfast option on this list?",
          a: "No. The Tree Cafe’s 100AM page lists an 11.30am opening. Contact the branch to check breakfast service.",
        },
      ],
      pullQuote: undefined,
      related: ["best-halal-cafes-singapore", "geylang-serai-market-halal-food", "jurong-point-halal-food"],
    };
  }
  const answer = answers[p.slug];
  if (!answer || (p.dateModified || p.datePublished) > checked) return p;
  const dek = summaries[p.slug];
  return {
    ...p,
    dek,
    ...(p.slug === "halal-mookata-singapore"
      ? {
          title: "Halal mookata in Singapore — what to check before booking",
          metaTitle: "Halal mookata in Singapore — what to check",
        }
      : {}),
    metaDescription: dek,
    answer,
    dateModified: checked,
    sections: p.sections.map((s) => ({
      ...s,
      body: s.body?.map((t) =>
        t
          .replace(
            "A certified or clearly Muslim-run outlet removes the guesswork.",
            "Check the exact unit in the MUIS directory when certification matters.",
          )
          .replace(
            "specifically halal-certified or Muslim-run",
            "listed for that exact unit in the MUIS directory",
          ),
      ),
      bullets: s.bullets?.map((t) =>
        t.replace(
          "Look for the MUIS certificate or the Muslim-Owned label",
          "Check MUIS certification separately from ownership",
        ),
      ),
    })),
  };
}
