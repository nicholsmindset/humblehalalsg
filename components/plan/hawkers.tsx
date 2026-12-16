"use client";

import { useState } from "react";
import { useApp } from "@/components/app-context";
import {
  marketRegions,
  marketSources,
  markets,
  type MarketNotice,
  type MarketRegion,
} from "../../lib/hawker-data";

const malay: Record<MarketRegion, string> = {
  Central: "Tengah",
  East: "Timur",
  North: "Utara",
  "North-East": "Timur Laut",
  West: "Barat",
};

const normalize = (s: string) =>
  s
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/\b(?:blocks?|blks?|blok)\b/g, "blk")
    .replace(/\bavenue\b/g, "ave")
    .replace(/\bst\b/g, "street")
    .replace(/\brd\b/g, "road")
    .replace(/\bs(\d{6})\b/g, "$1")
    .replace(/\b(?:centre|center)\b/g, "centre")
    .replace(/\b(?:and|dan)\b/g, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

const index = markets.map((market) => {
  const [, name, address, region, aliases, notice] = market;
  const tokens = normalize(
    [
      name,
      address,
      region,
      malay[region],
      aliases,
      notice?.[2],
      notice?.[2] === "cleaning" || notice?.[2] === "split" ? "cleaning pembersihan" : "",
    ].join(" "),
  ).split(" ");
  return { market, tokens };
});
const noticeCount = index.filter((x) => x.market[5]).length;

function period(notice: MarketNotice, ms: boolean) {
  const [from, to, reason] = notice;
  const dec = ms ? "Dis" : "Dec";
  const first = Number(from.slice(-2)),
    last = Number(to.slice(-2));
  if (reason === "redevelopment")
    return ms
      ? "Pembangunan semula sejak Okt 2024. Sasaran 2029 masih tentatif."
      : "Redevelopment from Oct 2024. The 2029 target is tentative.";
  if (reason === "split")
    return ms
      ? "Blok 79 pada 28 Dis 2026 · Blok 79A pada 29 Dis 2026"
      : "Block 79 on 28 Dec 2026 · Block 79A on 29 Dec 2026";
  const startMonth = from.slice(5, 7);
  const start = startMonth === "09" ? first + " Sep" : startMonth === "11" ? first + " Nov" : String(first);
  return (from === to ? start : start + "–" + last) + " " + dec + " 2026";
}

export function Hawkers() {
  const { lang } = useApp();
  const ms = lang === "ms";
  const [query, setQuery] = useState("");
  const [region, setRegion] = useState("");
  const [only, setOnly] = useState(false);
  const [day, setDay] = useState("");
  const date = day ? "2026-12-" + day : "";
  const input = normalize(query).split(" ").filter(Boolean);
  const keys = input.filter(
    (word) => !["food", "centre", "hawker", "market", "pasar", "pusat", "penjaja"].includes(word),
  );
  const words = keys.length ? keys : input;
  const results = index.filter(({ market, tokens }) => {
    const notice = market[5];
    if (region && region !== market[3]) return false;
    if (only && !notice) return false;
    if (date && (!notice || date < notice[0] || date > notice[1])) return false;
    if (
      notice?.[2] === "split" &&
      ((day === "28" && words.some((w) => w === "79a" || w === "371079")) ||
        (day === "29" && words.some((w) => w === "79" || w === "370079")))
    )
      return false;
    return words.every((word) => tokens.some((t) => (/^\d/.test(word) ? t === word : t.startsWith(word))));
  });
  if (only) results.sort((a, b) => (a.market[5]?.[0] || "").localeCompare(b.market[5]?.[0] || ""));
  function reset() {
    setOnly(false);
    setDay("");
    setRegion("");
    setQuery("");
  }
  return (
    <div className="market-finder" lang={ms ? "ms" : "en-SG"}>
      <p className="market-summary">
        {ms
          ? "Cari alamat pasar dan pusat penjaja dalam senarai NEA. Tarikh pembersihan dan kerja lain berdasarkan jadual yang disemak pada 16 Disember 2026."
          : "Find an address in NEA’s market and hawker centre list. Cleaning and works dates come from the schedule reviewed on 16 December 2026."}
      </p>
      <nav className="market-sources" aria-label={ms ? "Semakan rasmi" : "Official checks"}>
        <a href={marketSources.closures}>{ms ? "Jadual terkini NEA" : "Latest NEA closures"} ↗</a>
        <a href={marketSources.directoryCheck}>{ms ? "Semak gerai di MUIS" : "Check a stall with MUIS"} ↗</a>
      </nav>
      <div
        role="search"
        className="market-query"
        aria-label={ms ? "Cari pusat penjaja" : "Find a market or hawker centre"}
      >
        <label>
          {ms ? "Nama, jalan atau poskod" : "Name, street or postcode"}
          <input
            type="search"
            autoComplete="off"
            value={query}
            placeholder={ms ? "Cth. Maxwell atau 069184" : "Try Maxwell or 069184"}
            onChange={(e) => setQuery(e.target.value)}
          />
        </label>
        <label>
          {ms ? "Kawasan" : "Region"}
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option value="">{ms ? "Semua kawasan" : "All regions"}</option>
            {marketRegions.map((r) => (
              <option key={r} value={r}>
                {ms ? malay[r] : r}
              </option>
            ))}
          </select>
        </label>
        <label className="market-toggle">
          <input
            type="checkbox"
            checked={only}
            onChange={(e) => {
              setOnly(e.target.checked);
              setDay("");
            }}
          />
          {ms ? "Notis penutupan sahaja" : "Closure notices only"} ({noticeCount})
        </label>
        {only && (
          <label>
            {ms ? "Tarikh penutupan" : "Closure date"}
            <select value={day} onChange={(e) => setDay(e.target.value)}>
              <option value="">{ms ? "Semua tarikh" : "All dates"}</option>
              {Array.from({ length: 16 }, (_, i) => i + 16).map((d) => (
                <option key={d} value={d}>
                  {d} {ms ? "Dis" : "Dec"} 2026
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      <p className="market-caution">
        {ms
          ? "Senarai ini hanya memaparkan notis yang meliputi 16–31 Dis 2026. Waktu operasi dan pensijilan halal perlu disemak bagi setiap gerai, walaupun tiada notis."
          : "Only notices covering dates between 16 and 31 Dec 2026 are shown. Check each stall’s hours and halal status separately, even when no notice appears."}
      </p>
      <div className="market-results">
        <p role="status">
          {ms
            ? results.length + " daripada " + markets.length + " lokasi"
            : results.length + " of " + markets.length + " locations"}
        </p>
        <button type="button" onClick={reset}>
          {ms ? "Tetapkan semula" : "Reset filters"}
        </button>
      </div>
      {!results.length && (
        <p>
          {ms
            ? "Cuba nama jalan atau poskod lain, atau kosongkan penapis."
            : "Try another street or postcode, or reset the filters."}
        </p>
      )}
      <ul className="market-list">
        {results.map(({ market: [id, name, address, r, , notice] }) => (
          <li key={id} id={"market-" + id} className="market-row">
            <div>
              <h3>{name}</h3>
              <p>
                {address && <>{address} · </>}
                {ms ? malay[r] : r}
              </p>
            </div>
            {notice && (
              <div className="market-date">
                <strong>
                  {notice[2] === "works"
                    ? ms
                      ? "Kerja pembaikan"
                      : "Repair works"
                    : notice[2] === "redevelopment"
                      ? ms
                        ? "Penutupan jangka panjang"
                        : "Long-term closure"
                      : ms
                        ? "Pembersihan"
                        : "Cleaning"}
                </strong>
                <span>{period(notice, ms)}</span>
              </div>
            )}
          </li>
        ))}
      </ul>
      <a href="#market-start">{ms ? "Kembali ke carian" : "Back to search"} ↑</a>
    </div>
  );
}
