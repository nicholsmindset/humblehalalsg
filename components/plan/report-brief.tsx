import { MealTool, type MealProps } from "./meal-tool";
import {orderRows,sundaySlug} from "@/lib/reporting";
import {register} from "@/lib/branch-notes";
import type {StopGuide} from "@/lib/plan";
import Link from "next/link";

const ledes:Record<string,[string,string,number][]>={
 "halal-food-jurong-east":[["Jem","Entrance G to Level 2",1],["Westgate","B1 by lift from lobby A",1],["IMM","The sheltered route",2]],
 "halal-food-bugis-arab-street":[["200","Bugis Junction",1],["201","Bugis+ across the bridge",2],["34","Arab Street café",3]],
 "halal-food-suntec-marina-square":[["10am","Early break at Suntec",1],["4pm","Grill buffet rate changes",3],["8.30pm","Last order at The Tree Cafe",4]],
 "halal-food-orchard-road":[["Orchard","Three B4 counters",1],["Somerset","Dim sum opening times",2],["Dhoby Ghaut","Dinner at Plaza Singapura",3]],
 "halal-food-tampines":[["C or D","Two bowls for S$9.80",1],["B","Sunday last orders",3],["F or G","After a swim at the Hub",4]]
};
export function ReportBrief({guide}:{guide:StopGuide}){
 return <><aside className="report-brief" aria-label="Guide shortcuts">
 <div><strong>Singapore food desk</strong><time dateTime={guide.checked}>16 Dec 2026</time></div>
 <nav aria-label="Choose a meal or route">{ledes[guide.slug]?.map(([k,v,i])=><a key={k} href={"#section-"+i}><b>{k}</b><span>{v}</span><span aria-hidden>↓</span></a>)}</nav>
 <a href="#locations">See all {guide.places.length} checked outlets ↓</a>
 <details><summary>How we checked this guide</summary><p>We compared published directions, menus and branch listings with the MUIS record for each unit. Prices are menu examples. Only separately credited visit notes describe an in-person visit.</p><Link prefetch={false} href="/about#checks">Our checks and corrections policy</Link></details>
 </aside>{guide.slug==="halal-food-tampines"&&<MealWidget kind="bowls"/>}</>
}
export function LastOrders(){
 return <section className="report-brief service-comparison" id="last-orders">
 <div><strong>Kitchen hours</strong><time dateTime="2026-12-16">16 Dec 2026</time></div>
 <h2>Can you still order at 9.10pm on Sunday?</h2>
 <p>These three restaurants list a 10pm close. Their last orders tell a different story on an ordinary Sunday.</p>
 <nav aria-label="Compare dining cut-offs">
 <Link href="/blog/halal-food-tampines#section-3"><b>9pm</b><span>Namu Bulgogi · Tampines 1<br/>10 minutes past last order</span><span>→</span></Link>
 <Link href="/blog/halal-food-tampines#section-3"><b>9.30pm</b><span>Haruyama Udon · Tampines 1<br/>20 minutes to order</span><span>→</span></Link>
 <Link href="/blog/halal-food-jurong-east#section-3"><b>9.30pm</b><span>So Pho · Jem<br/>20 minutes to order</span><span>→</span></Link>
 </nav><p>These are published cut-offs. Allow for the queue and confirm public holiday changes. <Link href={"/blog/"+sundaySlug}>Compare all ten kitchens by arrival time →</Link></p>
 </section>
}

export function MealWidget(props: MealProps) {
  return <div data-meal-tool={JSON.stringify(props)}><MealTool {...props}/></div>;
}

export function OrderTable(){
  return <MealWidget kind="sunday" register={register} rows={orderRows.map(({place,last,close})=>({
    ref:place.ref!,name:place.name,location:place.location,source:place.source!,last,close
  }))}/>;
}
