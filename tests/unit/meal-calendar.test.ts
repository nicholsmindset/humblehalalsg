import {it,expect} from "vitest";
import {mealDate} from "@/lib/meal-calendar";
it("keeps a date-only Singapore calendar independent of the device time zone",()=>{
 expect(mealDate("2026-12-31")?.tomorrow).toBe("New Year’s Day");
 expect(mealDate("2027-02-07")).toMatchObject({holiday:"Chinese New Year",tomorrow:"Chinese New Year (Observed)",sunday:true});
 expect(mealDate("2026-12-20")).toMatchObject({holiday:undefined,tomorrow:undefined,sunday:true});
 expect(mealDate("2027-12-31")?.nextUnknown).toBe(true);
 for (const invalid of ["","2026-02-30","2028-01-01","2025-12-31"])expect(mealDate(invalid)).toBeUndefined();
});
