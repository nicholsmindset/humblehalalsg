// Keep retired source and tests in Git, outside Next's production route graph.
// Production, CI and local builds use the same route set. Next ignores _private folders.
import { existsSync, readdirSync, renameSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { buildGuideImages } from "./guide-images.mjs";

const publication = {
  app: [
    ".well-known", "404", "plan", "about", "accessibility", "admin", "api", "blog", "contact",
    "cookies", "disclaimer", "faq", "indexnow-key.txt", "is-halal", "keystatic", "llms.txt",
    "login", "pdpa", "privacy", "sign-in", "sitemap", "sitemap.xml", "terms",
  ],
  "app/is-halal": ["[brand]", "compare"],
  "app/is-halal/compare": ["[pair]"],
  "app/is-halal/compare/[pair]": [],
  "app/is-halal/[brand]": [],
  "app/admin": ["content"],
  "app/api": [
    "admin", "analytics-event", "contact", "cron", "csp-report", "keystatic",
    "track", "webhooks", "refunds", "user",
  ],
  "app/api/admin": ["revalidate"],
  "app/api/cron": [
    "index-health", "indexnow", "social-dispatch", "social-enqueue",
    // Existing obligations for past transactions and personal data.
    "event-payouts", "lead-retention",
  ],
};

process.env.HH_GUIDE_MEDIA = JSON.stringify(await buildGuideImages());
const moved = [];
try {
  for (const [parent, keep] of Object.entries(publication)) {
    for (const dir of readdirSync(parent, { withFileTypes: true })) {
      if (!dir.isDirectory() || dir.name.startsWith("_") || keep.includes(dir.name)) continue;
      const src = parent + "/" + dir.name;
      const dest = parent + "/_retired-" + dir.name;
      if (existsSync(dest)) throw new Error("Refusing to overwrite " + dest);
      renameSync(src, dest);
      moved.push([src, dest]);
    }
  }
  console.log("Excluded " + moved.length + " retired route folders from the publication build.");
  const require = createRequire(import.meta.url);
  const result = spawnSync(process.execPath, [require.resolve("next/dist/bin/next"), "build"], { stdio: "inherit" });
  if (result.error) throw result.error;
  process.exitCode = result.status ?? 1;
} finally {
  for (const [src, dest] of moved.reverse()) renameSync(dest, src);
}
