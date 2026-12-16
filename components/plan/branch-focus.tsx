"use client";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useApp } from "@/components/app-context";
import { requestedBranch } from "@/lib/branch-links";
import type { Panel } from "@/lib/plan";

function contains(p: Panel, id: string) {
  const match = (place: { ref?: string }) => "branch-" + place.ref === id;
  switch (p.kind) {
    case "floors":
      return p.guide.places.some(match);
    case "topic":
      return p.places.some(match);
    case "breakfast":
      return !p.article && p.places.some(match);
    case "log":
      return p.guides.some((g) => g.places.some(match));
    default:
      return false;
  }
}

// The target can be absent from the DOM when a visitor changes the floor
// or searches, then follows a new hash within the same client route.
export function BranchSurface({
  panel,
  children,
}: {
  panel: Panel;
  children: ReactNode;
}) {
  const { lang, t } = useApp();
  const host = useRef<HTMLDivElement>(null);
  const missing = useRef<HTMLDivElement>(null);
  const [revision, reset] = useState(0);
  useEffect(() => {
    const container = host.current,
      warning = missing.current;
    if (!container || !warning) return;
    const doc = container.ownerDocument;
    let frame = 0;
    function jump() {
      cancelAnimationFrame(frame);
      const id = requestedBranch(window.location.hash);
      if (!container || !warning) return;
      warning.hidden = true;
      container
        .querySelectorAll("[data-meeting]")
        .forEach((r) => r.removeAttribute("data-meeting"));
      if (!id) return;
      const current = contains(panel, id);
      if (current && !doc.getElementById(id)) reset((r) => r + 1);
      frame = requestAnimationFrame(() => {
        const row = doc.getElementById(id);
        if (current && row && container.contains(row)) {
          row.setAttribute("data-meeting", "");
          row.focus({ preventScroll: true });
          row.scrollIntoView({ block: "start" });
        } else if (
          !row &&
          doc.querySelector("[data-branch-host]") === container &&
          !current
        ) {
          warning.hidden = false;
          warning.focus({ preventScroll: true });
          warning.scrollIntoView({ block: "start" });
        }
      });
    }
    jump();
    window.addEventListener("hashchange", jump);
    window.addEventListener("popstate", jump);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", jump);
      window.removeEventListener("popstate", jump);
    };
  }, [panel, revision]);
  return (
    <div
      ref={host}
      data-branch-host=""
      className={"hh-panel panel-" + panel.kind}
    >
      <div className="branch-warning" ref={missing} hidden tabIndex={-1}>
        {lang === "ms"
          ? "Cawangan ini tidak ditemui dalam panduan terkini. Semak semula sebelum membuat rancangan."
          : "This branch link no longer matches the guide. Check the outlet again before arranging a meeting."}{" "}
        <Link prefetch={false} href="/plan/outlet-checks">{t("plan.checked")}</Link>
      </div>
      <Reset key={revision}>{children}</Reset>
    </div>
  );
}
function Reset({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
