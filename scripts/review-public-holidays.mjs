// Optional local editorial check only. Never run during rendering, builds or on a schedule.
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const endpoint="https://data.gov.sg/api/action/datastore_search?resource_id=d_8ef23381f9417e4d4254ee8b4dcdb176&limit=500";
const normalise=s=>s.replace(/[’‘]/g,"'").replace(/\s+/g," ").trim().toLowerCase();
export function compare(payload,reviewed){
  const rows=payload?.result?.records;
  if(!payload?.success||!Array.isArray(rows)||!rows.length||Number(payload.result.total)!==rows.length)throw Error("Incomplete dataset. Keep reviewed dates.");
  const received=new Map();
  for(const row of rows){
    const values=Object.fromEntries(Object.entries(row).map(([key,value])=>[key.toLowerCase(),value]));
    const {date,holiday}=values;
    if(typeof date!=="string"||typeof holiday!=="string"||!holiday.trim()||!/^\d{4}-\d{2}-\d{2}$/.test(date)||new Date(date+"T00:00:00Z").toISOString().slice(0,10)!==date)throw Error("Check dataset columns or invalid date.");
    if(date<'2026-01-01')continue;
    if(received.has(date))throw Error("Duplicate date. Review the source.");
    received.set(date,holiday);
  }
  if(!received.size)throw Error("Dataset outside review window.");
  const changes=[];
  for(const key of new Set([...Object.keys(reviewed),...received.keys()])){
    const prior=reviewed[key]||"", now=received.get(key)||"";
    if(normalise(prior)!==normalise(now))changes.push({date:key,prior,now});
  }
  return changes;
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
  const res=await fetch(endpoint,{signal:AbortSignal.timeout(15000),headers:process.env.DATA_GOV_SG_KEY?{"x-api-key":process.env.DATA_GOV_SG_KEY}:{}});
  if(!res.ok)throw Error("Data.gov.sg "+res.status+". Retain reviewed snapshot.");
  const diff=compare(await res.json(),JSON.parse(await readFile(new URL("../lib/holiday-dates.json",import.meta.url),"utf8")));
  console.table(diff);
  if(diff.length)process.exitCode=1;
}
