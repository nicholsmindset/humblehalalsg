import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import {
  Spectral,
  Hanken_Grotesk,
  Newsreader,
  Amiri,
} from "next/font/google";
import "../styles/styles.css";
import "../styles/ota.css";
import "../styles/screens.css";
import "../styles/screens2.css";
import "../styles/moat.css";
import "../styles/mobile.css";
import "../styles/mobile-a11y.css";
import "../styles/ads.css";
import { AdminClerkBoundary } from "@/components/admin-clerk-boundary";
import { AppProviders } from "@/components/providers";
import { AppShell } from "@/components/app-shell";
import { CookieConsent } from "@/components/cookie-consent";
import { AnalyticsPageView } from "@/components/analytics/page-view";
import { GoogleTagManager } from "@/components/analytics/gtm";
import { SITE } from "@/lib/seo";
import {
  JsonLd,
  organizationJsonLd,
  websiteJsonLd,
} from "@/components/seo/json-ld";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "halal Singapore",
    "halal food",
    "MUIS certified",
    "halal restaurants",
    "Muslim life Singapore",
  ],
  alternates: {
    canonical: "/",
    languages: { "en-SG": "/", "x-default": "/" },
    types: { "application/rss+xml": "/blog/feed.xml" },
  },
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
    url: SITE.url,
    locale: SITE.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — ${SITE.tagline}`,
    description: SITE.description,
  },
  appleWebApp: { capable: true, statusBarStyle: "default", title: SITE.name },
  // Google Search Console ownership (meta-tag method; the HTML-file method is
  // also served from public/googledeada25508a8dbb9.html as a backup).
  verification: { google: "hpyENNOXNa-bCerM6QCS2IRau9olW41Sov-CGUKkqAE" },
};

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  width: "device-width",
  initialScale: 1,
  // No maximumScale/user-scalable lock — pinch-zoom must stay enabled (WCAG 1.4.4).
  // viewport-fit=cover lets safe-area-inset env() padding work on notched devices.
  viewportFit: "cover",
};

/* Self-hosted via next/font (no render-blocking <link>). Exposed as CSS
   variables so styles.css tokens + the tweaks-panel font swap resolve. */
const spectral = Spectral({
  subsets: ["latin"],
  weight: ["600", "700"],
  style: ["normal"],
  variable: "--font-spectral",
  // Avoid a late brand-font swap moving headings on slow first visits. The
  // metric-compatible fallback renders immediately; the real face is used
  // when it arrives within the browser's short optional window or from cache.
  display: "optional",
});
const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-hanken",
  display: "optional",
});
const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-newsreader",
  display: "swap",
  preload: false,
});

// Quranic/Arabic naskh face — Arabic ayah text must never fall back to a Latin sans.
const amiri = Amiri({
  subsets: ["arabic"],
  weight: ["400", "700"],
  variable: "--font-quran",
  display: "swap",
  preload: false,
});

const fontVars = [spectral, hanken, newsreader, amiri]
  .map((f) => f.variable)
  .join(" ");

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fontVars}>
      <body>
        <GoogleTagManager />
        <AdminClerkBoundary>
          <JsonLd data={[organizationJsonLd(), websiteJsonLd()]} />
          <AppProviders ramadanModeEnabled={false}>
            <AppShell>{children}</AppShell>
          </AppProviders>
          <CookieConsent />
          <AnalyticsPageView />
        </AdminClerkBoundary>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
