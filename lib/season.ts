import type { BlogPost } from "./blog";

export const cnyPath = "/plan/chinese-new-year-2027";
export const ramadanPath = "/plan/ramadan-2027";
export const cny = [
  ["halal-cny-reunion-dinner-singapore", "Fit eight diners around a small table"],
  ["halal-yusheng-singapore", "Can you collect just one yusheng platter?"],
  ["halal-pen-cai-singapore", "Check the stock, sauces and size of the pot"],
] as const;
export const ramadan = [
  ["sahur-singapore-public-holiday", "Work out when to leave a sahur queue"],
  ["ramadan-tingkat-singapore", "Work out the cost of a Ramadan tingkat plan"],
  ["ramadan-bazaars-singapore", "Compare five bazaar dates and plan two stops"],
  ["iftar-buffets-singapore", "Compare M Hotel’s dinner offer with a group quote"],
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
