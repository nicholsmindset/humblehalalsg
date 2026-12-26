"use client";
import { useState, useSyncExternalStore, useRef } from "react";
import Link from "next/link";
import type { Key } from "@/lib/i18n";
import { Message } from "../blog/message";
import { useApp } from "@/components/app-context";
import type { Panel, Place, StopGuide, Area, Trail } from "@/lib/plan";
import { cost } from "@/lib/meal-cost";

import { localCopy } from "@/lib/plan-copy";
import { readSelection, encodeSelection, revision, hasChanged } from "@/lib/saved-places";
import { logReturnPath, resolveGuide, placePath, shareUrl, meetingMessage } from "@/lib/branch-links";
import { Meet } from "./meet";
import { checkFor, outletTerms } from "@/lib/outlet-finder";
import { BranchSurface } from "./branch-focus";
import { normalize } from "@/lib/guide-search";
function useCopy() {
  const { lang } = useApp();
  return (value: string) => localCopy(lang, value);
}
import {RailAssist,stationCodes} from "./rail";
import {Hawkers} from "./hawkers";

const key = "hh_food_picks_v1";
let memory: string | null = null;
function read() {
  if (memory !== null) return memory;
  try {
    return localStorage.getItem(key) || "[]";
  } catch {
    return "[]";
  }
}
function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(key, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(key, notify);
  };
}
function persistPicks(next: string) {
  try {
    localStorage.setItem(key, next);
    memory = null;
  } catch {
    memory = next;
  }
  window.dispatchEvent(new Event(key));
}
function usePicks() {
  const raw = useSyncExternalStore(subscribe, read, () => "[]");
  const items = readSelection(raw);
  function toggle(id: string, place?: Place) {
    if(items.has(id)) items.delete(id);
    else if (place) items.set(id, revision(place));
    const next = encodeSelection(items);
    persistPicks(next);
  }
  return { ids: Array.from(items.keys()), items, toggle, temporary: memory !== null };
}
function Save({ place }: { place: Place }) {
  const { ids, toggle, temporary } = usePicks(),
    active = ids.includes(place.id),
    { t } = useApp();
  const label = t(active ? "plan.saved" : "plan.save");
  return (
    <div className="save-control">
      <button
        type="button"
        aria-pressed={active}
        aria-label={label + " " + place.name}
        onClick={() => toggle(place.id,place)}
      >
        {label}
      </button>
      {temporary && active && <small>{t("plan.temp")}</small>}
    </div>
  );
}
function Saved({ places }: { places: Place[] }) {
  const copy = useCopy();
  const { ids, items, toggle } = usePicks(),
    { t, lang } = useApp();
  const ms = lang === "ms";
  // Match the original guide when a single branch appears on multiple routes.
  const selected = ids.flatMap((id) => {
    const options = places.filter((p) => p.id === id);
    const origin = items.get(id)?.split(".")[1];
    const choice = options.find((p) => origin && revision(p).split(".")[1] === origin)
      ?? options[options.length - 1];
    return choice ? [choice] : [];
  });
  const removed = ids.filter(id=>!places.some(p=>p.id===id));
  const shareable = selected.filter(p=>!hasChanged(p,items.get(p.id)));
  const [copied, setCopied] = useState(""),
    field = useRef<HTMLTextAreaElement>(null);
  const message =
    shareable
      .map((p) =>
        [
          p.name,
          p.location,
          copy(p.detail),
          p.hours ? copy(p.hours) : "",
          p.checked ? t("plan.proof") + " " + p.checked + " · " + p.ref : "",
          shareUrl(p),
        ]
          .filter(Boolean)
          .join("\n"),
      )
      .join("\n\n") +
    "\n\n" +
    t("plan.checkAgain") +
    " https://halal.muis.gov.sg/halal/establishments";
  return (
    <div className="saved-list">
      <h2>
        {t("plan.my")} ({selected.length})
      </h2>
      {removed.map((id,i)=><div key={id} className="plan-row">
        <div><h3>{ms?"Semak semula":"Recheck saved item"} {i+1}</h3>
        <p className="branch-warning">{ms?"Tiada dalam panduan terkini. Dikecualikan daripada mesej.":"No current match. This item is excluded from sharing."}</p>
        <Link href="/plan/outlet-checks">{t("plan.checked")}</Link></div>
        <button onClick={()=>toggle(id)}>{t("plan.remove")}</button>
      </div>)}
      {!selected.length && !removed.length ? (
        <p>{t("plan.blank")}</p>
      ) : (
        <>
          {selected.map((p) => (
            <div key={p.id} className="plan-row">
              <div>
                <h3>
                  <Link href={placePath(p)} prefetch={false}>
                    {p.name}
                  </Link>
                </h3>
                {hasChanged(p,items.get(p.id)) && <p className="branch-warning">{ms?"Maklumat berubah. Semak, buang dan simpan semula sebelum berkongsi.":"Details changed since you saved this stop. Check the guide, remove it and save again to share the updated entry."}</p>}
                <p>{p.location}</p>
                <p>{copy(p.detail)}</p>
                {p.claim && <small>July 2026 — {p.claim}</small>}
                {p.checked && (
                  <small>
                    {t("mag.check")} {p.checked}
                  </small>
                )}
              </div>
              <button
                onClick={() => {
                  toggle(p.id);
                  setCopied("");
                }}
              >
                {t("plan.remove")}
              </button>
            </div>
          ))}
          {shareable.length > 0 && <>
          <label className="copy-field">
            {t("plan.share")}
            <textarea ref={field} readOnly value={message} rows={6} />
          </label>
          <button
            className="solid"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(message);
                setCopied(t("plan.copied"));
              } catch {
                field.current?.select();
                setCopied(t("plan.manual"));
              }
            }}
          >
            {t("plan.copy")}
          </button>{" "}
          <span role="status">{copied}</span> <Share message={message} />
          </>}
        </>
      )}
      <nav className="plan-links">
        <Link href="/plan/breakfast">{t("mag.breakfast")}</Link>
        <Link href="/plan/outlet-checks">{t("plan.checked")}</Link>
        <Link href="/blog">{t("mag.all")}</Link>
      </nav>
    </div>
  );
}
function Choices({
  items,
  active,
  set,
}: {
  items: string[];
  active: string;
  set: (v: string) => void;
}) {
  return (
    <div className="pick-tabs">
      {items.map((v) => (
        <button key={v} aria-pressed={active === v} onClick={() => set(v)}>
          {v === "Weekend 9am" ? <Message id="plan.weekend" /> : v}
        </button>
      ))}
    </div>
  );
}
const match = (s: string, q: string) =>
  normalize(q)
    .split(/\s+/)
    .every((w) => normalize(s).includes(w));
function Field({
  value,
  set,
  title,
}: {
  value: string;
  set: (v: string) => void;
  title: string;
}) {
  const { t } = useApp();
  return (
    <label className="plan-field">
      {title}
      <span>
        <input
          type="search"
          autoComplete="off"
          value={value}
          onChange={(e) => set(e.target.value)}
        />
        {value && <button onClick={() => set("")}>{t("mag.clear")}</button>}
      </span>
    </label>
  );
}
function Locations({ areas, mall }: { areas: Area[]; mall: boolean }) {
  const copy = useCopy();
  const [q, set] = useState(""),
    { t } = useApp();
  const [chosen, choose] = useState("");
  const visible = areas.filter(
    (a) =>
      (!chosen || a.station === chosen) &&
      match(
        a.mall +
          " " +
          a.station +
          " MRT " + stationCodes(a.station)+" "+
          (a.station === "Bugis" ? "kampong glam" : "") +
          " " +
          a.slug.replaceAll("-", " "),
        q,
      ),
  );
  const names = Array.from(
    new Set(visible.map((a) => (mall ? a.mall : a.station))),
  );
  return (
    <>
      {!mall && <RailAssist areas={areas} selected={chosen} choose={(name)=>{choose(name);set("")}}/>}
      <Field
        title={t(mall ? "plan.mallFind" : "plan.stationFind")}
        value={q}
        set={(v) => {
          choose("");
          set(v);
        }}
      />
      <p role="status">
        {names.length
          ? names.length +
            " " +
            t(
              names.length === 1
                ? mall
                  ? "plan.oneMall"
                  : "plan.oneStation"
                : mall
                  ? "plan.malls"
                  : "plan.stations",
            )
          : t("plan.empty")}
      </p>
      {names.map((n) => (
        <section key={n} className="station-row">
          <h2>
            {n}
            {!mall && <><span> MRT</span><small className="line-codes">{stationCodes(n)}</small></>}
          </h2>
          <div>
            {visible
              .filter((a) => n === (mall ? a.mall : a.station))
              .map((a) => (
                <div className="stop-link" key={a.mall}>
                  <Link prefetch={false} href={resolveGuide(a.slug)}>
                    {mall ? a.station + " MRT — " + a.mall : a.mall}
                  </Link>
                  <p>{copy(a.note)}</p>
                  <a
                    className="area-map"
                    href={
                      "https://www.google.com/maps/dir/?api=1&origin=" +
                      encodeURIComponent(a.station + " MRT Singapore") +
                      "&destination=" +
                      encodeURIComponent(a.mall + " Singapore") +
                      "&travelmode=walking"
                    }
                  >
                    {t("plan.directions")}
                  </a>
                </div>
              ))}
          </div>
        </section>
      ))}
    </>
  );
}
function Share({
  message,
  route = false,
}: {
  message: string;
  route?: boolean;
}) {
  const { t } = useApp();
  return (
    <a
      href={"https://wa.me/?text=" + encodeURIComponent(message)}
      target="_blank"
      rel="noopener noreferrer"
    >
      {t(route ? "plan.trailSend" : "plan.shareVia")}
    </a>
  );
}
function Entry({ place: p, article, choices=[], log, locationGuide=false }: { place: Place; article?: boolean; choices?:Place[]; log?:boolean; locationGuide?:boolean }) {
  const copy = useCopy();
  const { t,lang } = useApp();
  const record = checkFor(p.ref);
  if (article && p.section)
    return (
      <div className="plan-row brief-stop">
        <div>
          <a href={"#section-" + p.section}>{p.name} →</a>
          <p>
            {p.station} MRT · {p.hours && copy(p.hours)}
          </p>
        </div>
        <Save place={p} />
      </div>
    );
  return (
    <div className="plan-row" id={p.ref?"branch-"+p.ref:undefined} tabIndex={p.ref ? -1 : undefined}>
      <div>
        <h3>{log?<Link prefetch={false} href={placePath(p)}>{p.name}</Link>:p.name}</h3>
        <p className="plan-unit">
          {p.location}
          {p.station && <span className="rail-stop">{p.station} MRT</span>}
        </p>
        <p>{copy(p.detail)}</p>
        {p.hours && <p>{copy(p.hours)}</p>}
        {p.claim && (
          <small>
            {t("plan.claim")} {p.claim}
          </small>
        )}
        {p.section && (
          <div>
            <a
              href={
                (article ? "" : resolveGuide(p.slug)) + "#section-" + p.section
              }
            >
              {t("plan.details")}
            </a>
          </div>
        )}
        {p.ref && (
          <small className="muis-ref">
            <a href="https://halal.muis.gov.sg/halal/establishments">
              {t("plan.proof")}
            </a>{" "}
            · {p.checked} · {p.ref}
          </small>
        )}
        <div className="branch-actions">
          {p.ref && (
            <a
              href={
                "https://www.google.com/maps/dir/?api=1&destination=" +
                encodeURIComponent(p.name + " " + p.location + " Singapore")
              }
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("plan.directions")}
            </a>
          )}
          {p.menu && p.menu !== p.source && (
            <a href={p.menu}>{t("plan.menu")}</a>
          )}
          {p.source && (
            <a href={p.source} rel="noopener noreferrer" target="_blank">
              {t("plan.source")}
            </a>
          )}
          <Share message={meetingMessage(p,lang==="ms")} />
        </div>
        {record && (
          <details className="outlet-proof">
            <summary>
              {lang === "ms" ? "Semak premis" : "Match this outlet"} · {record.postcode}
            </summary>
            <div>
              <p><strong>{record.business}</strong> · {record.scope}</p>
              <p>{record.address}</p>
              <p>
                {lang === "ms" ? "Cari di MUIS menggunakan " : "Search MUIS for "}
                <strong>{record.lookup ?? record.postcode}</strong>.
                {record.registeredUnit && <> {lang === "ms" ? "Unit dalam direktori" : "Directory unit"} {record.registeredUnit}.</>}
                {" "}{record.scope === "Hawker"
                  ? lang === "ms" ? "Semak gerai yang tepat." : "Match this stall individually."
                  : lang === "ms" ? "Semak nama, unit dan jenis perkhidmatan." : "Match the name, unit and service."}
              </p>
              <a href="https://halal.muis.gov.sg/halal/establishments">{t("mag.verify")} ↗</a>
            </div>
          </details>
        )}
        {p.ref && p.checked && <Meet place={p} choices={choices}/>}
        {p.ref && !log && <Link className="branch-back" prefetch={false} href={logReturnPath(p, locationGuide)}>{t("plan.checked")} →</Link>}
      </div>
      <Save place={p} />
    </div>
  );
}
function Breakfast({
  places,
  article,
}: {
  places: Place[];
  article?: boolean;
}) {
  const copy = useCopy();
  const { t } = useApp(),
    [q, setQ] = useState(""),
    [time, set] = useState("");
  const rows = places.filter(
    (p) =>
      (!time || p.group === time) &&
      match(
        outletTerms(p.ref) + " " + p.location +
          " " +
          p.name +
          " " +
          p.detail +
          " " +
          copy(p.detail) +
          " " +
          p.station,
        q,
      ),
  );
  const all = t("plan.all");
  return (
    <>
      <div className="panel-title">
        <h2>{t("plan.when")}</h2>
        <Choices
          items={[all, "7am", "8am", "8.30am", "Weekend 9am", "10am+"]}
          active={time || all}
          set={(v) => set(v === all ? "" : v)}
        />
      </div>
      {!article && (
        <Field value={q} set={setQ} title={t("plan.searchBreakfast")} />
      )}
      <p>
        {t("plan.hoursNote")}{" "}
        <a href="https://halal.muis.gov.sg/halal/establishments">
          {t("mag.verify")}
        </a>
      </p>
      <p role="status">
        {!places.length
          ? t("plan.review")
          : !rows.length
            ? t("plan.empty")
            : rows.length +
              " " +
              t(
                rows.length === 1 ? "plan.oneBreakfast" : "plan.breakfastCount",
              )}
      </p>
      {rows.map((p) => (
        <Entry key={p.id} place={p} article={article} choices={places} />
      ))}
    </>
  );
}
function FloorGuide({
  guide: g,
  byMall,
}: {
  guide: StopGuide;
  byMall: boolean;
}) {
  const { t } = useApp(),
    [group, set] = useState(""),
    all = t("plan.all");
  return (
    <section className="guide-stops" id="locations">
      <div className="panel-title">
        <h2>{g.places.length === 1 ? g.places[0].group : t(byMall ? "mag.mall" : "mag.floor")}</h2>
        {g.places.length > 1 && <Choices
          items={[all, ...new Set(g.places.map((p) => p.group))]}
          active={group || all}
          set={(v) => set(v === all ? "" : v)}
        />}
      </div>
      <div aria-live="polite">
        {g.places
          .filter((p) => !group || group === p.group)
          .map((p) => (
            <Entry place={p} key={p.id} choices={g.places} locationGuide />
          ))}
      </div>
      <div className="guide-source">
        <strong>
          {t("mag.check")} <time dateTime={g.checked}>{g.checked}</time>
        </strong>
        <a href="https://halal.muis.gov.sg/halal/establishments">
          {t("mag.verify")}
        </a>
        <Link href="/about#checks">{t("mag.method")}</Link>
      </div>
    </section>
  );
}
function Log({ guides }: { guides: StopGuide[] }) {
  const copy = useCopy();
  const [q, set] = useState(""),
    { t } = useApp();
  const shown = guides
    .map((g) => ({
      ...g,
      places: g.places.filter((p) =>
        match(
          outletTerms(p.ref) + " " + p.name + " " + p.location + " "+p.ref+" "+p.station+" "+p.detail + " " + copy(p.detail),
          q,
        ),
      ),
    }))
    .filter((g) => g.places.length);
  return (
    <>
      <Field value={q} set={set} title={t("plan.checkSearch")} />
      <p role="status">
        {shown.length
          ? shown.reduce((n, g) => n + g.places.length, 0) +
            " " +
            t("plan.entries")
          : t("plan.empty")}
      </p>
      {shown.map((g) => (
        <section className="check-group" key={g.slug}>
          <div className="panel-title">
            <h2>
              <Link href={resolveGuide(g.slug) + (g.slug.includes("#")?"":"#locations")}>{g.label}</Link>
            </h2>
            <time dateTime={g.checked}>
              {t("mag.check")} {g.checked}
            </time>
          </div>
          {g.places.map((p) => (
            <Entry key={p.id} place={p} choices={g.places} log />
          ))}
        </section>
      ))}
    </>
  );
}
const terminals: [string, Key, Key][] = [
  ["T1", "plan.air0", "plan.air4"],
  ["T2", "plan.air0", "plan.air5"],
  ["T3", "plan.air1", "plan.air6"],
  ["T4", "plan.air2", "plan.air7"],
  ["Jewel", "plan.air3", "plan.air8"],
];
function Airport() {
  const { t } = useApp(),
    [v, set] = useState("T1");
  const [, level, details] = terminals.find((r) => r[0] === v)!;
  return (
    <>
      <div className="panel-title">
        <h2>{t("plan.where")}</h2>
        <Choices items={terminals.map((a) => a[0])} active={v} set={set} />
      </div>
      <div className="air-board" aria-live="polite">
        <div>
          <b>
            {v === "Jewel"
              ? "Jewel Changi Airport"
              : v + " / " + t("plan.departures")}
          </b>
          <strong>{t(level)}</strong>
        </div>
        <div>
          {t(details)}
          <br />
          <a
            href={
              v === "Jewel"
                ? "https://www.jewelchangiairport.com/en/faqs.html"
                : "https://www.changiairport.com/en/at-changi/facilities-and-services-directory/prayer-rooms-at-changi-airport-tranquil-spaces-for-reflection.html"
            }
          >
            {v === "Jewel" ? "Jewel FAQ" : "Changi Airport"}
          </a>
        </div>
      </div>
    </>
  );
}
function Routes({ routes, weekend }: { routes: Trail[]; weekend: boolean }) {
  const copy = useCopy();
  const { t } = useApp(),
    [route, set] = useState(0);
  const item = routes[route] ?? routes[0];
  if (!item) return <p>{t("plan.review")}</p>;
  return (
    <>
      <div className="pick-tabs">
        {routes.map((r, i) => (
          <button
            key={r.title}
            aria-pressed={r === item}
            onClick={() => set(i)}
          >
            {copy(r.title)}
          </button>
        ))}
      </div>
      <section className="trail-body" aria-live="polite">
        <h2>{copy(item.title)}</h2>
        <p>{copy(item.description)}</p>
        <Share
          route
          message={[
            copy(item.title),
            ...item.steps.map((s) =>
              [
                copy(s.heading),
                copy(s.text),
                s.place?.location,
                s.place ? shareUrl(s.place) : "https://www.humblehalal.com/blog/" + s.slug,
              ]
                .filter(Boolean)
                .join("\n"),
            ),
          ].join("\n\n")}
        />
        {item.steps.map((step, i) => (
          <div className="trail-step" key={step.heading}>
            <b>{weekend ? ["01", "02", "03"][i] : i + 1}</b>
            <div>
              <h3>{copy(step.heading)}</h3>
              <p>{copy(step.text)}</p>
              {step.place && (
                <>
                  <div className="plan-unit">
                    {step.place.name} · {step.place.location}
                  </div>
                  <small>
                    {step.place.claim
                      ? "July 2026 — " + step.place.claim
                      : t("mag.check") + " " + step.place.checked}
                  </small>
                </>
              )}
              <div className="plan-links">
                <Link prefetch={false} href={step.place ? placePath(step.place) : "/blog/" + step.slug}>
                  {t("mag.readGuide")}
                </Link>
                {step.place && <Save place={step.place} />}
              </div>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
function Checklist({ items, title }: { items: Key[]; title: Key }) {
  const [done, set] = useState<string[]>([]);
  return (
    <fieldset className="todo">
      <legend>
        <Message id={title} /> ({done.length}/{items.length})
      </legend>
      {items.map((s) => (
        <label key={s}>
          <input
            type="checkbox"
            checked={done.includes(s)}
            onChange={(e) =>
              set(e.target.checked ? [...done, s] : done.filter((d) => d !== s))
            }
          />
          <Message id={s} />
        </label>
      ))}
    </fieldset>
  );
}
const money = (c: number) =>
  "S$" +
  (c / 100).toLocaleString("en-SG", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
function Quotes({ compare = false }: { compare?: boolean }) {
  const { t } = useApp(),
    [data, set] = useState(["", "", "", "", "", "", ""]);
  const results = (compare ? [1, 4] : [1]).map((i) =>
    cost([data[0], data[i], data[i + 1], data[i + 2]]),
  );
  function field(n: number, title: string, integer = false) {
    return (
      <label>
        {title}
        <input
          aria-label={title + (compare && n ? (n < 4 ? " A" : " B") : "")}
          placeholder={n && n % 3 !== 1 ? "0" : ""}
          inputMode={integer ? "numeric" : "decimal"}
          value={data[n]}
          onChange={(e) =>
            set(data.map((v, i) => (i === n ? e.target.value.trim() : v)))
          }
        />
      </label>
    );
  }
  const [a, b] = results;
  return (
    <>
      <div className="quote-sheet">
        <h2>{t(compare ? "plan.compare" : "plan.quote")}</h2>
        {field(0, t("plan.guests"), true)}
        <div className={compare ? "two-quotes" : ""}>
          {results.map((r, i) => (
            <fieldset key={i}>
              {compare && (
                <legend>
                  {t("plan.offer")} {i ? "B" : "A"}
                </legend>
              )}
              {field(1 + i * 3, t("plan.rate"))}
              {field(2 + i * 3, t("plan.min"), true)}
              {field(3 + i * 3, t("plan.fees"))}
              <div role="status">
                {!r ? (
                  t("plan.enter")
                ) : r === "invalid" ? (
                  t("plan.invalid")
                ) : (
                  <>
                    <p>
                      {r.portions} {t("plan.portions")}
                    </p>
                    <strong>{money(r.total)}</strong>
                    <b>
                      {money(r.perPerson)} {t("plan.per")}
                    </b>
                  </>
                )}
              </div>
            </fieldset>
          ))}
        </div>
        {compare && a && b && a !== "invalid" && b !== "invalid" && (
          <p className="difference" role="status">
            {a.total === b.total
              ? t("plan.same")
              : t("plan.offer") +
                " " +
                (a.total < b.total ? "A" : "B") +
                " · " +
                money(Math.abs(a.total - b.total)) +
                " " +
                t("plan.less")}
          </p>
        )}
        <small>{t("plan.extras")}</small>
      </div>
      <Checklist
        title="plan.deposit"
        items={
          compare
            ? ["plan.task5", "plan.task6", "plan.task7"]
            : ["plan.task8", "plan.task9", "plan.task10", "plan.task11"]
        }
      />
    </>
  );
}
function Bowl() {
  const { t } = useApp(),
    [g, grams] = useState(""),
    [rate, price] = useState(""),
    [min, minimum] = useState("");
  const valid =
    /^\d{1,5}$/.test(g) &&
    +g > 0 &&
    [rate, min || "0"].every((x) => /^\d{1,4}(\.\d{1,2})?$/.test(x)) &&
    +rate > 0;
  return (
    <div className="quote-sheet">
      <h2>{t("plan.compareMala")}</h2>
      <label>
        {t("plan.grams")}
        <input
          inputMode="numeric"
          value={g}
          onChange={(e) => grams(e.target.value)}
        />
      </label>
      <label>
        {t("plan.per100")}
        <input
          inputMode="decimal"
          value={rate}
          onChange={(e) => price(e.target.value)}
        />
      </label>
      <label>
        {t("plan.minFee")}
        <input
          inputMode="decimal"
          placeholder="0"
          value={min}
          onChange={(e) => minimum(e.target.value)}
        />
      </label>
      <div role="status">
        {valid ? (
          <strong>
            {money(
              Math.max(
                Math.round(+min * 100),
                Math.round((Math.round(+rate * 100) * +g) / 100),
              ),
            )}
          </strong>
        ) : g && rate ? (
          t("plan.invalid")
        ) : null}
      </div>
      <p>{t("plan.portion")}</p>
    </div>
  );
}
export function PlanPanel({ panel: p }: { panel: Panel }) {
  const { t } = useApp();
  function content() {
    switch (p.kind) {
      case "markets":return <Hawkers/>;
      case "topic":
        return (
          <>
            <h2>{t("plan.picks")}</h2>
            {p.places.map((place) => (
              <Entry key={place.id} place={place} choices={p.places} locationGuide={p.slug.startsWith("/plan/regions/")} />
            ))}
            {p.slug === "halal-mala-singapore" && <Bowl />}
          </>
        );
      case "breakfast":
        return <Breakfast {...p} />;
      case "malls":
      case "stations":
        return <Locations areas={p.areas} mall={p.kind === "malls"} />;
      case "log":
        return <Log guides={p.guides} />;
      case "floors":
        return <FloorGuide {...p} />;
      case "trails":
        return <Routes {...p} />;
      case "saved":
        return <Saved places={p.places} />;
      case "bookmark":
        return <Save place={p.place} />;
      case "airport":
        return <Airport />;
      case "catering":
      case "buffets":
        return <Quotes compare={p.kind === "buffets"} />;
      case "checklist":
        return <Checklist {...p} />;
    }
  }
  if (["floors","topic","log","breakfast","bookmark"].includes(p.kind)) return (
    <BranchSurface panel={p}>
      {content()}
      <Link className="picks-link" prefetch={false} href="/plan/my-list">{t("plan.my")}</Link>
    </BranchSurface>
  );
  return (
    <div className={"hh-panel panel-" + p.kind}>
      {content()}
      {!["markets","airport", "checklist", "catering", "buffets", "saved"].includes(
        p.kind,
      ) && (
        <Link className="picks-link" prefetch={false} href="/plan/my-list">
          {t("plan.my")}
        </Link>
      )}
    </div>
  );
}
