import { cnyPath, seasonCards } from "@/lib/season";
import {Holiday} from "@/components/plan/holiday";
import "../../styles/meal-calendar.css";
import {RegionLinks} from "@/components/plan/island";
import { Series } from "@/components/plan/editions";
import { keys, href, pages } from "@/lib/plan";
import { SITE, pageMeta } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/json-ld";
import Link from "next/link";
import { Message } from "@/components/blog/message";
import { allBlogPosts } from "@/lib/cms-blog";
import { CoverImage } from "@/components/blog/cover-image";
import { ImageCredit } from "@/components/blog/article-figure";
export const metadata = pageMeta({
  path: "/plan",
  title: "Plan a halal meal in Singapore",
  description:
    "Find food by station, plan a weekend, compare buffet and catering quotes or look up our dated outlet checks.",
});
export default async function Page() {
  const posts = await allBlogPosts();
  const photo = posts
    .find((p) => p.slug === "geylang-serai-market-halal-food")
    ?.sections.find((s) => s.image?.endsWith("market-roof.webp"));
  return (
    <div className="hh-page hh-wrap plan-root">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Plan a meal", path: "/plan" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: "Plan a halal meal in Singapore",
            url: SITE.url + "/plan",
            mainEntity: {
              "@type": "ItemList",
              itemListElement: keys.map((id, i) => ({
                "@type": "ListItem",
                name: pages[id][0],
                position: i + 1,
                url: SITE.url + href(id),
              })),
            },
          },
        ]}
      />
      <div className="plan-hero">
        <div>
          <h1>
            <Message id="plan.homeTitle" />
          </h1>
          <p>
            <Message id="plan.homeIntro" />
          </p>
          <Link href="/plan/my-list">
            <Message id="plan.my" />
          </Link>
        </div>
        {photo?.image && (
          <figure>
            <div>
              <CoverImage
                lead
                src={photo.image}
                alt={photo.imageAlt || "Geylang Serai Market"}
                sizes="(max-width:720px) 100vw,540px"
              />
            </div>
            {photo.caption && (
              <figcaption>
                <ImageCredit text={photo.caption} />
              </figcaption>
            )}
          </figure>
        )}
      </div>
      <nav className="start-here explore-links" aria-label="Explore">
        <Link href="/plan/mrt">
          <Message id="plan.mrt" />
        </Link>
        <Link href="/plan/malls">
          <Message id="plan.mall" />
        </Link>
        <Link href="/blog/category/areas-malls">
          <Message id="mag.areasShort" />
        </Link>
        <Link href="/blog/category/cuisines">
          <Message id="mag.cuisines" />
        </Link>
        <Link href="/plan/food-trails">
          <Message id="plan.trails" />
        </Link>
        <Link href="#series">
          <Message id="plan.series" />
        </Link>
      </nav>
      <nav className="hh-trip" aria-label="Meal comparisons">
        <Link prefetch={false} href="/plan/food-trails#under-ten"><b>Under S$10</b><span>Choose a bowl size and see what two people can order.</span></Link>
        <Link prefetch={false} href="/blog/halal-food-singapore-last-orders#read-guide"><b>Time to order</b><span>Add a Sunday queue and compare ten kitchens.</span></Link>
        <Link prefetch={false} href="/plan/buffets#family"><b>Family buffet</b><span>Compare two quotes including child rates and extras.</span></Link>
      </nav>
      <p style={{margin:"22px 0"}}><Link prefetch={false} className="link-inline" href="/is-halal">Is it halal? Look up a brand by name →</Link></p>
      <div data-holiday-tool="dates"><Holiday /></div>
      {seasonCards(posts,"cny").length > 0 && <p style={{margin:"22px 0"}}><Link className="link-inline" prefetch={false} href={cnyPath}>Chinese New Year 2027 · Reunion dinner and pen cai →</Link></p>}
      <RegionLinks/>
      <div className="plan-directory">
        {keys.map((id, i) => (
          <Link key={id} prefetch={false} href={href(id)}>
            <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
            <div>
              <h2>
                <Message id={`plan.title.${id}`} />
              </h2>
              <p>
                <Message id={`plan.intro.${id}`} />
              </p>
            </div>
          </Link>
        ))}
      </div>
      <Series />
    </div>
  );
}
