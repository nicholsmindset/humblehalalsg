// Retain the legacy command for auditing hotlinks. Publishing uses check:content.
import { createReader } from "@keystatic/core/reader";
import config from "../keystatic.config";

const args = process.argv.slice(2);
if (args.includes("--apply")) {
  console.error("Automatic blog image generation has been retired. Upload reviewed editorial images and run npm run check:content.");
  process.exit(1);
}

const cfg = ((config as { default?: unknown }).default ?? config) as Parameters<typeof createReader>[1];
const reader = createReader(process.cwd(), cfg);
const posts = await reader.collections.posts.all() as { slug: string; entry: { image?: string; imageUpload?: string } }[];
const slug = args.find((a) => a.startsWith("--slug="))?.slice("--slug=".length);
const limit = args.find((a) => a.startsWith("--limit="))?.slice("--limit=".length);
const hotlinks = posts.filter((p) => (!slug || p.slug === slug) && !p.entry.imageUpload && p.entry.image?.startsWith("https://images.unsplash.com/"));
const selected = limit ? hotlinks.slice(0, Number(limit)) : hotlinks;
console.log(`Unsplash-hotlinked posts (${selected.length}):`);
for (const post of selected) console.log(`  - ${post.slug}`);
