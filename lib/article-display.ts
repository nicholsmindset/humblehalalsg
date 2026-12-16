import type { BlogPost, BlogSection } from "./blog";
const reminder =
  "For current certification, check the exact outlet on the MUIS HalalSG register and confirm details directly before visiting.";
// Presentation only. Preserve the CMS record and its original SEO fields.
export function storyText(value: string) {
  return value
    .replaceAll(reminder, "")
    .replace(/shisha cafés and coffee spots/gi, "coffee spots")
    .replace(/shisha cafés & modern dessert spots/i, "Modern dessert spots")
    .replace(/shisha cafés and modern dessert spots/i, "modern dessert spots")
    .replace(/Instead of relying on a static list, plan with the directory\./g, "")
    .trim();
}
// The same asset may still exist in the historical CMS entry. Keep its
// provenance intact, but withhold it where it can misidentify a place or pack.
// The Changi guide has accessible terminal directions and the official map
// above the old graphic, whose final column never identified the landmarks.
const withheldFigures = new Set([
  "/blog/editorial/cms/halal-imported-groceries-singapore-4.webp",
  "/blog/editorial/places/changi-transit-room-levels.webp",
]);

function positionFigures(slug: string, sections: BlogSection[]) {
  const move = (file: string, destination: string) => {
    const from = sections.find(s => s.image === file);
    const to = sections.find(s => s.h2 === destination);
    if (!from || from === to) return;
    if (to && !to.image) {
      to.image = from.image;
      to.imageAlt = from.imageAlt;
      to.caption = from.caption;
    }
    // Withhold the picture if its destination heading has changed.
    from.image = from.imageAlt = from.caption = undefined;
  };
  if (slug === "halal-food-bugis-arab-street")
    move("/blog/editorial/legacy/sultan.webp", "A breakfast address to send before leaving the MRT");
  if (slug === "halal-food-orchard-road")
    move("/blog/editorial/places/orchard-link.webp", "Orchard MRT for three B4 collections");

  for (const s of sections) {
    if (!s.image) continue;
    if (withheldFigures.has(s.image)) {
      s.image = s.imageAlt = s.caption = undefined;
    } else if (s.image === "/blog/editorial/legacy/hotpot.webp" && s.caption) {
      s.caption = "Illustrative photograph. The stock and the source of the meat cannot be identified from this image. " + s.caption;
    } else if (s.image === "/blog/editorial/legacy/diagram-wedding-budget.webp") {
      s.imageAlt = "Illustrative catering totals at S$9–18 per person for 100, 300 and 500 guests.";
      s.caption = "At S$9–18 per guest, allow S$900–1,800 for 100 guests, S$2,700–5,400 for 300 or S$4,500–9,000 for 500. Original editorial diagram by Humble Halal.";
    }
  }
}

export function displayStory(p: BlogPost) {
  const cover = { src: p.image, alt: p.imageAlt, credit: p.imageCredit },
    dek = p.dek,
    answer = storyText(p.answer),
    transit = p.slug === "prayer-rooms-changi-airport";
  const sections = p.sections.map((s) => ({
    ...s,
    links: s.links?.map((link) =>
      link.href === "https://www.humblehalal.com/blog/halal-food-near-me-singapore"
        ? { href: "/plan/mrt", label: "Find food by MRT station" }
        : link,
    ),
    body: s.body?.map(storyText).filter(Boolean),
    bullets: s.bullets?.map(storyText).filter(Boolean),
    image: s.image === cover.src ? undefined : s.image,
  }));
  positionFigures(p.slug, sections);
  const repeat = [p.answer, ...p.sections.flatMap((s) => [...(s.body || []), ...(s.bullets || [])])].some(
    (v) => v.includes(reminder),
  );
  const note =
    repeat &&
    !transit &&
    p.category !== "prayers-deen" &&
    p.category !== "halal-basics" &&
    p.category !== "halal-questions";
  return { cover, dek, answer, sections, note };
}
