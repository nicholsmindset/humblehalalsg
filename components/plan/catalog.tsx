import Link from "next/link";
import { href, type PageKey } from "@/lib/plan";
import { Message } from "../blog/message";
export function Links({ items }: { items: PageKey[] }) {
  return (
    <nav className="plan-links" aria-label="Meal planning">
      {items.map((id) => (
        <Link key={id} href={href(id)} prefetch={false}>
          <Message id={`plan.title.${id}`} />
        </Link>
      ))}
    </nav>
  );
}
export function TopicLinks({ category }: { category: string }) {
  const groups: Record<string, PageKey[]> = {
    "areas-malls": ["mrt", "malls", "food-trails"],
    "halal-basics": ["outlet-checks"],
    "halal-questions": ["outlet-checks"],
    cuisines: ["food-trails", "malls"],
    "seasonal-events": ["ramadan-2027", "catering"],
    "prayers-deen": ["ramadan-2027"],
    "restaurants-cafes": ["breakfast", "buffets"],
    "community-business": ["catering"],
    "muslim-services": ["weekends"],
  };
  return (
    <div className="topic-plans">
      <Link href="/plan">
        <Message id="plan.plan" />
      </Link>
      <Links items={groups[category] || ["mrt", "breakfast", "catering"]} />
    </div>
  );
}
