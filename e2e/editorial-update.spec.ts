import { test, expect } from "@playwright/test";
test("mobile branch lookup narrows by unit and restores keyboard focus", async ({page}) => {
  await page.setViewportSize({width:320,height:720});
  await page.goto("/is-halal");
  const search = page.locator("#be-branch");
  await search.fill("nex S18");
  await expect(page.locator(".be-finder li")).toHaveCount(1);
  await page.locator(".be-finder summary").click();
  await expect(page.locator(".be-finder details")).toContainText("EEHK20250000573");
  await search.fill("238839");
  await expect(page.locator(".be-finder li")).toHaveCount(4);
  await search.fill("zzzzz");
  await expect(page.locator(".be-finder [role=status]")).toContainText("No match");
  await page.locator(".be-search-controls button").click();
  await expect(search).toBeFocused();
});
for (const [slug,unit] of [["halal-food-nex-serangoon","#02-07/08"],["halal-food-vivocity-harbourfront","#02-117"]]) {
  test("floor index for "+slug,async({page})=>{
    await page.goto("/blog/"+slug);
    await expect(page.locator(".guide-stops dt")).toHaveCount(5);
    await expect(page.locator(".guide-stops")).toContainText(unit);
    await expect(page.locator(".guide-source time")).toHaveAttribute("datetime","2026-12-26");
    await page.locator(".guide-stops nav a").last().click();
    await expect(page).toHaveURL(/#stops-\d+$/);
  });
}
