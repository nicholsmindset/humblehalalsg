import { test, expect } from "@playwright/test";

/* Smoke: the publication's guides and tools remain usable, while retired
   directory and checkout routes return a real gone response. */

test("home renders key sections", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/Humble Halal/);
  await expect(page.getByRole("heading", { name: "Where to eat halal in Singapore" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "What would you like to explore?" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Browse by neighbourhood", exact: true })).toHaveAttribute("href", "/blog/category/areas-malls");
  await expect(page.getByRole("link", { name: "Where to eat", exact: true })).toHaveAttribute("href", "/blog/category/restaurants-cafes");
  await expect(page.locator('input[type="email"]')).toHaveCount(1);
  await expect(page.getByText("Configure your application")).toHaveCount(0);
});

test("retired features return 410", async ({ request }) => {
  for (const path of ["/explore", "/hawker", "/events", "/pricing", "/business/atrium-restaurant", "/api/checkout/plan"]) {
    expect((await request.get(path)).status(), path).toBe(410);
  }
});

test("is-halal brand page renders an answer", async ({ page }) => {
  await page.goto("/is-halal/paris-baguette");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/Paris Baguette/);
});

test("blog post renders", async ({ page }) => {
  await page.goto("/blog/what-is-halal-singapore");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(/What Is Halal/i);
});
