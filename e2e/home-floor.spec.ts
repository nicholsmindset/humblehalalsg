import { expect, test } from "@playwright/test";

test("Home cover links to the exact floors in the selected mall guide", async ({page}) => {
  await page.setViewportSize({width:375,height:667});
  await page.goto("/");
  const cover=page.locator(".press-cover");
  const guide=await cover.getAttribute("href");
  const floors=page.locator(".press-levels a");
  const labels=await floors.locator("b").allTextContents();
  const links=await floors.evaluateAll(xs=>xs.map(x=>x.getAttribute("href")));
  expect(labels.length).toBeGreaterThan(0);
  expect(links).toEqual(labels.map((_,i)=>guide+"#stops-"+i));
  await floors.last().click();
  const target=page.locator("#stops-"+(links.length-1));
  await expect(target.locator("h3")).toHaveText(labels[labels.length-1]);
  await expect(target).toBeInViewport();
});
