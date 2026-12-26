import { expect, test } from "vitest";
import { savedPlaces, readSelection, encodeSelection } from "../../lib/saved-places";
const prior = "branch|EERN21060012413";
const current = "branch|EERN21050012413";
const other = "branch|EERN21060012439";
test("preserves the Waterway bookmark without changing Bedok", () => {
  expect(savedPlaces([other, prior])).toEqual([other, current]);
});
test("one save even with both identifiers", () => {
  expect(savedPlaces([prior, current, prior])).toEqual([current]);
});
test("keeps the old revision for change detection", () => {
  const entry = readSelection(JSON.stringify([prior + "~old.view.facts"]));
  expect(entry.get(current)).toBe("old.view.facts");
  expect(encodeSelection(entry)).toBe(JSON.stringify([current + "~old.view.facts"]));
});
test("second read is stable", () => {
  expect(savedPlaces(savedPlaces([current, other]))).toEqual([current, other]);
});

import { allBlogPosts } from "@/lib/cms-blog";
import { activeChecks } from "@/lib/island";
import { breakfastPlaces, itineraries } from "@/lib/plan-content";
import { brands } from "@/lib/brand-guides";
test("keeps disputed units out of recommendations and preserves exact replacements", async () => {
  const posts = await allBlogPosts();
  const places = activeChecks(posts).flatMap(g => g.places);
  const mornings = breakfastPlaces(posts.find(p => p.slug === "best-halal-breakfast-singapore"));
  const route = itineraries(posts, true).find(t => t.title.includes("Downtown East"));
  const pizza = brands.find(b => b.slug === "pizza-hut");
  expect(JSON.stringify([places, mornings, route, pizza])).not.toMatch(/EERN21060012413|EERT20240000049|EERN21080012767|EERN21070012650/);
  expect(places.filter(p => p.ref === "EERN21050012413")).toMatchObject([{ location: expect.stringContaining("Waterway Point · #02-35") }]);
  expect(mornings.find(p => p.name === "Tim Hortons")?.location).toContain("Pasir Ris Mall");
  expect(route?.steps.map(s => s.place?.ref)).toEqual(["EERT26020000007", undefined, "EERN21050012414"]);
  expect(pizza?.outlets.map(o => o.ref)).toEqual(["EERN21080012805"]);
});
