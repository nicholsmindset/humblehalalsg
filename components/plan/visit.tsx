import { ArticleFigure } from "../blog/article-figure";
import type { Visit } from "@/lib/restaurant-review";
export function VisitReport({ visit: v }: { visit: Visit }) {
  return (
    <section className="visit-report">
      <h2>At the table</h2>
      <p>
        {v.reviewer} visited {v.outlet} on{" "}
        <time dateTime={v.date}>
          {new Intl.DateTimeFormat("en-SG", { dateStyle: "long", timeZone: "Asia/Singapore" }).format(
            new Date(v.date),
          )}
        </time>
        .
      </p>
      <ArticleFigure src={v.photo.path} alt={v.photo.alt} caption={v.photo.credit} />
      <h3>What we ordered</h3>
      <dl>
        {v.dishes.map((d, i) => (
          <div key={i}>
            <dt>
              {d.name}
              <span>S${(d.cents / 100).toFixed(2)}</span>
            </dt>
            <dd>{d.note}</dd>
          </div>
        ))}
      </dl>
      <p>
        Meal paid for by {v.paidBy}. <a href={v.receipt.redactedPath}>View the redacted receipt</a>
      </p>
    </section>
  );
}
