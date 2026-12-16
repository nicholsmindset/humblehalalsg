"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { readSiteConsent, writeSiteConsent } from "@/lib/site-consent";

/* On-demand site preferences, opened only from the footer. AdSense uses
   Google Privacy & messaging for regional consent; never auto-open a duplicate
   custom banner. This panel preserves the visitor's explicit site opt-out. */
export function CookieConsent() {
  const pathname = usePathname();
  const [show, setShow] = useState(false);
  const [customize, setCustomize] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const reopen = () => {
      const saved = readSiteConsent();
      setAnalytics(saved?.analytics ?? false);
      setMarketing(saved?.marketing ?? false);
      setCustomize(true);
      setShow(true);
    };
    window.addEventListener("hh:privacy-settings", reopen);
    return () => window.removeEventListener("hh:privacy-settings", reopen);
  }, []);

  const save = (a: boolean, m: boolean) => {
    writeSiteConsent({ analytics: a, marketing: m, ts: Date.now(), v: 1 });
    window.dispatchEvent(new Event("hh:consent-change"));
    setShow(false);
  };

  if (!show || pathname.startsWith("/keystatic")) return null;
  return (
    <div className="cookie-banner" role="region" aria-label="Cookie consent" aria-live="polite">
      <button className="btn btn-ghost btn-sm" aria-label="Close cookie settings" onClick={() => setShow(false)}>Close</button>
      <p className="cookie-text">
        We use essential storage to run the site. With your consent we also use analytics (to improve the site) and
        marketing cookies (to show and measure ads). See our <a href="/cookies">Cookie Policy</a> and{" "}
        <a href="/privacy">Privacy Policy</a>.
      </p>

      {customize && (
        <div className="cookie-options stack g10" style={{ margin: "8px 0" }}>
          <label className="flex g10 center" style={{ cursor: "not-allowed", opacity: 0.7 }}>
            <input type="checkbox" checked disabled aria-label="Essential (always on)" />
            <span><strong>Essential</strong> — always on (site functionality &amp; saved places)</span>
          </label>
          <label className="flex g10 center" style={{ cursor: "pointer" }}>
            <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
            <span><strong>Analytics</strong> — usage and page performance statistics</span>
          </label>
          <label className="flex g10 center" style={{ cursor: "pointer" }}>
            <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
            <span><strong>Marketing</strong> — ads and measurement (Google AdSense, Meta, TikTok, LinkedIn, Google Ads)</span>
          </label>
        </div>
      )}

      <div className="cookie-actions">
        <button className="btn btn-ghost btn-sm" onClick={() => save(false, false)}>Essential only</button>
        {customize ? (
          <button className="btn btn-soft btn-sm" onClick={() => save(analytics, marketing)}>Save choices</button>
        ) : (
          <button className="btn btn-soft btn-sm" onClick={() => setCustomize(true)}>Customize</button>
        )}
        <button className="btn btn-primary btn-sm" onClick={() => save(true, true)}>Accept all</button>
      </div>
    </div>
  );
}
