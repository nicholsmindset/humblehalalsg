import { expect, test } from "@playwright/test";

test("a branch fragment restores a hidden floor and shares the selected meeting point", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.goto("/blog/bedok-mall-halal-food#branch-EEHN21050012344");
  const crave = page.locator("#branch-EEHN21050012344");
  await expect(crave).toHaveAttribute("data-meeting", "");
  await page
    .locator(".panel-floors .pick-tabs")
    .getByRole("button", { name: "B1", exact: true })
    .click();
  await expect(crave).toHaveCount(0);
  await page.evaluate(() => {
    location.hash = "#branch-EERN21040012310";
  });
  const target = page.locator("#branch-EERN21040012310");
  await expect(target).toBeFocused();
  await target.locator("summary").click();
  await target.locator("select").first().selectOption({ label: "MRT" });
  await target.locator("select").nth(1).selectOption("branch|EEHN21050012344");
  await expect(target.locator("textarea")).toHaveValue(
    /#B2-44[\s\S]*#branch-EERN21040012310[\s\S]*MRT[\s\S]*CRAVE[\s\S]*#B2-22[\s\S]*#branch-EEHN21050012344/,
  );
  await target.locator(".save-control button").click();
  await crave.locator(".save-control button").click();
  await page.goto("/plan/my-list");
  await expect(page.locator(".saved-list textarea")).toHaveValue(
    /#branch-EERN21040012310[\s\S]*#branch-EEHN21050012344/,
  );
});

test("all 122 log rows share their exact anchor", async ({ page }) => {
  await page.goto("/plan/outlet-checks");
  const targets = await page
    .locator(".panel-log .plan-row")
    .evaluateAll((rows) =>
      rows.map((row) => {
        const link = row.querySelector("h3 a")?.getAttribute("href");
        const wa = row
          .querySelector('a[href^="https://wa.me/"]')
          ?.getAttribute("href");
        return (
          !!link &&
          link.split("#").length === 2 &&
          link.endsWith("#" + row.id) &&
          !!wa &&
          new URL(wa).searchParams
            .get("text")
            ?.includes("https://www.humblehalal.com" + link)
        );
      }),
    );
  expect(targets).toHaveLength(122);
  expect(targets.every(Boolean)).toEqual(true);
});

test("region and withdrawn links land on the outlet or a visible recheck notice", async ({
  page,
}) => {
  await page.goto("/plan/regions/north-east#branch-EEBN20090011410");
  await expect(page.locator("#branch-EEBN20090011410")).toHaveAttribute(
    "data-meeting",
    "",
  );
  await page.evaluate(() => {
    location.hash = "#branch-WITHDRAWN123";
  });
  await expect(page.locator(".branch-warning:visible")).toHaveCount(1);
});
