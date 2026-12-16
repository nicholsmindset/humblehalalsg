import { expect, test } from "@playwright/test";

// Run against local Next dev with HH_DESIGN_LAB=1 and a dummy
// NEXT_PUBLIC_ADSENSE_CLIENT. No real ad requests are needed.
test.skip(process.env.HH_DESIGN_LAB !== "1", "Local design fixtures only");
test.beforeEach(async ({ page, baseURL }) => {
  await page.route("**/*", (route) => {
    const url = new URL(route.request().url());
    if (url.origin === new URL(baseURL!).origin) return route.continue();
    if (url.hostname === "pagead2.googlesyndication.com")
      return route.fulfill({ contentType: "application/javascript", body: "" });
    return route.abort();
  });
});
test("development samples have four distinct labels and no fallback status", async ({ page }) => {
  await page.goto("/dev/design");
  await expect(page.locator("meta[name=robots]").first()).toHaveAttribute("content", /noindex/);
  for (const status of ["muis", "muslim-owned", "admin-verified", "self-declared"]) {
    const marks = page.locator('[data-mark="' + status + '"]');
    await expect(marks).toHaveCount(2);
    await expect(marks.first()).toHaveAccessibleName((await marks.last().innerText()).trim());
  }
  await expect(page.locator("[data-unknown]")).toBeEmpty();
  await page.locator(".hh-topnav").getByText("BM", { exact: true }).click();
  await expect(page.locator('[data-mark="muis"]').first()).toHaveAccessibleName("Diperakui MUIS");
});
test("an unfilled ad removes its label and reserved space", async ({ page }) => {
  await page.goto("/");
  const slot = page.locator('[data-ad-placement="home-after-featured"]');
  await slot.scrollIntoViewIfNeeded();
  await expect(slot.locator(".editorial-ad-space")).toHaveCSS("min-height", "280px");
  await slot.locator("ins").evaluate((node) => node.setAttribute("data-ad-status", "unfilled"));
  await expect(slot).toHaveCount(0);
});
