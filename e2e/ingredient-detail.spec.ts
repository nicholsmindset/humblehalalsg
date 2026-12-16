import { brandPaths } from "../lib/brand-slugs";
import { test, expect } from "@playwright/test";

for (const path of [
  "/tools", "/tools/ingredient-checker", "/tools/ingredient-checker/e104-quinoline-yellow",
  "/tools/ingredient-checker/e508-potassium-chloride", "/tools/ingredient-checker/not-a-real-ingredient",
]) {
  test(`retired page ${path} returns a non-indexable response`, async ({ request }) => {
    const response = await request.get(path);
    expect(response.status()).toBe(410);
    const html = await response.text();
    expect(html).toContain('name="robots" content="noindex"');
    expect(html).toContain('href="/blog"');
    expect(html).not.toContain('href="/tools');
  });
}

const article = "/blog/what-is-halal-singapore";

test("blog articles keep one H1, canonical and indexable content", async ({ page }) => {
  await page.goto(article);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`${article}$`));
  await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
});

test("article structured data stays in server HTML", async ({ request }) => {
  const res = await request.get(article);
  expect(res.status()).toBe(200);
  const html = await res.text();
  for (const type of ["BlogPosting", "BreadcrumbList", "FAQPage"]) {
    expect(html).toContain(`"@type":"${type}"`);
  }
});

test("sitemaps keep the article and exclude the retired tools", async ({ request }) => {
  for (const path of ["/sitemap.xml", "/sitemap/blog.xml"]) {
    const res = await request.get(path);
    expect(res.status()).toBe(200);
    const xml = await res.text();
    expect(xml).not.toMatch(/\/(?:tools|mosques|prayer-rooms)(?:\/|<)/);
    if (path === "/sitemap/blog.xml") {
      expect(xml).toContain(article);
      const restored = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
        .map((match) => new URL(match[1]).pathname)
        .filter((name) => name === "/is-halal" || name.startsWith("/is-halal/"));
      expect(restored.sort()).toEqual(["/is-halal", ...brandPaths.map((slug) => "/is-halal/" + slug)].sort());
    } else {
      expect(xml).not.toContain("/is-halal");
    }
  }
});
