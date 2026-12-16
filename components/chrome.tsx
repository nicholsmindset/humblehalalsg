"use client";

/* Humble Halal — app chrome (ported from app.jsx): TopNav, BottomNav, Footer,
   Onboarding, CertifiedToggle. */
import { useCallback, useEffect, useRef, useState } from "react";
import { REGIONS, townsInRegion } from "@/lib/sg-locations";
import { SITE } from "@/lib/seo";
import { allCategories } from "@/lib/blog-categories";
import { track } from "@/lib/analytics";
import { useApp } from "./app-context";
import { Badge, Icon, useBodyScrollLock, useDialog } from "./ui";
import { ScreenLink } from "./screen-link";
import Link from "next/link";
import { usePathname } from "next/navigation";

/* ---------------- CERTIFIED-ONLY TOGGLE ---------------- */
export function CertifiedToggle({ compact }: { compact?: boolean }) {
  const { state, toggleCertifiedOnly, t } = useApp();
  const on = state.prefs && state.prefs.certifiedOnly;
  return (
    <button
      className={`cert-toggle ${on ? "on" : ""} ${compact ? "compact" : ""}`}
      onClick={() => { if (!on) track.filterUse("muis_certified"); toggleCertifiedOnly(); }}
      aria-pressed={!!on}
      title="Show only MUIS-certified, MUIS-listed & admin-verified places"
    >
      <Icon name="shield-check" size={16} />
      {!compact && <span>{t("nav.certifiedOnly")}</span>}
      <span className="cert-switch">
        <span className="cert-knob" />
      </span>
    </button>
  );
}

/* ---------------- FIRST-RUN ONBOARDING ---------------- */
export function Onboarding() {
  const { setPref, toast } = useApp();
  const [step, setStep] = useState(0);
  const [region, setRegion] = useState<(typeof REGIONS)[number]>("Central");
  const [area, setArea] = useState("");
  const [strict, setStrict] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const finish = () => {
    setPref({ onboarded: true, homeArea: area, certifiedOnly: strict === "certified" });
    toast("Welcome to Humble Halal");
  };
  const skip = () => setPref({ onboarded: true });
  useDialog(ref, skip);
  useBodyScrollLock();

  return (
    <div
      className="modal-veil"
      onClick={(e) => {
        if ((e.target as HTMLElement).classList.contains("modal-veil")) skip();
      }}
    >
      <div className="modal onboard" ref={ref} role="dialog" aria-modal="true" aria-label="Welcome to Humble Halal">
        <div className="onboard-head">
          <div className="hh-logo">
            <div className="mark">
              <Icon name="crescent" size={18} />
            </div>
          </div>
          <button className="btn btn-ghost btn-sm" style={{ padding: 8 }} onClick={skip} aria-label="Skip onboarding">
            <Icon name="x" size={18} />
          </button>
        </div>

        {step === 0 && (
          <div className="screen-in">
            <span className="eyebrow">Assalamualaikum 👋</span>
            <h2 style={{ fontSize: "1.6rem", marginTop: 8 }}>Welcome to Humble Halal</h2>
            <p className="muted" style={{ marginTop: 8 }}>
              Singapore’s trusted halal &amp; Muslim lifestyle guide. Let’s set it up for you in two
              quick steps.
            </p>
            <div className="onboard-feats">
              {(
                [
                  ["shield-check", "Know what’s certified"],
                  ["mosque", "Prayer times & mosques"],
                  ["heart", "Save your favourites"],
                ] as [string, string][]
              ).map(([ic, t]) => (
                <div key={t} className="onboard-feat">
                  <span className="attn-ico">
                    <Icon name={ic} size={17} />
                  </span>
                  {t}
                </div>
              ))}
            </div>
            <button className="btn btn-primary btn-block btn-lg mt20" onClick={() => setStep(1)}>
              Get started <Icon name="arrow" size={17} />
            </button>
            <button className="btn btn-ghost btn-block btn-sm mt8" onClick={skip}>
              Skip for now
            </button>
          </div>
        )}

        {step === 1 && (
          <div className="screen-in">
            <span className="eyebrow">Step 1 of 2</span>
            <h2 style={{ fontSize: "1.4rem", marginTop: 8 }}>Where are you based?</h2>
            <p className="muted" style={{ marginTop: 6 }}>
              We’ll surface halal spots and mosques near you first.
            </p>
            {/* Region → town, covering all of Singapore (lib/sg-locations) —
                the old picker offered just six hardcoded areas. */}
            <div className="onboard-regions" role="tablist" aria-label="Region">
              {REGIONS.map((r) => (
                <button
                  key={r}
                  role="tab"
                  aria-selected={region === r}
                  className={`onboard-chip region ${region === r ? "on" : ""}`}
                  onClick={() => setRegion(r)}
                >
                  {r}
                </button>
              ))}
            </div>
            <div className="onboard-areas">
              {townsInRegion(region).map((t) => (
                <button
                  key={t.id}
                  className={`onboard-chip ${area === t.id ? "on" : ""}`}
                  onClick={() => setArea(t.id)}
                >
                  {t.name}
                </button>
              ))}
            </div>
            <button
              className="btn btn-primary btn-block btn-lg mt20"
              disabled={!area}
              onClick={() => setStep(2)}
            >
              Continue <Icon name="arrow" size={17} />
            </button>
            <button className="btn btn-ghost btn-block btn-sm mt8" onClick={() => setStep(2)}>
              Skip — I move around
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="screen-in">
            <span className="eyebrow">Step 2 of 2</span>
            <h2 style={{ fontSize: "1.4rem", marginTop: 8 }}>How strict should we be?</h2>
            <p className="muted" style={{ marginTop: 6 }}>
              You can change this anytime with the “Certified / listed” switch.
            </p>
            <div className="stack g10 mt16">
              <button
                className={`halal-opt ${strict === "certified" ? "on" : ""}`}
                onClick={() => setStrict("certified")}
              >
                <div className="flex g12 center">
                  <Badge type="muis" />
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontWeight: 700 }}>Certified / listed only</div>
                    <div className="faint" style={{ fontSize: ".8rem" }}>
                      MUIS-certified, MUIS-listed or admin-verified
                    </div>
                  </div>
                </div>
                <span className={`radio ${strict === "certified" ? "on" : ""}`} />
              </button>
              <button
                className={`halal-opt ${strict === "all" ? "on" : ""}`}
                onClick={() => setStrict("all")}
              >
                <div className="flex g12 center">
                  <Badge type="friendly" />
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontWeight: 700 }}>Show everything</div>
                    <div className="faint" style={{ fontSize: ".8rem" }}>
                      Include self-declared, clearly labelled
                    </div>
                  </div>
                </div>
                <span className={`radio ${strict === "all" ? "on" : ""}`} />
              </button>
            </div>
            <button
              className="btn btn-primary btn-block btn-lg mt20"
              disabled={!strict}
              onClick={finish}
            >
              Start exploring <Icon name="arrow" size={17} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ---------------- TOP NAV (desktop) ---------------- */
function Wordmark({ close }: { close?: () => void }) {
  return <Link prefetch={false} className="press-logo" href="/" onClick={close}>
    <svg width="36" height="36" viewBox="-20 -20 40 40" aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => <ellipse key={i} transform={`rotate(${45*i})`} cx="0" cy="-11.8" rx="3.9" ry="7.8" />)}
    </svg>
    Humble Halal
  </Link>;
}

const sections = [
  ["/blog/category/restaurants-cafes", "mag.eat"],
  ["/blog/category/areas-malls", "mag.areas"],
  ["/blog/category/cuisines", "mag.cuisines"],
  ["/is-halal", "mag.checkHalal"],
  ["/blog/category/prayers-deen", "mag.life"],
  ["/plan", "plan.plan"],
  ["/blog", "mag.guides"],
] as const;

function SectionLinks({ close }: { close?: () => void }) {
  const { t } = useApp();
  const pathname = usePathname();
  return sections.map(([href, key]) => (
    <Link key={href} href={href} prefetch={false} onClick={close} aria-current={pathname === href ? "page" : undefined}>
      {t(key)}
    </Link>
  ));
}

function SearchLink() {
  const pathname = usePathname();
  const { t } = useApp();
  return <Link className="press-search" href="/blog#guide-search" prefetch={false}
    aria-label={t("mag.search")} onClick={() => { if (pathname === "/blog") document.getElementById("guide-search")?.focus(); }}>
    <Icon name="search" size={23} />
  </Link>;
}

export function TopNav() {
  return (
    <header className="hh-topnav">
      <div className="hh-wrap inner">
        <Wordmark />
        <nav aria-label="Primary"><SectionLinks /></nav>
        <LangToggle />
        <SearchLink />
      </div>
    </header>
  );
}

/* ---------------- MOBILE TOP BAR + MENU DRAWER ---------------- */
export function MobileBar() {
  const { t } = useApp();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDialog(ref, close, open);
  useBodyScrollLock(open);
  useEffect(() => {
    document.documentElement.toggleAttribute("data-blocking-overlay", open);
    const background = Array.from(document.querySelectorAll<HTMLElement>(
      "#main-content, .hh-tabbar, .hh-footer, .hh-topnav",
    ));
    background.forEach((node) => { node.inert = open; });
    return () => {
      document.documentElement.removeAttribute("data-blocking-overlay");
      background.forEach((node) => { node.inert = false; });
    };
  }, [open]);
  return (
    <>
      <header className="hh-mobilebar">
        <button className="mobilebar-burger" onClick={() => setOpen(true)}
          aria-label={t("mag.open")} aria-expanded={open} aria-controls="mobile-navigation-menu">
          <Icon name="menu" size={24} />
        </button>
        <Wordmark />
        <SearchLink />
      </header>
      {open && (
        <div
          className="nav-drawer-veil"
          onClick={(e) => {
            if ((e.target as HTMLElement).classList.contains("nav-drawer-veil")) setOpen(false);
          }}
        >
          <aside id="mobile-navigation-menu" className="nav-drawer" ref={ref} role="dialog" aria-modal="true" aria-labelledby="mobile-menu-title">
            <div className="nav-drawer-head">
              <div id="mobile-menu-title"><Wordmark close={close} /></div>
              <button
                className="btn btn-ghost btn-sm"
                style={{ padding: 8 }}
                onClick={() => setOpen(false)}
                aria-label={t("mag.close")}
                data-dialog-initial-focus
              >
                <Icon name="x" size={20} />
              </button>
            </div>

            <nav className="press-menu" aria-label="Primary">
              <SectionLinks close={close} />
              <Link href="/plan/my-list" onClick={close}>{t("plan.my")}</Link>
              <Link href="/about" onClick={close}>{t("footer.link.about")}</Link>
              <Link href="/contact" onClick={close}>{t("footer.link.contact")}</Link>
              <Link href="/faq" onClick={close}>{t("footer.link.faq")}</Link>
            </nav>
            <LangToggle />
          </aside>
        </div>
      )}
    </>
  );
}

/* ---------------- BOTTOM NAV (mobile) ---------------- */
export function BottomNav() {
  const { t } = useApp();
  const path = usePathname();
  const tabs = [
    { href: "/", icon: "home", label: t("tab.home") },
    { href: "/plan", icon: "pin", label: t("plan.explore") },
    { href: "/blog#guide-search", icon: "search", label: t("plan.search") },
    { href: "/plan/my-list", icon: "bookmark", label: t("plan.savedTab") },
    { href: "/blog", icon: "doc", label: t("mag.guides") },
  ];
  const current = tabs.some(tab => tab.href === path) ? path : path.startsWith("/blog/") ? "/blog" : path.startsWith("/plan/")?"/plan":"";
  return (
    <nav className="hh-tabbar" aria-label="Primary mobile">
      {tabs.map(({href, icon, label}) => (
        <Link key={href} href={href} onClick={()=>{if(path==="/blog"&&href.endsWith("#guide-search"))document.getElementById("guide-search")?.focus()}} className={current === href ? "hh-tab active" : "hh-tab"}
          prefetch={false} aria-current={current === href ? "page" : undefined}>
          <Icon name={icon} size={23} />
          <span>{label}</span>
        </Link>
      ))}
    </nav>
  );
}

/* ---------------- FOOTER ---------------- */
function LangToggle() {
  const { lang, setLang } = useApp();
  return (
    <div className="lang-toggle" role="group" aria-label="Language">
      <button className={lang === "en" ? "on" : ""} aria-pressed={lang === "en"} onClick={() => setLang("en")}>
        EN
      </button>
      <button className={lang === "ms" ? "on" : ""} aria-pressed={lang === "ms"} onClick={() => setLang("ms")}>
        BM
      </button>
    </div>
  );
}

/** Footer link group: plain heading + list on desktop; tap-to-expand accordion
    on ≤700px so the stacked footer stays short. The heading stays an <h2> for
    screen-reader outline; the toggle button only acts on small screens (CSS
    disables it above the breakpoint, where lists are forced visible). */
function FooterSection({ title, cloud, children }: { title: string; cloud?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <section className={`${cloud ? "hh-footer-cats" : "hh-footer-col"} ${open ? "open" : ""}`}>
      <h2 className="hh-footer-title">
        <button type="button" className="hh-footer-toggle" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          {title}
          <span className="ftr-chev" aria-hidden="true"><Icon name="chevdown" size={15} /></span>
        </button>
      </h2>
      <ul className={cloud ? "hh-footer-catlinks" : "hh-footer-list"}>{children}</ul>
    </section>
  );
}

export function Footer() {
  const { t } = useApp();
  // "Halal disclaimer" lives in the legal row only (it was duplicated here).
  // Labels are i18n keys resolved via t() so the footer follows the EN/BM toggle
  // like the header nav (previously the whole footer was hardcoded English).
  const cols: [string, [string, string][]][] = [
    [
      t("mag.guides"),
      [
        [t("mag.all"), "blog"],
        [t("tab.home"), "home"],
      ],
    ],
    [
      "Humble Halal",
      [
        [t("footer.link.about"), "about"],
        [t("footer.link.contact"), "contact"],
        [t("footer.link.faq"), "faq"],
      ],
    ],
  ];
  return (
    <footer className="hh-footer">
      <nav aria-label="Footer">
        <div className="hh-wrap hh-footer-grid">
          <div className="hh-footer-brand">
            <div>
              <Wordmark />
              <p className="hh-footer-intro">{t("mag.intro")}</p>
            </div>
            <address className="hh-footer-addr">
              <span>{t("footer.operatedBy")} <strong>{SITE.org.legalName}</strong></span>
              <br />
              {SITE.org.streetAddress}
              <br />
              {SITE.org.addressLocality} {SITE.org.postalCode}
              <br />
              {t("footer.growthBy")}{" "}
              <a href="https://onnifyworks.com" target="_blank" rel="noopener noreferrer">Onnifyworks</a>
            </address>
          </div>
          <div className="hh-footer-links" aria-label="Footer sections">
            {cols.map(([title, links]) => (
              <FooterSection key={title} title={title}>
                {links.map(([label, screen]) => (
                  <li key={label}>
                    <ScreenLink screen={screen}>{label}</ScreenLink>
                  </li>
                ))}
              </FooterSection>
            ))}
          </div>
        </div>
        <div className="hh-wrap hh-footer-clouds">
          <FooterSection title={t("mag.guides")} cloud>
            {allCategories().map((c) => (
              <li key={c.slug}>
                <Link prefetch={false} href={`/blog/category/${c.slug}`}>{c.name}</Link>
              </li>
            ))}
            <li><Link prefetch={false} href="/is-halal">{t("mag.checkHalal")}</Link></li>
            <li><Link href="/plan">{t("plan.plan")}</Link></li>
            <li><Link href="/plan/my-list">{t("plan.my")}</Link></li>
            <li><Link href="/about#checks">{t("mag.standards")}</Link></li>
            <li><Link href="/blog">{t("mag.all")}</Link></li>
          </FooterSection>
        </div>
      </nav>
      <nav className="hh-wrap hh-footer-legal" aria-label="Legal">
        <Link href="/terms">{t("footer.legal.terms")}</Link>
        <Link href="/privacy">{t("footer.legal.privacy")}</Link>
        <Link href="/pdpa">{t("footer.legal.pdpa")}</Link>
        <Link href="/cookies">{t("footer.legal.cookies")}</Link>
        <button className="privacy-settings-link" onClick={() => window.dispatchEvent(new Event("hh:privacy-settings"))}>{t("mag.cookies")}</button>
        <Link href="/accessibility">{t("footer.legal.accessibility")}</Link>
        <Link href="/disclaimer">{t("footer.legal.disclaimer")}</Link>
      </nav>
      <div className="hh-wrap hh-footer-base">
        <span>{t("footer.base.copyright")}</span>
        <div className="flex g12 center">
          <span className="faint">{t("footer.base.verify")}</span>
        </div>
      </div>
    </footer>
  );
}
