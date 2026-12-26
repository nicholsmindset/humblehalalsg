import { seasonCards } from "./season";
import {placePath} from "./branch-links";
import {reportGuide,reports,orderRows,sundaySlug} from "./reporting";
import { activeChecks, destinations, islandPath, northArticle, northGuide } from "./island";
import { SITE } from "./seo";
import type { BlogPost } from "./blog";
import { breakfastPlaces, checkedGuide } from "./plan-content";
import { breakfast, byTopic, register } from "./branch-notes";
import { href, pages, type PageKey, type Place } from "./plan";
const abs = (path: string) => new URL(path, SITE.url).href;
export function detailsFor(post: BlogPost) {
  const places =
    post.slug === sundaySlug ? orderRows.map(r=>r.place) : post.slug === northArticle
      ? northGuide.places
      : post.slug === breakfast
        ? breakfastPlaces(post)
        : reportGuide(post)?.places || checkedGuide(post)?.places || byTopic(post.slug);
  if (!places.length) return {};
  return {
    citation: [...new Set([register,...(reports[post.slug]||[]).map(m=>m.source), ...places.flatMap((p) => post.slug===sundaySlug ? [p.source] : [p.source, p.menu]).filter(Boolean)])],
    mentions: places.map((p) => ({
      "@type": "FoodEstablishment",
      name: p.name,
      address: p.location,
      ...(p.source ? { url: p.source } : {}),
    })),
  };
}
export function plannerLd(key: PageKey, posts: BlogPost[]) {
  const url = abs(href(key));
  const base = {
    "@context": "https://schema.org",
    "@id": url + "#page",
    url,
    name: pages[key][0],
    description: pages[key][1],
    inLanguage: "en-SG",
  };
  const item = (p: Place) => ({
    name: p.name,
    url: abs(placePath(p)),
  });
  let entries: { name: string; url: string }[] = [];
  if (key === "mrt" || key === "malls")
    entries = destinations(posts, key === "malls").map((a) => ({
      name: a.station + " MRT — " + a.mall,
      url: abs(islandPath(a.slug)),
    }));
  if (key === "breakfast") entries = breakfastPlaces(posts.find((p) => p.slug === breakfast)).map(item);
  if (key === "outlet-checks")
    entries = activeChecks(posts)
      .flatMap((g) => g.places)
      .map(item);
  if (key === "ramadan-2027")
    entries = seasonCards(posts, "ramadan").map(({label, path}) => ({ name: label, url: abs(path) }));
  if (!entries.length) return { ...base, "@type": "WebPage" };
  return {
    ...base,
    "@type": "CollectionPage",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: entries.length,
      itemListElement: entries.map((e, i) => ({ "@type": "ListItem", position: i + 1, ...e })),
    },
  };
}
