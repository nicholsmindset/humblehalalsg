import type { Place } from "./plan";
// One save per physical outlet, including saves from the July guide.
const aliases: Record<string, string> = {
  // Keep existing Waterway Point saves after the reference correction.
  "branch|EERN21060012413": "branch|EERN21050012413",
  "bedok-mall-halal-food|B2|Old Chang Kee|#B2-K4": "branch|EEBN20090011408",
  "bedok-mall-halal-food|B2|CRAVE|#B2-22": "branch|EEHN21050012344",
  "bedok-mall-halal-food|B2|Sanook Kitchen|#B2-44": "branch|EERN21040012310",
  "bedok-mall-halal-food|B1|Encik Tan|#B1-41/42": "branch|EERN22010013414",
  "bedok-mall-halal-food|L1|Swensen’s|#01-77": "branch|EERN21060012439",
  "downtown-east-halal-food|E!Avenue|Springleaf Prata Place|#01-340":
    "branch|EERT20240000049",
  "downtown-east-halal-food|E!Avenue|ANDES by ASTONS|#02-325":
    "branch|EERN21070012650",
  "downtown-east-halal-food|E!Hub|Swensen’s|#02-121/122":
    "branch|EERN21050012414",
  "geylang-serai-market-halal-food|L2|TAKDeNAMA|#02-110":
    "branch|EEHK20220000456",
  "geylang-serai-market-halal-food|L2|The Original Vadai|#02-166":
    "branch|EEHK20220000859",
  "geylang-serai-market-halal-food|L1|Evertop|#01-210":
    "branch|EEHK25100000040",
  "geylang-serai-market-halal-food|L1|Fishball Noodle (S1)|#01-210":
    "branch|EEHK20230000279",
  "halal-food-jewel-changi-airport|B2|A&W|#B2-209": "branch|EERN21110013210",
  "halal-food-jewel-changi-airport|L1|Poulet Bijou|#01-227":
    "branch|EERT20220000431",
  "halal-food-jewel-changi-airport|L3|Tambuah Mas|#03-225/226":
    "branch|EERT20250000509",
  "jurong-point-halal-food|JP1|Crave|#B1-03": "branch|EEBN21050012334",
  "jurong-point-halal-food|JP1|Polar Puffs & Cakes|#B1-11":
    "branch|EEBN20040011251",
  "jurong-point-halal-food|JP1|Nando’s|#02-32/33": "branch|EERN21110013071",
  "jurong-point-halal-food|JP2|Swensen’s|#B1-64": "branch|EERN21050012407",
  "jurong-point-halal-food|JP2|Sanook Kitchen|#B1-65/66/67":
    "branch|EERN21040012315",
  "halal-food-paya-lebar|PLQ Mall|Sukiya|#B1-15/16": "branch|EERT25100000140",
  "halal-food-paya-lebar|PLQ Mall|Sanook Kitchen|#03-28/29":
    "branch|EERT20220001029",
  "halal-food-paya-lebar|Paya Lebar Square|Fitra Chicken Rice|#B1-51":
    "branch|EEHK26110000124",
  "halal-food-paya-lebar|Paya Lebar Square|Halim’s Fish Soup|#B1-51":
    "branch|EEHK26060000044",
  "halal-food-paya-lebar|Paya Lebar Square|Crave|#B1-45":
    "branch|EERN21050012398",
  "halal-food-paya-lebar|SingPost Centre|Thunder Tea Rice|#B1-162/163":
    "branch|EERT20240001003",
  "halal-food-paya-lebar|SingPost Centre|Swensen’s|#02-136/137":
    "branch|EERN21060012434",
  "best-halal-breakfast-singapore|All Things Delicious":
    "branch|EERX21070012654",
  "best-halal-breakfast-singapore|Good Bites": "branch|EERN21060012501",
  "best-halal-breakfast-singapore|The Tree Café": "branch|EERT26050000057",
};
export function savedPlaces(raw: unknown): string[] {
  if (!Array.isArray(raw)) return [];
  return Array.from(
    new Set(
      raw
        .filter((id): id is string => typeof id === "string")
        .map((id) => (Object.hasOwn(aliases, id) ? aliases[id] : id)),
    ),
  );
}

// Store opaque revision IDs only. Full place records always come from the current build.
// Overlapping breakfast and area listings describe different meals at the same unit.

function digest(value: string) {
  let hash = 2166136261;
  for (const c of value) hash = Math.imul(hash ^ c.charCodeAt(0), 16777619);
  return (hash >>> 0).toString(36);
}

export function revision(p: Place) {
  if (!p.ref) return "";
  const unit = p.location.match(/#[A-Z0-9/\-]+/i)?.[0] || p.location;
  const branch = digest([p.ref, unit, p.checked].join("|"));
  const surface = digest(p.slug);
  const facts = digest(
    [p.name, p.location, p.hours, p.source, p.station, p.detail].join("|"),
  );
  return [branch, surface, facts].join(".");
}
export function hasChanged(p: Place, stamp?: string) {
  if (!stamp || !p.ref) return false;
  const [branch, surface, facts] = revision(p).split(".");
  const [old, origin, snapshot] = stamp.split(".");
  return branch !== old || (surface === origin && facts !== snapshot);
}

export function readSelection(raw: string): Map<string, string> {
  const result = new Map<string, string>();
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed))
      for (const value of parsed) {
        if (typeof value !== "string") continue;
        const [key, stamp = ""] = value.split("~");
        const [id] = savedPlaces([key]);
        if (id) result.set(id, stamp);
      }
  } catch {
    /* A damaged local list is safe to replace on the next save. */
  }
  return result;
}
export function encodeSelection(items: Map<string, string>) {
  return JSON.stringify(
    [...items].map(([id, stamp]) => (stamp ? id + "~" + stamp : id)),
  );
}
