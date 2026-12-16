"use client";
import { useState } from "react";
import { calendarSource, mealDate } from "../../lib/meal-calendar";

export function Holiday(){
 const [date,setDate]=useState("");
 const info=mealDate(date);
 return <section id="holiday" className="hh-calendar" aria-labelledby="date-head">
  <div><span>Singapore · 2026–27</span><h2 id="date-head">Could holiday hours affect dinner?</h2>
  <label>Choose your dining date<input type="date" min="2026-01-01" max="2027-12-31" value={date} onChange={e=>setDate(e.target.value)}/></label></div>
  <div><div role="status" aria-live="polite">{!info?
    <p>{date?"Choose a date in 2026 or 2027.":"Check public holidays and the day before. Allow time to confirm last orders, buffet prices and any holiday surcharge."}</p>:
    <>
    {info.holiday&&<p><strong>{info.holiday}</strong> Check the holiday menu, seating times and any surcharge with the branch.</p>}
    {info.tomorrow&&<p>Tomorrow is listed as <strong>{info.tomorrow}</strong>. Ask whether special eve hours apply tonight.</p>}
    {info.nextUnknown&&<p>The next day is beyond this calendar. Check New Year’s Eve arrangements directly.</p>}
    {!info.holiday&&!info.tomorrow&&!info.nextUnknown&&<p>No public holiday is listed for this date or the next day. {info.sunday?"Compare Sunday last orders and add time for the queue.":"Confirm that the kitchen serves your meal at the time you plan to arrive."}</p>}
    </>}</div>
  <small>These dates do not confirm opening hours. Based on <a href={calendarSource}>Ministry of Manpower public holidays via data.gov.sg</a>, checked 16 Dec 2026. <a href="https://data.gov.sg/open-data-licence">Singapore Open Data Licence</a>.</small></div>
 </section>
}
