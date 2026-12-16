import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { districts, centres, regionPath } from "@/lib/island";
import { Trail, MallLine } from "@/components/plan/island";
import { Message } from "@/components/blog/message";
const meta = {
  path: "/plan/regions",
  title: "Halal food by region in Singapore",
  description:
    "Pick a neighbourhood or a shopping mall, find your MRT stop and compare individual branches against dated MUIS directory checks.",
};
export const metadata = pageMeta(meta);
export default function Page() {
  return (
    <div className="hh-page hh-wrap plan-root isle">
      <Trail
        {...meta}
        parents={[]}
        items={districts.map((d) => ({ name: d.label + " Singapore", url: regionPath(d.id) }))}
      />
      <header className="isle-heading">
        <span>Singapore / 01–05</span>
        <h1>{meta.title}</h1>
        <p>{meta.description}</p>
      </header>
      <nav className="isle-index" aria-label="Five visitor regions">
        {districts.map((d, i) => (
          <Link key={d.id} prefetch={false} href={regionPath(d.id)}>
            <b>0{i + 1}</b>
            <strong>{d.label} →</strong>
            <span>{d.start}</span>
          </Link>
        ))}
      </nav>
      <p>
        These are travel groupings. For East Coast stops such as Marine Parade, use East. For Bishan, use
        Central.
      </p>
      <h2>
        <Message id="plan.byFloor" />
      </h2>
      <div className="isle-lines">
        {centres.map((c) => (
          <MallLine key={c.id} centre={c} />
        ))}
      </div>
      <nav className="isle-tools">
        <Link href="/plan/mrt">
          <Message id="plan.mrt" />
        </Link>
        <Link href="/plan/hawkers">
          <Message id="plan.markets" />
        </Link>
        <Link href="/plan/outlet-checks">
          <Message id="plan.checked" />
        </Link>
      </nav>
    </div>
  );
}
