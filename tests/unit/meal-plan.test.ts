import { describe, it, expect } from "vitest";
import { allBlogPosts } from "@/lib/cms-blog";
import {
  areas,
  breakfastPlaces,
  logbook,
  itineraries,
} from "@/lib/plan-content";
import { cost } from "@/lib/meal-cost";
describe("Meal plans", () => {
  it("validates portions, integer cents and minimum orders", () => {
    expect(cost(["20", "12.80", "25", "15"])).toEqual({
      portions: 25,
      total: 33500,
      perPerson: 1675,
    });
    expect(cost(["1", "8.35", "", ""])).toMatchObject({ total: 835 });
    for (const invalid of [
      ["0", "8", "", ""],
      ["2.5", "9", "2", "0"],
      ["2", "1.999", "0", ""],
      ["4", "10", "", "-1"],
    ])
      expect(cost(invalid)).toEqual("invalid");
  });
  it("uses only active source material", async () => {
    const posts = await allBlogPosts();
    const log = logbook(posts);
    expect(log.map((g) => [g.label, g.places.length])).toEqual([
      ["Bedok Mall", 5],
      ["Downtown East", 3],
      ["Geylang Serai Market", 4],
      ["Jewel Changi Airport", 3],
      ["Jurong Point", 5],
      ["Paya Lebar", 7],
    ]);
    const b = posts.find((p) => p.slug === "best-halal-breakfast-singapore")!;
    expect(breakfastPlaces(b).map((p) => p.name)).toHaveLength(10);
    expect(breakfastPlaces({ ...b, dateModified: "2027-01-01" })).toEqual([]);
    expect(areas(posts, true)).toHaveLength(23);
    expect(itineraries(posts, true)).toHaveLength(3);
    expect(itineraries(posts, false)).toHaveLength(3);
    const hidden = posts.map((p) => ({ ...p, noindex: true }));
    expect(areas(hidden, false)).toEqual([]);
    expect(logbook(hidden)).toEqual([]);
    expect(itineraries(hidden, true)).toEqual([]);
  });
});
import { visitFor } from "@/lib/restaurant-review";
it("requires a named visit, dish notes and a cleared receipt before showing a review", () => {
  const post = {
    author: "Test Writer",
    slug: "test",
    datePublished: "2026-12-01",
    category: "restaurants-cafes" as const,
  };
  const v = {
    reviewer: post.author,
    date: "2026-11-30",
    outlet: "Fixture",
    paidBy: "Test",
    dishes: [{ name: "Example", cents: 420, note: "Test note" }],
    photo: { path: "/blog/example.webp", alt: "Example", credit: "Example" },
    receipt: {
      redactedPath: "/blog/redacted.webp",
      clearedForPublication: true,
    },
  };
  expect(visitFor(post)).toBeUndefined();
  expect(visitFor(post, v)).toEqual(v);
  expect(visitFor(post, { ...v, dishes: [] })).toBeUndefined();
  expect(visitFor(post, { ...v, date: "2026-12-02" })).toBeUndefined();
  expect(
    visitFor(post, {
      ...v,
      receipt: { ...v.receipt, clearedForPublication: false },
    }),
  ).toBeUndefined();
});

import { findGuides, guideIndex } from "@/lib/guide-search";
import { savedPlaces } from "@/lib/saved-places";
import { localCopy } from "@/lib/plan-copy";
import { plannerLd } from "@/lib/plan-schema";
it("finds station names, aliases and local intent without confusing mala with Malay", async () => {
  const posts = await allBlogPosts(),
    index = guideIndex(posts);
  for (const a of areas(posts, false))
    expect(findGuides(index, a.station + " MRT").map((h) => h.slug)).toContain(
      a.slug,
    );
  expect(findGuides(index, "halal food near me")[0].slug).toBe("/plan/mrt");
  expect(findGuides(index, "kampong glam")[0].slug).toBe(
    "halal-food-bugis-arab-street",
  );
  expect(findGuides(index, "mala")[0].slug).toBe("halal-mala-singapore");
  expect(
    findGuides(
      [{ slug: "example", terms: "malay food", title: "Malay food" }],
      "mala",
    ),
  ).toEqual([]);
});
it("keeps the opening times, saved entries, source records and structured list aligned", async () => {
  const posts = await allBlogPosts();
  const list = breakfastPlaces(
    posts.find((p) => p.slug === "best-halal-breakfast-singapore"),
  );
  const tree = list.find((p) => p.name === "The Tree Cafe")!;
  expect(tree.hours).toMatch(/11.30am/);
  expect(tree.group).not.toBe("8am");
  expect(
    savedPlaces([
      "best-halal-breakfast-singapore|The Tree Café",
      tree.id,
      null,
    ]),
  ).toEqual([tree.id]);
  const outlets = logbook(posts).flatMap((g) => g.places);
  expect(new Set(outlets.map((p) => p.ref)).size).toBe(27);
  for (const p of [...list, ...outlets])
    expect(p.id).toEqual("branch|" + p.ref);
  expect(plannerLd("breakfast", posts)).toMatchObject({
    mainEntity: { numberOfItems: list.length },
  });
  for (const a of areas(posts, false))
    expect(localCopy("ms", a.note)).not.toBe(a.note);
});
