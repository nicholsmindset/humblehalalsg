import { expect, it } from "vitest";
import type { BlogPost } from "@/lib/blog";
import { brandPaths } from "@/lib/brand-slugs";
import { currentEditorialPost } from "@/lib/editorial-pivot";
import { guideContext } from "@/lib/guide-context";
import { chooseRelated } from "@/lib/guide-links";

const article = (slug: string, links: string[] = []) => ({
  slug, title: slug, category: "areas-malls", tags: ["Malls"],
  answer: "Review the evidence.", dek: "Meeting places",
  faq: [], sections: [{ h2: "Food Junction", links: links.map(href => ({ href, label: "Read the source" })) }],
} as unknown as BlogPost);
const paths = (post: BlogPost) => post.sections.flatMap(s => (s.links ?? []).map(l => l.href));

it("restores only the allowlisted editorial brand paths", () => {
  const restored = ["/is-halal", ...brandPaths.map(p => "/is-halal/" + p)];
  const input = article("test", [
    ...restored, "https://www.humblehalal.com/is-halal/?filter=x",
    "/is-halal/unknown", "/is-halal/mr-bean/details", "/is-halal/compare/unknown", "/tools",
  ]);
  expect(paths(currentEditorialPost(input))).toEqual(restored);
});

it("keeps exact source URLs outside the site and normalises internal brand references", () => {
  const source = "https://example.org/is-halal/test?unit=2";
  expect(paths(currentEditorialPost(article("test", [source, "https://humblehalal.com/is-halal/mr-bean/#sources"]))))
    .toEqual([source, "/is-halal/mr-bean#sources"]);
});

it("requires a live target, limits extra links and avoids duplicates", () => {
  const src = article("halal-food-nex-serangoon");
  const dst = article("how-to-check-muis-halal-certification");
  expect(paths(guideContext(src, 0, [src]))).toEqual([]);
  expect(paths(guideContext(src, 0, [src, { ...dst, noindex: true }]))).toEqual([]);
  expect(paths(guideContext(src, 0, [src, dst]))).toEqual(["/blog/" + dst.slug]);
  const full = article(src.slug, ["/one", "/two", "/three"]);
  expect(guideContext(full, 0, [full, dst])).toEqual(full);
  const existing = article(src.slug, ["https://humblehalal.com/blog/" + dst.slug + "/#part"]);
  expect(guideContext(existing, 0, [existing, dst])).toEqual(existing);
});

it("does not fill the related rail with seasonal archives or old chain verdicts", () => {
  const archives = ["halal-mooncake-singapore", "is-it-halal-popular-chains-singapore", "ramadan-singapore-2026-guide"];
  const src = { ...article("article"), related: archives };
  const target = article("current");
  expect(chooseRelated(src, [src, ...archives.map(a => article(a)), target])).toEqual([target]);
});
