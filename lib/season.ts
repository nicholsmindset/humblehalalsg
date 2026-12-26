import type { BlogPost } from "./blog";

export const cnyPath = "/plan/chinese-new-year-2027";
export const ramadanPath = "/plan/ramadan-2027";
export const cny = [
  ["halal-cny-reunion-dinner-singapore", "Fit eight diners around a small table"],
  ["halal-pen-cai-singapore", "Check the stock, sauces and size of the pot"],
] as const;
export const ramadan = [
  ["ramadan-tingkat-singapore", "Work out the cost of a Ramadan tingkat plan"],
] as const;

export function available(posts: BlogPost[], slug: string) {
  return posts.find(p => !p.noindex && p.slug === slug);
}
export function seasonCards(posts: BlogPost[], season: "cny" | "ramadan") {
  const list = season === "cny" ? cny : ramadan;
  return list.flatMap(([slug, label]) => {
    const post = available(posts, slug);
    return post ? [{ post, label, path: "/blog/" + slug }] : [];
  });
}
