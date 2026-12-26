import {northArticle} from "@/lib/island";
import Link from "next/link";
import { Message } from "../blog/message";
import type { Key } from "@/lib/i18n";
import type { BlogPost } from "@/lib/blog";
import { breakfast, checked, byTopic, register } from "@/lib/branch-notes";
import { guideStops } from "@/lib/guide-stops";
const series: [Key, Key, string, Key][] = [
  ["plan.under", "plan.underText", "/blog/geylang-serai-market-halal-food", "plan.geylang"],
  ["plan.five", "plan.fiveText", "/blog/bedok-mall-halal-food", "plan.bedok"],
  ["plan.changes", "plan.changesText", "/plan/outlet-checks", "plan.checked"],
  ["plan.weekTitle", "plan.weekText", "/plan/food-trails", "plan.trails"],
  ["plan.friday", "plan.fridayText", "/blog/halal-food-bugis-arab-street", "plan.bugis"],
  ["plan.family", "plan.familyText", "/plan/weekends", "plan.weekends"],
  ["plan.queue", "plan.queueText", "/blog/halal-buffet-guide-singapore", "mag.buffets"],
];
export function Series() {
  return (
    <section className="series" id="series">
      <h2>
        <Message id="plan.series" />
      </h2>
      {series.map(([title, summary, url, label], i) => (
        <section key={title}>
          <b aria-hidden="true">0{i + 1}</b>
          <div>
            <h3>
              <Message id={title} />
            </h3>
            <p>
              <Message id={summary} />
            </p>
            {i === 0 && (
              <a href="https://theoriginalvadai.sg/">
                <Message id="plan.menu" />
              </a>
            )}
            {i === 4 && (
              <a href="https://www.muis.gov.sg/community/mosque/mosque-directory/">
                <Message id="plan.mosques" />
              </a>
            )}
          </div>
          <Link href={url}>
            <Message id={label} /> →
          </Link>
        </section>
      ))}
    </section>
  );
}
const pairs: Record<string, [string, string][]> = {
  "halal-mookata-singapore": [
    ["Compare a grill and hotpot buffet", "halal-steamboat-hotpot-singapore"],
    ["Korean barbecue", "halal-korean-bbq-singapore"],
  ],
  "halal-mala-singapore": [
    ["Hotpot for a group", "halal-steamboat-hotpot-singapore"],
    ["Hawker stalls", "halal-hawker-centre-guide-singapore"],
  ],
  "halal-food-orchard-road": [
    ["Dim sum near Somerset", "halal-dim-sum-singapore"],
    ["Steak near Dhoby Ghaut", "halal-steak-singapore"],
  ],
  "halal-food-suntec-marina-square": [
    ["Korean barbecue", "halal-korean-bbq-singapore"],
    ["Japanese food", "halal-sushi-japanese-singapore"],
  ],
  "halal-steak-singapore": [
    ["Orchard Road by MRT", "halal-food-orchard-road"],
    ["Western food", "halal-western-food-singapore"],
  ],
  "halal-dim-sum-singapore": [
    ["Orchard Road by MRT", "halal-food-orchard-road"],
    ["More brunch times", breakfast],
  ],
  "halal-buffet-guide-singapore": [
    ["Marina Square and Suntec", "halal-food-suntec-marina-square"],
    ["Steamboat or grill", "halal-steamboat-hotpot-singapore"],
  ],
  "halal-steamboat-hotpot-singapore": [
    ["Individual mala bowls", "halal-mala-singapore"],
    ["Tabletop barbecue", "halal-mookata-singapore"],
  ],
  "halal-korean-food-singapore": [
    ["Ordering Korean barbecue", "halal-korean-bbq-singapore"],
    ["Dining at Marina Square", "halal-food-suntec-marina-square"],
  ],
  "halal-korean-bbq-singapore": [
    ["Korean dishes", "halal-korean-food-singapore"],
    ["Compare buffets", "halal-buffet-guide-singapore"],
  ],
  "halal-cakes-bakeries-singapore": [
    ["Ordering a cake for delivery", "halal-cake-delivery-singapore"],
    ["Jurong Point by wing", "jurong-point-halal-food"],
  ],
  "halal-cake-delivery-singapore": [
    ["Bakery pickup options", "halal-cakes-bakeries-singapore"],
    ["Catering for a group", "halal-catering-singapore-guide"],
  ],
  [breakfast]: [
    ["Café guide", "best-halal-cafes-singapore"],
    ["Geylang Serai market stalls", "geylang-serai-market-halal-food"],
  ],
  "best-halal-cafes-singapore": [
    ["Breakfast by opening time", breakfast],
    ["Arab Street on foot", "halal-food-bugis-arab-street"],
  ],
};
export function Notes({ post: p, live }: { post: BlogPost; live: string[] }) {
  const links = pairs[p.slug]?.filter(([, slug]) => live.includes(slug));
  const documented = p.slug===northArticle||guideStops(p) || byTopic(p.slug).length || p.slug === breakfast;
  if (!documented && !links?.length && !p.dateModified) return null;
  return (
    <aside className="before-visit">
      {documented && (
        <>
          <h2>
            <Message id="plan.before" />
          </h2>
          <p>
            <Message id="plan.trust" />
          </p>
          <div className="evidence-links">
            <a href={register}>
              <Message id="mag.verify" />
            </a>
            <a href="https://www.muis.gov.sg/community/mosque/mosque-directory/">
              <Message id="plan.mosques" />
            </a>
            <Link href="/blog/how-to-check-muis-halal-certification">
              <Message id="plan.methodLink" />
            </Link>
          </div>
        </>
      )}
      {links?.length ? (
        <nav className="evidence-links">
          {links.map(([title, slug]) => (
            <Link key={slug} prefetch={false} href={"/blog/" + slug}>
              {title} →
            </Link>
          ))}
        </nav>
      ) : null}
      <details>
        <summary>
          <Message id="plan.history" />
        </summary>
        <p>
          <time>{p.datePublished}</time> · <Message id="plan.published" />
        </p>
        {p.dateModified && p.dateModified !== p.datePublished && (
          <p>
            <time>{p.dateModified}</time> ·{" "}
            <Message id={p.slug === breakfast ? "plan.breakChange" : "mag.updated"} />
          </p>
        )}
        {documented && (
          <p>
            <time>{p.slug === breakfast || p.slug === "downtown-east-halal-food" ? "2026-12-26" : checked}</time> · <Message id="plan.recheck" />
          </p>
        )}
      </details>
    </aside>
  );
}
