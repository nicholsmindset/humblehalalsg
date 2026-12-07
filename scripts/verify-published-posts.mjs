// Check the server-rendered pages readers and crawlers receive after deployment.
import { readdir, readFile } from "node:fs/promises";
import { parseArgs } from "node:util";
import yaml from "js-yaml";

const { values } = parseArgs({ options: {
  date: { type: "string", default: new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Singapore" }).format(new Date()) },
  base: { type: "string", default: "https://www.humblehalal.com" },
} });
const posts = [];
for (const file of await readdir("content/posts")) {
  if (!file.endsWith(".yaml")) continue;
  const entry = yaml.load(await readFile(`content/posts/${file}`, "utf8"), { schema: yaml.JSON_SCHEMA });
  if (["published", "scheduled"].includes(entry.status) && entry.datePublished === values.date && entry.category !== "muslim-travel") {
    posts.push({ path: "/blog/" + file.slice(0, -5), category: "/blog/category/" + entry.category });
  }
}

async function verify() {
  const cache = new Map();
  async function page(path) {
    if (!cache.has(path)) {
      const response = await fetch(new URL(path, values.base), { redirect: "error", signal: AbortSignal.timeout(30000) });
      if (!response.ok) throw new Error(`${path} returned HTTP ${response.status}`);
      const html = (await response.text()).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
      cache.set(path, html);
    }
    return cache.get(path);
  }
  for (const post of posts) {
    const html = await page(post.path);
    if (!/<h1\b/i.test(html)) throw new Error(`Missing article heading on ${post.path}`);
    for (const listing of ["/", "/blog", post.category]) {
      const links = [...(await page(listing)).matchAll(/<a\s[^>]*?\bhref=["']([^"']+)["']/gi)];
      if (!links.some(([, href]) => new URL(href, values.base).href === new URL(post.path, values.base).href)) {
        throw new Error(`${listing} is missing a link to ${post.path}`);
      }
    }
    console.log(`Verified ${post.path} on the homepage, blog and ${post.category}`);
  }
}

if (!posts.length) console.log(`No new public CMS posts dated ${values.date}`);
for (let attempt = 1; posts.length && attempt <= 3; attempt++) {
  try {
    await verify();
    break;
  } catch (error) {
    if (attempt === 3) throw error;
    console.warn(error.message);
    await new Promise(resolve => setTimeout(resolve, 10000));
  }
}
