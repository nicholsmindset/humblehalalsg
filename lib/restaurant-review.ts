import type { BlogPost } from "./blog";

// Editorial review is required before adding a report. Never commit a raw receipt.
export type Visit = {
  reviewer: string;
  outlet: string;
  date: string;
  paidBy: string;
  dishes: { name: string; cents: number; note: string }[];
  photo: { path: string; alt: string; credit: string };
  receipt: { redactedPath: string; clearedForPublication: boolean };
};
const visits: Partial<Record<string, Visit>> = {};
const photoPath = /^\/blog\/[\w/-]+\.(?:webp|jpe?g|png)$/i;
export function visitFor(
  post: Pick<
    BlogPost,
    "slug" | "author" | "datePublished" | "dateModified" | "category"
  >,
  visit = visits[post.slug],
) {
  if (
    !visit ||
    post.category !== "restaurants-cafes" ||
    visit.reviewer !== post.author ||
    !visit.reviewer.trim() ||
    /\bteam\b/i.test(visit.reviewer)
  )
    return;
  return validVisit(post, visit) ? visit : undefined;
}
function validVisit(
  post: Pick<BlogPost, "datePublished" | "dateModified">,
  visit: Visit,
) {
  const date = new Date(visit.date);
  if (
    !Number.isFinite(date.valueOf()) ||
    date.toISOString().split("T")[0] !== visit.date ||
    visit.date > (post.dateModified || post.datePublished)
  )
    return;
  if (
    !visit.outlet.trim() ||
    !visit.paidBy.trim() ||
    !visit.receipt.clearedForPublication ||
    !photoPath.test(visit.receipt.redactedPath) ||
    !photoPath.test(visit.photo.path) ||
    !visit.photo.credit.trim() ||
    !visit.photo.alt.trim()
  )
    return;
  if (
    !visit.dishes.length ||
    visit.dishes.some(
      (d) =>
        !d.name.trim() ||
        !d.note.trim() ||
        !Number.isSafeInteger(d.cents) ||
        d.cents <= 0,
    )
  )
    return;
  return true;
}

// An area story keeps its desk byline and floor guide. Each field note is
// separately attributed and scoped to a single premises. Never add raw files.
export type FieldVisit = Visit & {
  ref: string;
  location: string;
  evidence: {
    provenance: "in-person";
    approvedBy: string;
    redactionChecked: boolean;
    photoRightsCleared: boolean;
    reviewerConsent: boolean;
  };
  // Dishes store line totals. Enter the actual charges printed on the bill.
  bill: { service: number; tax: number; discount: number; total: number };
  observation: string;
};
export const fieldVisits: Partial<Record<string, FieldVisit>> = {};

export function checkedFieldVisit(
  post: Pick<BlogPost, "slug" | "category" | "dateModified" | "datePublished">,
  places: readonly import("./plan").Place[],
  v = fieldVisits[post.slug],
  today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Singapore",
  }).format(new Date()),
) {
  if (!v || post.category !== "areas-malls" || v.date > today) return;
  const outlet = places.find((p) => p.slug === post.slug && p.ref === v.ref);
  if (!outlet || outlet.name !== v.outlet || outlet.location !== v.location)
    return;
  const evidence = v.evidence;
  if (
    !v.observation.trim() ||
    !v.reviewer.trim() ||
    /\bteam\b/i.test(v.reviewer) ||
    evidence?.provenance !== "in-person" ||
    !evidence.approvedBy.trim() ||
    !evidence.photoRightsCleared ||
    !evidence.reviewerConsent ||
    !evidence.redactionChecked ||
    /^(?:guest|staff|admin|anonymous|editor|writer|unknown|test|humble halal)$/i.test(
      v.reviewer.trim(),
    ) ||
    /chatgpt|\bai\b|synthetic|illustrat|generated/i.test(
      v.photo.credit + " " + v.photo.path + " " + v.receipt.redactedPath,
    ) ||
    !v.photo.path.startsWith("/blog/visits/") ||
    !v.receipt.redactedPath.startsWith("/blog/visits/") ||
    v.photo.path === v.receipt.redactedPath
  )
    return;
  // The author of this contribution is the named reporter, not the team
  // responsible for the surrounding guide. Reuse the same date and media checks.
  if (!validVisit(post, v)) return;
  const { service, tax, discount, total } = v.bill;
  if (
    ![service, tax, discount, total].every(
      (c) => Number.isSafeInteger(c) && c >= 0,
    )
  )
    return;
  const subtotal = v.dishes.reduce((sum, d) => sum + d.cents, 0);
  if (
    !Number.isSafeInteger(subtotal) ||
    subtotal + service + tax - discount !== total
  )
    return;
  return v;
}
