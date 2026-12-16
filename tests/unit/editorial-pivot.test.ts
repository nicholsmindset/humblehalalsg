import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { allPosts } from "@/lib/blog";
import { currentEditorialPost } from "@/lib/editorial-pivot";
import { legacyGuideRedirect, retiredFeatureResponse } from "@/proxy";

describe("editorial site transition", () => {
  it("retires listing, hawker, event and checkout routes and tools while preserving the blog", () => {
    for (const path of ["/business/fika-swedish-cafe-beach-road", "/hawker", "/events", "/pricing", "/api/checkout/plan", "/tools", "/tools/prayer-times", "/tools/quran", "/tools/ingredient-checker", "/is-halal/example", "/mosques", "/prayer-rooms", "/api/prayer-times", "/api/tools/search", "/waktu-solat-singapore"]) {
      expect(retiredFeatureResponse(new NextRequest(`https://www.humblehalal.com${path}`))?.status).toBe(410);
    }
    for (const path of ["/blog", "/blog/what-is-halal-singapore", "/", "/blog/category/halal-basics", "/blog/feed.xml", "/contact", "/api/contact", "/admin/content"]) {
      expect(retiredFeatureResponse(new NextRequest(`https://www.humblehalal.com${path}`))).toBeNull();
    }
    expect(legacyGuideRedirect(new NextRequest("https://www.humblehalal.com/how-to-get-halal-certified-muis"))?.headers.get("location"))
      .toBe("https://www.humblehalal.com/blog/category/halal-basics");
  });

  it("points visitors on retired pages back to active guides", async () => {
    const html = await retiredFeatureResponse(new NextRequest("https://www.humblehalal.com/tools"))?.text();
    expect(html).toContain('href="/blog"');
    expect(html).not.toContain('href="/tools');
  });

  it("only displays an update date for a revision after publication", () => {
    const post = { ...allPosts()[0], datePublished: "2026-09-08" };
    for (const dateModified of [undefined, "2026-08-30", "2026-09-08"]) {
      expect(currentEditorialPost({ ...post, dateModified }).dateModified).toBeUndefined();
    }
    expect(currentEditorialPost({ ...post, dateModified: "2026-09-09" }).dateModified).toBe("2026-09-09");
  });

  it("removes obsolete directory claims and listing links from an older guide", () => {
    const original = allPosts().find((post) => post.slug === "best-halal-cafes-singapore");
    expect(original).toBeDefined();
    const post = currentEditorialPost({
      ...original!,
      sections: [...original!.sections, { h2: "Old directory", links: [{ label: "View listing", href: "/business/old-listing" }, { label: "Retired tool", href: "/tools/quran" }] }],
    });
    const publishedCopy = JSON.stringify(post);
    expect(publishedCopy).not.toContain("/tools/quran");
    expect(publishedCopy).not.toMatch(/halal-confidence score|Humble Halal directory|\/business\//i);
    expect(post.sections.some((section) => section.links?.some((link) => link.href.includes("halal.muis.gov.sg")))).toBe(true);
  });
});
