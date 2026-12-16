import { test, expect } from "@playwright/test";
test("use meal planners at narrow widths", async ({ page }) => {
  test.setTimeout(60000);
  await page.setViewportSize({ width: 320, height: 780 });
  await page.goto("/plan");
  const routes = await page
    .locator(".plan-directory a")
    .evaluateAll((es) => es.map((e) => e.getAttribute("href")!));
  expect(new Set(routes).size).toBe(10);
  for (const url of routes) {
    expect((await page.goto(url))?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
      "href",
      "https://www.humblehalal.com" + url,
    );
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      url,
    ).toBeLessThanOrEqual(320);
    expect(
      await page
        .locator(".hh-panel button")
        .evaluateAll((es) =>
          es
            .filter(
              (e) =>
                e.getBoundingClientRect().width < 44 ||
                e.getBoundingClientRect().height < 44,
            )
            .map((e) => e.textContent),
        ),
      url,
    ).toEqual([]);
  }
});
test("search MRT and malls, open a branch and save a place across reload", async ({
  page,
}) => {
  for (const dest of ["mrt", "malls"]) {
    await page.goto("/plan/" + dest);
    await page.locator(".plan-field input").fill("Bedok");
    await expect(page.locator(".station-row")).toHaveCount(1);
  }
  await page.locator(".station-row a").first().click();
  await page.getByRole("button", { name: "B2", exact: true }).click();
  await expect(page.locator(".plan-row")).toHaveCount(3);
  const item = page.locator(".plan-row").first();
  const name = await item.locator("h3").innerText();
  await item.locator("button").click();
  await page.locator(".panel-floors .picks-link").click();
  await expect(page.locator(".saved-list")).toContainText(name);
  await page.reload();
  await expect(page.locator("meta[name=robots]")).toHaveAttribute(
    "content",
    /noindex/,
  );
  await expect(page.locator(".saved-list textarea")).toHaveValue(
    /bedok-mall-halal-food/,
  );
  await page.locator(".saved-list .plan-row button").click();
  await expect(page.locator(".saved-list .plan-row")).toHaveCount(0);
});
test("calculate minimums and compare quotes", async ({ page }) => {
  for (const mode of ["catering", "buffets"]) {
    await page.goto("/plan/" + mode);
    const inputs = page.locator(".quote-sheet input");
    for (const [i, v] of ["20", "12.80", "25", "15"].entries())
      await inputs.nth(i).fill(v);
    await expect(page.locator(".quote-sheet")).toContainText("S$335.00");
    await expect(page.locator(".quote-sheet")).toContainText("S$16.75");
    if (mode === "buffets") {
      await inputs.nth(4).fill("15");
      await expect(page.locator(".difference")).toContainText("S$35.00");
    }
  }
});
test("select terminal, filter breakfast, switch itineraries and check a task", async ({
  page,
}) => {
  await page.goto("/blog/prayer-rooms-changi-airport");
  await page.getByRole("button", { name: "T4", exact: true }).click();
  await expect(page.locator(".air-board")).toContainText("Level 2M");
  await page.goto("/plan/breakfast");
  await page.getByRole("button", { name: "8am", exact: true }).click();
  await expect(page.locator(".plan-row")).toHaveCount(5);
  await page.locator(".plan-field input").fill("Arab Street");
  await expect(page.locator(".plan-row")).toHaveCount(1);
  for (const dest of ["food-trails", "weekends"]) {
    await page.goto("/plan/" + dest);
    const choice = page.locator(".pick-tabs button").nth(1);
    await choice.click();
    await expect(page.locator(".trail-body h2")).toHaveText(
      await choice.innerText(),
    );
  }
  await page.goto("/plan/ramadan-2027");
  await page.locator(".todo input").first().check();
  await expect(page.locator(".todo legend")).toContainText("1/4");
});
test("switch planner language without losing checklist progress", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto("/plan/ramadan-2027");
  await page.locator(".todo input").first().check();
  await page
    .locator(".hh-topnav .lang-toggle")
    .getByText("BM", { exact: true })
    .click();
  await expect(page.locator(".todo legend")).toContainText(
    "Senarai semak iftar saya (1/4)",
  );
  await expect(page.locator("h1")).toHaveText("Ramadan 2027 di Singapura");
});
test("near me starts at a station, then mala uses the rate and minimum", async ({
  page,
}) => {
  await page.goto("/");
  const input = page.locator("#guide-search");
  await input.fill("halal food near me");
  await input.press("Enter");
  await expect(page).toHaveURL(/\/plan\/mrt$/);
  for (const station of ["Dhoby Ghaut", "Promenade", "Esplanade"]) {
    await page.locator(".plan-field input").fill(station);
    await expect(page.locator(".station-row").first()).toContainText(station);
  }
  await page.goto("/blog/halal-mala-singapore");
  const fields = page.locator(".quote-sheet input");
  for (const [i, v] of ["250", "2.50", "7"].entries())
    await fields.nth(i).fill(v);
  await expect(page.locator(".quote-sheet [role=status]")).toHaveText("S$7.00");
  await fields.first().fill("400");
  await expect(page.locator(".quote-sheet [role=status]")).toHaveText(
    "S$10.00",
  );
});
test("two paths to a branch share one saved item and breakfast details", async ({
  page,
}) => {
  await page.goto("/plan/breakfast");
  await page.locator(".plan-row").first().locator("button").click();
  await page.goto("/plan/my-list");
  await expect(page.locator(".saved-list .plan-row")).toHaveCount(1);
  await page.goto("/blog/best-halal-breakfast-singapore");
  await page.locator(".brief-stop a").first().click();
  await expect(page).toHaveURL(/#section-2$/);
  await expect(page.locator('#section-2 a[href*="wa.me"]')).toHaveCount(1);
  await expect(
    page.locator('#section-2 a[href*="google.com/maps"]'),
  ).toHaveCount(1);
});

test("search market notices, find rail alternatives and keep a unit across visits", async ({
  page,
}) => {
  test.setTimeout(40000);
  await page.setViewportSize({ width: 390, height: 820 });
  await page.goto("/plan/hawkers");
  await expect(page.locator(".market-row")).toHaveCount(123);
  await page.locator(".market-toggle input").check();
  await expect(page.locator(".market-row")).toHaveCount(32);
  await page.locator(".market-query input[type=search]").fill("Geylang Serai");
  await expect(page.locator("#market-m011")).toBeVisible();
  await page.goto("/plan/mrt");
  await page.locator(".panel-stations details>summary").click();
  await page.locator(".panel-stations details input").fill("Novena");
  await expect(page.locator(".panel-stations details")).toContainText(
    "Orchard",
  );
  await page.goto("/plan/malls/junction-8");
  await page.locator(".plan-row button").first().click();
  await page.locator(".panel-floors a.picks-link").click();
  await expect(page.locator(".saved-list textarea")).toHaveValue(/#B1-12/);
  await page.reload();
  await expect(page.locator(".saved-list textarea")).toHaveValue(
    /EEBN20090011395/,
  );
});
