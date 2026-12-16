import Link from "next/link";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/json-ld";
import { Message } from "../blog/message";
import { centres, districts, mallPath, regionPath } from "@/lib/island";
import { SITE } from "@/lib/seo";
import { stationCodes } from "@/lib/rail-data";

export function RegionLinks({ active }: { active?: string }) {
  return (
    <nav className="isle-strip" aria-label="Singapore food guides">
      <Link prefetch={false} href="/plan/regions">
        <Message id="plan.regions" /> →
      </Link>
      {districts.map((d) => (
        <Link
          aria-current={active === d.id ? "page" : undefined}
          key={d.id}
          prefetch={false}
          href={regionPath(d.id)}
        >
          {d.label}
        </Link>
      ))}
      <Link prefetch={false} href="/plan/hawkers">
        <Message id="plan.markets" />
      </Link>
    </nav>
  );
}
export function Trail({
  parents,
  title,
  path,
  description,
  items,
  sources = [],
}: {
  parents: [string, string][];
  title: string;
  path: string;
  description: string;
  items: { name: string; url: string; entity?: object }[];
  sources?: string[];
}) {
  const url = SITE.url + path;
  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Plan a meal", path: "/plan" },
    ...parents.map(([name, path]) => ({ name, path })),
    { name: title, path },
  ];
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd(crumbs),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": url + "#page",
            url,
            name: title,
            description,
            inLanguage: "en-SG",
            ...(sources.length ? { citation: [...new Set(sources)] } : {}),
            mainEntity: {
              "@type": "ItemList",
              numberOfItems: items.length,
              itemListElement: items.map(({ name, url, entity }, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name,
                url: new URL(url, SITE.url).href,
                ...(entity ? { item: entity } : {}),
              })),
            },
          },
        ]}
      />
      <nav aria-label="Breadcrumb" className="isle-crumb">
        {crumbs.slice(0, -1).map((c) => (
          <Link key={c.path} prefetch={false} href={c.path}>
            {c.name}
          </Link>
        ))}
      </nav>
    </>
  );
}
export function MallLine({ centre: c }: { centre: (typeof centres)[number] }) {
  return (
    <Link className="isle-route" prefetch={false} href={mallPath(c.id)}>
      <span>
        {c.station} · {stationCodes(c.station)}
      </span>
      <strong>{c.name} →</strong>
      <span>
        {c.rows.length} <Message id="plan.matches" /> ·{" "}
        {Array.from(new Set(c.rows.map((row) => row[1].slice(1).split("-")[0])))
          .map((n) => (n.startsWith("B") ? n : "L" + Number(n)))
          .join(" / ")}
      </span>
    </Link>
  );
}
export function Nearby({ slug }: { slug: string }) {
  const home = districts.find((d) => d.guides.some(([k]) => k === slug));
  const related: Record<string, string[]> = {
    "best-halal-breakfast-singapore": ["junction-8", "pasir-ris-mall"],
    "best-halal-cafes-singapore": ["pasir-ris-mall", "junction-8"],
    "halal-korean-food-singapore": ["clementi-mall"],
    "halal-korean-bbq-singapore": ["clementi-mall"],
    "halal-steamboat-hotpot-singapore": ["clementi-mall"],
    "halal-buffet-guide-singapore": ["clementi-mall"],
    "halal-cakes-bakeries-singapore": ["junction-8"],
    "halal-food-orchard-road": ["junction-8"],
    "halal-food-tampines": ["pasir-ris-mall"],
    "downtown-east-halal-food": ["pasir-ris-mall"],
    "halal-food-nex-serangoon": ["waterway-point", "junction-8"],
    "bedok-mall-halal-food": ["parkway-parade"],
    "halal-food-jurong-east": ["clementi-mall"],
    "halal-food-paya-lebar": ["parkway-parade"],
  };
  const others = centres.filter((c) => related[slug]?.includes(c.id));
  const hawker = slug === "halal-hawker-centre-guide-singapore";
  if (!home && !others.length && !hawker) return null;
  return (
    <aside className="isle-near">
      <h2>
        <Message id="plan.moreLocal" />
      </h2>
      {home && (
        <Link href={regionPath(home.id)} prefetch={false}>
          {home.label} Singapore · {home.start} →
        </Link>
      )}
      {hawker && (
        <>
          <Link prefetch={false} href="/plan/hawkers">
            Check market cleaning and closure dates →
          </Link>
          <Link prefetch={false} href="/blog/geylang-serai-market-halal-food">
            Geylang Serai Market · stalls by unit →
          </Link>
        </>
      )}
      {others.map((c) => (
        <Link key={c.id} prefetch={false} href={mallPath(c.id)}>
          {c.name} · {c.station} MRT →
        </Link>
      ))}
      {home?.trail[0].startsWith("/plan/hawkers") &&
        ["halal-mala-singapore", "geylang-serai-market-halal-food"].includes(
          slug,
        ) && <Link href={home.trail[0]}>{home.trail[1]} →</Link>}
    </aside>
  );
}
