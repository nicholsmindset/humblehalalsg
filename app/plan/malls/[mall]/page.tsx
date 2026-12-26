import { notFound } from "next/navigation";
import Link from "next/link";
import { pageMeta, SITE } from "@/lib/seo";
import { stationCodes } from "@/lib/rail-data";
import { centres, districts, centreGuide, regionPath, mallPath } from "@/lib/island";
import { Trail, RegionLinks } from "@/components/plan/island";
import { PlanPanel } from "@/components/plan/panel";
import { Message } from "@/components/blog/message";
import { register } from "@/lib/branch-notes";
export const dynamicParams = false;
export const generateStaticParams = () => centres.map((c) => ({ mall: c.id }));
type Props = { params: Promise<{ mall: string }> };
async function content({ params }: Props) {
  const { mall } = await params;
  const c = centres.find((c) => c.id === mall);
  if (!c) notFound();
  const d = districts.find((d) => d.id === c.region)!;
  return {
    c,
    d,
    meta: {
      title: c.name + " halal food by floor",
      description:
        "Compare " +
        c.rows.length +
        " outlets at " +
        c.name +
        " near " +
        c.station +
        " MRT. Find unit numbers, directions, family facilities and dated MUIS records.",
      path: mallPath(c.id),
    },
  };
}
export async function generateMetadata(p: Props) {
  return pageMeta((await content(p)).meta);
}
export default async function Page(p: Props) {
  const { c, d, meta } = await content(p);
  const g = centreGuide(c);
  const mosque = "https://www.muis.gov.sg/community/mosque/mosque-directory/" + c.prayer[2] + "/";
  return (
    <div className={"hh-page hh-wrap plan-root isle reg-" + d.id}>
      <Trail
        {...meta}
        parents={[
          ["Regions", "/plan/regions"],
          [d.label, regionPath(d.id)],
        ]}
        sources={[register, c.access, c.services, mosque, ...c.rows.map((r) => r[4])]}
        items={g.places.map((p) => ({
          name: p.name,
          url: meta.path + "#branch-" + p.ref,
          entity: { "@type": "FoodEstablishment", name: p.name, address: p.location, url: p.source },
        }))}
      />
      <header className="isle-ticket">
        <div>
          <span>
            {c.station} MRT · {stationCodes(c.station)}
          </span>
          <h1>{meta.title}</h1>
          <p>{c.location}</p>
        </div>
        <div>
          <strong>
            {g.places.length} <Message id="plan.matches" />
          </strong>
          <p>{c.how}</p>
          <a href={c.access}>
            <Message id="plan.getting" /> →
          </a>
        </div>
      </header>
      <nav className="isle-tools">
        <a href="#locations">
          <Message id="plan.byFloor" />
        </a>
        <a href="#facilities">
          <Message id="plan.familyPrayer" />
        </a>
        <Link href="/plan/my-list">
          <Message id="plan.my" />
        </Link>
        <a
          href={
            "https://wa.me/?text=" +
            encodeURIComponent([c.name, c.station + " MRT", c.location, SITE.url + meta.path].join("\n"))
          }
        >
          <Message id="plan.shareVia" />
        </a>
      </nav>
      <div className="isle-columns">
        <div>
          <h2>
            <Message id="mag.quick" />
          </h2>
          <p>{c.pick}</p>
          <div className="isle-verify">
            <b>MUIS · <time dateTime={g.checked}>{g.checked}</time></b>
            <p>
              <Message id="plan.scope" />
            </p>
            <a href={register}>
              <Message id="plan.proof" /> →
            </a>
          </div>
          <PlanPanel panel={{ kind: "floors", guide: g, byMall: false }} />
        </div>
        <aside id="facilities">
          <h2>
            <Message id="plan.familyPrayer" />
          </h2>
          <p>{c.family}</p>
          <a href={c.services}>
            <Message id="plan.services" /> →
          </a>
          <h3>
            <Message id="plan.offsite" />
          </h3>
          <p>
            {c.prayer[0]} · {c.prayer[1]}
          </p>
          <p>
            <Message id="plan.mosqueNote" />
          </p>
          <a href={mosque}>MUIS · {c.prayer[0]} →</a>
          <h3>
            <Message id="plan.moreLocal" />
          </h3>
          <Link href={c.near[0]}>{c.near[1]} →</Link>
          <p>
            <Link href={regionPath(d.id)}>{d.label} Singapore →</Link>
          </p>
          <p>
            <Link href="/contact">
              <Message id="plan.update" />
            </Link>
          </p>
        </aside>
      </div>
      <RegionLinks active={d.id} />
    </div>
  );
}
