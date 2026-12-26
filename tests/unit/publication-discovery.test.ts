import { afterEach, expect, it, vi } from "vitest";
import { organizationJsonLd, websiteJsonLd, blogPostingJsonLd } from "@/components/seo/json-ld";
import { SITE, pageMeta } from "@/lib/seo";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
  vi.doUnmock("@/lib/cms-blog");
});

it("connects site, publisher and article without assigning the author a different identity", () => {
  const org = organizationJsonLd();
  const site = websiteJsonLd();
  const story = blogPostingJsonLd({
    path: "/blog/example", headline: "Example", description: "An example",
    datePublished: "2026-12-01", author: "Named team", image: "/guide.webp",
    alternateImage: "/second.webp",
  });
  expect(site.publisher["@id"]).toBe(org["@id"]);
  expect(story.publisher["@id"]).toBe(org["@id"]);
  expect(story.author.name).toBe("Named team");
  expect(story.isPartOf["@id"]).toBe(SITE.url + "/blog#blog");
  expect(story.image).toEqual([SITE.url + "/second.webp", SITE.url + "/guide.webp"]);
});

it("describes the generated card only for the default preview, never unknown assets", () => {
  expect(pageMeta({ title: "Guide" }).openGraph?.images).toEqual([
    expect.objectContaining({ width: 1200, height:630, type: "image/png", url: SITE.url + "/opengraph-image" })
  ]);
  expect(pageMeta({ title: "Photo", image: "/unknown.jpg" }).openGraph?.images).toEqual([
    { url: SITE.url + "/unknown.jpg" }
  ]);
});

it("uses only the measured, captioned Changi photo when available, preserving other images", async () => {
  const image = "/blog/editorial/places/changi-terminal-two.webp";
  const second = "/blog/prayer-rooms-changi-airport.webp";
  const measurement = { height: 800, bytes: 1000, type:"image/webp" };
  vi.stubEnv("HH_GUIDE_MEDIA", JSON.stringify({
    [image]: { ...measurement, width: 1080 },
    [second]: { ...measurement, width: 1400 },
  }));
  const { articlePreview } = await import("@/lib/article-preview");
  const { allBlogPosts } = await import("@/lib/cms-blog");
  const post = (await allBlogPosts()).find(p => p.slug === "prayer-rooms-changi-airport")!;
  expect(post.image).toBe(image);
  expect(articlePreview(post)).toMatchObject({ image: second, alternate: second });
  expect(articlePreview({...post, sections:[]}).image).toBe(image);
  expect(articlePreview({...post, socialImage:"/custom.jpg"}).image).toBe("/custom.jpg");
});

it("omits hidden stories before selecting the latest 30 links", async () => {
  vi.doMock("@/lib/cms-blog", () => ({
    allBlogPosts: async () => [
      { noindex: true, title: "Hidden", slug:"hidden" },
      ...Array.from({ length:31 }, (_, i) => ({title:"Guide " + i,slug:"guide-" + i})),
    ]
  }));
  const { GET } = await import("@/app/llms.txt/route");
  const txt = await (await GET()).text();
  expect(txt).toContain("/blog/guide-29)");
  expect(txt).toContain("/plan/outlet-checks)");
  expect(txt).not.toMatch(/blog\/(hidden|guide-30)/);
});

it("limits sharing artwork to the five reviewed covers with no editorial override", async () => {
  const { default: cards } = await import("@/lib/sharing-cards.json");
  const urls = Object.keys(cards).map(slug => `/blog/sharing/${slug}.png`);
  expect(urls).toHaveLength(5);
  vi.stubEnv("HH_GUIDE_MEDIA", JSON.stringify(Object.fromEntries(urls.map(url =>
    [url, { width: 1200, height: 630, bytes: 8000, type: "image/png" }]
  ))));
  const { articlePreview } = await import("@/lib/article-preview");
  const { allBlogPosts } = await import("@/lib/cms-blog");
  const posts = await allBlogPosts();
  for (const [slug, card] of Object.entries(cards)) {
    const post = posts.find(p => p.slug === slug)!;
    expect(post.image).toBe(card.photo);
    expect(articlePreview(post)).toEqual({
      image: `/blog/sharing/${slug}.png`, imageAlt: card.alt, alternate: undefined,
    });
    expect(articlePreview({ ...post, image: "/new.webp" }).image).toBe("/new.webp");
    expect(articlePreview({ ...post, socialImage: "/social.jpg" }).image).toBe("/social.jpg");
  }
});
