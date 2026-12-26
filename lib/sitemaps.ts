import { cnyPath, seasonCards } from "./season";
import {brandPaths} from "./brand-slugs";
import {islandUrls} from "./island";
/* Segmented sitemaps. The index lives at /sitemap.xml and each section at
   /sitemap/<segment>.xml, so Search Console can report indexation per content
   type and no single file approaches Google's 50k-URL limit. Served by explicit
   route handlers (app/sitemap.xml + app/sitemap/[seg]) rather than the metadata
   convention, which does not emit an index alongside generateSitemaps. */
import { allBlogPosts } from "@/lib/cms-blog";
import { allCategories } from "@/lib/blog-categories";
import {keys,href} from "./plan";
import { SITE } from "@/lib/seo";

export const SITEMAP_SEGMENTS = ["core", "blog"] as const;

export type SitemapSegment = (typeof SITEMAP_SEGMENTS)[number];

type ChangeFreq = "always" | "hourly" | "daily" | "weekly" | "monthly" | "yearly" | "never";

export interface SitemapUrl {
  loc: string;
  lastmod?: string;
  changefreq?: ChangeFreq;
  priority?: number;
  image?: string;
}

export function isSitemapSegment(v: string): v is SitemapSegment {
  return (SITEMAP_SEGMENTS as readonly string[]).includes(v);
}

/** Normalize a real source timestamp; never substitute the request/deploy time. */
export function sitemapDate(value?: string | null): string | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
}

const PUBLIC_STATIC = [
  "/", "/blog", "/about", "/contact", "/faq", "/disclaimer",
  "/terms", "/privacy", "/pdpa", "/cookies", "/accessibility",
];

/** URLs for one sitemap segment. Unknown segments return []. */
export async function segmentUrls(seg: string): Promise<SitemapUrl[]> {
  const base = SITE.url;

  switch (seg) {
    case "core": {
      const staticEntries: SitemapUrl[] = PUBLIC_STATIC.map((path) => ({
        loc: `${base}${path === "/" ? "" : path}`,
        changefreq: path === "/" ? "daily" : "weekly",
        priority: path === "/" ? 1 : 0.7,
      }));
      return staticEntries;
    }
    case "blog": {
      const posts = await allBlogPosts();
      const blogEntries: SitemapUrl[] = posts
        .filter((p) => !p.noindex) // per-post noindex override drops it from the sitemap too
        .map((p) => ({
          loc: `${base}/blog/${p.slug}`,
          lastmod: new Date(p.dateModified || p.datePublished).toISOString(),
          changefreq: "monthly",
          priority: 0.7,
          image: p.image || undefined,
        }));
      const blogCatEntries: SitemapUrl[] = allCategories().filter((c) => posts.some((p) => !p.noindex && p.category === c.slug)).map((c) => ({
        loc: `${base}/blog/category/${c.slug}`,
        changefreq: "weekly",
        priority: 0.6,
        image: c.heroImage || undefined,
      }));
      return [...blogEntries, ...blogCatEntries, ...["/is-halal",...brandPaths.map(slug=>"/is-halal/"+slug),"/plan", ...(seasonCards(posts,"cny").length ? [cnyPath] : []), ...islandUrls, ...keys.filter(id=>id!=="my-list").map(href)].map(path=>({loc:base+path,changefreq:"weekly" as const}))];
    }

    default:
      return [];
  }
}

const XML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
};

// URLs (esp. Unsplash/Supabase image URLs) can contain & — always escape.
function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => XML_ESCAPES[c]);
}

// Sitemap <loc>/<image:loc> must be ABSOLUTE. Blog feature images are stored as
// site-relative paths (e.g. /blog/<slug>.webp), so prefix them with the origin.
function absUrl(u: string): string {
  return /^https?:\/\//i.test(u) ? u : `${SITE.url}${u.startsWith("/") ? "" : "/"}${u}`;
}

/** Serialise a segment's URLs to a sitemap <urlset> document. */
export function urlsetXml(urls: SitemapUrl[]): string {
  const body = urls
    .map((u) => {
      const parts = [`    <loc>${esc(u.loc)}</loc>`];
      if (u.lastmod) parts.push(`    <lastmod>${u.lastmod}</lastmod>`);
      if (u.changefreq) parts.push(`    <changefreq>${u.changefreq}</changefreq>`);
      if (typeof u.priority === "number") parts.push(`    <priority>${u.priority.toFixed(1)}</priority>`);
      if (u.image) parts.push(`    <image:image><image:loc>${esc(absUrl(u.image))}</image:loc></image:image>`);
      return `  <url>\n${parts.join("\n")}\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${body}\n</urlset>\n`;
}

/** Serialise the sitemap index pointing at every segment child. */
export function sitemapIndexXml(): string {
  const base = SITE.url;
  const body = SITEMAP_SEGMENTS.map(
    (s) => `  <sitemap>\n    <loc>${esc(`${base}/sitemap/${s}.xml`)}</loc>\n  </sitemap>`,
  ).join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</sitemapindex>\n`;
}
