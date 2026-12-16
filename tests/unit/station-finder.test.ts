import { expect, it } from "vitest";
import { allBlogPosts } from "@/lib/cms-blog";
import { discoveryIndex, destinations } from "@/lib/island";
import { findGuides } from "@/lib/guide-search";
import { railStations, stationCodes, exactStation, guideConnections } from "@/lib/rail-data";

it("routes complete names and codes to local coverage or clearly labelled rail connections", async () => {
  const all = await allBlogPosts();
  for (const posts of [all, all.filter((p) => p.category === "areas-malls")]) {
    const idx = discoveryIndex(posts);
    const direct = destinations(posts, false);
    const stations = [...new Set(direct.map((row) => row.station))];
    expect(stations.length).toBe(31);
    for (const name of railStations) {
      const slugs = direct.filter((row) => row.station === name).map((row) => row.slug);
      for (const q of [name, name + " MRT", ...stationCodes(name).split(" ")]) {
        expect(exactStation(q)).toBe(name);
        const hits = findGuides(idx, q);
        if (slugs.length) {
          expect(hits.length).toBeGreaterThan(0);
          expect(hits.every((hit) => slugs.includes(hit.slug))).toBe(true);
        } else {
          expect(hits).toHaveLength(1);
          expect(hits[0].matchKind).toBe("connection");
          expect(hits[0].title).toContain(name);
          expect(exactStation(hits[0].slug.split("#station-")[1])).toBe(name);
          expect(guideConnections(name, stations).length).toBeGreaterThan(0);
        }
      }
    }
    for (const p of idx)
      expect([p.terms, ...(p.extraTerms || [])].every((t) => t.length < 1024)).toBe(true);
  }
});

it("separates station collisions, mall names and fallback meal results", async () => {
  const idx = discoveryIndex(await allBlogPosts());
  expect(findGuides(idx,"Downtown")[0].slug).toBe("/plan/mrt#station-DT17");
  expect(findGuides(idx,"Farrer Road")[0].slug).toBe("/plan/mrt#station-CC20");
  expect(findGuides(idx,"Downtown East")[0].slug).toBe("downtown-east-halal-food");
  expect(findGuides(idx,"halal food one north")[0].matchKind).toBe("connection");
  expect(findGuides(idx,"stesen novena","ms")[0].title).toContain("sambungan");
  expect(findGuides(idx,"halal cafe Bedok")[0].matchKind).toBe("broader");
  expect(findGuides(idx,"Jurong Point halal restaurant")[0].slug).toBe("jurong-point-halal-food");
  expect(findGuides(idx,"unknown restaurant")).toEqual([]);
});
