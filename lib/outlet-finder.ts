import existing from "./verified-branches.json";
import additional from "./guide-branches.json";

export type OutletCheck = (typeof existing)[number] & {
  lookup?: string;
  route?: string;
  registeredUnit?: string;
};

// A reference identifies a particular service at one premises, never a chain.
export const outletChecks: OutletCheck[] = [...existing, ...additional].sort((a, b) =>
  a.name.localeCompare(b.name, "en-SG") || a.address.localeCompare(b.address, "en-SG"),
);
const byReference = new Map(outletChecks.map(item => [item.ref, item]));
if (byReference.size !== outletChecks.length) throw new Error("Duplicate outlet evidence");

export function checkFor(ref?: string) {
  return ref ? byReference.get(ref) : undefined;
}

export function outletTerms(ref?: string) {
  const row = checkFor(ref);
  return row ? [row.address, row.business, row.scope, row.registeredUnit].join(" ") : "";
}

function compact(text: string) {
  return text.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]/g, "");
}

export function searchTerms(query: string) {
  // #02-121/2 has six digits too. Only bare postal codes need exact comparison.
  return query.split(/\s+/).map(raw =>
    /^\d{6}$/.test(raw) ? "postal:" + raw : compact(raw)
  ).filter(Boolean);
}

const indexed = outletChecks.map(item => ({
  item,
  fields: [item.name, item.business, item.address, item.scope, item.ref, item.registeredUnit ?? ""].map(compact),
}));

export function findOutlets(terms: string[]) {
  if (!terms.length) return [];
  return indexed.filter(({ item, fields }) => terms.every(term =>
    term.startsWith("postal:")
      ? term.slice(7) === item.postcode
      : fields.some(field => field.includes(term))
  )).map(({ item }) => item);
}

export function matchesBrand(name: string, terms: string[]) {
  return terms.length > 0 && terms.every(term => compact(name).includes(term));
}
