"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { track } from "@/lib/analytics";
import { ATTR_COOKIE, captureAttribution } from "@/lib/attribution";
import { analyticsConsented, marketingConsented, subscribeSiteConsent } from "@/lib/site-consent";

const denied = () => false;

// Already-injected scripts may survive a preference change. Recheck every send.
function permitted<T extends { url: string }>(event: T) {
  if (!analyticsConsented()) return null;
  return { ...event, url: event.url.split(/[?#]/)[0] };
}

export function AnalyticsPageView() {
  const pathname = usePathname();
  const analytics = useSyncExternalStore(subscribeSiteConsent, analyticsConsented, denied);
  const marketing = useSyncExternalStore(subscribeSiteConsent, marketingConsented, denied);
  useEffect(() => {
    if (marketing) captureAttribution();
    else if (!marketingConsented()) {
      try {
        if (document.cookie.includes(ATTR_COOKIE + "=")) {
          document.cookie = ATTR_COOKIE + "=; Max-Age=0; Path=/; SameSite=Lax";
        }
      } catch { /* optional storage is blocked */ }
    }
  }, [marketing]);
  useEffect(() => {
    if (analytics && pathname) track.pageView(pathname);
    else if (!analyticsConsented()) {
      try { window.sessionStorage.removeItem("hh_sid"); } catch { /* storage blocked */ }
    }
  }, [analytics, pathname]);
  return analytics ? (
    <>
      <Analytics beforeSend={permitted} />
      <SpeedInsights beforeSend={permitted} />
    </>
  ) : null;
}
