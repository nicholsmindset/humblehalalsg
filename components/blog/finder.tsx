"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useApp } from "@/components/app-context";
import { Icon } from "@/components/ui";
import { findGuides, type GuideOption } from "@/lib/guide-search";

export function Finder({
  index,
  areas = false,
}: {
  index: GuideOption[];
  areas?: boolean;
}) {
  const id = useId();
  const { t, lang } = useApp();
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (window.location.hash === "#guide-search") input.current?.focus();
  }, []);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const matches = findGuides(index, query, lang);
  const label = t(areas ? "mag.find" : "mag.search");
  const close = () => {
    setOpen(false);
    setActive(-1);
  };
  const select = (slug: string) => {
    close();
    input.current?.blur();
    router.push((slug.startsWith("/plan/") || slug.startsWith("/is-halal/")) ? slug : "/blog/" + slug);
  };
  function move(next: number) {
    if (!matches.length) return;
    const n = (next + matches.length) % matches.length;
    setActive(n);
    requestAnimationFrame(() =>
      document
        .getElementById(id + "-" + n)
        ?.scrollIntoView({ block: "nearest" }),
    );
  }
  return (
    <div
      className="guide-finder"
      role="search"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close();
      }}
    >
      <div className="finder-input">
        <Icon name={areas ? "pin" : "search"} size={22} />
        <input
          id="guide-search"
          value={query}
          ref={input}
          role="combobox"
          autoComplete="off"
          aria-label={label}
          placeholder={label}
          aria-expanded={open}
          aria-autocomplete="list"
          aria-controls={open ? id : undefined}
          aria-activedescendant={
            open && active >= 0 ? id + "-" + active : undefined
          }
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
            setActive(-1);
          }}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing) return;
            if (e.key === "Escape") close();
            if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              setOpen(true);
              move(
                e.key === "ArrowDown"
                  ? active + 1
                  : active < 0
                    ? matches.length - 1
                    : active - 1,
              );
            }
            if (e.key === "Enter") {
              e.preventDefault();
              const hit = matches[Math.max(active, 0)];
              if (open && hit) select(hit.slug);
              else setOpen(true);
            }
          }}
        />
        {query ? (
          <button
            type="button"
            aria-label={t("mag.clear")}
            onClick={() => {
              setQuery("");
              setActive(-1);
              input.current?.focus();
              setOpen(true);
            }}
          >
            <Icon name="x" size={20} />
          </button>
        ) : (
          <Icon name="chevdown" size={18} />
        )}
      </div>
      {open && (
        <div className="finder-results">
          <div id={id} role="listbox" aria-label={label}>
            {matches.map((p, i) => (
              <div
                key={p.slug}
                role="option"
                id={id + "-" + i}
                aria-selected={active === i}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => select(p.slug)}
                lang={p.matchKind === "connection" || p.slug === "/plan/mrt" ? lang : "en"}
              >
                {p.slug === "/plan/mrt" ? t("plan.title.mrt") : p.title}
              </div>
            ))}
          </div>
          <div
            role="status"
            className={matches.length ? "finder-count" : "finder-empty"}
          >
            {matches.length
              ? matches[0].matchKind === "broader"
                ? lang === "ms" ? "Tiada padanan tepat untuk jenis makanan ini." : "No exact dining match. Showing area guides."
                : matches[0].matchKind === "connection"
                  ? lang === "ms" ? "Pilihan sambungan tren" : "Rail connection option"
                  : t("mag.matches") + " (" + matches.length + ")"
              : t("mag.empty")}
          </div>
          {!matches.length && (
            <Link
              href="/blog"
              onClick={() => {
                setQuery("");
                close();
              }}
            >
              {t("mag.all")}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
