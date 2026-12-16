import holidays from "./holiday-dates.json";
const dates:Record<string,string>=holidays;
export const calendarSource="https://data.gov.sg/datasets/d_8ef23381f9417e4d4254ee8b4dcdb176/view";
export function mealDate(value:string) {
 const day=new Date(value+"T00:00:00Z");
 if(!Number.isFinite(day.getTime())||day.toISOString().slice(0,10)!==value||value<"2026-01-01"||value>"2027-12-31")return;
 const next=new Date(day.getTime()+86400000).toISOString().slice(0,10);
 return {holiday: dates[value],tomorrow:dates[next],nextUnknown:next>"2027-12-31",sunday:day.getUTCDay()===0};
}
