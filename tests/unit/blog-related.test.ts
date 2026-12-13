import { describe, expect, it } from "vitest";
import { allPosts, relatedPosts, type BlogPost } from "@/lib/blog";
import { currentEditorialPost } from "@/lib/editorial-pivot";

const base = allPosts()[0];
function article(slug: string, category: BlogPost["category"], tags: string[]): BlogPost {
  return { ...base, slug, category, tags, related: [] };
}

describe("related guides", () => {
  it("keeps live editor picks in order, then favours specific tags over category alone", () => {
    const post = article("airport", "muslim-services", ["Jewel", "Guides"]);
    post.related = ["missing", "airport", "chosen", "chosen"];
    const newest = article("holiday", "seasonal-events", ["Guides"]);
    const local = article("jewel-food", "areas-malls", [" jewel "]);
    const similar = article("prayer-rooms", "muslim-services", ["Guides"]);
    const chosen = article("chosen", "restaurants-cafes", []);
    const candidates = [newest, similar, local, post, chosen];
    expect(relatedPosts(post, 6, candidates)).toEqual([chosen, local, similar]);
    expect(relatedPosts(post, 1, candidates)).toEqual([chosen]);
  });

  it("retires old browsing instructions even when the directory phrase ends a sentence", () => {
    const retired = ["Plan with the directory.", "Browse cafés by area on the directory.", "The directory stays current."];
    const post = currentEditorialPost({ ...base, sections: [{ h2: "Access", body: retired }] });
    expect(post.sections[0].body?.join(" ")).not.toMatch(/the directory/i);
  });

  it("preserves factual airport and MUIS directory references in article copy", () => {
    const body = ["The directory lists round-the-clock access.", "The directory shows certificate details for this restaurant."];
    expect(currentEditorialPost({ ...base, sections: [{ h2: "Access", body }] }).sections[0].body).toEqual(body);
  });
});
