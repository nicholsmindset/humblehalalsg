// Validate the image fields actually used by the article, including Keystatic uploads.
// Image relevance, source permissions and the crop are reviewed editorially.
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { relative, resolve } from "node:path";
import { imageSize } from "image-size";

type Picture = { image?: string | null; imageUpload?: string | null; imageAlt?: string | null };
type SourceLink = { label?: string | null; href: string };
type ImagePost = Picture & {
  slug: string;
  imageCredit?: string | null;
  sections: (Picture & { h2: string; caption?: string | null; links?: readonly SourceLink[] })[];
};

async function imageBytes(src: string): Promise<Uint8Array> {
  if (src.startsWith("/") && !src.startsWith("//")) {
    const root = resolve("public");
    const file = resolve(root, "." + decodeURIComponent(src));
    if (relative(root, file).startsWith("..")) throw new Error("outside public directory");
    return readFile(file);
  }
  // Keep previously supported, authorised production image hosts usable.
  const url = new URL(src);
  const supabase = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const hosted = url.hostname === "images.unsplash.com" || url.hostname === "static.cupid.travel"
    || (supabase ? url.hostname === new URL(supabase).hostname : url.hostname.endsWith(".supabase.co"));
  if (url.protocol !== "https:" || !hosted || url.username || url.password || url.port)
    throw new Error("use a public image file or a configured HTTPS image host");
  const response = await fetch(url, { redirect: "error", signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw new Error(`image returned HTTP ${response.status}`);
  return new Uint8Array(await response.arrayBuffer());
}

function hasProvenance(credit: string, links: readonly SourceLink[]): boolean {
  const original = /\bHumble Halal\b/i.test(credit)
    && /\b(?:original|photograph(?:y)?|photo|diagram|illustration|graphic|artwork|cartography)\b/i.test(credit);
  if (original) return true;
  const reuse = /\b(?:CC[ -]?(?:BY(?:[ -]SA)?|0)|Creative Commons|public domain|(?:used|published|reproduced) (?:by|with) permission|licensed (?:by|from|to|under)|licen[cs]e[d]?)\b/i.test(credit);
  const attribution = credit.replace(/https?:\/\/\S+|\bCC[ -]?BY(?:[- ][A-Z]+)*\b/gi, "");
  const author = /(?:\bby\s+[\p{L}\p{N}]|(?:photograph(?:y)?|photo|credit|illustration|diagram|image|map|courtesy)\s*[:©]\s*[\p{L}\p{N}]|©\s*\S)/iu.test(attribution);
  // The original source may appear in the visible credit itself or in a
  // labelled source link. A licence-terms URL alone cannot identify a work.
  const citedUrls = [
    ...(credit.match(/https?:\/\/[^\s)<>]+/g) ?? []),
    ...links.filter((link) => /photograph|photo|image|diagram|illustration|artwork|source|licen[cs]e/i.test(link.label || "")).map((link) => link.href),
  ];
  const source = citedUrls.some((raw) => {
    try {
      const url = new URL(raw);
      return /^https?:$/.test(url.protocol) && !/(^|\.)creativecommons\.org$/i.test(url.hostname);
    } catch { return false; }
  });
  return reuse && author && source;
}

export async function checkBlogImages(posts: ImagePost[], retiredUrls: Set<string>): Promise<string[]> {
  const errors: string[] = [];
  const heroes = new Map<string, string>();
  for (const post of posts) {
    const used = new Map<string, string>();
    async function check(picture: Picture, slot: string, credit: string | null | undefined, links: readonly SourceLink[]) {
      const src = picture.imageUpload?.trim() || picture.image?.trim();
      const where = `${post.slug} / ${slot}`;
      if (!src) {
        errors.push(`${where}: missing editorial image`);
        return;
      }
      if (retiredUrls.has(src) || /\/opengraph-image(?:$|[/?])/.test(src))
        errors.push(`${where}: replace the retired or fallback image`);
      const alt = picture.imageAlt?.trim();
      if (!alt || /^(?:image|photo|picture|placeholder)(?:[.\s\d]*)$/i.test(alt))
        errors.push(`${where}: describe what readers can see in the image`);
      if (!credit || !hasProvenance(credit, links))
        errors.push(`${where}: identify the original Humble Halal visual, or provide the creator, source and licence or permission for third-party material`);
      try {
        const bytes = await imageBytes(src);
        const { width, height, type } = imageSize(bytes);
        const minWidth = slot === "feature" ? 1080 : 720;
        if (!width || !height || (type !== "svg" && (width < minWidth || height < 360)))
          errors.push(`${where}: ${width}×${height}; use a sharp source at least ${minWidth}×360 or a scalable editorial diagram`);
        const digest = createHash("sha256").update(bytes).digest("hex");
        const prior = used.get(digest);
        if (prior) errors.push(`${where}: repeats the image used for ${prior}`);
        used.set(digest, slot);
        if (slot === "feature") {
          const priorHero = heroes.get(digest);
          if (priorHero && priorHero !== post.slug) errors.push(`${where}: repeats the feature used by ${priorHero}`);
          heroes.set(digest, post.slug);
        }
      } catch (error) {
        errors.push(`${where}: unusable image ${src} (${error instanceof Error ? error.message : error})`);
      }
    }
    await check(post, "feature", post.imageCredit, post.sections.flatMap((section) => section.links || []));
    for (const [index, section] of post.sections.entries()) {
      if (index % 2 === 1 || section.imageUpload?.trim() || section.image?.trim())
        await check(section, `H2 ${index + 1} “${section.h2}”`, section.caption, section.links || []);
    }
  }
  return errors;
}
