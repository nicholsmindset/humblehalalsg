import { describe, expect, it, vi } from "vitest";
import { segmentUrls, sitemapIndexXml, urlsetXml } from "@/lib/sitemaps";

vi.mock("@/lib/cms-blog", () => ({
  allBlogPosts: async () => [
    { slug: "published", category: "halal-basics", image: "/blog/guide.webp", datePublished: "2026-12-01" },
    { slug: "hidden", category: "halal-basics", noindex: true },
  ],
}));

describe("publication sitemap", () => {
  it("keeps only the blog and supporting pages", async () => {
    const index = sitemapIndexXml();
    expect(index.match(/<sitemap>/g)).toHaveLength(2);
    expect(index).toContain("/sitemap/blog.xml");
    expect(index).toContain("/sitemap/core.xml");
    const pages = urlsetXml(await segmentUrls("core"));
    expect(pages).toContain("/contact</loc>");
    expect(pages).not.toMatch(/tools|mosques|is-halal|wedding|prayer-rooms|ramadan/);
    expect(await segmentUrls("tools")).toEqual([]);
  });
  it("keeps published articles, their images and populated categories", async () => {
    const xml = urlsetXml(await segmentUrls("blog"));
    expect(xml).toContain("/blog/published</loc>");
    expect(xml).toContain("/blog/guide.webp</image:loc>");
    expect(xml).toContain("/blog/category/halal-basics</loc>");
    expect(xml).not.toContain("hidden");
  });
});
