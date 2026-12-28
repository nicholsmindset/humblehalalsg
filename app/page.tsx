import {RegionLinks} from "@/components/plan/island";
import { EditorialAd } from "@/components/ads/editorial-ad";
import { Finder } from "@/components/blog/finder";
import { Message } from "@/components/blog/message";
import { stationCodes } from "@/lib/rail-data";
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

const actions = [
  ["/plan/mrt", "home.mrt", "M5 16V6c0-3 14-3 14 0v10a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2ZM5 11h14M12 4v7M8 15h.1M16 15h.1M8 18l-3 3m11-3 3 3"],
  ["/plan/malls", "home.malls", "M5 7h14l1.5 14h-17L5 7Zm4 2V6a3 3 0 1 1 6 0v3"],
  ["/is-halal", "hh.check", "M12 2l8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5l8-3Zm-3.5 9.5 2.5 2.6 5-5.1"],
  ["/plan/ramadan-2027", "plan.ramadan", "M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11ZM17 3v6m-3-3h6"],
] as const;

export default async function Page() {
  const posts = (await allBlogPosts()).filter((p) => !p.noindex);
  const bedok = posts.find((p) => p.slug === "bedok-mall-halal-food" && guideStops(p));
  const updated = posts
    .filter((p) => ["halal-food-nex-serangoon", "halal-food-vivocity-harbourfront"].includes(p.slug) && guideStops(p))
    .sort((a, b) => (b.dateModified || b.datePublished).localeCompare(a.dateModified || a.datePublished) || b.slug.localeCompare(a.slug));
  const featured = updated[0] ?? bedok ?? posts[0];
  const isBedok = featured?.slug === "bedok-mall-halal-food";
  const station = featured?.slug === "halal-food-vivocity-harbourfront" ? "HarbourFront"
    : featured?.slug === "halal-food-nex-serangoon" ? "Serangoon" : null;
  const floors = featured && station ? guideStops(featured)?.sections : undefined;
  const coverDate = featured?.dateModified || featured?.datePublished;
  const weekend = ["halal-food-nex-serangoon", "halal-food-vivocity-harbourfront", "halal-catering-singapore-guide", "halal-high-tea-singapore"]
    .map((slug) => posts.find((p) => p.slug === slug && p !== featured))
    .filter((p): p is (typeof posts)[number] => !!p)
    .slice(0, 3);
  const picks = highlights.flatMap(([slug, label]) => {
    const post = posts.find((p) => p.slug === slug && p !== featured);
    return post
      ? [{ post, label: slug === "prayer-rooms-changi-airport" || guideStops(post) ? label : null }]
      : [];
  });
  const links = shortcuts.filter(([slug]) => posts.some((p) => p.slug === slug && p !== featured));
  // Keep the newest publication day together even when more than six guides arrive.
  const latest = posts
    .filter((p) => !weekend.includes(p) && p !== featured && !picks.some((item) => item.post === p))
    .filter((p, index) => index < 6 || p.datePublished === posts[0]?.datePublished);
  return (
    <div className="hh-page editorial-home hh-wrap">
      <div className="press-mast">
        <h1>
          <Message id="mag.homeTitle" />
        </h1>
        <Finder index={discoveryIndex(posts)} areas />
      </div>
      <nav className="hh-quick" aria-label="Explore Singapore">
        {actions.map(([href, label, path]) => (
          <Link key={href} prefetch={false} href={href}>
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path} /></svg>
            <Message id={label} />
          </Link>
        ))}
      </nav>
      {featured && (
        <Link prefetch={false} className="press-cover" href={`/blog/${featured.slug}`}>
          <div className="press-cover-image">
            <CoverImage
              src={featured.image}
              alt={featured.imageAlt || featured.title}
              lead
              sizes="(max-width:760px) 100vw, (max-width:1240px) 57vw, 685px"
            />
            {station && <div className="press-station">
              <span>{stationCodes(station)}</span>{station} MRT
            </div>}
          </div>
          <div className="press-cover-copy">
            <h2>{station && floors ? <Message id={station === "HarbourFront" ? "home.vivo" : "home.nex"} /> : isBedok ? <Message id="mag.bedok" /> : featured.title}</h2>
            <p>{station && floors ? <Message id={station === "HarbourFront" ? "home.vivoDek" : "home.nexDek"} /> : isBedok ? <Message id="mag.bedokDek" /> : featured.dek}</p>
            <div className="press-meta">
              {featured.dateModified && <Message id="hh.updated" />}
              <time dateTime={coverDate}>
                {new Intl.DateTimeFormat("en-GB", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                  timeZone: "Asia/Singapore",
                }).format(new Date(coverDate || featured.datePublished))}
              </time>
              <span aria-hidden="true">·</span><span>
                {featured.readMins} <Message id="mag.minutes" />
              </span>
            </div>
          </div>
        </Link>
      )}
      {featured && floors?.length ? (
        <nav className="press-levels" aria-labelledby="home-level-title">
          <h2 id="home-level-title"><Message id="mag.floor" /></h2>
          <div>
            {floors.map((group, i) => (
              <Link key={group.label} href={`/blog/${featured.slug}#stops-${i}`} prefetch={false}>
                <b>{group.label}</b>
                <span>{group.stops.length === 1 ? group.stops[0][0] : <>{group.stops.length} <Message id="home.stops" /></>}</span>
                <span aria-hidden="true">↗</span>
              </Link>
            ))}
          </div>
        </nav>
      ) : null}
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
      {weekend.length > 0 && (
        <section className="hh-weekend" aria-labelledby="weekend-title">
          <div>
            <h2 id="weekend-title"><Message id="hh.weekend" /></h2>
            <p><Message id="hh.pick" /></p>
            <Link href="/plan/my-list" prefetch={false}><Message id="plan.my" /></Link>
          </div>
          <ol>
            {weekend.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} prefetch={false}>{post.title}</Link>
              </li>
            ))}
          </ol>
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
