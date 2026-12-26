import { notes } from "@/lib/pair-notes";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta, SITE } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/json-ld";
import { pairs, brands, directory } from "@/lib/brand-guides";
import "../../../../styles/brands.css";
type Props = { params: Promise<{ pair: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return pairs.map((p) => ({ pair: p.slug }));
}
async function getPair({ params }: Props) {
  const { pair } = await params;
  const p = pairs.find((x) => x.slug === pair);
  if (!p) notFound();
  return p;
}
export async function generateMetadata(props: Props) {
  const p = await getPair(props);
  return pageMeta({
    path: p.path,
    title: p.name + " · Singapore halal checks (2027 edition)",
    absoluteTitle: true,
    description:
      "Compare the Singapore evidence for " +
      p.name +
      ". Check the sources, outlet details and what to ask before ordering.",
  });
}
export default async function Compare(props: Props) {
  const p = await getPair(props);
  const updated = p.slug === "pizza-hut-vs-dominos";
  const reviewDate = updated ? "2026-12-26" : "2026-12-16";
  return (
    <article className="hh-page hh-wrap brand-ed">
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Is it halal?", path: "/is-halal" },
            { name: p.name, path: p.path },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "WebPage",
            name: p.name + " · Singapore halal checks (2027 edition)",
            url: SITE.url + p.path,
            lastReviewed: reviewDate,
            inLanguage: "en-SG",
            about: p.sides.map((s) => ({ "@type": "Brand", name: s.name })),
            citation: Array.from(
              new Set([
                directory,
                ...p.sides.flatMap((s) => s.sources.map((r) => r.url)),
              ]),
            ),
          },
        ]}
      />
      <nav className="be-crumb" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href="/is-halal">Is it halal?</Link>{" "}
        / Comparisons
      </nav>
      <div className="be-k">Singapore halal checks　 /　 2027 edition</div>
      <h1>{p.name}</h1>
      <p className="be-date">
        Reviewed <time dateTime={reviewDate}>{updated ? "26 Dec 2026" : "16 Dec 2026"}</time> · Evidence
        applies to the premises or products named below.
      </p>
      <p style={{ maxWidth: "68ch", fontSize: "1.13rem" }}>{notes[p.slug]}</p>
      <div className="be-pair">
        {p.sides.map((b) => (
          <section key={b.slug} className={"be-" + b.group}>
            <h2>{b.name}</h2>
            <p className="be-answer">{b.answer}</p>
            <p>{b.detail}</p>
            {b.outlets.map((o) => (
              <p key={o.ref}>
                {o.unit}
                <br />
                <a href={directory}>MUIS reference {o.ref}</a>
              </p>
            ))}
            <div className="be-tip">
              <h3>Before you order</h3>
              {b.tip}
            </div>
            <h3>Sources</h3>
            {b.sources.map((s) => (
              <p key={s.url}>
                <a href={s.url}>{s.label} ↗</a>
              </p>
            ))}
            {brands.some((x) => x.slug === b.slug) && (
              <Link prefetch={false} href={b.path}>
                Read the {b.name} check →
              </Link>
            )}
          </section>
        ))}
      </div>
      <p>
        A missing directory match alone cannot establish whether food is halal.{" "}
        <Link href="/blog/how-to-check-muis-halal-certification">
          How to check a certificate
        </Link>
      </p>
      <div className="be-bottom">
        <Link href="/is-halal#comparisons">All comparisons</Link>
        <a href={directory}>Search MUIS ↗</a>
        <Link href="/contact">Send a correction</Link>
      </div>
    </article>
  );
}
