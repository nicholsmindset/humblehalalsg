import "server-only";
import { createHash } from "node:crypto";
import type { BlogPost } from "./blog";
import { breakfast } from "./branch-notes";
import { activeChecks } from "./island";
import { breakfastPlaces } from "./plan-content";
import { sundaySlug, orderRows } from "./reporting";
import reviewed from "./evidence-versions.json";

// Each digest represents the reviewed material, independently of the CMS edit
// timestamp. Only replace affected digests after a human has reconciled changes.
// A digest detects drift. It cannot establish certification or current validity.
function version(data: unknown) {
  return createHash("sha256").update(JSON.stringify(data)).digest("hex");
}
function words(text: string) {
  return text
    .normalize("NFC")
    .toLowerCase()
    .replace(/[.,!?;:]+(?=\s|$)/g, "")
    .replace(/\s+/g, " ")
    .trim();
}
export function evidenceVersions(posts: BlogPost[]): Record<string, string> {
  const guides = activeChecks(posts);
  const breakfastGuide = breakfastPlaces(
    posts.find((p) => p.slug === breakfast),
  );
  const out: Record<string, string> = {};
  const seen = new Set<string>();
  for (const { slug, places } of [
    ...guides,
    { slug: breakfast, places: breakfastGuide },
  ]) {
    if (!places.length || slug in out)
      throw new Error("Empty or duplicate evidence group " + slug);
    for (const p of places) {
      if (
        !p.ref ||
        !p.checked ||
        !p.location ||
        (slug !== breakfast && seen.has(p.ref))
      ) {
        throw new Error(
          "Missing or duplicate branch evidence for " + slug + " " + p.name,
        );
      }
      seen.add(p.ref);
    }
    out[slug] = version(
      places.map((p) => [
        p.ref,
        p.name,
        p.location,
        p.checked,
        p.hours,
        p.source,
        p.menu,
        p.detail,
      ]),
    );
  }
  out[sundaySlug] = version(
    orderRows.map((r) => [r.place.ref, r.last, r.close]),
  );
  for (const p of posts) {
    if (!(p.slug in out) || p.noindex) continue;
    // Include unit numbers, original wording, references and external sources.
    // Ignore intra-site navigation, typography at sentence ends and edit dates.
    out["copy/" + p.slug] = version([
      ...[
        p.answer,
        ...p.sections.flatMap((s) => [
          s.h2,
          ...(s.body ?? []),
          ...(s.bullets ?? []),
        ]),
        ...p.faq.flatMap((f) => [f.q, f.a]),
      ].map(words),
      ...p.sections
        .flatMap(
          (s) =>
            s.links
              ?.filter((l) => l.href.startsWith("https://"))
              .map((l) => l.href) ?? [],
        )
        .sort(),
    ]);
  }
  return out;
}

export function assertEvidence(posts: BlogPost[]) {
  const current = evidenceVersions(posts);
  const expected: Record<string, string> = reviewed;
  const changed = [
    ...new Set([...Object.keys(current), ...Object.keys(expected)]),
  ].filter((key) => current[key] !== expected[key]);
  if (changed.length)
    throw new Error(
      "Outlet evidence changed. Review claims and branch identities against the sources before updating lib/evidence-versions.json. " +
        changed
          .map((key) => key + " = " + (current[key] ?? "removed"))
          .join(", "),
    );
}
