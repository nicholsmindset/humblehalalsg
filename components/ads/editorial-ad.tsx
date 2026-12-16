"use client";

import { useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Message } from "../blog/message";
import { AD_SUPPORTED_TOOLS, EDITORIAL_AD_UNITS } from "@/lib/editorial-ads";
import { AdsenseUnit, adsenseEnabled, useAdvertisingConsent } from "./adsense";

// Reserve the space in static HTML without starting an ad request.
// Once hydrated the consent state decides whether to keep it.
const subscribe = () => () => {};
const client = () => true;
const server = () => false;

function Placement({ kind, placement }: { kind: "article" | "display" | "multiplex"; placement: string }) {
  const consent = useAdvertisingConsent();
  const [unfilled, setUnfilled] = useState(false);
  const hydrated = useSyncExternalStore(subscribe, client, server);
  if (!adsenseEnabled || (hydrated && !consent) || unfilled) return null;
  return (
    <aside
      className={`editorial-ad editorial-ad-${kind}`}
      aria-label="Advertisements"
      data-ad-placement={placement}
    >
      <span className="ad-label">
        <Message id="mag.ads" />
      </span>
      <div className="editorial-ad-space">
        {consent && (
          <AdsenseUnit
            slot={EDITORIAL_AD_UNITS[kind]}
            format={kind === "article" ? "in_article" : kind === "multiplex" ? "multiplex" : "rectangle"}
            onUnfilled={() => setUnfilled(true)}
          />
        )}
      </div>
    </aside>
  );
}

export function EditorialAd({
  kind = "display",
  placement,
}: {
  kind?: "article" | "display" | "multiplex";
  placement: string;
}) {
  const pathname = usePathname();
  // A new page gets a new ins element. Never reuse a previously filled ad DOM.
  return <Placement key={`${pathname}:${placement}`} kind={kind} placement={placement} />;
}

export function ToolAd() {
  const pathname = usePathname();
  if (!AD_SUPPORTED_TOOLS.has(pathname)) return null;
  return (
    <div className="hh-wrap">
      <EditorialAd placement="tool-after-content" />
    </div>
  );
}
