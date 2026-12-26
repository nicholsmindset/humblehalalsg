"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

import { readSiteConsent, writeSiteConsent } from "@/lib/site-consent";

// Footer preferences only. The regional consent manager has its own prompt.
export function CookieConsent() {
  const pathname = usePathname();
  const panel = useRef<HTMLDialogElement>(null);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const dialog = panel.current;
    if (!dialog) return;
    const reopen = () => {
      if (dialog.open) return;
      const saved = readSiteConsent();
      setAnalytics(saved?.analytics ?? false);
      setMarketing(saved?.marketing ?? false);
      dialog.showModal();
      dialog.scrollTop = 0;
      dialog.querySelector<HTMLButtonElement>("button")?.focus({ preventScroll: true });
    };
    window.addEventListener("hh:privacy-settings", reopen);
    return () => {
      window.removeEventListener("hh:privacy-settings", reopen);
      dialog.close();
    };
  }, [pathname]);

  const save = (a: boolean, m: boolean) => {
    writeSiteConsent({ analytics: a, marketing: m, ts: Date.now(), v: 1 });
    window.dispatchEvent(new Event("hh:consent-change"));
    panel.current?.close();
  };

  if (pathname.startsWith("/keystatic")) return null;
  return (
    <dialog
      className="hh-preferences"
      ref={panel}
      aria-labelledby="hh-preferences-title"
      onClose={() => document.querySelector<HTMLButtonElement>(".privacy-settings-link")?.focus({ preventScroll: true })}
    >
      <div className="hh-preferences-top">
        <h2 id="hh-preferences-title">Cookie settings</h2>
        <button className="btn btn-ghost btn-sm" aria-label="Close cookie settings" onClick={() => panel.current?.close()}>Close</button>
      </div>
      <p>Essential storage keeps the site working. Choose whether to allow analytics and marketing cookies.</p>
      <p className="hh-preferences-links"><a href="/cookies">Cookie Policy</a><a href="/privacy">Privacy Policy</a></p>
      <label>
        <input type="checkbox" checked disabled aria-label="Essential (always on)" />
        <span><strong>Essential</strong> — always on for site features and saved places</span>
      </label>
      <label>
        <input type="checkbox" checked={analytics} onChange={(e) => setAnalytics(e.target.checked)} />
        <span><strong>Analytics</strong> — usage and page performance statistics</span>
      </label>
      <label>
        <input type="checkbox" checked={marketing} onChange={(e) => setMarketing(e.target.checked)} />
        <span><strong>Marketing</strong> — ads and measurement (Google AdSense, Meta, TikTok, LinkedIn, Google Ads)</span>
      </label>
      <div className="hh-preferences-actions">
        <button className="btn btn-ghost btn-sm" onClick={() => save(false, false)}>Essential only</button>
        <button className="btn btn-soft btn-sm" onClick={() => save(analytics, marketing)}>Save choices</button>
        <button className="btn btn-primary btn-sm" onClick={() => save(true, true)}>Accept all</button>
      </div>
    </dialog>
  );
}
