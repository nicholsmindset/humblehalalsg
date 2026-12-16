import "server-only";
import data from "./reporting-data.json";
import { pick } from "./branch-notes";
import type { Place, StopGuide } from "./plan";
import type { BlogPost } from "./blog";

export const researchDay="2026-12-16";
type Building={name:string;address:string;station:string;approach:string;decision:string;source:string;
 options:{name:string;unit:string;detail:string;ref:string;hours:string;source:string;menu?:string}[]};
export const neighbourhoods=data.districts;
export const reports:Record<string,Building[]>=data.features;
const names:Record<string,string>={
 "halal-food-jurong-east":"Jurong East",
 "halal-food-bugis-arab-street":"Bugis and Arab Street",
 "halal-food-suntec-marina-square":"Suntec City and Marina Square",
 "halal-food-orchard-road":"Orchard Road",
 "halal-food-tampines":"Tampines",
};
export const regionalUrl=(m:typeof neighbourhoods[number])=>"/plan/regions/"+m.region+"#"+m.id;
export function branchRows(m:Building,slug:string):Place[]{
 return m.options.map(o=>({id:"branch|"+o.ref, name:o.name,ref:o.ref,source:o.source,checked:researchDay,slug,
 station:m.station,location:m.name+" · "+o.unit+" · "+m.address,detail:o.detail,group:m.name,
 ...(o.hours?{hours:o.hours}:{}),...(o.menu?{menu:o.menu}:{})}));
}
export function reportGuide(p:BlogPost):StopGuide|undefined{
 const buildings=reports[p.slug];
 if(p.noindex||!buildings)return;
 const places=buildings.flatMap(m=>branchRows(m,p.slug));
 if(p.slug==="halal-food-bugis-arab-street")places.push({...pick("arab",p.slug),group:"Arab Street"});
 return {slug:p.slug,checked:researchDay,label:names[p.slug],places};
}
export const mallChecks:StopGuide[]=neighbourhoods.map(m=>({label:m.name,slug:regionalUrl(m),checked:researchDay,places:branchRows(m,regionalUrl(m))}));

// Minutes from 8pm, for a Sunday that is neither a holiday nor its eve.
// Match by certificate to preserve the unit and evidence across the two pages.
export const sundaySlug = "halal-food-singapore-last-orders";
const times: [string, number, number][] = [
  ["EERN21070012677",90,120], ["EERN22020013483",90,120],
  ["EERT20220000951",90,120], ["EERT20250000627",90,120],
  ["EERT26020000074",90,120], ["EERN21040012289",60,90],
  ["EERT20240001277",60,90], ["EERT20240001289",60,120],
  ["EERT20220000399",30,60], ["EERT20240000398",30,90],
];
const sampled = [
  ...Object.entries(reports).flatMap(([slug, malls])=>malls.flatMap(m=>branchRows(m,slug))),
  ...mallChecks.flatMap(g=>g.places),
];
export const orderRows = times.map(([ref, last, close])=>{
  const place = sampled.find(p=>p.ref===ref);
  if(!place?.source) throw new Error("Recheck Sunday source for " + ref);
  return {place,last,close};
});
export function clock(minutes:number){
  const min=minutes%60;
  return String(8+Math.floor(minutes/60))+(min?"."+String(min).padStart(2,"0"):"")+"pm";
}
