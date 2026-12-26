import { ReadingList, Overlap } from "@/components/plan/season";
import { available, seasonCards } from "@/lib/season";
import {LastOrders,MealWidget} from "@/components/plan/report-brief";
import {activeChecks,destinations} from "@/lib/island";
import {RegionLinks} from "@/components/plan/island";
import { plannerLd } from "@/lib/plan-schema";
import { allChoices } from "@/lib/branch-notes";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PlanPanel } from "@/components/plan/panel";
import { Links } from "@/components/plan/catalog";
import { Message } from "@/components/blog/message";
import { JsonLd, breadcrumbJsonLd } from "@/components/seo/json-ld";
import { allBlogPosts } from "@/lib/cms-blog";
import { pageMeta } from "@/lib/seo";
import { keys, pages, href, isPage, type PageKey } from "@/lib/plan";
import {
  breakfastPlaces,
  itineraries,
  articleChoice,
} from "@/lib/plan-content";
import type { BlogPost } from "@/lib/blog";
import { CoverImage } from "@/components/blog/cover-image";
import { ImageCredit } from "@/components/blog/article-figure";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return keys.map((slug) => ({ slug }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  if (!isPage(slug)) notFound();
  const [title, description, source] = pages[slug];
  const post = (await allBlogPosts()).find(
    (p) => p.slug === source && !p.noindex,
  );
  return pageMeta({
    title,
    description,
    image:
      slug === "ramadan-2027"
        ? seasonCards(await allBlogPosts(), "ramadan")[0]?.post.image ?? (await allBlogPosts()).find(
            (p) => p.slug === "ramadan-singapore-2026-guide" && !p.noindex,
          )?.image
        : post?.image,
    path: href(slug),
    index: slug !== "my-list",
  });
}
const more: Record<PageKey, PageKey[]> = {
  mrt: ["malls", "food-trails", "outlet-checks"],
  malls: ["mrt", "outlet-checks", "weekends"],
  breakfast: ["food-trails", "weekends", "my-list"],
  buffets: ["catering", "ramadan-2027", "outlet-checks"],
  "ramadan-2027": ["buffets", "catering", "mrt"],
  catering: ["buffets", "ramadan-2027"],
  "food-trails": ["mrt", "breakfast", "weekends"],
  weekends: ["food-trails", "malls", "breakfast"],
  "outlet-checks": ["malls", "mrt", "my-list"],
  "my-list": ["mrt", "malls", "food-trails"],
};
function Ramadan({posts}: {posts: BlogPost[]}) {
  return (
    <>
      <section className="plan-dates">
        <div>
          <strong>8 Feb</strong>
          <Message id="plan.firstFast" />
        </div>
        <div>
          <strong>24 Feb</strong>
          <Message id="plan.nuzul" />
        </div>
        <div>
          <strong>10 Mar</strong>
          <Message id="plan.raya" />
        </div>
      </section>
      <p>
        <Message id="plan.dates" />{" "}
        <a href="https://isomer-user-content.by.gov.sg/48/4a8d0536-8441-4a35-8903-4ce20905cf51/Takwim%202027_Final.pdf">
          <Message id="plan.calendar2027" />
        </a>
        . <Message id="plan.mufti" />{" "}
        <a href="https://www.muis.gov.sg/resources/islamic-calendar/">
          <Message id="plan.prayerTable" />
        </a>
        .
      </p>
      <ReadingList posts={posts} season="ramadan" />
      <Overlap posts={posts} season="ramadan" />
      <div className="plan-pair">
        <section>
          <h2>
            <Message id="plan.hosting" />
          </h2>
          <p>
            <Message id="plan.hostTip" />
          </p>
          <Link href="/plan/catering">
            <Message id="plan.costGuest" />
          </Link>
        </section>
        <section>
          <h2>
            <Message id="plan.meeting" />
          </h2>
          <p>
            <Message id="plan.tableTip" />
          </p>
          <Link href="/plan/buffets">
            <Message id="plan.compareTwo" />
          </Link>
        </section>
      </div>
      <PlanPanel
        panel={{
          kind: "checklist",
          title: "plan.task0",
          items: ["plan.task1", "plan.task2", "plan.task3", "plan.task4"],
        }}
      />
    </>
  );
}
function Main({ id, posts }: { id: PageKey; posts: BlogPost[] }) {
  const bf = () =>
    breakfastPlaces(
      posts.find((p) => p.slug === "best-halal-breakfast-singapore"),
    );
  switch (id) {
    case "ramadan-2027":
      return <Ramadan posts={posts} />;
    case "breakfast":
      return <PlanPanel panel={{ kind: "breakfast", places: bf() }} />;
    case "mrt":
    case "malls":
      return (
        <>
          <PlanPanel
            panel={{
              kind: id === "mrt" ? "stations" : "malls",
              areas: destinations(posts, id === "malls"),
            }}
          />
          <p>
            <Message id="plan.stationTip" />{" "}
            <a href="https://www.lta.gov.sg/content/ltagov/en/map/train.html">
              <Message id="plan.mapLink" />
            </a>
            .
          </p>
          {id==="malls"&&<LastOrders/>}
        </>
      );
    case "buffets":
      return (
        <>
          <MealWidget kind="family"/>
          {available(posts,"swensens-unlimited-vivocity-child-buffet-prices") && (
            <Link className="hh-fest-quote" prefetch={false} href="/blog/swensens-unlimited-vivocity-child-buffet-prices">Check the child prices at Swensen’s Unlimited VivoCity</Link>
          )}
          <div className="plan-compare">
            <section>
              <h2>
                <Message id="plan.format0" />
              </h2>
              <b>
                <Message id="plan.format1" />
              </b>
              <p>
                <Message id="plan.format2" />
              </p>
            </section>
            <section>
              <h2>
                <Message id="plan.format3" />
              </h2>
              <b>
                <Message id="plan.format4" />
              </b>
              <p>
                <Message id="plan.format5" />
              </p>
            </section>
            <section>
              <h2>
                <Message id="plan.format6" />
              </h2>
              <b>
                <Message id="plan.format7" />
              </b>
              <p>
                <Message id="plan.format8" />
              </p>
            </section>{" "}
          </div>
          <PlanPanel panel={{ kind: "buffets" }} />
        </>
      );
    case "catering":
      return (
        <>
          <PlanPanel panel={{ kind: "catering" }} />
          <h2>
            <Message id="plan.whenMinimum" />
          </h2>
          <p>
            <Message id="plan.portionsTip" />
          </p>
        </>
      );
    case "outlet-checks":
      return (
        <>
          <p className="plan-notice">
            <Message id="plan.pastTip" />{" "}
            <a href="https://halal.muis.gov.sg/halal/establishments">
              <Message id="plan.dir" />
            </a>
            . <Message id="plan.openChecks" />
          </p>
          <PlanPanel panel={{ kind: "log", guides: activeChecks(posts) }} />
        </>
      );
    case "food-trails":
    case "weekends":
      return (
        <>
          {id==="food-trails"&&<MealWidget kind="bowls"/>}
          <PlanPanel
            panel={{
              kind: "trails",
              weekend: id === "weekends",
              routes: itineraries(posts, id === "weekends"),
            }}
          />
          <p>
            <Message id="plan.routeTip" />{" "}
            <a href="https://halal.muis.gov.sg/halal/establishments">
              <Message id="plan.branch" />
            </a>{" "}
            <Message id="plan.go" />
          </p>
        </>
      );
    case "my-list":
      return (
        <>
          <p>
            <Message id="plan.storage" />
          </p>
          <PlanPanel
            panel={{
              kind: "saved",
              places: [
                ...posts.map(articleChoice),
                ...allChoices(posts),
                ...bf(),
                ...activeChecks(posts).flatMap((g) => g.places),
              ],
              }}
          />
        </>
      );
  }
}
export default async function Page({ params }: Props) {
  const { slug } = await params;
  if (!isPage(slug)) notFound();
  const [title, , source] = pages[slug],
    posts = (await allBlogPosts()).filter((p) => !p.noindex),
    post = posts.find((p) => p.slug === source);
  const photo =
    slug === "ramadan-2027"
      ? seasonCards(posts,"ramadan")[0]?.post ?? posts.find((p) => p.slug === "ramadan-singapore-2026-guide")
      : post;
  const image = photo?.image,
    credit = photo?.imageCredit;
  const showPhoto =
    !!image &&
    !["my-list", "outlet-checks", "buffets", "catering"].includes(slug);
  return (
    <div className={"hh-page hh-wrap plan-root plan-" + slug}>
      <JsonLd
        data={[
          plannerLd(slug, posts),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Plan a meal", path: "/plan" },
            { name: title, path: href(slug) },
          ]),
        ]}
      />
      <nav className="plan-crumb">
        <Link href="/plan">
          <Message id="plan.plan" />
        </Link>
        {slug !== "my-list" && (
          <Link prefetch={false} href="/plan/my-list">
            <Message id="plan.my" />
          </Link>
        )}
      </nav>
      <div className={"plan-hero" + (showPhoto ? "" : " text-only")}>
        <div>
          <h1>
            <Message id={`plan.title.${slug}`} />
          </h1>
          <p>
            <Message id={`plan.intro.${slug}`} />
          </p>
        </div>
        {showPhoto && image && (
          <figure>
            <div>
              <CoverImage
                lead
                src={image}
                alt={photo?.imageAlt || title}
                sizes="(max-width:720px) 100vw,540px"
              />
            </div>
            {credit && (
              <figcaption>
                <ImageCredit text={credit} />
              </figcaption>
            )}
          </figure>
        )}
      </div>
      <div className="plan-reading">
        <Main id={slug} posts={posts} />
        {["mrt","malls","outlet-checks"].includes(slug)&&<RegionLinks/>}
        {post && slug !== "my-list" && (
          <p className="plan-source">
            <Message id="mag.readGuide" />{" "}
            <Link prefetch={false} href={"/blog/" + post.slug}>
              {post.title}
            </Link>
          </p>
        )}
        <h2>
          <Message id="plan.browse" />
        </h2>
        <Links items={more[slug]} />
      </div>
    </div>
  );
}
