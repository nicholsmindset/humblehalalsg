import { guideDestinations } from "./guide-destinations";
import { CATEGORY_URL_MIGRATIONS } from "./category-presentation";
import { indexableIngredients, ingredientSlug, ingredientAltSlugs } from "./tools/ingredients";

/* Humble Halal — routing-layer redirect + rewrite map (flat-URL migration).
   Consumed by next.config.ts redirects()/rewrites() — the ONLY safe place for
   redirects in this app: page-level redirect()/notFound() stream soft 200s.
   Order matters: specific legacy fixes first, then alias variants, then the
   pattern rules that migrate the whole /halal/* place + cuisine sets.
   Keep this file pure data + tiny builders (it is imported at build time). */

interface RedirectBase {
  source: string;
  destination: string;
}
type Redirect = RedirectBase & (
  | { permanent: boolean; statusCode?: never }
  | { statusCode: 301 | 302 | 303 | 307 | 308; permanent?: never }
);

/* Legacy /halal slugs that shipped truncated or renamed. Destinations point
   DIRECTLY at the final flat URL — never chain a 301 through another 301. */
const LEGACY_HALAL_REDIRECTS: Redirect[] = [
  { source: "/halal/halal-food-in-marine", destination: "/halal-food/marine-parade", permanent: true },
  { source: "/halal/halal-cafes-in-marine", destination: "/halal-food/marine-parade", permanent: true },
  { source: "/halal/halal-food-in-sultan", destination: "/halal-food/kampong-glam", permanent: true },
  { source: "/halal/halal-restaurants-in-sultan", destination: "/halal-food/kampong-glam", permanent: true },
  { source: "/halal/halal-food-in-botanic", destination: "/halal-food/botanic-gardens", permanent: true },
  { source: "/halal/halal-restaurants-in-botanic", destination: "/halal-food/botanic-gardens", permanent: true },
];

/* Blueprint keyword-slug variants → our canonical location ids. These are
   ENTRY aliases (exact-match keyword URLs from the SEO master plan) — the
   canonical page keeps the existing id, which holds the indexed equity. */
const LOCATION_ALIASES: Array<[from: string, to: string]> = [
  ["northpoint", "northpoint-city"],
  ["jewel-changi", "jewel-changi-airport"],
  ["nex-serangoon", "nex"],
  ["our-tampines-hub", "tampines-hub"],
  ["paya-lebar-plq", "paya-lebar-quarter"],
  ["arab-street-kampong-glam", "arab-street"],
  ["suntec", "suntec-city"],
  ["geylang-serai", "geylang"],
];

/* Blueprint cuisine-slug variants → our canonical top-level cuisine pages. */
const CUISINE_ALIASES: Array<[from: string, to: string]> = [
  ["halal-korean-food-singapore", "halal-korean-singapore"],
  ["halal-japanese-sushi-singapore", "halal-sushi-singapore"],
  ["halal-hotpot-steamboat-singapore", "halal-steamboat-singapore"],
  ["halal-hotpot-singapore", "halal-steamboat-singapore"],
  ["halal-western-food-singapore", "halal-western-singapore"],
  ["halal-thai-food-singapore", "halal-thai-singapore"],
  ["halal-cafe-singapore", "halal-cafes-singapore"],
  ["halal-restaurant-singapore", "halal-restaurants-singapore"],
  ["halal-brunch-singapore", "halal-breakfast-singapore"],
  ["halal-cake-singapore", "halal-cakes-singapore"],
];

/* Ingredient checker — 301 alternative slugs (bare E-number, aliases) to the
   canonical detail-page slug. Build-time only + real 301s via next.config.ts —
   never a page-level redirect() (that streams a soft 200). Guards: an alt slug
   is dropped if it equals ANY canonical slug (never shadow a real page), and
   duplicate sources are de-duplicated (first wins). */
export function ingredientRedirects(): Redirect[] {
  const base = "/tools/ingredient-checker";
  const canonical = new Set(indexableIngredients().map((a) => ingredientSlug(a)));
  const seen = new Set<string>();
  const out: Redirect[] = [];
  for (const a of indexableIngredients()) {
    const dest = ingredientSlug(a);
    for (const alt of ingredientAltSlugs(a)) {
      if (canonical.has(alt) || seen.has(alt)) continue;
      seen.add(alt);
      out.push({ source: `${base}/${alt}`, destination: `${base}/${dest}`, permanent: true });
    }
  }
  return out;
}

export function seoRedirects(): Redirect[] {
  return [
    { source: "/subscribe", destination: "/guides", permanent: true },
    ...Array.from(guideDestinations).flatMap(([slug, destination]) =>
      [`/${slug}`, `/halal/${slug}`].map(source => ({ source, destination, statusCode: 301 as const })),
    ),
    { source: "/halal/halal-brunch-singapore", destination: "/blog/best-halal-breakfast-singapore", statusCode: 301 },
    { source: "/blog/halal-christmas-food-singapore", destination: "/blog/halal-holiday-season-food-singapore", permanent: true },
    { source: "/blog/halal-food-near-me-singapore", destination: "/blog/category/areas-malls", permanent: true },
    ...LEGACY_HALAL_REDIRECTS,
    ...ingredientRedirects(),
    // Retire time-sensitive and unverified PDF assets without breaking links
    // already shared in old emails or indexed elsewhere.
    { source: "/guides/ultimate-halal-food-guide-mrt.pdf", destination: "/guides/halal-weekend-planner-singapore.pdf", statusCode: 301 as const },
    { source: "/guides/halal-brand-cheat-sheet.pdf", destination: "/guides/halal-weekend-planner-singapore.pdf", statusCode: 301 as const },
    { source: "/guides/ramadan-2026-planner.pdf", destination: "/guides/halal-weekend-planner-singapore.pdf", statusCode: 301 as const },
    // The old ranking page depended on the retired directory. Point its blog
    // alias to the current editorial topic rather than a gone listing page.
    {
      source: "/blog/best-halal-restaurants-singapore-2026",
      destination: "/blog/category/restaurants-cafes",
      statusCode: 301 as const,
    },
    // Non-food categories no longer use "halal" as a blanket business label.
    // Both previously canonical and legacy-nested URLs go straight to the new
    // wording so there are no redirect chains.
    ...CATEGORY_URL_MIGRATIONS.flatMap(({ oldSlug, newSlug }) => [
      { source: `/${oldSlug}`, destination: `/${newSlug}`, statusCode: 301 as const },
      { source: `/halal/${oldSlug}`, destination: `/${newSlug}`, statusCode: 301 as const },
      { source: `/halal/${newSlug}`, destination: `/${newSlug}`, statusCode: 301 as const },
    ]),
    ...CATEGORY_URL_MIGRATIONS.map(({ oldAreaBase, newAreaBase }) => ({
      source: `/halal/${oldAreaBase}-in-:loc`,
      destination: `/halal/${newAreaBase}-in-:loc`,
      statusCode: 301 as const,
    })),
    // Blueprint money-page keyword URL → the existing claim/submit funnel.
    { source: "/add-your-business", destination: "/add-listing", permanent: true },
    ...LOCATION_ALIASES.map(([from, to]) => ({
      source: `/halal-food/${from}`,
      destination: `/halal-food/${to}`,
      permanent: true,
    })),
    ...CUISINE_ALIASES.map(([from, to]) => ({
      source: `/${from}`,
      destination: guideDestinations.get(to) ?? `/${to}`,
      permanent: true,
    })),
    // ---- Pattern rules: migrate the whole legacy /halal/* URL space ----
    // Area + venue location pages → /halal-food/[location]
    { source: "/halal/halal-food-in-:loc", destination: "/halal-food/:loc", permanent: true },
    { source: "/halal/halal-food-at-:loc", destination: "/halal-food/:loc", permanent: true },
    // Cuisine + Singapore-wide category pages → top level
    { source: "/halal/:slug(halal-[a-z0-9\\-]+-singapore)", destination: "/:slug", permanent: true },
  ];
}

/* One rewrite serves EVERY top-level cuisine/category URL from the existing
   /halal/[slug] prerender (pure prefix strip; slugs are literally
   `halal-{id}-singapore`). afterFiles ⇒ any real folder (e.g. the
   /halal-food-singapore pillar) wins over this rule automatically, and a
   rewrite never re-enters the redirects phase, so the companion 301 above
   cannot loop. */
export function seoRewrites() {
  return {
    afterFiles: [
      { source: "/:slug(halal-[a-z0-9\\-]+-singapore)", destination: "/halal/:slug" },
      ...CATEGORY_URL_MIGRATIONS.map(({ newSlug }) => ({
        source: `/${newSlug}`,
        destination: `/halal/${newSlug}`,
      })),
    ],
  };
}
