import { it, expect } from "vitest";
import { allBlogPosts } from "@/lib/cms-blog";
import { activeChecks, discoveryIndex } from "@/lib/island";
import { findGuides } from "@/lib/guide-search";
import {
  reportGuide,
  neighbourhoods,
  reports,
  orderRows,
  sundaySlug,
  clock,
} from "@/lib/reporting";
import { detailsFor } from "@/lib/plan-schema";
it("uses the same outlets for reading, saving and schema", async () => {
  const posts = await allBlogPosts();
  const entries = activeChecks(posts).flatMap((g) => g.places);
  expect(new Set(entries.map((r) => r.ref)).size).toBe(entries.length);
  expect(entries).toHaveLength(122);
  expect(neighbourhoods).toHaveLength(10);
  for (const slug of Object.keys(reports)) {
    const post = posts.find((p) => p.slug === slug)!;
    const places = reportGuide(post)!.places;
    expect(detailsFor(post).mentions?.map((r) => r.address)).toEqual(
      places.map((p) => p.location),
    );
    expect(
      reportGuide({ ...post, dateModified: "2027-01-04" })?.places,
    ).toEqual(places);
    expect(
      places.every(
        (p) =>
          p.ref && p.location.includes("#") && p.source?.startsWith("https://"),
      ),
    ).toBe(true);
  }
});
it("routes each new mall to the right section", async () => {
  const idx = discoveryIndex(await allBlogPosts());
  for (const m of neighbourhoods) {
    expect(findGuides(idx, m.name)[0]?.slug).toBe(
      "/plan/regions/" + m.region + "#" + m.id,
    );
  }
  expect(findGuides(idx, "Bugis+")[0].slug).toBe(
    "halal-food-bugis-arab-street",
  );
  expect(findGuides(idx, "Our Tampines Hub")[0].slug).toBe(
    "halal-food-tampines",
  );
});
it("compares last orders separately from closing hours without duplicating the register", async () => {
  const posts = await allBlogPosts();
  const story = posts.find((p) => p.slug === sundaySlug)!;
  expect(new Set(orderRows.map((r) => r.place.ref)).size).toBe(10);
  expect(detailsFor(story).mentions?.map((r) => r.address)).toEqual(
    orderRows.map((r) => r.place.location),
  );
  for (const { last, close, place } of orderRows) {
    expect(place.hours).toContain(clock(last));
    expect(place.hours).toContain(clock(close));
    expect(last).toBeLessThan(close);
  }
  for (const [t, orders, open] of [
    [40, 8, 10],
    [70, 5, 9],
    [95, 0, 6],
  ]) {
    expect(orderRows.filter((r) => r.last > t)).toHaveLength(orders);
    expect(orderRows.filter((r) => r.close > t)).toHaveLength(open);
  }
  expect(
    findGuides(discoveryIndex(posts), "last orders").some(
      (g) => g.slug === sundaySlug,
    ),
  ).toBe(true);
});

import { assertEvidence } from "@/lib/evidence-preflight";
import { checkedGuide } from "@/lib/plan-content";
import {
  checkedFieldVisit,
  fieldVisits,
  type FieldVisit,
} from "@/lib/restaurant-review";

it("retains evidence after an edit date or punctuation change and blocks changed facts", async () => {
  const posts = await allBlogPosts();
  assertEvidence(posts);
  for (const slug of ["bedok-mall-halal-food", "halal-food-jurong-east"]) {
    const page = posts.find((p) => p.slug === slug)!;
    const draft = posts.map((p) =>
      p === page
        ? { ...p, dateModified: "2027-01-01", answer: p.answer + "!" }
        : p,
    );
    assertEvidence(draft);
    expect(activeChecks(draft).flatMap((g) => g.places)).toHaveLength(122);
    const altered = posts.map((p) =>
      p === page ? { ...p, answer: p.answer + " Meet at #Z9-01." } : p,
    );
    expect(() => assertEvidence(altered)).toThrow(slug);
    expect(() => assertEvidence(posts.filter((p) => p !== page))).toThrow(slug);
  }
});

it("separates the menu comparison from a cleared, attributed visit and an itemised bill", async () => {
  const posts = await allBlogPosts();
  const post = posts.find((p) => p.slug === "bedok-mall-halal-food")!;
  const places = checkedGuide(post)!.places;
  const outlet = places.find((p) => p.ref === "EERN21060012439")!;
  expect(outlet.location).toBe("Bedok Mall · L1 · #01-77");
  expect(outlet.name).toBe("Swensen’s");
  // The test case is not registered in the public field notes.
  const v: FieldVisit = {
    date: "2026-12-15",
    reviewer: "Fixture Reporter",
    paidBy: "Fixture payer",
    outlet: outlet.name,
    ref: outlet.ref!,
    location: outlet.location,
    photo: {
      path: "/blog/visits/photo.webp",
      credit: "Fixture Reporter",
      alt: "Test lunch",
    },
    receipt: {
      redactedPath: "/blog/visits/receipt.webp",
      clearedForPublication: true,
    },
    evidence: {
      provenance: "in-person",
      approvedBy: "Fixture editor",
      redactionChecked: true,
      photoRightsCleared: true,
      reviewerConsent: true,
    },
    observation: "Fixture note",
    dishes: [{ name: "Test dish", cents: 500, note: "Example" }],
    bill: { service: 50, tax: 49, discount: 25, total: 574 },
  };
  const check = (change: Partial<FieldVisit>) =>
    checkedFieldVisit(post, places, { ...v, ...change }, "2026-12-16");
  expect(check({})).toEqual(v);
  expect(check({ date: "2026-12-17" })).toBeUndefined();
  expect(checkedFieldVisit(post, places, v, "2026-12-14")).toBeUndefined();
  expect(check({ reviewer: "The Humble Halal Team" })).toBeUndefined();
  expect(check({ ref: "EERN21040012310" })).toBeUndefined();
  expect(check({ location: "Another unit" })).toBeUndefined();
  expect(check({ bill: { ...v.bill, total: 550 } })).toBeUndefined();
  expect(
    check({ photo: { ...v.photo, credit: "ChatGPT Images" } }),
  ).toBeUndefined();
  expect(
    check({ receipt: { ...v.receipt, clearedForPublication: false } }),
  ).toBeUndefined();
  for (const key of [
    "reviewerConsent",
    "photoRightsCleared",
    "redactionChecked",
  ]) {
    expect(
      check({ evidence: { ...v.evidence, [key]: false } }),
    ).toBeUndefined();
  }
  for (const slug of Object.keys(fieldVisits)) {
    const p = posts.find((p) => p.slug === slug)!;
    const guide = activeChecks(posts).find((g) => g.slug === slug)!;
    expect(checkedFieldVisit(p, guide.places)).toBeDefined();
  }
});
