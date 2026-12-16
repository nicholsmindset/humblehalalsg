import { it, expect } from "vitest";
import { byTopic } from "@/lib/branch-notes";
import { breakfastPlaces } from "@/lib/plan-content";
import { activeChecks } from "@/lib/island";
import { allBlogPosts } from "@/lib/cms-blog";
import { plannerLd } from "@/lib/plan-schema";
import {
  logReturnPath,
  placePath,
  requestedBranch,
  shareUrl,
  meetingMessage,
} from "@/lib/branch-links";
import {
  encodeSelection,
  readSelection,
  revision,
  hasChanged,
} from "@/lib/saved-places";

it("uses one exact, real branch URL per outlet across the log and schema", async () => {
  const posts = await allBlogPosts();
  const places = activeChecks(posts).flatMap((g) => g.places);
  const targets = places.map(shareUrl);
  expect(new Set(targets).size).toBe(122);
  const schema = plannerLd("outlet-checks", posts);
  expect(
    "mainEntity" in schema &&
      schema.mainEntity.itemListElement.map((i) => i.url),
  ).toEqual(targets);
  for (const p of places) {
    expect(placePath(p).split("#")).toEqual([
      expect.stringMatching(/^\/(blog|plan)\//),
      "branch-" + p.ref,
    ]);
    expect(meetingMessage(p, false)).toContain(shareUrl(p));
    expect(requestedBranch("#" + placePath(p))).toBe("branch-" + p.ref);
  }
  expect(requestedBranch("#branch-EEHN21050012344")).toBe(
    "branch-EEHN21050012344",
  );
  expect(requestedBranch("#branch-evil#branch-12345")).toBeUndefined();
  expect(requestedBranch("#locations")).toBeUndefined();
});

it("carries a chosen meeting point, arrival note and optional backup without reusing a mall fragment", async () => {
  const groups = activeChecks(await allBlogPosts());
  const [first, backup] = groups.find(
    (g) => g.slug === "bedok-mall-halal-food",
  )!.places;
  const result = meetingMessage(first, false, backup, "MRT");
  expect(result).toContain(first.location);
  expect(result).toContain(backup.location);
  expect(result).toContain("MRT");
  expect(result).toContain(first.checked);
  expect(result.split("#branch-")).toHaveLength(3);
  expect(meetingMessage(first, true, first)).not.toContain("Pilihan kedua");
});

it("preserves old identifiers and warns when the saved details change", async () => {
  const p = activeChecks(await allBlogPosts())[0].places[0];
  const selections = new Map([
    [p.id, revision(p)],
    ["story|guide", ""],
  ]);
  const parsed = readSelection(encodeSelection(selections));
  expect(parsed).toEqual(selections);
  expect(hasChanged(p, parsed.get(p.id))).toBe(false);
  for (const change of [
    { location: "#09-999" },
    { checked: "2027-01-01" },
    { name: "A different operator" },
    { hours: "New hours" },
  ]) {
    expect(hasChanged({ ...p, ...change }, parsed.get(p.id))).toBe(true);
  }
  expect(
    readSelection(
      '["bedok-mall-halal-food|B2|CRAVE|#B2-22","branch|EEHN21050012344"]',
    ),
  ).toEqual(new Map([["branch|EEHN21050012344", ""]]));
  expect(readSelection("malformed").size).toBe(0);
});

it("only links location panels back to branch anchors in the check log", async () => {
  const posts = await allBlogPosts();
  const logged = activeChecks(posts).flatMap((g) => g.places);
  for (const p of logged) {
    expect(logReturnPath(p, true)).toBe("/plan/outlet-checks#branch-" + p.ref);
  }
  const topics = [
    ...posts.flatMap((p) => byTopic(p.slug)),
    ...breakfastPlaces(posts.find((p) => p.slug === "best-halal-breakfast-singapore")),
  ];
  const refs = new Set(logged.map((p) => p.ref));
  expect(topics.some((p) => p.ref && !refs.has(p.ref))).toBe(true);
  for (const p of topics) {
    expect(logReturnPath(p, false)).toBe("/plan/outlet-checks");
  }
});
