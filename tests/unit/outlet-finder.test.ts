import { expect, test } from "vitest";
import { checkFor, findOutlets, matchesBrand, outletChecks, outletTerms, searchTerms } from "../../lib/outlet-finder";
import extra from "../../lib/guide-branches.json";

const find = (q: string) => findOutlets(searchTerms(q));
const refs = (q: string) => find(q).map(row => row.ref);
test("each dated check has a single searchable reference, location, service and source", () => {
  expect(outletChecks).toHaveLength(96);
  for (const item of outletChecks) {
    expect(refs(item.ref.toLowerCase())).toEqual([item.ref]);
    expect(item.postcode).toMatch(/^\d{6}$/);
    expect(item.address).toContain(item.postcode);
    expect(item.business && item.scope && item.date && item.source).toMatch(/^https:\/\//);
  }
  expect(refs("A&W Jewel")).toEqual(["EERN21110013210"]);
  expect(find("238839")).toHaveLength(4);
  expect(find("NEX S18")[0]?.scope).toBe("Hawker");
  expect(find("Hawker NEX S18")).toHaveLength(1);
  expect(find("Hawker IKEA")[0]?.name).toContain("Line 3 only");
  expect(find("     !!!")).toEqual([]);
});
test("the approved premises preserve their search terms and exact guide anchors", () => {
  for (const item of extra) {
    expect(refs(item.lookup)).toContain(item.ref);
    if (item.route.startsWith("/is-halal/")) {
      expect(item.route).toBe("/is-halal/pizza-hut");
      expect(item.ref).toBe("EERN21080012805");
    } else {
      expect(item.route.endsWith("#branch-" + item.ref)).toBe(true);
    }
  }
  expect(find("Waterway Point")).toHaveLength(5);
  expect(refs("828761 #02-35")).toEqual(["EERN21050012413"]);
  expect(refs("Pasir Ris")).toHaveLength(2);
  expect(refs("519599")).toEqual(["EERN21050012414"]);
  expect(refs("E!Hub #02-121/2")).toEqual(["EERN21050012414"]);
  expect(refs("519612")).toEqual(["EERT26020000007"]);
  expect(refs("Marina Square #03-211")).toEqual(["EERN21080012805"]);
  expect(checkFor("EERN21060012501")?.lookup).toBe("Good Bites");
  expect(outletTerms("EERT26020000007")).toContain("519612");
});
test("a brand guide by itself never yields a premises match", () => {
  expect(matchesBrand("Genki Sushi", searchTerms("Genki Sushi"))).toBe(true);
  expect(find("Genki Sushi")).toHaveLength(0);
  for (const key of ["EERN21060012413","EERN21080012767","EERT20240000049","EERN21070012650","Pizza Hut Downtown East","ANDES 519599","Springleaf 519599"]) {
    expect(find(key)).toEqual([]);
    expect(checkFor(key)).toBeUndefined();
  }
});
