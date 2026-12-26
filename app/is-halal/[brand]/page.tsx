import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE, pageMeta } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/json-ld";
import { brands, pairs, directory, scheme } from "@/lib/brand-guides";
import { Motif } from "../art";
import "../../../styles/brands.css";
export const dynamicParams = false;
export function generateStaticParams() {
  return brands.map((b) => ({ brand: b.slug }));
}
type Props = { params: Promise<{ brand: string }> };
async function lookup({ params }: Props) {
  const { brand } = await params;
  const b = brands.find((row) => row.slug === brand);
  if (!b) notFound();
  return b;
}
export async function generateMetadata(props: Props) {
  const b = await lookup(props);
  const summary =
    b.answer.length > 158
      ? b.answer.slice(0, 154).replace(/\s+\S*$/, "") + "…"
      : b.answer;
  return pageMeta({
    path: b.path,
    title: b.question + " (2027 edition)",
    absoluteTitle: true,
    description: summary,
  });
}
export default async function Check(props: Props) {
  const b = await lookup(props);
  const refs = [
    ...b.sources.filter((s) => s.url !== directory && s.url !== scheme),
    { label: "MUIS · Certified establishments", url: directory },
    { label: "MUIS · What each scheme covers", url: scheme },
  ];
  const related = brands
    .filter((x) => x.slug !== b.slug)
    .sort((x, y) => Number(y.group === b.group) - Number(x.group === b.group))
    .slice(0, 2);
  const updated = b.slug === "pizza-hut";
  const reviewDate = updated ? "2026-12-26" : "2026-12-16";
  return (
    <article className={"hh-page hh-wrap brand-ed be-" + b.group}>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Is it halal?", path: "/is-halal" },
            { name: b.name, path: b.path },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": SITE.url + b.path + "#webpage",
            url: SITE.url + b.path,
            name: b.question,
            description: b.answer,
            inLanguage: "en-SG",
            lastReviewed: reviewDate,
            about: { "@type": "Brand", name: b.name },
            citation: refs.map((s) => s.url),
          },
        ]}
      />
      <nav aria-label="Breadcrumb" className="be-crumb">
        <Link href="/">Home</Link> / <Link href="/is-halal">Is it halal?</Link>{" "}
        / {b.name}
      </nav>
      <header className="be-hero">
        <div>
          <div className="be-k">{b.category}　 /　 2027 edition</div>
          <h1>{b.question}</h1>
        </div>
        <Motif group={b.group} />
      </header>
      <div className="be-story">
        <div>
          <p className="be-answer">{b.answer}</p>
          <p className="be-date">
            Humble Halal editorial team　·　Reviewed{" "}
            <time dateTime={reviewDate}>{updated ? "26 Dec 2026" : "16 Dec 2026"}</time>
          </p>
          <h2>What the evidence covers</h2>
          <p>{b.detail}</p>
          {b.outlets.length > 0 && (
            <>
              <h2>Matched premises</h2>
              <ul>
                {b.outlets.map((o) => (
                  <li key={o.ref}>
                    {o.unit}
                    <br />
                    <a href={directory}>MUIS reference {o.ref}</a>
                  </li>
                ))}
              </ul>
              {b.slug === "mr-bean" && (
                <p>
                  <Link href="/blog/bedok-mall-halal-food">
                    See where else to eat at Bedok Mall →
                  </Link>
                </p>
              )}
            </>
          )}
          <section className="be-tip">
            <h2>Before you order</h2>
            <p>{b.tip}</p>
          </section>
          <p className="be-small">
            A missing search result alone cannot tell you whether food is halal.{" "}
            <Link href="/blog/what-is-halal-singapore">
              How certification works in Singapore
            </Link>
          </p>
        </div>
        <aside>
          {pairs
            .filter((p) => p.sides.some((s) => s.slug === b.slug))
            .map((p) => (
              <Link key={p.slug} prefetch={false} href={p.path}>
                {p.name} →
              </Link>
            ))}
          <h2 style={{ marginTop: 18 }}>Check the sources</h2>
          {refs.map((s) => (
            <a key={s.url} href={s.url}>
              {s.label} <span aria-hidden="true">↗</span>
            </a>
          ))}
          <p>
            Have a newer certificate or a branch correction? Include the outlet
            name, unit and date.
          </p>
          <Link href="/contact">Send a correction →</Link>
        </aside>
      </div>
      <div className="be-bottom">
        <Link href="/is-halal">All brand checks</Link>
        {related.map((r) => (
          <Link key={r.slug} href={r.path} prefetch={false}>
            {r.name} →
          </Link>
        ))}
        <Link href="/plan/outlet-checks">Outlet records →</Link>
      </div>
    </article>
  );
}
