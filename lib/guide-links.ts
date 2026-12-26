import type { BlogPost } from "./blog";

// The archives remain reachable on their own URLs. Do not promote a past
// season or a historical chain verdict in the current recommendation rail.
const historical = new Set([
  "ramadan-singapore-2026-guide",
  "is-it-halal-popular-chains-singapore",
  "halal-mooncake-singapore",
]);

// Preserve editor choices. Fill gaps with the reverse links already supplied
// by other writers, shared specific tags and then same-topic guides.
export function chooseRelated(post: BlogPost, posts: BlogPost[], limit = 3) {
  const visible = posts.filter((p) => !p.noindex && !historical.has(p.slug) && p.slug !== post.slug);
  const bySlug = new Map(visible.map((p) => [p.slug, p]));
  const result = new Set<BlogPost>();
  for (const slug of post.related ?? []) {
    const item = bySlug.get(slug);
    if (item) result.add(item);
  }
  const tags = (p: BlogPost) =>
    p.tags
      .map((tag) => tag.trim().toLowerCase())
      .filter(
        (tag) =>
          tag &&
          !["halal", "singapore", "food", "halal food", "halal singapore", "halal food singapore"].includes(
            tag,
          ),
      );
  const source = new Set(tags(post));
  const candidates = visible
    .filter((p) => !result.has(p))
    .map((p) => ({
      p,
      reverse: Number(p.related?.includes(post.slug) ?? false),
      shared: tags(p).filter((tag) => source.has(tag)).length,
      topic: Number(p.category === post.category),
    }))
    .filter((c) => c.reverse || c.shared || c.topic);
  candidates.sort((a, b) => b.reverse - a.reverse || b.shared - a.shared || b.topic - a.topic);
  for (const candidate of candidates) result.add(candidate.p);
  return [...result].slice(0, limit);
}
