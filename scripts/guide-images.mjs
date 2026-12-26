import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";

// Next's optional image dependency is already installed on the publication builder.
// Generate small static copies once. No image API or billed transformations.
export async function buildGuideImages() {
  const require = createRequire(import.meta.url);
  let sharp;
  try {
    sharp = require("sharp");
  } catch {
    console.warn("Sharp unavailable, using original guide images.");
    return {};
  }

  const files = [
    "lib/blog-categories.ts",
    "lib/legacy-editorial-images.ts",
    ...(await readdir("content/posts")).filter((f) => f.endsWith(".yaml")).map((f) => "content/posts/" + f),
  ];
  // These in-article photographs also lead the breakfast and airport layouts.
  const images = new Set([
    "/blog/editorial/legacy/arabstreet.webp",
    "/blog/editorial/places/changi-terminal-two.webp",
    "/blog/editorial/places/jewel-exterior.webp",
  ]);
  for (const file of files) {
    const source = await readFile(file, "utf8");
    // Only local covers, category photos and the market feature. Ignore diagrams, body images and remote URLs.
    for (const [, url] of source.matchAll(
      /^(?:(?:socialImage|image(?:Upload)?)|\s*heroImage|      "image"|    image(?=: .*market-roof\.webp)):\s*["']?(\/blog\/[a-zA-Z0-9_/-]+\.webp)/gm,
    )) {
      images.add(url);
    }
  }
  const out = "public/guide-media";
  await mkdir(out, { recursive: true });
  const result = {};
  for (const path of images) {
    try {
      const bytes = await readFile("public" + path);
      const meta = await sharp(bytes).metadata();
      if (meta.format === "webp" && meta.width && meta.height) {
        result[path] = {
          width: meta.autoOrient?.width ?? meta.width, height: meta.autoOrient?.height ?? meta.height,
          type: "image/webp", bytes: bytes.length,
        };
      }
      if (bytes.length < 32000) continue;
      const id = createHash("sha256").update(bytes).digest("hex").slice(0, 20);
      for (const width of [384, 560, 800]) {
        const image = await sharp(bytes)
          .rotate()
          .resize({ width, withoutEnlargement: true })
          .webp({ quality: 78, effort: 2 })
          .toBuffer();
        if (image.length >= bytes.length) continue;
        const name = id + "-" + width + ".webp";
        await writeFile(out + "/" + name, image);
        (result[path] ??= {})[width] = "/guide-media/" + name;
      }
    } catch {
      console.warn("Using original cover:", path);
    }
  }
  // Social artwork is served as-is, never as an in-article thumbnail.
  const cards = JSON.parse(await readFile("lib/sharing-cards.json", "utf8"));
  for (const slug of Object.keys(cards)) {
    const path = "/blog/sharing/" + slug + ".png";
    const bytes = await readFile("public" + path);
    const { format, width, height } = await sharp(bytes).metadata();
    if (format !== "png" || width !== 1200 || height !== 630) {
      throw new Error("Invalid sharing artwork " + path);
    }
    result[path] = { width, height, bytes: bytes.length, type: "image/png" };
  }
  return result;
}
