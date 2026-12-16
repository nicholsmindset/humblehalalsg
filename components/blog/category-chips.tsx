/* Category hub — a row of chips linking to each blog category, with a post
   count badge. Reused on the blog index and as cross-links on category pages.
   Server component. */
import Link from "next/link";
import { allCategories, type BlogCategorySlug } from "@/lib/blog-categories";
import type { BlogPost } from "@/lib/blog";

export function CategoryChips({ posts, activeSlug }: { posts: BlogPost[]; activeSlug?: BlogCategorySlug }) {
  const counts = new Map<BlogCategorySlug, number>();
  for (const { category } of posts) counts.set(category, (counts.get(category) ?? 0) + 1);

  return (
    <nav className="blog-cat-hub" aria-label="Blog categories">
      {allCategories().map((c) => {
        const count = counts.get(c.slug) ?? 0;
        if (count === 0) return null;
        const active = c.slug === activeSlug;
        return (
          <Link prefetch={false}
            key={c.slug}
            href={`/blog/category/${c.slug}`}
            className={`blog-cat-chip${active ? " is-active" : ""}`}
            aria-current={active ? "page" : undefined}
          >
            {c.name}
            <span className="blog-cat-chip-count">{count}</span>
          </Link>
        );
      })}
    </nav>
  );
}
