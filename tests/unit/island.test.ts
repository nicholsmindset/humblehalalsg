import { it, expect } from "vitest";
import { allBlogPosts } from "@/lib/cms-blog";
import { findGuides } from "@/lib/guide-search";
import {
  centres,
  centreGuide,
  districts,
  discoveryIndex,
  islandUrls,
  northGuide,
  destinations,
} from "@/lib/island";
import { railStations } from "@/lib/rail-data";
import { markets } from "@/lib/hawker-data";
it("separates local guides from network connections and market notices", async () => {
  const posts = await allBlogPosts();
  const covered = new Set(destinations(posts, false).map((x) => x.station));
  expect(covered.size).toBe(31);
  expect([...covered].filter((x) => !railStations.includes(x))).toEqual([]);
  expect(new Set(railStations).size).toBe(184);
  expect(new Set(markets.map((x) => x[0])).size).toBe(123);
  expect(markets.filter((x) => x[5])).toHaveLength(32);
  for (const m of markets) if (m[5]) expect(m[5][0] <= m[5][1]).toBe(true);
});
it("maps local intent to a single first result", async () => {
  const idx = discoveryIndex(await allBlogPosts());
  for (const r of districts)
    expect(findGuides(idx, r.label + " Singapore")[0]?.slug).toBe(
      "/plan/regions/" + r.id,
    );
  for (const [q, p] of Object.entries({
    TE26: "malls/parkway-parade",
    "market closures": "hawkers",
    "hawker centres": "hawkers",
    "Punggol MRT": "malls/waterway-point",
    "Junction 8": "malls/junction-8",
  }))
    expect(findGuides(idx, q)[0]?.slug).toBe("/plan/" + p);
});
it("keeps a dated branch source and a unique reference for every new selection", () => {
  expect(new Set(islandUrls).size).toBe(12);
  const rows = [...centres.map(centreGuide), northGuide].flatMap(
    (g) => g.places,
  );
  expect(rows).toHaveLength(28);
  expect(new Set(rows.map((r) => r.ref)).size).toBe(28);
  for (const r of rows) {
    expect(r.location).toContain("#");
    expect(r.source).toMatch(/^https:\/\//);
    expect(r.ref).toMatch(/^EE/);
    expect(r.checked).toBe(r.slug === "/plan/malls/waterway-point" ? "2026-12-26" : "2026-12-16");
  }
});
