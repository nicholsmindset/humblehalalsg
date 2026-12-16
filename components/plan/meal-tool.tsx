"use client";
import Link from "next/link";

import { useState } from "react";
import { bowlBill, cents, familyTotal, orderWindow, type Quote } from "./meal-maths";

type Kitchen = {name:string; location:string; ref:string; source:string; last:number; close:number};
export type MealProps = {kind:"family"} | {kind:"bowls"} | {kind:"sunday"; rows:Kitchen[]; register:string};

export function MealTool(props: MealProps) {
  if (props.kind === "family") return <Family />;
  if (props.kind === "bowls") return <Bowls />;
  return <Sunday {...props} />;
}

const money = (value: number) => "S$" + (value / 100).toFixed(2);
const range = (first: number, last: number) =>
  Array.from({length:last-first+1},(_,i) => i+first).map(n => <option key={n} value={n}>{n}</option>);

// Singapore local time, offset in minutes from 8pm. The selected window ends before midnight.
function clock(t:number) {
  const m = t % 60;
  return String(8 + Math.floor(t / 60)) + (m ? "." + String(m).padStart(2, "0") : "") + "pm";
}

function Sunday({rows, register}: Extract<MealProps,{kind:"sunday"}>) {
  const [arrival,setArrival] = useState(70);
  const [wait,setWait] = useState(0);
  const {projected,orders,closing} = orderWindow(rows,arrival,wait);
  return <section className="order-table" aria-label="Sunday kitchen hours">
    <fieldset>
      <legend>When will you reach the restaurant?</legend>
      {[40,70,95].map(t => <label key={t}><input type="radio" name="arrival" value={t}
        checked={arrival===t} onChange={() => setArrival(t)}/> {clock(t)}</label>)}
    </fieldset>
    <div className="meal-wait">
      <label htmlFor="order-wait">Allow for the queue <strong>{wait} min</strong></label>
      <input type="range" id="order-wait" min="0" max="45" step="5" value={wait}
        aria-valuetext={wait + " minutes"} onChange={e => setWait(+e.currentTarget.value)} />
      <small>Choose your own allowance. No live queue data.</small>
    </div>
    <div aria-live="polite" aria-atomic="true">
      <p><strong>{orders} of {rows.length}</strong> before last order at {clock(projected)}. {closing} list a later close.
        {!orders && " Try arriving earlier. None in this sample has time left to order."}</p>
    </div>
    <table>
      <caption>Regular Sunday · Singapore time · 16 Dec 2026</caption>
      <thead><tr><th scope="col">Branch and source</th><th scope="col">Last order</th><th scope="col">Close</th></tr></thead>
      <tbody>{rows.map(({ref,name,location,source,last,close})=><tr key={ref}>
        <th scope="row"><a href={source}>{name}</a><span>{location}</span><small>MUIS {ref}</small></th>
        <td>{clock(last)}<small className={last>projected?"early":"late"}>
          {last>projected ? (last-projected)+" min left" : last===projected ? "At cut-off" : "Past cut-off"}</small></td>
        <td>{clock(close)}</td>
      </tr>)}</tbody>
    </table>
    <p>Use these dine-in times outside public holidays and their eves. Arriving at the deadline leaves no time to order. A kitchen can stop seating guests earlier.</p>
    <p>Tap a restaurant name for hours. Use the unit and reference to <a href={register}>check the MUIS listing</a>.</p>
  </section>;
}

function Bowls() {
  const [a, setA] = useState(490), [b,setB] = useState(490), [extras,setExtras] = useState("0");
  const bill = bowlBill(a,b,extras);
  return <section className="meal-box" id="under-ten" aria-labelledby="under-ten-title">
    <span className="meal-kicker">Under S$10 challenge · Tampines</span>
    <h2 id="under-ten-title">Two beef bowls. How much is left?</h2>
    <p>Try two gyudon sizes on SUKIYA’s Singapore menu. GST is included and there’s no service charge. Enter any extras for both bowls together.</p>
    <div className="meal-grid">
      {[a,b].map((value,i) => <label key={i}>Bowl {i+1}
        <select value={value} onChange={e => (i ? setB : setA)(+e.currentTarget.value)}>
          <option value="450">Small · S$4.50</option>
          <option value="490">Medium · S$4.90</option>
        </select>
      </label>)}
      <label>Extras (S$)
        <input inputMode="decimal" value={extras} maxLength={8} onChange={e=>setExtras(e.currentTarget.value)} />
      </label>
    </div>
    <div className="meal-result" aria-live="polite" aria-atomic="true">
      {bill ? <><strong>{money(bill.total)} for two</strong>
        {bill.left === 0 ? "Exactly S$10. One cent less would beat the target." :
          bill.left > 0 ? money(bill.left)+" below S$10." : money(-bill.left)+" over S$10."}</> :
          "Enter a non-negative price with up to two decimal places. Use 0 for no extras."}
    </div>
    <p className="meal-note">Menu estimate · 16 Dec 2026. No purchase or receipt. Check for price changes and branch availability.</p>
    <div className="meal-links">
      <a href="https://www.sukiya.com.sg/menu-gyudon">Check the menu</a>
      <Link prefetch={false} href="/blog/halal-food-tampines#branch-EERT20240000360">Century Square #01-21 · branch record</Link>
    </div>
  </section>;
}

const blank: Quote = {adult:"",child:"",min:"",max:"",below:"",above:"",fees:""};
const example: Quote = {...blank, adult:"39.90", child:"19.95", min:"5",max:"12"};

function Family() {
  const [adults,setAdults] = useState(2);
  const [kids,setKids] = useState([8]);
  const [height,setHeight] = useState(false);
  const [quotes,setQuotes] = useState([example,blank]);
  const [confirmed,setConfirmed] = useState(false);
  const costs = quotes.map(q => familyTotal(adults,kids,q,height));
  const comparable = costs.every(c => c.total != null);
  function edit(i:number, k:keyof Quote, value:string) {
    setQuotes(quotes.map((q,j)=> i===j ? {...q,[k]:value} : q));
    setConfirmed(false);
  }
  function changeUnit(h:boolean) {
    if (height===h) return;
    setHeight(h);
    setKids(kids.map(()=>h ? 110 : 8));
    setQuotes([blank,blank]);
    setConfirmed(false);
  }
  function reset(useExample:boolean) {
    setHeight(false); setAdults(2); setKids([8]);
    setQuotes([useExample?example:blank,blank]);
    setConfirmed(false);
  }
  return <section className="meal-box" id="family" aria-labelledby="family-title">
    <span className="meal-kicker">Family buffet calculator</span>
    <h2 id="family-title">What does your whole table pay?</h2>
    <p>Use one party for two offers. For example, Seoul Garden’s weekend Premium menu lists S$39.90 per adult and S$19.95 for ages 5–12 before service and GST. Two adults with one eligible child start at S$99.75.</p>
    <p className="meal-note">Menu estimate · 16 Dec 2026. <a href="https://www.seoulgarden.com.sg/menu">Recheck the sitting and proof of age</a> or <Link prefetch={false} href="/blog/halal-food-tampines#branch-EERN21120013320">see the Tampines Mall branch record</Link>. Confirm holiday terms.</p>
    <div className="meal-links">
      <button type="button" onClick={()=>reset(true)}>Load weekend example</button>
      <button type="button" onClick={()=>reset(false)}>Clear prices</button>
    </div>
    <div className="meal-grid">
      <label>Adults<select value={adults} onChange={e=>{setAdults(+e.currentTarget.value);setConfirmed(false)}}>{range(1,12)}</select></label>
      <label>Children<select value={kids.length} onChange={e=>{
        const count=+e.currentTarget.value;
        setKids(Array.from({length:count},(_,n)=>kids[n]??(height?110:8))); setConfirmed(false);
      }}>{range(0,6)}</select></label>
      {!!kids.length && <label>Band rule<select value={height?"height":"age"} onChange={e=>changeUnit(e.currentTarget.value==="height")}>
        <option value="age">Age in years</option><option value="height">Height in cm</option>
      </select></label>}
      {kids.map((n,i)=><label key={i}>Child {i+1} ({height?"cm":"years"})
        <select value={n} onChange={e=>{const v=+e.currentTarget.value; setKids(kids.map((k,j)=>j===i?v:k));setConfirmed(false)}}>
          {range(height?35:0,height?210:18)}
        </select>
      </label>)}
    </div>
    <p className="meal-note">Use the same rule for both offers. Changing the rule clears prices. Band limits include both ends. Check free places, height limits and paying-adult conditions. Figures stay in this page.</p>
    <p>Enter rates in Singapore dollars. Add all fees, service charge and GST for the table in one amount. Use 0 only if the rate is confirmed free or all charges are already included.</p>
    <div className="meal-offers">
      {quotes.map((q,i)=>{
        const c=costs[i];
        function field(k:keyof Quote,label:string,integer=false) {
          return <label>{label}
            <input inputMode={integer?"numeric":"decimal"} maxLength={integer?3:8} placeholder="Unknown"
              value={q[k]} onChange={e=>edit(i,k,e.currentTarget.value)} />
          </label>;
        }
        return <fieldset key={i}>
          <legend>Offer {i?"B":"A"}</legend>
          <div className="meal-grid">
            {field("adult","Per adult")}
            {!!kids.length && <>
              {field("child","Per child")}
              {field("min","Band from",true)}
              {field("max","Through",true)}
              {q.min!=="" && kids.some(n=>n<+q.min) && field("below","Each below band")}
              {q.max!=="" && kids.some(n=>n>+q.max) && field("above","Each above band")}
            </>}
          </div>
          {field("fees","Total extra charges")}
          <div aria-live="polite" aria-atomic="true" className="meal-breakdown">
            {c.error ? c.error : <>
              <span>Adults {money(c.adults)}</span>
              {!!kids.length && <span>Children {money(c.kids)}</span>}
              <strong>Subtotal {money(c.subtotal)}</strong>
              {c.total!==null?<strong>Total {money(c.total)}</strong>:
                q.fees.trim()!=="" && cents(q.fees)===null ? "Check extra charges." : "Total pending charges."}
            </>}
          </div>
        </fieldset>;
      })}
    </div>
    <label className="meal-terms"><input type="checkbox" disabled={!comparable} checked={confirmed}
      onChange={e=>setConfirmed(e.currentTarget.checked)}/>I checked the sitting, inclusions and applicable rates for both offers.</label>
    <div className="meal-result" aria-live="polite">
      {confirmed && costs[0].total!=null && costs[1].total!=null ?
        costs[0].total===costs[1].total ? "Both totals match." :
        "Offer "+(costs[0].total<costs[1].total?"A":"B")+" costs "+money(Math.abs(costs[0].total-costs[1].total))+" less for your table." :
        comparable ? "Confirm the terms above to compare." : "Complete both offers to compare. Missing prices stay unknown."}
    </div>
  </section>;
}
