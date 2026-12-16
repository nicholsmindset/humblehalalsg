/* This publication only resolves article redirects. Reuse successful reads
   for a day per warm instance and retry transient failures after a minute. */
import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const TTL_MS = 86_400_000;

let redirects = new Map<string, string>();
let refreshAfter = 0;
let pending: Promise<void> | undefined;

async function refresh() {
  if (!url || !anon) return;
  try {
    const sb = createClient(url, anon, { auth: { persistSession: false } });
    const { data, error } = await sb.from("redirects").select("from_path, to_path")
      .like("from_path", "/blog/%").limit(5000);
    if (error) throw error;
    const next = new Map<string, string>();
    for (const r of data ?? []) {
      if (r.from_path && r.to_path) next.set(String(r.from_path), String(r.to_path));
    }
    redirects = next;
    refreshAfter = Date.now() + TTL_MS;
  } catch {
    // Keep the last successful snapshot. The publication must survive DB outages.
    refreshAfter = Date.now() + 60_000;
  }
}

export async function redirectFor(pathname: string): Promise<string | null> {
  if (!url || !anon || !pathname.startsWith("/blog/")) return null;
  if (Date.now() >= refreshAfter) {
    pending ??= refresh().finally(() => { pending = undefined; });
    await pending;
  }
  return redirects.get(pathname) ?? null;
}
