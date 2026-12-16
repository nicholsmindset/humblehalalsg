import {expect,it} from "vitest";
import {orderRows, reports} from "@/lib/reporting";
import {bowlBill,cents,familyTotal,orderWindow} from "@/components/plan/meal-maths";

const example = {adult:"39.90", child:"19.95", min:"5",max:"12",below:"",above:"",fees:""};

it("preserves published cut-offs when a queue consumes the full window",()=>{
  expect(orderWindow(orderRows,40,0)).toEqual({projected:40,orders:8,closing:10});
  expect(orderWindow(orderRows,70,0)).toEqual({projected:70,orders:5,closing:9});
  expect(orderWindow(orderRows,95,0)).toEqual({projected:95,orders:0,closing:6});
  expect(orderWindow(orderRows,70,19).orders).toBe(5);
  expect(orderWindow(orderRows,70,20)).toEqual({projected:90,orders:0,closing:6});
  expect(orderWindow(orderRows,95,45).closing).toBe(0);
});

it("keeps the two Tampines menu examples linked to their exact records",()=>{
  const options=reports["halal-food-tampines"].flatMap(m=>m.options);
  expect(options.find(o=>o.ref==="EERT20240000360")?.menu).toBe("https://www.sukiya.com.sg/menu-gyudon");
  expect(options.find(o=>o.ref==="EERN21120013320")?.menu).toBe("https://www.seoulgarden.com.sg/menu");
});

it("calculates a strict under-ten target, including extras",()=>{
  expect(bowlBill(450,450,"0")).toEqual({total:900,left:100});
  expect(bowlBill(490,490,"0.20")).toEqual({total:1000,left:0});
  expect(bowlBill(490,450,"0.61")).toEqual({total:1001,left:-1});
  for(const invalid of ["","-1","1.007","1e2","$10"]) expect(cents(invalid)).toBeNull();
});

it("keeps unconfirmed rates and charges distinct from free items",()=>{
  expect(familyTotal(2,[8],example,false)).toEqual({adults:7980,kids:1995,subtotal:9975,total:null});
  expect(familyTotal(2,[5,12],{...example,fees:"0"},false).total).toBe(11970);
  expect(familyTotal(2,[4],example,false).error).toContain("below");
  expect(familyTotal(2,[13],example,false).error).toContain("above");
  expect(familyTotal(2,[4,13],{...example,fees:"3.05",below:"0",above:"39.90"},false).total).toBe(12275);
  expect(familyTotal(2,[8],{...example,min:"9",max:"5"},false).error).toContain("band");
  expect(familyTotal(1,[8],{...example,fees:"1.234"},false).total).toBeNull();
});

it("checks the height band separately and ignores unused child fields for adults",()=>{
  const q={...example,min:"90",max:"120",fees:"0"};
  expect(familyTotal(2,[90,120],q,true).total).toBe(11970);
  expect(familyTotal(2,[121],q,true).error).toContain("above");
  expect(familyTotal(2,[91],q,false).error).toContain("band");
  expect(familyTotal(2,[],{...q,child:""},false).total).toBe(7980);
});
