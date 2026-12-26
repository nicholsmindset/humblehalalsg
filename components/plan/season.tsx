import Link from "next/link";
import type { BlogPost } from "@/lib/blog";
import { cnyPath, ramadanPath, seasonCards } from "@/lib/season";
import { CoverImage } from "@/components/blog/cover-image";
import "./season.css";

type Props = {posts: BlogPost[], season: "cny" | "ramadan"};

export function ReadingList({ posts, season }: Props) {
  const cards = seasonCards(posts, season);
  if (!cards.length) return null;
  return <section className="hh-season">
    <h2>{season === "cny" ? "Before the first visit" : "Ramadan meal planning"}</h2>
    <ul>{cards.map(({post, path, label}) => (
      <li key={path}><Link href={path} prefetch={false}>
        <span className="hh-season-photo"><CoverImage src={post.image} alt="" sizes="98px" /></span>
        <span><small>{post.readMins} min read</small><strong>{label}</strong></span>
        <span aria-hidden="true">→</span>
      </Link></li>
    ))}</ul>
    <p className="hh-season-credit">Illustrations show examples, not specific outlets or products.</p>
  </section>;
}

export function Overlap({posts,season}: Props) {
  const toCny = season === "ramadan";
  if (toCny && !seasonCards(posts,"cny").length) return null;
  return <aside className="hh-overlap">
    <strong>Monday, 8 February</strong>
    <p>Singapore’s Chinese New Year public holiday coincides with the expected first fast. For a mixed gathering, ask who is fasting before picking a lunch slot. An evening invitation can include everyone.</p>
    <Link prefetch={false} href={toCny ? cnyPath : ramadanPath}>
      {toCny ? "Plan a reunion dinner and compare pen cai" : "Check the Ramadan calendar and plan iftar"} →
    </Link>
  </aside>;
}
