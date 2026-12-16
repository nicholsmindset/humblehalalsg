import { describe, expect, it } from "vitest";
import { allPosts } from "@/lib/blog";
import { guideIndex, findGuides } from "@/lib/guide-search";
import { guideStops } from "@/lib/guide-stops";
import { getBlogPost } from "@/lib/cms-blog";

describe("publication finder", () => {
  const post = {
    ...allPosts()[0],
    title: "Cafés in Paya Lebar",
    slug: "paya-lebar",
    tags: ["SingPost Centre"],
    category: "areas-malls" as const,
  };
  it("limits area suggestions to indexable area guides", () => {
    const index = guideIndex([post, { ...post, noindex: true }, { ...post, category: "cuisines" }], true);
    expect(index).toHaveLength(1);
    expect(findGuides(index, "paya lebar MRT")[0].slug).toBe(post.slug);
    expect(findGuides(index, "cafe singpost")).toHaveLength(1);
    expect(findGuides(index, "not-a-location")).toEqual([]);
    expect(index[0]).not.toHaveProperty("sections");
  });
  it("requires matching premises and keeps summaries through a date edit", async () => {
    expect(guideStops(post)).toBeUndefined();
    const guide = await getBlogPost("bedok-mall-halal-food");
    if (!guide) throw new Error("Expected Bedok guide");
    expect(guideStops({ ...guide, dateModified: "2027-01-02" })).toEqual(guideStops(guide));
    expect(guideStops({ ...guide, answer: "", sections: [] })).toBeUndefined();
  });
});

import { chooseRelated } from "@/lib/guide-links";

it("keeps editor links, follows relevant reverse links and skips hidden or unrelated stories", () => {
  const post = {
    ...allPosts()[0],
    slug: "test-source",
    related: ["pick", "pick", "hidden", "test-source"],
    tags: ["Halal", "Singapore"],
  };
  const other = { ...post, slug: "unrelated", category: "cuisines" as const, related: [] };
  const source = { ...post, category: "areas-malls" as const };
  const pick = { ...other, slug: "pick" };
  const reverse = { ...other, slug: "reverse", related: [source.slug] };
  const hidden = { ...reverse, slug: "hidden", noindex: true };
  const same = { ...source, slug: "same", related: [] };
  expect(chooseRelated(source, [other, hidden, source, same, reverse, pick]).map((p) => p.slug)).toEqual([
    "pick",
    "reverse",
    "same",
  ]);
});
