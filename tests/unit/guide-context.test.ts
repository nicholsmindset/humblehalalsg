import { it, expect } from "vitest";
import { allBlogPosts } from "@/lib/cms-blog";
import { guideContext } from "@/lib/guide-context";
import type { BlogPost } from "@/lib/blog";

const links = (post: BlogPost) =>
  post.sections.flatMap(s => (s.links ?? []).map(l =>
    l.href.replace(/^https:\/\/www\.humblehalal\.com(?=\/)/i, "").split(/[?#]/)[0],
  ));

it("connects related sections while preserving the article and its existing links", async () => {
  const posts = await allBlogPosts();
  const from = posts.find(p => p.slug === "halal-food-jewel-changi-airport")!;
  const target = posts.find(p => p.slug === "prayer-rooms-changi-airport")!;
  expect(links(from)).toContain("/blog/" + target.slug);
  expect(links(target)).toContain("/blog/" + from.slug);
  expect(guideContext(from)).toEqual(from);
  const section = {h2: "Planning a prayer stop", body: ["After the flight."]};
  const source = {...from, sections:[section]};
  expect(guideContext(source,0,[source,{...target,noindex:true}])).toEqual(source);
  const linked = {...source,sections:[{...section,links:[{label:"Terminal directions",href:"https://www.humblehalal.com/blog/"+target.slug+"#section-2"}]}]};
  expect(guideContext(linked)).toEqual(linked);
  expect(guideContext({...source,sections:[{h2:"Shopping at Jewel"}]}).sections).toEqual([{h2:"Shopping at Jewel"}]);
});

it("avoids directing readers to seasonal holds or historical chain verdicts", async () => {
  const posts = await allBlogPosts();
  const excluded = new Set(["halal-mooncake-singapore","is-it-halal-popular-chains-singapore","ramadan-singapore-2026-guide"]);
  for (const p of posts) {
    for (const url of links(p)) {
      if (url.startsWith("/blog/")) expect(excluded.has(url.slice(6)), p.slug+" → "+url).toBe(false);
    }
  }
  const doa = posts.find(p=>p.slug==="doa-buka-puasa-niat-puasa")!;
  expect(links(doa)).toContain("/plan/ramadan-2027");
});
