import { cny, cnyPath, ramadan, ramadanPath } from "@/lib/season";
import { northArticle, northGuide } from "@/lib/island";
import { byTopic } from "@/lib/branch-notes";
import { GuideStops } from "../blog/guide-stops";
import { Message } from "../blog/message";
import type { BlogPost } from "@/lib/blog";
import { guideStops } from "@/lib/guide-stops";
import { breakfastPlaces, checkedGuide } from "@/lib/plan-content";
import { formatFor } from "@/lib/plan";
import { PlanPanel } from "./panel";
import Link from "next/link";
export function ArticleTools({ post: p }: { post: BlogPost }) {
  const guide = p.slug === northArticle ? northGuide : checkedGuide(p);
  if (guide)
    return (
      <PlanPanel
        panel={{
          kind: "floors",
          guide,
          byMall: p.slug === northArticle || guideStops(p)?.kind === "mall",
        }}
      />
    );
  // A dated floor index may precede enrolment in the saved-outlet register.
  if (guideStops(p)) return <GuideStops post={p} />;
  const format = formatFor(p.slug, p.category);
  if (format === "breakfast")
    return (
      <PlanPanel
        panel={{ kind: "breakfast", places: breakfastPlaces(p), article: true }}
      />
    );
  if (format === "airport") return <PlanPanel panel={{ kind: "airport" }} />;
  if (format === "catering") return <PlanPanel panel={{ kind: "catering" }} />;
  const places = byTopic(p.slug);
  if (places.length)
    return (
      <>
        <PlanPanel panel={{ kind: "topic", slug: p.slug, places }} />
        <nav className="evidence-links">
          {[
            "halal-buffet-guide-singapore",
            "halal-steamboat-hotpot-singapore",
            "halal-korean-bbq-singapore",
            "halal-korean-food-singapore",
          ].includes(p.slug) && (
            <Link href="/plan/buffets">
              <Message id="plan.compareTool" />
            </Link>
          )}
          {["best-halal-cafes-singapore", "halal-dim-sum-singapore"].includes(
            p.slug,
          ) && (
            <Link href="/plan/breakfast">
              <Message id="plan.seeTimes" />
            </Link>
          )}
          <Link href="/plan/mrt">
            <Message id="plan.near" />
          </Link>
        </nav>
      </>
    );
  if (p.slug === "halal-mooncake-singapore")
    return (
      <p className="plan-notice">
        2026 festival archive. Confirm availability and prices directly with the
        bakery.
      </p>
    );
  if (cny.some(([slug]) => slug === p.slug))
    return <div className="plan-notice"><Link href={cnyPath}>Plan a Chinese New Year reunion and visits</Link></div>;
  if (ramadan.some(([slug]) => slug === p.slug) && !p.sections.some(s => s.links?.some(l => l.href === ramadanPath)))
    return <div className="plan-notice"><Link href={ramadanPath}>Plan sahur, iftar and Hari Raya</Link></div>;
  if (format === "season")
    return (
      <div className="plan-notice">
        {p.slug === "ramadan-singapore-2026-guide" &&
          "2026 archive. For the coming Ramadan, see our "}
        <Link href="/plan/ramadan-2027">
          <Message id="plan.calendarLink" />
        </Link>
      </div>
    );
  if (format === "explain")
    return (
      <div className="plan-notice">
        For a particular branch, match its name, address and unit in the{" "}
        <a href="https://halal.muis.gov.sg/halal/establishments">
          HalalSG directory
        </a>
        .{" "}
        <Link href="/about#checks">
          <Message id="plan.methodLink" />
        </Link>
      </div>
    );
  return null;
}
