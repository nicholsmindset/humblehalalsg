import {TopicLinks} from "@/components/plan/catalog";
import { Finder } from "@/components/blog/finder";
import { Message } from "@/components/blog/message";
import { discoveryIndex } from "@/lib/island";
import { listingAdBreaks } from "@/lib/editorial-ads";
import { Fragment } from "react";
import { EditorialAd } from "@/components/ads/editorial-ad";
import type { Metadata } from "next";
import Link from "next/link";
import { CoverImage } from "@/components/blog/cover-image";
import { allBlogPosts, featuredBlogPost } from "@/lib/cms-blog";
import { getCategory } from "@/lib/blog-categories";
import { SITE, pageMeta } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd, publicationIds } from "@/components/seo/json-ld";
import { BlogCard } from "@/components/blog/blog-card";
import { CategoryChips } from "@/components/blog/category-chips";

export async function generateMetadata(): Promise<Metadata> {
  const featured = await featuredBlogPost();
  return pageMeta({
    title: "Halal Guides & Stories — Humble Halal Blog",
    description:
      "Guides to eating halal in Singapore — what halal means, how MUIS certification works, the best halal restaurants and buffets, and more from the Humble Halal team.",
    path: "/blog",
    image: featured.image,
    absoluteTitle: true,
  });
}

function fmtDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${d} ${months[m - 1]} ${y}`;
}

export default async function Page() {
  const posts = await allBlogPosts();
  const featured = posts[0];
  const rest = posts.filter((p) => p.slug !== featured.slug);
  const adBreaks = listingAdBreaks(rest.length);
  const featuredCat = getCategory(featured.category);

  const blogLd = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": publicationIds.blog,
    isPartOf: { "@id": publicationIds.site },
    publisher: { "@id": publicationIds.organization },
    name: "Humble Halal Blog",
    url: `${SITE.url}/blog`,
    blogPost: posts.map((p) => ({
      "@type": "BlogPosting",
      "@id": `${SITE.url}/blog/${p.slug}#article`,
      headline: p.title,
      url: `${SITE.url}/blog/${p.slug}`,
      image: new URL(p.image,SITE.url).href,
      datePublished: p.datePublished,
    })),
  };

  return (
    <>
      <JsonLd data={[blogLd, breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])]} />
      <div className="hh-page guide-archive">
        <section className="archive-title">
          <div className="hh-wrap">
            <nav className="flex g6 center faint" aria-label="Breadcrumb" style={{ fontSize: ".82rem", fontWeight: 600, marginBottom: 10 }}>
              <Link className="link-inline" href="/">Home</Link><span>›</span><span style={{ color: "var(--ink)" }}>Blog</span>
            </nav>
            <h1 style={{ fontSize: "clamp(1.8rem,4vw,2.6rem)", maxWidth: 720 }}>Halal guides &amp; stories</h1>
            <p className="muted" style={{ maxWidth: 660, marginTop: 10, fontSize: "1.05rem" }}>
              Practical guides to eating halal in Singapore — what halal means, how MUIS certification works, and where to find the best halal food.
            </p>
          </div>
        </section>

        <div className="hh-wrap hh-section">
          <div className="archive-tools">
            <a href="#topics"><Message id="mag.topics" /></a>
            <Finder index={discoveryIndex(posts)} />
          </div>
<TopicLinks category={"index"}/>
          {/* Featured / hero post */}
          <Link href={`/blog/${featured.slug}`} className="blog-hero">
            <div className="blog-hero-media">
              <CoverImage
                src={featured.image}
                alt={featured.imageAlt}
                sizes="(max-width:760px) 100vw, 640px"
                lead
              />
            </div>
            <div className="blog-hero-body">
              <span className="blog-card-tag">{featuredCat?.name || featured.tags[0]}</span>
              <h2 className="blog-hero-title">{featured.title}</h2>
              <p className="blog-hero-dek">{featured.dek}</p>
              <span className="blog-card-meta"><time dateTime={featured.datePublished}>{fmtDate(featured.datePublished)}</time><span>{featured.readMins} <Message id="mag.minutes" /></span></span>
            </div>
          </Link>

          {/* Category hub */}
          <div className="blog-section" style={{ marginTop: 32 }}>
            <h2 className="blog-hub-heading" id="topics"><Message id="mag.topics" /></h2>
            <CategoryChips posts={posts} />
          </div>


          {/* Latest posts */}
          {rest.length > 0 && (
            <div className="blog-section" style={{ marginTop: 8 }}>
              <h2 className="blog-hub-heading"><Message id="mag.more" /></h2>
              <div className="blog-grid">
                {rest.map((p, i) => (
                  <Fragment key={p.slug}><BlogCard post={p} headingLevel="h3" />
                    {adBreaks.includes(i) && <EditorialAd placement={`blog-after-${i + 1}`} />}
                  </Fragment>
                ))}
              </div>
            </div>
          )}

          {/* SEO copy / funnel links */}
          <div className="blog-section blog-foot-copy">
            <p>
              Use these guides to plan and explore, and check time-sensitive details directly before you visit.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
