import { exactStation, stationCodes } from "./rail-data";
import type { BlogPost } from "./blog";
import { getCategory } from "./blog-categories";
import { access } from "./stations";
import { guideStops } from "./guide-stops";
export type GuideOption = {
  slug: string;
  title: string;
  terms: string;
  places?: string[];
  stations?: string[];
  extraTerms?: string[];
  matchKind?: "station" | "connection" | "broader";
};
export function normalize(s: string) {
  return s
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[\u0300-\u036f’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\bglam\b/g, "gelam")
    .replace(/\bvivo city\b/g, "vivocity")
    .replace(/\btampines one\b/g, "tampines 1")
    .replace(/\barab st\b/g, "arab street")
    .replace(/\b(kafe|cafeterias?)\b/g, "cafe")
    .replace(/\brestoran\b/g, "restaurant")
    .replace(/\bmall(s)?\b/g, "mall")
    .replace(
      /\b(cafe|cake|restaurant|buffet|hotel|steak|noodle|puff)s\b/g,
      "$1",
    )
    .replace(/\bhot pot\b/g, "hotpot")
    .replace(/\bdimsum\b/g, "dim sum")
    .replace(/\bsarapan\b/g, "breakfast")
    .replace(/\bmakanan\b/g, "food")
    .trim();
}
export function guideIndex(
  posts: BlogPost[],
  areasOnly = false,
): GuideOption[] {
  return posts
    .filter((p) => !p.noindex && (!areasOnly || p.category === "areas-malls"))
    .map((p) => {
      const places = access
        .filter((a) => a[2] === p.slug)
        .flatMap((a) => [normalize(a[0]), normalize(a[1])]);
      const stops =
        guideStops(p)?.sections.flatMap((s) =>
          s.stops.flatMap((a) => [a[0], a[2]]),
        ) || [];
      return {
        slug: p.slug,
        title: p.title,
        places,
        terms: normalize(
          [
            p.title,
            p.slug,
            ...p.tags,
            p.dek,
            getCategory(p.category)?.name,
            ...places,
            ...stops,
            ...p.sections.map((s) => s.h2),
          ].join(" "),
        ),
      };
    });
}
// Discovery search is also reused by topic-only archives. Keep those scoped.
export function findGuides(index: GuideOption[], query: string, lang = "en"): GuideOption[] {
  const input = normalize(query)
    .split(" ")
    .filter((q) => q && q !== "mrt" && q !== "lrt");
  const words = input.filter(
    (q) =>
      !["near", "me", "in", "at", "halal", "food", "singapore"].includes(q),
  );
  if (
    (!words.length && /\bnear me\b/.test(normalize(query))) ||
    ["mrt", "lrt", "nearest mrt", "dekat saya", "halal dekat saya", "berdekatan"].includes(
      normalize(query),
    )
  ) {
    return [
      {
        slug: "/plan/mrt",
        title: "Halal food near me by MRT station",
        terms: "mrt",
      },
    ];
  }
  const match = words.length
    ? words
    : input.filter((w) => !["near", "me"].includes(w));
  const key = match.join(" ");
  // Always resolve stations by exact name/code before matching free text.
  // Otherwise Downtown matches Downtown East and EW2 can lead to EW20.
  const meal = match.find((w) => w === "restaurant" || w === "cafe");
  const placeKey = match.filter((w) => w !== meal).join(" ");
  const station = index.some((p) => p.stations) && exactStation(placeKey);
  const ms = lang === "ms";
  let choices = index;
  if (station) {
    const local = index.filter((p) => p.stations?.includes(station));
    if (!local.length) {
      const codes = stationCodes(station);
      const via = ms ? "Tiada panduan setempat. Lihat sambungan tren" :
        "No local guide yet. See connecting lines";
      return [{
        slug: "/plan/mrt#station-" + codes.split(" ")[0],
        title: station + " · " + codes + " — " + via,
        terms: normalize(station + " " + codes),
        matchKind: "connection",
      }];
    }
    if (!meal) return local.map((p) => ({ ...p, matchKind: "station" }));
    choices = local;
  }
  const out = choices.flatMap((p) => {
    const title = normalize(p.title).split(" "),
      terms = [p.terms, ...(p.extraTerms ?? [])].join(" ").split(" ");
    const exact = p.places?.some(
      (place) =>
        place === key ||
        (key.length >= 3 && (" " + place + " ").includes(" " + key + " ")),
    );
    const score =
      (p.places?.includes(key) ? 150 : exact ? 120 : 0) +
      (title.join(" ").includes(key) ? 20 : 0) +
      match.reduce(
        (v, w) => v + (title.includes(w) ? 8 : terms.includes(w) ? 3 : 0),
        0,
      );
    if (
      !match.every((w) =>
        terms.some(
          (term) =>
            term === w || (w.length >= 3 && w !== "mala" && term.startsWith(w)),
        ),
      )
    )
      return [];
    return [{ p, score }];
  });
  if (!out.length && meal && placeKey) {
    const broader = station ? choices : index.filter((p) => p.places?.includes(placeKey));
    const label = ms ? "Panduan kawasan" : "Area guide";
    return broader.map((p) => ({
      ...p,
      matchKind: "broader",
      title: label + " · " + p.title,
    }));
  }
  return out.sort((a, b) => b.score - a.score).map((x) => x.p);
}
