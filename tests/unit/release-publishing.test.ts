import { afterEach, expect, it, vi } from "vitest";
import { track, getSessionId } from "@/lib/analytics";
import { captureAttribution } from "@/lib/attribution";
import { analyticsConsented, marketingConsented, writeSiteConsent } from "@/lib/site-consent";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.resetModules();
  vi.doUnmock("@/lib/cms-blog");
});

it("uses measured media, keeps noindex and never fabricates missing image sizes", async () => {
  const image = "/blog/example.webp";
  vi.stubEnv("HH_GUIDE_MEDIA", JSON.stringify({ [image]: { width: 1600, height: 900, type: "image/webp", bytes: 123 } }));
  const { pageMeta, SITE } = await import("@/lib/seo");
  const meta = pageMeta({ title: "Example", image, imageAlt: "Noodles", path: "/blog/example" });
  expect(meta.alternates?.types).toMatchObject({ "application/rss+xml": "/blog/feed.xml" });
  expect(meta.robots).toMatchObject({ "max-image-preview": "large" });
  expect(meta.openGraph?.images).toEqual([{ alt: "Noodles", width: 1600, height: 900, url: SITE.url + image, type: "image/webp" }]);
  expect(meta.twitter?.images).toEqual([{ alt: "Noodles", url: SITE.url + image }]);
  const privateMeta = pageMeta({ title: "Saved", index: false });
  expect(privateMeta.robots).toEqual({ index: false, follow: false });
  expect(privateMeta.openGraph?.images).toEqual([{ url: SITE.url + "/opengraph-image" }]);
});

it("attaches absolute, measured RSS enclosures and skips unknown or excluded assets", async () => {
  const image = "/blog/example.webp";
  vi.stubEnv("HH_GUIDE_MEDIA", JSON.stringify({ [image]: { width: 1600, height: 900, type: "image/webp", bytes: 123 } }));
  const base = { title: "Food & drink", dek: "At lunch", datePublished: "2026-12-12", dateModified: "2026-12-14", image };
  vi.doMock("@/lib/cms-blog", () => ({ allBlogPosts: async () => [
    { ...base, slug: "one" }, { ...base, slug: "two", image: "/blog/unknown.webp" }, { ...base, slug: "three", noindex: true },
  ] }));
  const { GET } = await import("@/app/blog/feed.xml/route");
  const { SITE } = await import("@/lib/seo");
  const body = await (await GET()).text();
  expect(body.match(/<item>/g)).toHaveLength(2);
  expect(body.match(/<enclosure /g)).toHaveLength(1);
  expect(body).toContain(`<enclosure url="${SITE.url + image}" type="image/webp" length="123" />`);
  expect(body).toContain("Food &amp; drink");
  expect(body).not.toContain("/blog/three");
  expect(body).toContain("12 Dec 2026");
});

it("denies optional logging by default and separates attribution from analytics", () => {
  let value = '{"v":1,"analytics":"yes","marketing":"yes"}';
  const fetch = vi.fn().mockResolvedValue({});
  const sessionStorage = { getItem: vi.fn(), setItem: vi.fn() };
  vi.stubGlobal("fetch", fetch);
  vi.stubGlobal("document", { cookie: "", referrer: "https://example.com/?email=secret" });
  vi.stubGlobal("window", {
    localStorage: { getItem: () => value, setItem: (_: string, v: string) => { value = v; } },
    sessionStorage, location: { origin: "https://example.org", hostname: "example.org", pathname: "/blog", search: "?utm_source=example" },
  });
  expect(analyticsConsented()).toBe(false);
  expect(marketingConsented()).toBe(false);
  track.pageView(); captureAttribution();
  expect(fetch).not.toHaveBeenCalled();
  expect(document.cookie).toBe("");
  expect(getSessionId()).toBeNull();
  expect(sessionStorage.setItem).not.toHaveBeenCalled();
  writeSiteConsent({ v: 1, ts: Date.now(), analytics: true, marketing: false });
  track.search("secret", 2); captureAttribution();
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(fetch.mock.calls[0][1].body).not.toContain("secret");
  expect(document.cookie).toBe("");
  writeSiteConsent({ v: 1, ts: Date.now(), analytics: false, marketing: true });
  track.pageView(); captureAttribution();
  expect(fetch).toHaveBeenCalledTimes(1);
  expect(document.cookie).toContain("hh_attr=");
});
