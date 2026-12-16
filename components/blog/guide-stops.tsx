import Link from "next/link";
import type { BlogPost } from "@/lib/blog";
import { HALALSG_BASE } from "@/lib/muis";
import { guideStops } from "@/lib/guide-stops";
import { Message } from "./message";

export function GuideStops({ post }: { post: BlogPost }) {
  const summary = guideStops(post);
  if (!summary) return null;
  return (
    <section className="guide-stops" aria-labelledby="stops-title">
      <h2 id="stops-title">
        <Message id={summary.kind === "floor" ? "mag.floor" : "mag.mall"} />
      </h2>
      <nav aria-labelledby="stops-title">
        {summary.sections.map((group, i) => (
          <a key={group.label} href={`#stops-${i}`}>
            {group.label}
          </a>
        ))}
      </nav>
      {summary.sections.map((group, i) => (
        <section key={group.label} id={`stops-${i}`} tabIndex={-1} lang="en">
          <h3>{group.label}</h3>
          <dl>
            {group.stops.map(([name, unit, detail]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{unit}</dd>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
      <div className="guide-source">
        <strong>
          <Message id="mag.check" />{" "}
          <time dateTime={summary.checked}>
            {new Intl.DateTimeFormat("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
              timeZone: "Asia/Singapore",
            }).format(new Date(summary.checked))}
          </time>
        </strong>
        <a href={HALALSG_BASE}>
          <Message id="mag.verify" />
        </a>
        <Link href="/about#checks">
          <Message id="mag.method" />
        </Link>
      </div>
    </section>
  );
}
