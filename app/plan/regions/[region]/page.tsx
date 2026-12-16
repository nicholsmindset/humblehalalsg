import {neighbourhoods,regionalUrl,branchRows} from "@/lib/reporting";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import { allBlogPosts } from "@/lib/cms-blog";
import { districts, centres, regionPath, mallPath, northArticle, northGuide } from "@/lib/island";
import { Trail, MallLine, RegionLinks } from "@/components/plan/island";
import { PlanPanel } from "@/components/plan/panel";
import { Message } from "@/components/blog/message";
import { CoverImage } from "@/components/blog/cover-image";
import { ImageCredit } from "@/components/blog/article-figure";
export const dynamicParams = false;
export const generateStaticParams = () => districts.map((d) => ({ region: d.id }));
type Props = { params: Promise<{ region: string }> };
async function content({ params }: Props) {
  const { region } = await params;
  const d = districts.find((d) => d.id === region);
  if (!d) notFound();
  const posts = (await allBlogPosts()).filter((p) => !p.noindex);
  const guides = d.guides.filter(([slug]) => posts.some((p) => p.slug === slug));
  const feature = posts.find((p) => p.slug === guides[0]?.[0]);
  const malls = centres.filter((c) => c.region === d.id);
  return {
    d,
    guides,
    feature,
    malls,
    meta: { title: "Halal food in " + d.label + " Singapore", path: regionPath(d.id), description: d.idea },
  };
}
export async function generateMetadata(props: Props) {
  const { meta, feature } = await content(props);
  return pageMeta({ ...meta, image: feature?.image });
}
export default async function Page(props: Props) {
  const { d, meta, guides, feature, malls } = await content(props);
  return (
    <div className={"hh-page hh-wrap plan-root isle reg-" + d.id}>
      <Trail
        {...meta}
        parents={[["Regions", "/plan/regions"]]}
        items={[
          ...neighbourhoods.filter(m=>m.region===d.id).map(m=>({name:m.name,url:regionalUrl(m)})),...malls.map((c) => ({ name: c.name, url: mallPath(c.id) })),
          ...guides.map(([slug, name]) => ({ name, url: "/blog/" + slug })),
        ]}
      />
      <div className="isle-spread">
        <header className="isle-heading">
          <span>{d.start}</span>
          <h1>{meta.title}</h1>
          <p>{d.idea}</p>
        </header>
        {feature?.image && (
          <figure>
            <div>
              <CoverImage
                lead
                src={feature.image}
                alt={feature.imageAlt || feature.title}
                sizes="(max-width:720px) 100vw,540px"
              />
            </div>
            <figcaption>
              <details className="photo-note">
                <summary>
                  <Message id="plan.credit" />
                </summary>
                <Link href={"/blog/" + feature.slug}>{feature.title}</Link> ·{" "}
                {feature.imageCredit && <ImageCredit text={feature.imageCredit} />}
              </details>
            </figcaption>
          </figure>
        )}
      </div>
      <div className="isle-columns">
        <div>
          <h2>
            <Message id="plan.byStop" />
          </h2>
          {malls.map((c) => (
            <MallLine key={c.id} centre={c} />
          ))}
          {guides.map(([slug, title, body]) => (
            <section className="isle-note" key={slug}>
              <h3>
                <Link href={"/blog/" + slug} prefetch={false}>
                  {title} →
                </Link>
              </h3>
              <p>{body}</p>
            </section>
          ))}
        </div>
        <aside>
          <h2>{d.compare}</h2>
          <p>{d.tip}</p>
          <Link href={d.trail[0]}>{d.trail[1]} →</Link>
          <nav className="isle-tools">
            <Link href="/plan/mrt">
              <Message id="plan.mrt" />
            </Link>
            <Link href="/plan/my-list">
              <Message id="plan.my" />
            </Link>
          </nav>
        </aside>
      </div>
      {d.id === "north" && guides.some(([slug]) => slug === northArticle) && (
        <div className="plan-reading">
          <h2>Yishun or Woodlands?</h2>
          <p>Six branch matches from 16 December 2026. Recheck the exact outlet before visiting.</p>
          <PlanPanel panel={{ kind: "floors", guide: northGuide, byMall: true }} />
        </div>
      )}
      {neighbourhoods.some(m=>m.region===d.id)&&<div className="plan-reading dispatches">
 <h2>From the station to the counter</h2>
 <p>We matched these units with MUIS on 16 December 2026. The addresses and operating times come from the malls and restaurants. Check with the branch before travelling.</p>
 <nav aria-label="Mall shortcuts">{neighbourhoods.filter(m=>m.region===d.id).map(m=><a key={m.id} href={"#"+m.id}>{m.name}</a>)}</nav>
 {neighbourhoods.filter(m=>m.region===d.id).map(m=><section className="report-stop" tabIndex={-1} key={m.id} id={m.id}>
 <span>{m.station} MRT</span>
 <h2>{m.name}</h2><p>{m.approach}</p><p>{m.decision}</p>
 <a href={m.source} target="_blank" rel="noopener noreferrer">{m.name} visitor information ↗</a>
 <PlanPanel panel={{kind:"topic",slug:regionalUrl(m),places:branchRows(m,regionalUrl(m))}}/></section>)}
 </div>}
 <RegionLinks active={d.id} />
    </div>
  );
}
