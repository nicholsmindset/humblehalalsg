"use client";

import { useEffect } from "react";
import { analyticsConsented, marketingConsented, subscribeSiteConsent } from "@/lib/site-consent";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const GTM_ENABLED = process.env.NEXT_PUBLIC_GTM_ENABLED === "1";

// This container mixes analytics and marketing tags. Do not load it until
// both purposes are granted. No noscript iframe may bypass the preference.
export function GoogleTagManager() {
  useEffect(() => {
    if (!GTM_ENABLED || !GTM_ID || !/^GTM-[A-Z0-9]+$/.test(GTM_ID)) return;
    const sync = () => {
      const enabled = analyticsConsented() && marketingConsented();
      const loaded = document.getElementById("hh-gtm");
      window.dataLayer = window.dataLayer || [];
      function gtag(..._params: unknown[]) {
        // Google requires the actual arguments object.
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments as unknown as Record<string, unknown>);
      }
      const grant = enabled ? "granted" : "denied";
      gtag("consent", loaded ? "update" : "default", {
        ad_storage: grant, ad_user_data: grant, ad_personalization: grant, analytics_storage: grant,
      });
      if (!enabled || loaded) return;
      window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
      const script = document.createElement("script");
      script.id = "hh-gtm";
      script.async = true;
      script.src = "https://www.googletagmanager.com/gtm.js?id=" + GTM_ID;
      document.head.appendChild(script);
    };
    sync();
    return subscribeSiteConsent(sync);
  }, []);
  return null;
}
