import { test, expect } from "@playwright/test";

test("Waterway saves survive the reference change and held entries stay unavailable", async ({page}) => {
  await page.setViewportSize({width:320,height:740});
  await page.addInitScript(() => {
    localStorage.setItem("hh_food_picks_v1", JSON.stringify([
      "branch|EERN21060012413", "branch|EERN21050012413", "branch|EERT20240000049"
    ]));
  });
  await page.goto("/plan/my-list");
  const list=page.locator(".saved-list");
  await expect(list.locator(".plan-row").filter({hasText:"Waterway Point"})).toHaveCount(1);
  await expect(list).not.toContainText("Springleaf");
  await expect(list.locator('a[href*="waterway-point#branch-EERN21050012413"]').first()).toBeVisible();
});
test("all nine routes omit superseded references, including data and schema", async ({request}) => {
  for (const path of ["/blog/best-halal-breakfast-singapore","/blog/downtown-east-halal-food",
    "/is-halal/compare/pizza-hut-vs-dominos","/is-halal/pizza-hut","/plan/breakfast",
    "/plan/malls/waterway-point","/plan/my-list","/plan/outlet-checks","/plan/weekends"]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html=await response.text();
    expect(html,path).not.toMatch(/EERN21060012413|EERT20240000049|EERN21080012767|EERN21070012650|#01-34[02]|#02-325/);
    if (path.includes("pizza-hut")) expect(html).toContain("EERN21080012805");
    if (/waterway-point|my-list|outlet-checks/.test(path)) expect(html).toContain("EERN21050012413");
  }
});
test("a breakfast bookmark keeps its guide when the same branch also has a mall card", async ({ page }) => {
  await page.goto("/plan/breakfast");
  const card=page.locator(".plan-row").filter({hasText:"Tim Hortons"});
  await card.locator(".save-control button").click();
  await page.goto("/plan/my-list");
  await expect(page.locator(".saved-list .plan-row")).toHaveCount(1);
  await expect(page.locator(".saved-list textarea")).toHaveValue(/EERT26020000007[\s\S]*best-halal-breakfast-singapore#section-5/);
});
