import { afterAll, describe, expect, it } from "vitest";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { basename, join } from "node:path";
import { checkBlogImages } from "../../scripts/check-blog-images";

const directory = mkdtempSync(join("public", "image-check-"));
const src = (name: string) => `/${basename(directory)}/${name}`;
for (const [i, name] of ["feature", "second", "fourth"].entries()) {
  writeFileSync(join(directory, name + ".svg"), `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600"><circle r="${i + 1}"/></svg>`);
}
const base = {
  slug: "guide", image: src("feature.svg"), imageAlt: "A station map showing the two exits", imageCredit: "Original diagram by Humble Halal",
  sections: [
    { h2: "Arrival" }, { h2: "Exits", image: src("second.svg"), imageAlt: "Stairs at the west exit", caption: "West exit. Original diagram by Humble Halal." },
    { h2: "Inside" }, { h2: "Floors", image: src("fourth.svg"), imageAlt: "Route to the second floor", caption: "Second floor. Original diagram by Humble Halal." },
  ],
};
afterAll(() => rmSync(directory, { recursive: true, force: true }));
describe("editorial image preflight", () => {
  it("accepts a feature and a different picture for sections two and four", async () => {
    expect(await checkBlogImages([base], new Set())).toEqual([]);
  });
  it("checks Keystatic's displayed upload and catches missing, repeated and retired assets", async () => {
    const post = { ...base, imageUpload: src("missing.png"), sections: [
      base.sections[0], base.sections[1], base.sections[2], { ...base.sections[1], h2: "Fourth" },
      base.sections[0], { h2: "Sixth" },
    ] };
    const errors = await checkBlogImages([post], new Set([src("second.svg")]));
    expect(errors.join("\n")).toMatch(/feature: unusable image/);
    expect(errors.join("\n")).toMatch(/H2 2.*retired/);
    expect(errors.join("\n")).toMatch(/H2 4.*repeats/);
    expect(errors.join("\n")).toMatch(/H2 6.*missing/);
  });
  it("accepts a labelled original ChatGPT editorial illustration", async () => {
    const illustrated = { ...base, imageCredit: "Original editorial illustration by Humble Halal, created with ChatGPT Images." };
    expect(await checkBlogImages([illustrated], new Set())).toEqual([]);
  });
  it("requires attribution, a reuse basis and the actual source of third-party photos", async () => {
    const valid = { ...base, imageCredit: "Photo by Alice Chen, CC BY-SA 4.0. Resized for publication. Source: https://commons.wikimedia.org/?curid=12345" };
    const licensed = { ...base, imageCredit: "Photo by Alice Chen, used with permission. Source: https://example.com/pictures/jurong" };
    expect(await checkBlogImages([valid], new Set())).toEqual([]);
    expect(await checkBlogImages([licensed], new Set())).toEqual([]);
    for (const caption of ["A burger", "CC BY 4.0", "CC BY 4.0 https://example.com/photographs", "Photo by Alice Chen, CC BY 4.0. https://creativecommons.org/licenses/by/4.0/"]) {
      const post = { ...base, sections: [base.sections[0], { ...base.sections[1], caption }] };
      expect((await checkBlogImages([post], new Set())).join("\n")).toMatch(/H2 2.*creator, source and licence/);
    }
  });
  it("identifies a repeated feature across articles even with different filenames", async () => {
    const bytes = '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="600"><circle r="1"/></svg>';
    writeFileSync(join(directory, "copied.svg"), bytes);
    expect(await checkBlogImages([base, { ...base, slug: "another", image: src("copied.svg") }], new Set()))
      .toContain("another / feature: repeats the feature used by guide");
  });
});
