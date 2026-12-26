import Link from "next/link";
import { SITE, pageMeta } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/json-ld";
import { brands, pairs, groups, title, directory } from "@/lib/brand-guides";
import { Motif } from "./art";
import BranchFinder from "./branch-finder";
import "../../styles/brands.css";
export const metadata = pageMeta({
  title,
  path: "/is-halal",
  description:
    "Look up Mr Bean, Potato Corner and other Singapore brands. Compare operator statements with outlet-level evidence and follow the original sources.",
});
export default function Index() {
  return (
    <div className="hh-page hh-wrap brand-ed">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Is it halal?", path: "/is-halal" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: title,
            url: SITE.url + "/is-halal",
            mainEntity: {
              "@type": "ItemList",
              itemListElement: groups
                .flatMap((_, i) =>
                  brands
                    .filter((b) => b.group === i)
                    .sort((a, b) => a.name.localeCompare(b.name)),
                )
                .map((b, i) => ({
                  "@type": "ListItem",
                  position: i + 1,
                  name: b.question,
                  url: SITE.url + b.path,
                })),
            },
          },
        ]}
      />
      <div className="be-k">
        Humble Halal　 /　 Singapore brand checks　 /　 2027 edition
      </div>
      <header className="be-index">
        <h1>Is it halal?</h1>
        <p>
          Start with the brand. Then check the address on your order against the
          premises on the certificate.
        </p>
      </header>
      <BranchFinder guides={brands.map(({ name, path }) => ({ name, path }))} />
      <nav className="be-nav" aria-label="Jump to a type of food">
        {groups.map((name, i) => (
          <a key={name} href={"#group-" + i}>
            {name}
          </a>
        ))}
        <a href="#comparisons">Comparisons</a>
      </nav>
      {groups.map((name, i) => (
        <section key={name} id={"group-" + i} className={"be-row be-" + i}>
          <div>
            <Motif group={i} />
            <h2>{name}</h2>
          </div>
          <div>
            {brands
              .filter((b) => b.group === i)
              .sort((a, b) => a.name.localeCompare(b.name))
              .map((b) => (
                <Link key={b.slug} href={b.path} prefetch={false}>
                  <b>{b.name}</b>
                  <span aria-hidden="true">↗</span>
                </Link>
              ))}
          </div>
        </section>
      ))}
      <section className="be-row" id="comparisons">
        <div>
          <h2>Side by side</h2>
        </div>
        <div>
          {pairs.map((p) => (
            <Link key={p.slug} prefetch={false} href={p.path}>
              <b>{p.name}</b>
              <span aria-hidden="true">↗</span>
            </Link>
          ))}
        </div>
      </section>
      <div className="be-bottom">
        <Link href="/blog/category/halal-questions">More halal questions</Link>
        <Link href="/plan/outlet-checks">Browse outlet records</Link>
        <a href={directory}>Search MUIS ↗</a>
      </div>
    </div>
  );
}
