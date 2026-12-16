import { expect, it } from "vitest";
import { brands } from "@/lib/brand-guides";
import { segmentUrls } from "@/lib/sitemaps";
import { discoveryIndex } from "@/lib/island";
import { findGuides } from "@/lib/guide-search";
import { allBlogPosts } from "@/lib/cms-blog";
it("connects all guides to search, primary references and sitemap", async () => {
  const index = discoveryIndex(await allBlogPosts());
  const pages = (await segmentUrls("blog")).filter((x) =>
    x.loc.includes("/is-halal"),
  );
  expect(pages.length).toBe(93);
  for (const b of brands) {
    expect(findGuides(index, b.name)[0]?.slug, b.name).toBe(b.path);
    expect(findGuides(index, b.question)[0]?.slug, b.name).toBe(b.path);
    expect(pages.some((p) => p.loc.endsWith(b.path))).toBe(true);
    expect(b.sources.every((s) => s.url.startsWith("https://"))).toBe(true);
  }
  expect(
    brands
      .filter((b) => b.slug === "mr-bean")
      .flatMap((b) => b.outlets)
      .map((o) => o.ref),
  ).toEqual(["EESB20220000162", "EERT20220000164", "EESB20220000171"]);
});
