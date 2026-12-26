/* Humble Halal — JSON-LD structured data (server component + builders). */
import { SITE } from "@/lib/seo";
import type { EventItem, Listing } from "@/lib/types";
import type { Hotel } from "@/lib/halal-hotels";
import { scoreListing } from "@/lib/halal-score";

/** schema.org requires absolute image URLs. Local feature images are stored as
 *  site-relative paths (e.g. /blog/x.webp) — absolutize them; leave full URLs
 *  (Unsplash, LiteAPI) untouched. */
function absUrl(src: string): string {
  return src.startsWith("/") ? `${SITE.url}${src}` : src;
}

/** Serialize JSON-LD for safe inlining in a <script> element. Some fields flow
 *  from user/owner-editable input (a business owner's `description` → blurb →
 *  listingJsonLd, AI-drafted verdict/enrichment text, event blurbs), so a raw
 *  JSON.stringify is a stored-XSS vector: a `</script><img onerror=…>` payload
 *  breaks out of the script element (prod CSP has no script-src to catch it).
 *  Escape the HTML-significant characters + JS line/paragraph separators — this
 *  keeps the JSON valid while making break-out impossible, site-wide. */
export function serializeJsonLd(data: object | object[]): string {
  // Escape < > & and the JS line/paragraph separators (U+2028/U+2029) to their
  // \\uXXXX forms so no user/owner-supplied field can break out of the <script>.
  // Char-code based (no raw separator chars in this source).
  return JSON.stringify(data).replace(
    /[\u003c\u003e\u0026\u2028\u2029]/g,
    (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0"),
  );
}

export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

// Reuse identifiers across the site, archive and individual stories.
export const publicationIds = {
  organization: SITE.url + "/#organization",
  site: SITE.url + "/#website",
  blog: SITE.url + "/blog#blog",
};

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": publicationIds.organization,
    name: SITE.name,
    legalName: SITE.org.legalName,
    url: SITE.url,
    description: SITE.description,
    logo: { "@type": "ImageObject", url: `${SITE.url}/icon.svg` },
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.org.streetAddress,
      addressLocality: SITE.org.addressLocality,
      postalCode: SITE.org.postalCode,
      addressCountry: SITE.org.addressCountry,
    },
    areaServed: { "@type": "Country", name: "Singapore" },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": publicationIds.site,
    publisher: { "@id": publicationIds.organization },
    inLanguage: "en-SG",
    name: SITE.name,
    url: SITE.url,
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: `${SITE.url}${it.path === "/" ? "" : it.path}`,
    })),
  };
}

const CAT_SCHEMA: Record<string, string> = {
  restaurants: "Restaurant",
  cafes: "CafeOrCoffeeShop",
  groceries: "GroceryStore",
  beauty: "BeautySalon",
  health: "MedicalBusiness",
  fashion: "ClothingStore",
  services: "HomeAndConstructionBusiness",
  automotive: "AutoRepair",
  weddings: "LocalBusiness",
  education: "EducationalOrganization",
  professional: "ProfessionalService",
  travel: "TravelAgency",
  "muslim-owned": "Store",
};

export function listingJsonLd(l: Listing) {
  const type = CAT_SCHEMA[l.catId] || "LocalBusiness";
  // Halal Confidence (HalalRank) — a distinct trust signal (0–100) derived from
  // certification provenance, recency and community confirmations. Emitted as a
  // PropertyValue (additionalProperty) so it never collides with the review-based
  // aggregateRating below, which Google requires to reflect actual reviews.
  const halal = scoreListing(l);
  return {
    "@context": "https://schema.org",
    "@type": type,
    name: l.name,
    description: l.blurb,
    image: l.image ? absUrl(l.image) : undefined,
    url: `${SITE.url}/business/${l.slug}`,
    telephone: l.phone || undefined,
    priceRange: l.price,
    address: {
      "@type": "PostalAddress",
      streetAddress: l.address,
      addressLocality: l.area,
      postalCode: l.postal || undefined,
      addressRegion: "Singapore",
      addressCountry: "SG",
    },
    ...(l.coords
      ? { geo: { "@type": "GeoCoordinates", latitude: l.coords.lat, longitude: l.coords.lng } }
      : {}),
    areaServed: { "@type": "City", name: "Singapore" },
    currenciesAccepted: "SGD",
    additionalProperty: {
      "@type": "PropertyValue",
      name: "Halal Confidence",
      value: halal.score,
      maxValue: 100,
      minValue: 0,
      description: `${halal.label} — ${halal.blurb}`,
    },
    ...(["restaurants", "cafes"].includes(l.catId)
      ? { servesCuisine: l.cuisine.split("·").map((s) => s.trim()) }
      : {}),
    // Only emit aggregateRating when there are real reviews — Google requires
    // reviewCount ≥ 1, and a 0-review rating would be fabricated (honesty rule).
    ...(l.reviews > 0
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: l.rating,
            reviewCount: l.reviews,
            bestRating: 5,
          },
        }
      : {}),
    ...(l.certified && l.verify?.certNo
      ? {
          hasCredential: {
            "@type": "EducationalOccupationalCredential",
            credentialCategory: `${l.certBody} Halal Certification`,
            identifier: l.verify.certNo,
          },
        }
      : {}),
  };
}

export function eventJsonLd(e: EventItem) {
  // endDate: the event's real last day (ends_at, 0079) — timestamped with the
  // end time when parseable (Google Events rich results want it), date-only
  // for multi-day events, omitted only when we know neither. SGT offset —
  // events are local to Singapore.
  const endTime = e.endTime && /^\d{1,2}:\d{2}$/.test(e.endTime) ? e.endTime : "";
  const endBase = e.endsAt || e.dateISO;
  const endDate = endBase && endTime
    ? `${endBase}T${endTime.padStart(5, "0")}:00+08:00`
    : e.endsAt && e.endsAt !== e.dateISO
      ? e.endsAt
      : undefined;
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: e.title,
    description: e.blurb,
    image: e.img ? absUrl(e.img) : undefined,
    url: `${SITE.url}/events/${e.slug}`,
    startDate: e.dateISO,
    ...(endDate ? { endDate } : {}),
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    eventStatus: "https://schema.org/EventScheduled",
    location: {
      "@type": "Place",
      name: e.venue,
      address: { "@type": "PostalAddress", addressLocality: e.area, addressCountry: "SG" },
      ...(e.venueCoords
        ? { geo: { "@type": "GeoCoordinates", latitude: e.venueCoords.lat, longitude: e.venueCoords.lng } }
        : {}),
    },
    organizer: { "@type": "Organization", name: e.organiser },
    offers: {
      "@type": "Offer",
      price: e.free ? 0 : e.priceFrom,
      priceCurrency: "SGD",
      availability: e.soldOut
        ? "https://schema.org/SoldOut"
        : "https://schema.org/InStock",
      url: `${SITE.url}/events/${e.slug}`,
    },
  };
}

/** ItemList of upcoming events for the /events listing page. */
export function eventListJsonLd(events: EventItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: events.slice(0, 20).map((e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: e.title,
      url: `${SITE.url}/events/${e.slug}`,
    })),
  };
}

export function articleJsonLd(a: {
  headline: string;
  description: string;
  path: string;
  datePublished?: string;
  dateModified?: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.headline,
    description: a.description,
    url: `${SITE.url}${a.path}`,
    mainEntityOfPage: `${SITE.url}${a.path}`,
    ...(a.image ? { image: absUrl(a.image) } : {}),
    ...(a.datePublished ? { datePublished: a.datePublished } : {}),
    ...(a.dateModified || a.datePublished
      ? { dateModified: a.dateModified || a.datePublished }
      : {}),
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    publisher: {
      "@type": "Organization",
      name: SITE.name,
      logo: { "@type": "ImageObject", url: `${SITE.url}/icon.svg` },
    },
  };
}

/** Author node — a Person (named editor, best for E-E-A-T) or Organization. */
export function authorJsonLd(a: {
  name: string;
  type?: "Person" | "Organization";
  role?: string;
  url?: string;
  sameAs?: string[];
}) {
  const type = a.type || "Organization";
  return {
    "@type": type,
    name: a.name,
    url: a.url || SITE.url,
    ...(type === "Person" && a.role ? { jobTitle: a.role } : {}),
    ...(a.sameAs && a.sameAs.length ? { sameAs: a.sameAs } : {}),
    ...(type === "Person"
      ? { worksFor: { "@type": "Organization", name: SITE.name, url: SITE.url } }
      : {}),
  };
}

export function blogPostingJsonLd(p: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  author: string;
  authorEntity?: { name: string; type?: "Person" | "Organization"; role?: string; url?: string; sameAs?: string[] };
  wordCount?: number;
  section?: string;
  image?: string;
  alternateImage?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    isPartOf: { "@id": publicationIds.blog, "@type": "Blog", url: SITE.url + "/blog" },
    headline: p.headline,
    description: p.description,
    url: `${SITE.url}${p.path}`,
    mainEntityOfPage: `${SITE.url}${p.path}`,
    ...(p.image ? { image: [...new Set([p.alternateImage, p.image].filter((v): v is string => !!v).map(absUrl))] } : {}),
    datePublished: p.datePublished,
    dateModified: p.dateModified || p.datePublished,
    author: authorJsonLd(p.authorEntity || { name: p.author, type: "Organization" }),
    publisher: {
      "@type": "Organization",
      "@id": publicationIds.organization,
      name: SITE.name,
      logo: { "@type": "ImageObject", url: `${SITE.url}/icon.svg` },
    },
    ...(p.wordCount ? { wordCount: p.wordCount } : {}),
    ...(p.section ? { articleSection: p.section } : {}),
    inLanguage: "en-SG",
  };
}

/** CollectionPage + nested ItemList for a blog category hub. */
export function blogCollectionJsonLd(
  cat: { slug: string; name: string; description: string },
  posts: { slug: string; title: string }[],
) {
  const url = `${SITE.url}/blog/category/${cat.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: cat.name,
    description: cat.description,
    url,
    isPartOf: { "@type": "Blog", name: "Humble Halal Blog", url: `${SITE.url}/blog` },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: posts.length,
      itemListElement: posts.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: `${SITE.url}/blog/${p.slug}`,
        name: p.title,
      })),
    },
  };
}

export function hotelJsonLd(h: Hotel) {
  return {
    "@context": "https://schema.org",
    "@type": "Hotel",
    name: h.name,
    ...(h.description ? { description: h.description.slice(0, 300) } : {}),
    ...(h.image ? { image: absUrl(h.image) } : {}),
    url: `${SITE.url}/travel/hotel/${h.id}`,
    ...(h.address || h.city
      ? {
          address: {
            "@type": "PostalAddress",
            ...(h.address ? { streetAddress: h.address } : {}),
            ...(h.city ? { addressLocality: h.city } : {}),
            ...(h.country ? { addressCountry: h.country } : {}),
          },
        }
      : {}),
    ...(h.coords ? { geo: { "@type": "GeoCoordinates", latitude: h.coords.lat, longitude: h.coords.lng } } : {}),
    ...(h.stars ? { starRating: { "@type": "Rating", ratingValue: h.stars, bestRating: 5 } } : {}),
    ...(h.guestRating && h.reviewCount
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: h.guestRating,
            reviewCount: h.reviewCount,
            bestRating: 10,
          },
        }
      : {}),
    ...(h.priceFrom ? { priceRange: `${h.priceFrom.currency} ${Math.round(h.priceFrom.amount)}+` } : {}),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({
      "@type": "Question",
      name: it.q,
      acceptedAnswer: { "@type": "Answer", text: it.a },
    })),
  };
}

/** Mosque (schema.org Mosque → PlaceOfWorship) for /mosques/[slug] pages. */
export function mosqueJsonLd(m: {
  name: string;
  path: string;
  address: string;
  postalCode?: string;
  lat: number;
  lng: number;
  image?: string;
  /** Founding year (from the profile's builtYear, e.g. "1826" or "1932") — the
   *  leading 4-digit year is used for schema.org foundingDate. */
  builtYear?: string;
  /** Facilities → amenityFeature (LocationFeatureSpecification). */
  facilities?: string[];
  /** Authoritative references (MUIS directory, Google Maps place, Wikipedia). */
  sameAs?: string[];
}) {
  const foundingYear = m.builtYear?.match(/\b(1[0-9]{3}|20[0-9]{2})\b/)?.[1];
  const sameAs = (m.sameAs ?? []).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "Mosque",
    name: m.name,
    url: `${SITE.url}${m.path}`,
    ...(m.image ? { image: absUrl(m.image) } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: m.address,
      addressLocality: "Singapore",
      ...(m.postalCode ? { postalCode: m.postalCode } : {}),
      addressCountry: "SG",
    },
    geo: { "@type": "GeoCoordinates", latitude: m.lat, longitude: m.lng },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${m.lat},${m.lng}`,
    areaServed: { "@type": "Country", name: "Singapore" },
    ...(foundingYear ? { foundingDate: foundingYear } : {}),
    ...(m.facilities?.length
      ? { amenityFeature: m.facilities.map((f) => ({ "@type": "LocationFeatureSpecification", name: f, value: true })) }
      : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}

/** ItemList of event pages — used by the /events/c/* and /events/in/* hubs. */
export function eventItemListJsonLd(events: EventItem[], name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: events.length,
    itemListElement: events.map((e, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE.url}/events/${e.slug}`,
      name: e.title,
    })),
  };
}

export function itemListJsonLd(listings: Listing[], name: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: listings.length,
    itemListElement: listings.map((l, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `${SITE.url}/business/${l.slug}`,
      name: l.name,
    })),
  };
}
