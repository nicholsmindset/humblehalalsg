import { expect, test } from "@playwright/test";

for (const [width, height] of [[375, 667], [667, 375], [750, 342], [1440, 900]]) {
  test(`Footer preferences fit and preserve choices at ${width}x${height}`, async ({ page }) => {
    await page.setViewportSize({width, height});
    // Isolate the first-party preferences panel from third-party tags.
    await page.route("**/*", route => {
      const request = new URL(route.request().url());
      if (route.request().isNavigationRequest() || request.origin === new URL(page.url()).origin) return route.continue();
      return route.abort();
    });
    await page.goto("/plan/malls/waterway-point");
    const opener = page.locator(".privacy-settings-link");
    const dialog = page.getByRole("dialog", {name:"Cookie settings"});
    await expect(dialog).toBeHidden();
    await opener.click();
    await expect(dialog.getByRole("button", {name: "Close cookie settings"})).toBeFocused();
    for (const size of [16,24,32]) {
      await page.evaluate(px => { document.documentElement.style.fontSize = px + "px"; },size);
      expect(await dialog.evaluate(el => {
        const r = el.getBoundingClientRect();
        return r.top >= 0 && r.bottom <= innerHeight && el.scrollWidth <= el.clientWidth;
      })).toBeTruthy();
      for (const button of await dialog.getByRole("button").all()) {
        await button.click({ trial:true });
      }
    }
    await page.keyboard.press("Escape");
    await expect(opener).toBeFocused();
    await opener.click();
    await dialog.getByRole("checkbox", {name:/Analytics/}).check();
    await dialog.getByRole("button", {name:"Save choices"}).click();
    await page.reload();
    await opener.click();
    await expect(dialog.getByRole("checkbox", {name:/Analytics/})).toBeChecked();
    await expect(dialog.getByRole("checkbox", {name:/Marketing/})).not.toBeChecked();
    await dialog.getByRole("button", {name:"Essential only"}).click();
    await expect(opener).toBeFocused();
    await opener.click();
    await expect(dialog.getByRole("checkbox", {name:/Analytics/})).not.toBeChecked();
  });
}
