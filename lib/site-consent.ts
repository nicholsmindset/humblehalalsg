// Restrict optional first-party telemetry to explicit, versioned preferences.
// The separate AdSense CMP retains its own consent process.
export const CONSENT_KEY = "hh_consent_v1";
export type SiteConsent = { analytics: boolean; marketing: boolean; v: 1; ts: number };

let sessionChoice: SiteConsent | undefined;
export function readSiteConsent(): SiteConsent | null {
  if (typeof window === "undefined") return null;
  if (sessionChoice) return sessionChoice;
  try {
    const value = JSON.parse(window.localStorage.getItem(CONSENT_KEY) || "null");
    return value?.v === 1 && typeof value.analytics === "boolean" && typeof value.marketing === "boolean"
      ? value : null;
  } catch {
    return null;
  }
}

export function writeSiteConsent(consent: SiteConsent) {
  try {
    window.localStorage.setItem(CONSENT_KEY, JSON.stringify(consent));
    sessionChoice = undefined;
  } catch {
    // A blocked storage write must not keep an older positive consent active.
    sessionChoice = consent;
  }
}
export const analyticsConsented = () => readSiteConsent()?.analytics === true;
export const marketingConsented = () => readSiteConsent()?.marketing === true;

export function subscribeSiteConsent(notify: () => void) {
  const refresh = (event: StorageEvent) => {
    if (event.key === CONSENT_KEY || event.key === null) {
      sessionChoice = undefined;
      notify();
    }
  };
  window.addEventListener("storage", refresh);
  window.addEventListener("hh:consent-change", notify);
  return () => {
    window.removeEventListener("storage", refresh);
    window.removeEventListener("hh:consent-change", notify);
  };
}
