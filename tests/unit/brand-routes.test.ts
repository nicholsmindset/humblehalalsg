import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { brandPaths } from "@/lib/brand-slugs";
import { retiredFeatureResponse } from "@/proxy";

function retirement(path: string) {
  return retiredFeatureResponse(
    new NextRequest(`https://www.humblehalal.com${path}`),
  );
}

describe("editorial brand routes", () => {
  it("restores only the index and approved brand and comparison paths", () => {
    expect(new Set(brandPaths).size).toBe(92);
    for (const path of [
      "/is-halal",
      ...brandPaths.map((slug) => `/is-halal/${slug}`),
    ]) {
      for (const suffix of ["", "/", "?ref=blog", "/?ref=blog"]) {
        expect(retirement(path + suffix), path + suffix).toBeNull();
      }
    }
  });

  it("retains the 410 for unknown comparisons, directory pages and near matches", () => {
    const brand = brandPaths[0];
    for (const path of [
      "compare",
      `compare/${brand}`,
      `${brand}/compare`,
      `${brand}/${brandPaths[1]}`,
      "unknown",
      `${brand}-extra`,
      brand.toUpperCase(),
      `${brand}.html`,
      `${brand}%2Fcompare`,
    ]) {
      for (const suffix of ["", "/"]) {
        const url = `/is-halal/${path}${suffix}`;
        expect(retirement(url)?.status, url).toBe(410);
      }
    }
  });
});
