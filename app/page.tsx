import {RegionLinks} from "@/components/plan/island";
import { EditorialAd } from "@/components/ads/editorial-ad";
import { Finder } from "@/components/blog/finder";
import { Message } from "@/components/blog/message";
import { guideStops } from "@/lib/guide-stops";
import { discoveryIndex } from "@/lib/island";
import type { Key } from "@/lib/i18n";
import Link from "next/link";
import { CoverImage } from "@/components/blog/cover-image";
import { allBlogPosts } from "@/lib/cms-blog";
import { BlogCard } from "@/components/blog/blog-card";
import { pageMeta } from "@/lib/seo";
import "../styles/blog.css";
import "../styles/editorial-home.css";

export const metadata = pageMeta({
  title: "Where to eat halal in Singapore | Humble Halal",
  description:
    "Explore Singapore’s halal restaurants, neighbourhood food guides and everyday questions about Muslim life.",
  path: "/",
  absoluteTitle: true,
});

const highlights: [string, Key][] = [
  ["geylang-serai-market-halal-food", "mag.geylang"],
  ["prayer-rooms-changi-airport", "mag.airport"],
  ["halal-food-paya-lebar", "mag.paya"],
];

const shortcuts: [string, Key][] = [
  ["best-halal-breakfast-singapore", "mag.breakfast"],
  ["halal-buffet-guide-singapore", "mag.buffets"],
  ["halal-catering-singapore-guide", "mag.catering"],
  ["halal-mala-singapore", "mag.mala"],
  ["halal-mookata-singapore", "mag.mookata"],
  ["halal-food-suntec-marina-square", "mag.suntec"],
];

const topics: [string, Key][] = [
  ["areas-malls", "mag.browse"],
  ["restaurants-cafes", "mag.restaurants"],
  ["cuisines", "mag.cuisines"],
  ["halal-basics", "mag.basics"],
  ["halal-questions", "mag.ask"],
  ["prayers-deen", "mag.life"],
  ["seasonal-events", "mag.season"],
];

export default async function Page() {
  const posts = (await allBlogPosts()).filter((p) => !p.noindex);
  const bedok = posts.find((p) => p.slug === "bedok-mall-halal-food" && guideStops(p));
  const featured = bedok ?? posts[0];
  const picks = highlights.flatMap(([slug, label]) => {
    const post = posts.find((p) => p.slug === slug && p !== featured);
    return post
      ? [{ post, label: slug === "prayer-rooms-changi-airport" || guideStops(post) ? label : null }]
      : [];
  });
  const links = shortcuts.filter(([slug]) => posts.some((p) => p.slug === slug && p !== featured));
  const latest = posts.filter((p) => p !== featured && !picks.some((item) => item.post === p)).slice(0, 6);
  return (
    <div className="hh-page editorial-home hh-wrap">
      <div className="press-mast">
        <h1>
          <Message id="mag.homeTitle" />
        </h1>
        <Finder index={discoveryIndex(posts)} areas />
      </div>
      <nav className="start-here" aria-label="Explore Singapore"><Link href="/plan/mrt"><Message id="plan.near"/></Link><Link href="/plan"><Message id="plan.explore"/></Link><Link href="/plan#series"><Message id="plan.series"/></Link></nav>
      {featured && (
        <Link prefetch={false} className="press-cover" href={`/blog/${featured.slug}`}>
          <div className="press-cover-image">
            <CoverImage
              src={featured.image}
              alt={featured.imageAlt || featured.title}
              lead
              sizes="(max-width:760px) 100vw, (max-width:1240px) 57vw, 685px"
            />
          </div>
          <div className="press-cover-copy">
            <h2>{bedok ? <Message id="mag.bedok" /> : featured.title}</h2>
            <p>{bedok ? <Message id="mag.bedokDek" /> : featured.dek}</p>
            <div className="press-meta">
              <time dateTime={featured.datePublished}>
                {new Intl.DateTimeFormat("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  timeZone: "Asia/Singapore",
                }).format(new Date(featured.datePublished))}
              </time>
              <span>
                {featured.readMins} <Message id="mag.minutes" />
              </span>
            </div>
          </div>
        </Link>
      )}
      {links.length > 0 && (
        <nav className="press-shortcuts" aria-labelledby="popular-guides">
          <h2 id="popular-guides">
            <Message id="mag.popular" />
          </h2>
          <div>
            {links.map(([slug, key]) => (
              <Link key={slug} href={`/blog/${slug}`} prefetch={false}>
                <Message id={key} />
              </Link>
            ))}
          </div>
        </nav>
      )}
      {picks.length > 0 && (
        <section className="press-block">
          <div className="press-section">
            <h2>
              <Message id="mag.around" />
            </h2>
            <Link href="/blog">
              <Message id="mag.all" />
            </Link>
          </div>
          <div className="press-picks">
            {picks.map(({ post, label }) => {
              const market = post.sections.find((s) => s.image?.endsWith("/market-roof.webp"));
              const src = market?.image || post.image;
              return (
                <Link key={post.slug} href={`/blog/${post.slug}`} prefetch={false}>
                  <div className="press-photo">
                    <CoverImage
                      compact
                      src={src}
                      alt={market?.imageAlt || post.imageAlt}
                      sizes="(max-width:760px) 45vw, (max-width:1240px) 31vw, 384px"
                    />
                  </div>
                  <h3>{label ? <Message id={label} /> : post.title}</h3>
                </Link>
              );
            })}
          </div>
        </section>
      )}
      <RegionLinks/>
      <section className="press-block">
        <div className="press-section"><h2><Message id="plan.plan" /></h2><Link href="/plan"><Message id="plan.all" /></Link></div>
        <nav className="press-topics" aria-label="Meal planning">
          <Link prefetch={false} href="/plan/mrt"><Message id="plan.mrt"/></Link>
          <Link prefetch={false} href="/plan/malls"><Message id="plan.mall"/></Link>
          <Link prefetch={false} href="/plan/food-trails"><Message id="plan.trails"/></Link>
          <Link prefetch={false} href="/plan/weekends"><Message id="plan.weekends"/></Link>
          <Link prefetch={false} href="/plan/ramadan-2027"><Message id="plan.ramadan"/></Link>
          <Link prefetch={false} href="/plan/my-list"><Message id="plan.my"/></Link>
        </nav>
      </section>
      <EditorialAd placement="home-after-featured" />
      <section className="press-block">
        <div className="press-section">
          <h2>
            <Message id="mag.latest" />
          </h2>
        </div>
        <div className="blog-grid">
          {latest.map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
      <EditorialAd placement="home-after-guides" />
      <section className="press-block">
        <div className="press-section">
          <h2>
            <Message id="mag.explore" />
          </h2>
        </div>
        <div className="press-topics">
          {topics.map(([slug, key]) => (
            <Link key={slug} href={`/blog/category/${slug}`} prefetch={false}>
              <Message id={key} />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
