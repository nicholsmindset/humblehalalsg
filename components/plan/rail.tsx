"use client";

import { useState, useEffect, useRef } from "react";
import { useApp } from "@/components/app-context";
import { exactStation, guideConnections, railMatches, railStations, stationCodes } from "@/lib/rail-data";
import type { Area } from "@/lib/plan";

export { stationCodes };

type Props = {
  areas: Area[];
  choose: (station: string) => void;
  selected?: string;
};

export function RailAssist({ areas, choose, selected }: Props) {
  const { lang, t } = useApp();
  const ms = lang === "ms";
  const [local, setLocal] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [query, filter] = useState("");
  const [origin, setOrigin] = useState("");
  const picker = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function fromStationLink() {
      const code = window.location.hash.split("#").pop()?.match(/^station-([a-z0-9]+)$/i)?.[1];
      const station = code && exactStation(code);
      if (!station || !picker.current) return;
      filter(code);
      setOrigin(station);
      picker.current.open = true;
      setExpanded(true);
      picker.current.querySelector("summary")?.focus();
      picker.current.scrollIntoView({ block: "center" });
    }
    fromStationLink();
    window.addEventListener("hashchange", fromStationLink);
    return () => window.removeEventListener("hashchange", fromStationLink);
  }, []);
  const active = selected ?? local;
  const guides = Array.from(new Set(areas.map((a) => a.station)));
  const matches = railMatches(query);
  const stop = origin || (matches.length === 1 ? matches[0] : "");
  const listed = guides.includes(stop);
  const groups = stop && !listed ? guideConnections(stop, guides) : [];

  function select(name: string) {
    setLocal(name);
    choose(name);
  }

  // The first select filters the article list. Looking up an origin in
  // the second control leaves that list alone until a reader picks a guide.
  return (
    <>
      <label className="stop-select">
        {t("plan.yourStop")}
        <select value={active} onChange={(e) => select(e.target.value)}>
          <option value="">{t("plan.allStops")}</option>
          {guides.map((name) => (
            <option value={name} key={name}>
              {name}
            </option>
          ))}
        </select>
      </label>
      <details ref={picker} onToggle={(event) => setExpanded(event.currentTarget.open)}>
        <summary style={{ cursor: "pointer", minHeight: 44, color: "var(--teal)", fontWeight: 700 }}>
          {ms ? "Cari antara" : "Search all"} {railStations.length}{" "}
          {ms ? "stesen MRT dan LRT" : "MRT and LRT stations"}
        </summary>
        {expanded && (
          <>
            <label className="stop-select">
              {ms ? "Nama atau kod stesen" : "Station name or code"}
              <input
                type="search"
                autoComplete="off"
                placeholder="NS20, Rumbia, CC23"
                value={query}
                onChange={(e) => {
                  filter(e.target.value);
                  setOrigin("");
                }}
              />
            </label>
            {matches.length > 1 && (
              <label className="stop-select">
                {ms ? "Stesen permulaan" : "Starting station"}
                <select value={origin} onChange={(e) => setOrigin(e.target.value)}>
                  <option value="">
                    {ms ? "Pilih stesen" : "Choose a station"} ({matches.length})
                  </option>
                  {matches.map((name) => (
                    <option key={name} value={name}>
                      {name} · {stationCodes(name)}
                    </option>
                  ))}
                </select>
              </label>
            )}
            <div aria-live="polite">
              {!matches.length && (
                <p>
                  {ms
                    ? "Tiada padanan. Cuba nama stesen atau kod lain."
                    : "No match. Try a station name or another code."}
                </p>
              )}
              {stop && (
                <>
                  <p>
                    <strong>
                      {stop} · {stationCodes(stop)}
                    </strong>
                  </p>
                  {listed ? (
                    <button type="button" aria-pressed={active === stop} onClick={() => select(stop)}>
                      {ms ? "Tunjukkan panduan untuk" : "Show guides for"} {stop}
                    </button>
                  ) : (
                    <>
                      <p>
                        {ms
                          ? "Kami belum ada panduan untuk stesen ini."
                          : "We don’t have a guide for this station yet."}{" "}
                        {!!groups.length &&
                          (ms
                            ? "Pilih stesen lain untuk menapis panduan di bawah."
                            : "Choose another station to filter the guides below.")}
                      </p>
                      {groups.map(({ line, via, stops }) => (
                        <div key={line}>
                          <p>
                            <strong>
                              {via ? (ms ? "Tukar di " : "Change at ") + via + " · " : ""}
                              {ms ? "Laluan " : ""}
                              {line}
                              {!ms && !line.endsWith("LRT") ? " Line" : ""}
                            </strong>
                          </p>
                          <div className="pick-tabs">
                            {stops.map((name) => (
                              <button
                                key={name}
                                type="button"
                                aria-pressed={active === name}
                                onClick={() => select(name)}
                              >
                                {name}
                              </button>
                            ))}
                          </div>
                        </div>
                      ))}
                    </>
                  )}
                  <p>
                    <a href="https://www.lta.gov.sg/content/ltagov/en/map/train.html">
                      {ms ? "Semak laluan di peta LTA" : "Check the route on the LTA map"}
                    </a>
                  </p>
                </>
              )}
            </div>
          </>
        )}
      </details>
    </>
  );
}
