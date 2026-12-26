import { articlePreview } from "@/lib/article-preview";
import { assertEvidence } from "@/lib/evidence-preflight";
import { FieldNote } from "@/components/plan/field-note";
import { northGuide,northArticle } from "@/lib/island";
import {reportGuide,sundaySlug} from "@/lib/reporting";
import {ReportBrief,OrderTable} from "@/components/plan/report-brief";
import {Nearby} from "@/components/plan/island";
import { detailsFor } from "@/lib/plan-schema";
import { Notes } from "@/components/plan/editions";
import { visitFor } from "@/lib/restaurant-review";
import { VisitReport } from "@/components/plan/visit";
import { EditorialAd } from "@/components/ads/editorial-ad";
import { articleAdPlan } from "@/lib/editorial-ads";
import type { Metadata } from "next";
import { Fragment } from "react";
import Link from "next/link";
import { CoverImage } from "@/components/blog/cover-image";
import { notFound } from "next/navigation";
import { postWordCount, getAnyPost } from "@/lib/blog";
import { blogRedirectTarget, recordRedirect } from "@/lib/gone-redirects";
import { allBlogPosts, getBlogPost, relatedBlogPosts, resolveBlogAuthor } from "@/lib/cms-blog";
import { getCategory } from "@/lib/blog-categories";
import { SITE, pageMeta } from "@/lib/seo";
import { JsonLd, blogPostingJsonLd, breadcrumbJsonLd, faqJsonLd } from "@/components/seo/json-ld";
import { BlogCard } from "@/components/blog/blog-card";
import { PullQuote } from "@/components/blog/pull-quote";
import { ArticleFigure, ImageCredit } from "@/components/blog/article-figure";
import { AuthorBio } from "@/components/blog/author-bio";
import { Message } from "@/components/blog/message";
import { displayStory, storyText } from "@/lib/article-display";
import { articleChoice, checkedGuide } from "@/lib/plan-content";
import { formatFor, suggestions } from "@/lib/plan";
import { ArticleTools } from "@/components/plan/article-tools";
import { PlanPanel } from "@/components/plan/panel";
import { Links } from "@/components/plan/catalog";
import { guideStops } from "@/lib/guide-stops";
import { ShareRow } from "@/components/blog/share-row";
import { BlogReadTracker } from "@/components/blog/blog-read-tracker";
import { BlogSocialEmbed } from "@/components/blog/social-embed";

export async function generateStaticParams() {
  const posts = await allBlogPosts();
  assertEvidence(posts);
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getBlogPost(slug);
  // Unknown slug → noindex (matches the category route); the page body 404s.
  if (!p) return pageMeta({ title: "Blog", path: `/blog/${slug}`, index: false });
  const preview = articlePreview(p);
  const fallbackDesc = p.dek.length > 155 ? p.dek.slice(0, 152) + "…" : p.dek;
  return pageMeta({
    title: (p.metaTitle || p.title) + (["what-is-halal-singapore","how-to-check-muis-halal-certification"].includes(p.slug)?" (2027 edition)":""),
    description: p.metaDescription || fallbackDesc,
    path: `/blog/${p.slug}`,
    canonical: p.canonicalUrl,
    index: !p.noindex,
    image: preview.image,
    imageAlt: preview.imageAlt,
    article: {
      publishedTime: p.datePublished,
      modifiedTime: p.dateModified,
      section: getCategory(p.category)?.title,
    },
  });
}

function fmtDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return `${d} ${months[m - 1]} ${y}`;
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getBlogPost(slug);
  if (!p) {
    // Unpublished/removed post: self-heal a durable 301 so the next request 308s
    // (in middleware) to its category hub. Never-authored → honest not-found.
    const any = getAnyPost(slug);
    if (any) await recordRedirect(`/blog/${slug}`, blogRedirectTarget(any.category), "blog");
    notFound();
  }
  const live = (await allBlogPosts()).filter((v) => !v.noindex).map((v) => v.slug);
  const related = await relatedBlogPosts(p, 3);
  const cat = getCategory(p.category);
  const author = await resolveBlogAuthor(p);
  const n = p.sections.length;
  const pqIndex = p.pullQuote ? Math.min(1, n - 1) : -1; // pull-quote after this section

  const visit = visitFor(p);
  const report=reportGuide(p);
  const format = visit ? "review" : formatFor(p.slug, p.category);
  const display = displayStory(p);
  const fast =
    !report && !visit && (format === "airport" || format === "breakfast" || format === "catering" || !!guideStops(p));
  const brief = (
    <div className="standfirst">
      <span className="standfirst-lbl">
        <Message id="mag.quick" />
      </span>
      <p>{display.answer}</p>
    </div>
  );
  const ads = articleAdPlan(p.sections, [pqIndex], !!p.noindex);

  return (
    <>
      <JsonLd
        data={[
          {
            ...blogPostingJsonLd({
              headline: p.title,
              description: p.dek,
              path: `/blog/${p.slug}`,
              datePublished: p.datePublished,
              dateModified: p.dateModified,
              author: p.author,
              authorEntity: author,
              wordCount: postWordCount(p),
              section: cat?.name || p.tags[0],
              image: p.image,
              alternateImage: articlePreview(p).alternate,
            }),
            ...detailsFor(p),
            "@id": SITE.url + "/blog/" + p.slug + "#article",
          },
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog" },
            ...(cat ? [{ name: cat.name, path: `/blog/category/${cat.slug}` }] : []),
            { name: p.title, path: `/blog/${p.slug}` },
          ]),
          faqJsonLd(p.faq),
        ]}
      />
      <div className="read-progress" aria-hidden="true" />
      <div className={"screen-in hh-page article-page story-" + format}>
        <div className="story-spread">
          <header className="article-head">
            <nav className="article-crumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span className="sep">›</span>
              <Link href="/blog">Blog</Link>
              {cat && (
                <>
                  <span className="sep">›</span>
                  <Link href={`/blog/category/${cat.slug}`}>{cat.name}</Link>
                </>
              )}
            </nav>
            {["what-is-halal-singapore","how-to-check-muis-halal-certification"].includes(p.slug)&&<strong>2027 edition</strong>}<h1 className="article-title">{p.title}</h1>
            <p className="article-dek">{display.dek}</p>
            <div className="article-byline">
              <span>
                <Message id="mag.by" />{" "}
                {author.url && p.author === author.name ? (
                  <a href={author.url.endsWith("/about") ? "/about#team" : author.url}>{p.author}</a>
                ) : (
                  p.author
                )}
              </span>
              <time dateTime={p.datePublished}>{fmtDate(p.datePublished)}</time>
              <span>
                {p.readMins} <Message id="mag.minutes" />
              </span>
              {p.dateModified && (
                <span>
                  <Message id="mag.updated" />{" "}
                  <time dateTime={p.dateModified}>{fmtDate(p.dateModified)}</time>
                </span>
              )}
            </div>
          </header>

          {/* Hero image */}
          <figure className="article-hero">
            <div className="media">
              <CoverImage
                src={display.cover.src}
                alt={display.cover.alt}
                sizes="(max-width:1120px) 100vw, 1080px"
                lead
              />
            </div>
            {display.cover.credit && (
              <figcaption>
                {/ChatGPT Images|AI-generated/i.test(display.cover.credit) ? (
                  <ImageCredit text={display.cover.credit} />
                ) : (
                  <details className="photo-note">
                    <summary>
                      <Message id="plan.credit" />
                    </summary>
                    <ImageCredit text={display.cover.credit} />
                  </details>
                )}
              </figcaption>
            )}
          </figure>
        </div>
        <div className="story-lead">
          <div className="story-shortcuts">
            {fast && (
              <a href="#read-guide">
                <Message id="plan.readStory" /> ↓
              </a>
            )}
            <PlanPanel panel={{ kind: "bookmark", place: articleChoice(p) }} />
          </div>
          {fast && <ArticleTools post={p} />}
        </div>
        {/* Reading column */}
        <article className="article-col" id="read-guide" tabIndex={-1}>
          <BlogReadTracker slug={p.slug} />
          {brief}
          {visit ? <VisitReport visit={visit} /> : p.slug===sundaySlug ? <OrderTable/> : report ? <ReportBrief guide={report}/> : !fast && <ArticleTools post={p} />}
          {p.category === "areas-malls" && (
            <FieldNote post={p} guide={report ?? (p.slug === northArticle ? northGuide : checkedGuide(p))} />
          )}
          {p.sections.length > 2 && (
            <details className="section-index" open={format === "cuisine" || format === "life"}>
              <summary>
                <Message id="mag.jump" />
              </summary>
              <ol>
                {p.sections.map((s, i) => (
                  <li key={i}>
                    <a href={`#section-${i + 1}`}>{s.h2}</a>
                  </li>
                ))}
              </ol>
            </details>
          )}

          {ads.intro && <EditorialAd placement="article-after-summary" />}

          <div className="article-body">
            {p.slug==="bedok-mall-halal-food" && <p>Picking up a drink at #B2-K2? <Link href="/is-halal/mr-bean" prefetch={false}>See the Mr Bean record for Bedok Mall</Link>.</p>}
            {["what-is-halal-singapore","is-it-halal-popular-chains-singapore","is-it-halal-bakeries-cafes-singapore","halal-sushi-japanese-singapore"].includes(p.slug) && <p><Link prefetch={false} href="/is-halal">Check a Singapore brand and see the sources</Link></p>}
            {display.sections.map((s, i) => (
              <Fragment key={i}>
                <section id={`section-${i + 1}`} tabIndex={-1}>
                  <h2>{s.h2}</h2>
                  {!s.body?.length && !s.bullets?.length && !s.links?.length && !s.image && !s.socialUrl && (
                    <p>
                      <Link href="/plan/mrt">Find a food guide by MRT station</Link>
                    </p>
                  )}
                  {s.body?.map((para, j) => (
                    <p key={j}>{para}</p>
                  ))}
                  {s.bullets && s.bullets.length > 0 && (
                    <ul className="article-checks">
                      {s.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  )}
                  {s.links && s.links.length > 0 && (
                    <div className="article-place-links" aria-label={`${s.h2} links`}>
                      {s.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                          rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                  {s.image && <ArticleFigure src={s.image} alt={s.imageAlt || s.h2} caption={s.caption} />}
                  {s.socialUrl && <BlogSocialEmbed url={s.socialUrl} label={s.socialLabel || s.h2} />}
                </section>

                {ads.breaks.includes(i) && (
                  <EditorialAd kind="article" placement={`article-section-${i + 1}`} />
                )}

                {i === pqIndex && p.pullQuote && (
                  <PullQuote text={storyText(p.pullQuote)} by={p.pullQuoteBy} />
                )}
              </Fragment>
            ))}
          </div>

          {report&&<PlanPanel panel={{kind:"floors",guide:report,byMall:true}}/>}
          {display.note && !guideStops(p) && !report && (
            <p className="plan-notice">
              <a href="https://halal.muis.gov.sg/halal/establishments">
                <Message id="mag.verify" />
              </a>
            </p>
          )}
          {p.faq.length > 0 && (
            <h2 className="article-faq-h">
              <Message id="mag.questions" />
            </h2>
          )}
          <div className="faq-list">
            {p.faq.map((f) => (
              <details key={f.q} className="faq-item">
                <summary>
                  {f.q}
                  <span className="faq-chevron" aria-hidden="true" />
                </summary>
                <p className="muted" style={{ padding: "0 2px 4px", lineHeight: 1.6 }}>
                  {f.a}
                </p>
              </details>
            ))}
          </div>

          {ads.end && <EditorialAd kind="multiplex" placement="article-end" />}

          <Nearby slug={p.slug}/>
          <Notes post={p} live={live} />
          <aside className="article-next">
            <h2>
              <Message id="plan.browse" />
            </h2>
            <Links items={suggestions(format)} />
          </aside>
          <AuthorBio author={author} />

          <div className="article-actions">
            <Link prefetch={false} href={`/contact?guide=${encodeURIComponent(p.slug)}`}>
              <Message id="mag.report" />
            </Link>
            <Link prefetch={false} href="/about#checks">
              <Message id="mag.standards" />
            </Link>
            <Link prefetch={false} href="/blog">
              <Message id="mag.all" />
            </Link>
          </div>

          <ShareRow url={`${SITE.url}/blog/${p.slug}`} title={p.title} />

          {related.length > 0 && (
            <>
              <h2 className="article-related-h">
                <Message id="mag.read" />
              </h2>
              <div className="blog-grid">
                {related.map((r) => (
                  <BlogCard key={r.slug} post={r} headingLevel="h3" />
                ))}
              </div>
            </>
          )}
        </article>
      </div>
    </>
  );
}
