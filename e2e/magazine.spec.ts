import { test, expect } from "@playwright/test";

test("find a neighbourhood with the keyboard and report a correction", async ({ page }) => {
  await page.goto("/");
  const input = page.getByRole("combobox");
  await input.fill("Paya Lebar MRT");
  await input.press("ArrowDown");
  await expect(page.getByRole("option", { selected: true })).toContainText("PLQ");
  await input.press("Enter");
  await expect(page).toHaveURL(/\/blog\/halal-food-paya-lebar$/);
  await page.getByRole("link", { name: "Report a correction" }).click();
  await expect(page.locator("#contact-subject")).toHaveValue("Guide correction");
  await expect(page.locator("#contact-message")).toHaveValue(/\/blog\/halal-food-paya-lebar/);
});

test("browse the archive, recover from an empty result and navigate by pointer", async ({ page }) => {
  await page.goto("/blog");
  const input = page.getByRole("combobox");
  await input.fill("qqqqqqqq");
  await expect(page.getByRole("status").filter({ hasText: "No matching guide" })).toBeVisible();
  await input.press("Escape");
  await expect(input).toHaveAttribute("aria-expanded", "false");
  await input.fill("Bedok Mall");
  await page.getByRole("option").filter({ hasText: "Bedok Mall" }).first().click();
  await expect(page).toHaveURL(/\/blog\/bedok-mall-halal-food$/);
  await expect(page.locator("h1")).toHaveCount(1);
});

test("mobile menu switches interface language", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("button", { name: "BM", exact: true }).click();
  await expect(page.locator("html")).toHaveAttribute("lang", "ms");
  await page.getByRole("button", { name: "Tutup menu" }).click();
  await expect(page.getByRole("combobox")).toHaveAccessibleName(/Cari makanan/);
});

test("declined ads reserve no space", async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem("hh_consent_v1", JSON.stringify({ v: 1, marketing: false })),
  );
  await page.goto("/");
  await page.getByRole("combobox").fill("Bedok");
  await expect(page.getByRole("option").first()).toBeVisible();
  await expect(page.locator(".editorial-ad")).toHaveCount(0);
});

test("global search opens the full guide picker", async ({ page }) => {
  await page.goto("/");
  await page.locator(".press-search:visible").click();
  await expect(page).toHaveURL(/\/blog#guide-search$/);
  await expect(page.getByRole("combobox")).toBeFocused();
});

test("key food guides and mobile category links go straight to published pages", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const shortcuts = page.locator(".press-shortcuts");
  await expect(shortcuts.getByRole("link")).toHaveCount(6);
  await shortcuts.getByText("Breakfast", { exact: true }).click();
  await expect(page).toHaveURL(/\/blog\/best-halal-breakfast-singapore$/);
  await page.locator(".hh-tabbar").getByText("Explore").click();
  await page.locator(".explore-links").getByText("Cuisines").click();
  await expect(page).toHaveURL(/\/blog\/category\/cuisines$/);
  await page.locator(".hh-tabbar").getByText("Explore").click();
  await page.locator(".explore-links").getByText("Areas").click();
  await expect(page).toHaveURL(/\/blog\/category\/areas-malls$/);
  await expect(page.getByRole("combobox")).toBeVisible();
});

test("former breakfast and dessert paths resolve directly to the current guides", async ({ request }) => {
  for (const [source, destination] of [
    ["/halal-breakfast-singapore", "/blog/best-halal-breakfast-singapore"],
    ["/halal-dessert-singapore", "/blog/halal-desserts-singapore-guide"],
  ]) {
    const response = await request.get(source, { maxRedirects: 0 });
    expect(response.status()).toBe(301);
    expect(new URL(response.headers().location, response.url()).pathname).toBe(destination);
    const guide = await request.get(destination, { maxRedirects: 0 });
    expect(guide.status()).toBe(200);
  }
});
