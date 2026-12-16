import { test, expect } from "@playwright/test";

/* Smoke: the publication's guides remain usable, while retired
   directory and checkout routes return a real gone response. */

test("home renders key sections", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Humble Halal/);
  await expect(page.getByRole("heading", { name: "Where to eat halal in Singapore" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "What would you like to explore?" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Browse by neighbourhood", exact: true })).toHaveAttribute("href", "/blog/category/areas-malls");
  await expect(page.getByRole("link", { name: "Where to eat", exact: true })).toHaveAttribute("href", "/blog/category/restaurants-cafes");
  await expect(page.locator('input[type="email"]')).toHaveCount(0);
  await expect(page.getByText("Configure your application")).toHaveCount(0);
});

test("retired features return 410", async ({ request }) => {
  for (const path of ["/explore", "/hawker", "/events", "/pricing", "/business/atrium-restaurant", "/api/checkout/plan", "/is-halal/paris-baguette", "/tools/prayer-times", "/tools/quran", "/api/prayer-times", "/mosques", "/prayer-rooms"]) {
    expect((await request.get(path)).status(), path).toBe(410);
  }
});

test("publication navigation only links to live features", async ({ page }) => {
  for (const path of ["/", "/blog", "/blog/category/halal-basics", "/blog/what-is-halal-singapore"]) {
    expect((await page.goto(path))?.status()).toBe(200);
    await expect(page.locator('a[href^="/tools"], a[href^="/is-halal"], a[href^="/mosques"], a[href^="/business/"]')).toHaveCount(0);
  }
});

test("blog post renders", async ({ page }) => {
  await page.goto("/blog/what-is-halal-singapore");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/What Is Halal/i);
});
