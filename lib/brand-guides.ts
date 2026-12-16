import data from "./brand-guides.json";
import { brandSlugs, pairSlugs } from "./brand-slugs";
export const groups = [
  "Drinks",
  "Bakes & snacks",
  "Japanese food",
  "Local favourites",
  "Restaurants & fast food",
  "Packaged goods",
];
export const directory = "https://halal.muis.gov.sg/halal/establishments";
export const scheme =
  "https://www.muis.gov.sg/halal/for-business/scheme-types---eligibility-criteria/";
export const title = "Is it halal? Singapore brand checks (2027 edition)";
function record(slug: string) {
  const b = data.find((x) => x.slug === slug);
  if (!b || !groups[b.group] || !b.sources.length || !b.answer.trim())
    throw Error("Missing brand evidence " + slug);
  return { ...b, category: groups[b.group], path: "/is-halal/" + slug };
}
export const brands = brandSlugs.map(record);
export const pairs = pairSlugs.map((slug) => {
  const sides = slug.split("-vs-").map(record);
  return {
    slug,
    sides,
    path: "/is-halal/compare/" + slug,
    name: sides.map((b) => b.name).join(" vs "),
  };
});
