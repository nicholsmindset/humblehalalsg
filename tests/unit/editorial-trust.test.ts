import { expect, it } from "vitest";
import { allBlogPosts } from "@/lib/cms-blog";
it("keeps archives dated and excludes unconfirmed claims across the publication",async()=>{
 const posts=await allBlogPosts();
 const get=(slug:string)=>posts.find(p=>p.slug===slug)!;
 for(const slug of ['halal-mooncake-singapore','ramadan-singapore-2026-guide','is-it-halal-popular-chains-singapore']){
   expect(get(slug).title+' '+get(slug).dek).toMatch(/archive/i);
 }
 for(const slug of ['what-is-halal-singapore','how-to-check-muis-halal-certification','is-it-halal-how-to-tell-singapore']){
   expect(JSON.stringify(get(slug))).not.toMatch(/if (?:it|the outlet).{0,20}not listed.{0,15}(?:isn|not certified)/i);
 }
 const publicCopy=JSON.stringify(posts);
 expect(publicCopy).not.toMatch(/Ahrefs data shows|AI Overview features|EERN21120013309|FPGX21100001603|FPGX21080001584|EERT20250000522|EERN21120013357|FPGN21120001633|EERT20240000503/);
 expect(get('halal-snacks-singapore').answer).toContain('S$1.59');
 expect(get('prayer-rooms-changi-airport').sections[3].caption).toMatch(/nearby landmark/i);
});
