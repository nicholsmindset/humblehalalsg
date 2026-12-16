import { type BlogPost } from "@/lib/blog";
import { type StopGuide } from "@/lib/plan";
import { checkedFieldVisit, fieldVisits } from "@/lib/restaurant-review";
import { VisitReport } from "./visit";

const price = (cents: number) => "S$" + (cents / 100).toFixed(2);
const bedokBill = {
  ref: "EERN21060012439",
  outlet: "Swensen’s",
  location: "Bedok Mall · L1 · #01-77",
  lines: [
    { name: "Battered Fish & Chips", count: 2, cents: 1790 },
    { name: "Banana Split", count: 1, cents: 1280 },
  ],
};

export function FieldNote({
  post,
  guide,
}: {
  post: BlogPost;
  guide?: StopGuide;
}) {
  const rows = guide?.places ?? [];
  const entry = fieldVisits[post.slug];
  const visit = entry ? checkedFieldVisit(post, rows, entry) : undefined;
  if (entry && !visit)
    throw new Error("Field note failed review checks for " + post.slug);
  const sample =
    post.slug === "bedok-mall-halal-food" &&
    rows.some(
      (p) =>
        p.ref === bedokBill.ref &&
        p.location === bedokBill.location &&
        p.name === bedokBill.outlet,
    );
  if (!sample && !visit) return null;
  const estimate = bedokBill.lines.reduce((n, r) => n + r.cents * r.count, 0);
  return (
    <>
      {sample && (
        <aside
          className="visit-report"
          aria-labelledby="menu-example"
          id="meal-for-two"
        >
          <h2 id="menu-example">What would two people spend?</h2>
          <p>
            <strong>Menu estimate</strong> ·{" "}
            <time dateTime="2026-12-16">16 Dec 2026</time>
          </p>
          <p>
            <a href={"#branch-" + bedokBill.ref}>
              {bedokBill.outlet} · Bedok Mall #01-77
            </a>
          </p>
          <dl>
            {bedokBill.lines.map((l) => (
              <div key={l.name}>
                <dt>
                  {l.count} × {l.name}
                  <span>{price(l.count * l.cents)}</span>
                </dt>
                <dd>{l.count === 1 ? "To share" : price(l.cents) + " each"}</dd>
              </div>
            ))}
            <div>
              <dt>
                Menu subtotal<span>{price(estimate)}</span>
              </dt>
              <dd>{price(estimate / 2)} each before service charge and GST.</dd>
            </div>
          </dl>
          <p>
            Calculated from the{" "}
            <a href="https://swensens.com.sg/menu/">published menu</a>. Weekday
            lunch offers may change the amount.{" "}
            <a href="https://swensens.com.sg/lunch-treat/">Check the terms</a>{" "}
            before ordering.
          </p>
          <details>
            <summary>How we checked Bedok Mall</summary>
            <p>
              We matched the five units on 11 December 2026 and rechecked them
              in the{" "}
              <a href="https://halal.muis.gov.sg/halal/establishments">
                MUIS directory
              </a>{" "}
              on 16 December. The reference for the shared CRAVE and Stuff’d
              storefront covers the CRAVE counter in this guide.
            </p>
          </details>
        </aside>
      )}
      {visit && (
        <aside aria-label="Field report">
          <VisitReport visit={visit} />
          <p>
            <a href={"#branch-" + visit.ref}>{visit.location}</a>
          </p>
          <p>{visit.observation}</p>
          <dl className="article-checks">
            <dt>Service charge</dt>
            <dd>{price(visit.bill.service)}</dd>
            <dt>GST</dt>
            <dd>{price(visit.bill.tax)}</dd>
            <dt>Discount</dt>
            <dd>{price(visit.bill.discount)}</dd>
            <dt>Amount paid</dt>
            <dd>
              <strong>{price(visit.bill.total)}</strong>
            </dd>
          </dl>
        </aside>
      )}
    </>
  );
}
