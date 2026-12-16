import Link from "next/link";
import { PlanPanel } from "@/components/plan/panel";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/json-ld";
import { Message } from "@/components/blog/message";
import { marketSources, markets } from "@/lib/hawker-data";
import { pageMeta, SITE } from "@/lib/seo";

const path = "/plan/hawkers";
const title = "Singapore hawker centres and market closures";
const description =
  "Search 123 Singapore hawker centres and markets by name, street or postcode. Review December 2026 closure notices and check the latest NEA schedule.";
export const metadata = pageMeta({ path, title, description });

export default function Page() {
  const url = new URL(path, SITE.url).href;
  return (
    <div className="hh-page hh-wrap plan-root market-page">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Plan a meal", path: "/plan" },
            { name: title, path },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": url + "#page",
            url,
            name: title,
            description,
            inLanguage: "en-SG",
            citation: [marketSources.directory, marketSources.closures, marketSources.schedule],
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: markets.length,
              itemListElement: markets.map(([id, name], i) => ({
                "@type": "ListItem",
                position: i + 1,
                name,
                url: url + "#market-" + id,
              })),
            },
          },
        ]}
      />
      <nav className="plan-crumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        <Link href="/plan">
          <Message id="plan.plan" />
        </Link>
        <span aria-current="page">Hawker centres</span>
      </nav>
      <h1 id="market-start" tabIndex={-1}>
        {title}
      </h1>
      <nav className="plan-links" aria-label="Related guides">
        <Link prefetch={false} href="/blog/geylang-serai-market-halal-food">
          <Message id="plan.geylang" />
        </Link>
        <Link prefetch={false} href="/plan/regions">
          Singapore regions
        </Link>
        <Link prefetch={false} href="/plan/mrt">
          <Message id="plan.mrt" />
        </Link>
      </nav>
      <p><Link prefetch={false} href="/plan#holiday">Check public holidays and eves before planning a meal →</Link></p>
      <h2 className="market-heading">December 2026 directory</h2>
      <PlanPanel panel={{ kind: "markets" }} />
      <section className="market-method">
        <h2>What the dates cover</h2>
        <p>
          NEA lists markets as well as hawker centres. Some sites have separate blocks or operators. Match the
          block and postcode before checking the stall number. We group locations by area to help plan a trip.
        </p>
        <p>
          A scheduled end date alone cannot confirm that service has resumed. Check the latest NEA notice and
          ask the stall before making a special trip.
        </p>
        <div className="plan-links">
          <a href={marketSources.directory}>NEA centre list (PDF)</a>
          <a href={marketSources.schedule}>NEA closure data</a>
          <a href="https://data.gov.sg/open-data-licence">Singapore Open Data Licence</a>
          <Link prefetch={false} href="/plan/outlet-checks">
            Dated stall checks
          </Link>
        </div>
      </section>
    </div>
  );
}
