import { afterEach, expect, it, vi } from "vitest";

const { read } = vi.hoisted(() => ({ read: vi.fn() }));
vi.mock("@supabase/supabase-js", () => ({
  createClient: () => ({
    from: () => ({ select: () => ({ like: () => ({ limit: read }) }) }),
  }),
}));

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.resetModules();
  read.mockReset();
});

it("shares concurrent reads, caches for a day and retains the last map on errors", async () => {
  vi.useFakeTimers();
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.test");
  vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "test");
  const { redirectFor } = await import("@/lib/gone-redirect-map");
  const path = "/blog/old";
  read.mockResolvedValueOnce({ data: [{ from_path: path, to_path: "/blog/new" }] })
    .mockResolvedValueOnce({ error: new Error("offline") })
    .mockResolvedValueOnce({ data: [] });
  expect(await redirectFor("/business/old")).toBeNull();
  expect(read).not.toHaveBeenCalled();
  expect(await Promise.all([redirectFor(path), redirectFor(path)])).toEqual(["/blog/new", "/blog/new"]);
  vi.advanceTimersByTime(86_399_999);
  expect(await redirectFor(path)).toBe("/blog/new");
  expect(read).toHaveBeenCalledTimes(1);
  vi.advanceTimersByTime(1);
  expect(await redirectFor(path)).toBe("/blog/new");
  expect(read).toHaveBeenCalledTimes(2);
  vi.advanceTimersByTime(60_000);
  expect(await redirectFor(path)).toBeNull();
  expect(read).toHaveBeenCalledTimes(3);
});
