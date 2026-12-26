"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { findOutlets, matchesBrand, outletChecks, searchTerms } from "@/lib/outlet-finder";

const directory = "https://halal.muis.gov.sg/halal/establishments";
const pageSize = 6;
type Guide = { name: string; path: string };

export default function BranchFinder({ guides }: { guides: Guide[] }) {
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const input = useRef<HTMLInputElement>(null);
  const terms = searchTerms(query);
  const results = findOutlets(terms);
  const guideMatches = guides.filter(guide => matchesBrand(guide.name, terms));
  function change(value: string) {
    setQuery(value);
    setLimit(pageSize);
  }
  return (
    <section className="be-finder" aria-labelledby="be-finder-title">
      <h2 id="be-finder-title">Which branch?</h2>
      <p id="be-finder-note">
        Search {outletChecks.length} dated checks by outlet or MUIS reference.
        Match the exact unit and service before ordering.
      </p>
      <label htmlFor="be-branch">Brand, mall, unit or postcode</label>
      <div className="be-search-controls">
        <input
          id="be-branch"
          ref={input}
          type="search"
          autoComplete="off"
          spellCheck={false}
          aria-describedby="be-finder-note"
          placeholder="Try Mr Bean or NEX"
          value={query}
          onChange={(event) => change(event.target.value)}
        />
        <button type="button" onClick={() => { change(""); input.current?.focus(); }}>
          Clear
        </button>
      </div>
      {!terms.length && (
        <div className="be-examples" role="group" aria-label="Try a search">
          {["Waterway Point", "NEX", "Pasir Ris", "Hawker"].map(term => (
            <button key={term} type="button" onClick={() => change(term)}>{term}</button>
          ))}
        </div>
      )}
      <p role="status">
        {terms.length > 0 && (
          results.length
            ? "Showing " + Math.min(limit, results.length) + " of " + results.length +
              (results.length === 1 ? " outlet" : " outlets")
            : "No match in this selection. Halal status is undetermined here. Try a postcode or check MUIS."
        )}
      </p>
      {guideMatches.length > 0 && guideMatches.length <= 3 && (
        <nav className="be-guide-links" aria-label="Related brand guides">
          {guideMatches.map(guide => (
            <Link prefetch={false} key={guide.path} href={guide.path}>
              Read the {guide.name} guide →
            </Link>
          ))}
        </nav>
      )}
      {results.length > 0 && (
        <ul>
          {results.slice(0, limit).map((item) => (
            <li key={item.ref}>
              <h3>{item.name}</h3>
              <p>{item.address}</p>
              <p>{item.scope} · Checked <time dateTime={item.date}>{item.label}</time></p>
              <details>
                <summary>View MUIS details<span className="sr-only"> for {item.name} at {item.address}</span></summary>
                <p>{item.business} · {item.ref}</p>
                <p>Search MUIS for <strong>{item.lookup ?? item.postcode}</strong>.{" "}
                  {item.registeredUnit && <>The directory gives {item.registeredUnit}. </>}
                  {item.scope === "Hawker"
                    ? "Match the individual stall or serving line."
                    : "Match the business name, unit and service."}
                </p>
                <a href={item.source}>Check outlet location ↗</a>
              </details>
              {item.route && (
                <Link href={item.route} prefetch={false}>
                  {item.route.startsWith("/plan/breakfast") ? "See breakfast hours"
                    : item.route.startsWith("/is-halal/") ? "Read the branch check"
                    : "Find this stop in the guide"} →
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}
      {results.length > limit && (
        <button type="button" onClick={() => setLimit(limit + pageSize)}>Show more outlets</button>
      )}
      <a href={directory}>Search the MUIS directory ↗</a>
    </section>
  );
}
