import type { Place } from "./plan";

export const resolveGuide = (slug: string) =>
  slug.startsWith("/plan/") ? slug : "/blog/" + slug;
export function placePath(p: Place) {
  const url = resolveGuide(p.slug);
  const target = url.split("#")[0];
  // The breakfast story has paragraph anchors. Its full branch rows live in the planner.
  if (p.section) return target + "#section-" + p.section;
  return p.ref ? target + "#branch-" + p.ref : url;
}

export const shareUrl = (p: Place) =>
  "https://www.humblehalal.com" + placePath(p);

export function requestedBranch(hash: string) {
  // The private static viewer uses #/route#branch-REF. Production uses #branch-REF.
  return /^#(?:\/[^#]*#)?(branch-[A-Z0-9]{5,36})$/.exec(hash)?.[1];
}

export function meetingMessage(
  place: Place,
  ms: boolean,
  backup?: Place,
  arrival = "",
) {
  const describe = (p: Place) =>
    [
      p.name + " · " + p.location,
      p.ref && p.checked
        ? (ms ? "Padanan direktori MUIS" : "MUIS directory match") +
          " · " +
          p.checked +
          " · " +
          p.ref
        : "",
      shareUrl(p),
    ]
      .filter(Boolean)
      .join("\n");
  return [
    (ms ? "Jumpa di sini" : "Meet me here") + " — " + describe(place),
    arrival,
    backup && backup.id !== place.id
      ? (ms ? "Pilihan kedua" : "Backup") + " — " + describe(backup)
      : "",
  ]
    .filter(Boolean)
    .join("\n");
}

// The check log covers location guides. Topic and breakfast picks can be outside it.
export function logReturnPath(p: Place, locationGuide: boolean) {
  return locationGuide && p.ref
    ? "/plan/outlet-checks#branch-" + p.ref
    : "/plan/outlet-checks";
}
