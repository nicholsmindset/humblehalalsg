import {discoveryIndex} from "@/lib/island";
import {TopicLinks} from "@/components/plan/catalog";
import { Finder } from "@/components/blog/finder";
import { Message } from "@/components/blog/message";
import { guideIndex } from "@/lib/guide-search";
import { listingAdBreaks } from "@/lib/editorial-ads";
import { Fragment } from "react";
import { EditorialAd } from "@/components/ads/editorial-ad";
import type { Metadata } from "next";
import Link from "next/link";
import { CoverImage } from "@/components/blog/cover-image";
import { notFound } from "next/navigation";
import { allBlogPosts } from "@/lib/cms-blog";
import { allCategories, getCategory } from "@/lib/blog-categories";
import { pageMeta } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd, blogCollectionJsonLd } from "@/components/seo/json-ld";
import { BlogCard } from "@/components/blog/blog-card";
import { CategoryChips } from "@/components/blog/category-chips";

export function generateStaticParams() {
  return allCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) return pageMeta({ title: "Blog", path: `/blog/category/${slug}`, index: false });
  return pageMeta({
    title: cat.title,
    description: cat.description,
    path: `/blog/category/${cat.slug}`,
    image: cat.heroImage,
    imageAlt: cat.heroAlt,
    absoluteTitle: true,
  });
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();
  const allPosts = await allBlogPosts();
  const posts = allPosts.filter((post) => post.category === cat.slug);
  const adBreaks = listingAdBreaks(posts.length, 2);

  return (
    <>
      <JsonLd
        data={[
          blogCollectionJsonLd(cat, posts),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            { name: cat.name, path: `/blog/category/${cat.slug}` },
          ]),
        ]}
      />
      <div className="hh-page guide-archive">
        <section className="archive-title">
          <div className="hh-wrap">
            <nav className="flex g6 center faint" aria-label="Breadcrumb" style={{ fontSize: ".82rem", fontWeight: 600, marginBottom: 10 }}>
              <Link className="link-inline" href="/">Home</Link><span>›</span>
              <Link className="link-inline" href="/blog">Blog</Link><span>›</span>
              <span style={{ color: "var(--ink)" }}>{cat.name}</span>
            </nav>
            <div className="blog-cat-hero">
              <div className="blog-cat-hero-text">
                <h1 style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", maxWidth: 640 }}>{cat.name}</h1>
                <p className="muted" style={{ maxWidth: 600, marginTop: 10, fontSize: "1.05rem" }}>{cat.description}</p>
              </div>
              <div className="blog-cat-hero-media">
                <span className="category-credit">AI illustration</span>
                <CoverImage src={cat.heroImage} alt={cat.heroAlt} sizes="(max-width:760px) 100vw, 420px" lead />
              </div>
            </div>
          </div>
        </section>

        <div className="hh-wrap hh-section">
          <div className="archive-tools">
            <Link href="/blog"><Message id="mag.all" /></Link>
            <Finder index={cat.slug==="areas-malls"?discoveryIndex(posts):guideIndex(posts)} areas={cat.slug === "areas-malls"} />
          </div>
<TopicLinks category={cat.slug}/>
          {posts.length === 0 ? (
            <div className="card" style={{ padding: 32, textAlign: "center" }}>
              <h2 style={{ fontSize: "1.15rem" }}>No guides in this category yet</h2>
              <p className="muted" style={{ marginTop: 8 }}>We&apos;re writing more — browse everything on the blog in the meantime.</p>
              <Link className="btn btn-primary" style={{ marginTop: 14, display: "inline-flex" }} href="/blog">All guides &amp; stories</Link>
            </div>
          ) : (
            <div className="blog-grid">
              {posts.map((p, i) => (
                <Fragment key={p.slug}><BlogCard post={p} headingLevel="h2" />
                  {adBreaks.includes(i) && <EditorialAd placement={`category-after-${i + 1}`} />}
                </Fragment>
              ))}
            </div>
          )}

          <div className="blog-section" style={{ marginTop: 8 }}>
            <h2 className="blog-hub-heading"><Message id="mag.topics" /></h2>
            <CategoryChips posts={allPosts} activeSlug={cat.slug} />
          </div>
        </div>
      </div>
    </>
  );
}
