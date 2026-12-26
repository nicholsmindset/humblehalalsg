import { notFound } from "next/navigation";
import Link from "next/link";
import { allBlogPosts } from "@/lib/cms-blog";
import { cnyPath, seasonCards } from "@/lib/season";
import { SITE, pageMeta } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/json-ld";
import { CoverImage } from "@/components/blog/cover-image";
import { ReadingList, Overlap } from "@/components/plan/season";

const title = "Halal Chinese New Year 2027 in Singapore";
const description = "Plan a reunion dinner, check pen cai portions and agree on a meal time across the 6–8 February holiday weekend.";
export async function generateMetadata() {
  const cards = seasonCards(await allBlogPosts(), "cny");
  const lead = cards[0]?.post;
  return pageMeta({ path:cnyPath, title, description, index: !!lead, image:lead?.image, imageAlt:lead?.imageAlt });
}

export default async function Page() {
  const posts = await allBlogPosts();
  const cards = seasonCards(posts, "cny");
  if (!cards.length) notFound();
  const first = cards[0].post;
  const url = SITE.url + cnyPath;
  return <div className="hh-page hh-wrap plan-root hh-cny">
    <JsonLd data={[breadcrumbJsonLd([{name:"Home",path:"/"},{name:"Plan a meal",path:"/plan"},{name:title,path:cnyPath}]), {
      "@context":"https://schema.org","@type":"CollectionPage","@id":url+"#page",name:title,url,description,inLanguage:"en-SG",
      mainEntity:{"@type":"ItemList",numberOfItems:cards.length,itemListElement:cards.map(({path,label},i)=>({"@type":"ListItem",name:label,position:i+1,url:SITE.url+path}))}
    }]} />
    <nav className="plan-crumb"><Link href="/plan">Plan a meal</Link><Link href="/plan/ramadan-2027">Ramadan 2027</Link></nav>
    <div className="plan-hero">
      <div><h1>{title}</h1><p>Reunion dinner falls on Friday, 5 February. Decide who is eating at home, who is collecting food and how many households you’ll visit before ordering.</p></div>
      <figure><div><CoverImage lead src={first.image} alt={first.imageAlt} sizes="(max-width:720px) 100vw,540px" /></div><figcaption>{first.imageCredit}</figcaption></figure>
    </div>
    <div className="plan-reading">
      <section className="plan-dates" aria-label="Holiday weekend">
        <div><strong>5 Feb</strong>Reunion night</div><div><strong>6–7 Feb</strong>Chinese New Year</div><div><strong>8 Feb</strong>Public holiday</div>
      </section>
      <div className="hh-fest-links"><a href="https://www.mom.gov.sg/newsroom/press-releases/2026/0618-public-holidays-for-2027">Singapore’s 2027 holidays</a><a href="https://www.muis.gov.sg/resources/islamic-calendar/">MUIS calendar</a></div>
      <ReadingList posts={posts} season="cny"/>
      <Overlap posts={posts} season="cny"/>
      <h2>Three checks before paying</h2>
      <details><summary>Which kitchen makes the food?</summary><p>Ask for the preparation address, unit and service. Compare those details in the MUIS directory. A collection point can be somewhere else.</p></details>
      <details><summary>What counts towards the minimum?</summary><p>Ask for separate lines for food, delivery, festive fees and tax. Confirm whether a standalone platter can be collected without other dishes.</p></details>
      <details><summary>Will the gifts keep until the last visit?</summary><p>Count back from the last visit, then check the dates and storage instructions on each sealed pack. A permanent bakery listing does not cover every festive booth.</p></details>
      <nav className="hh-fest-links" aria-label="Order checks"><a href="https://halal.muis.gov.sg/halal/establishments">Check premises</a><a href="https://halal.muis.gov.sg/halal/products">Check a product</a><Link href="/plan/catering">Compare catering quotes</Link></nav>
    </div>
  </div>;
}
