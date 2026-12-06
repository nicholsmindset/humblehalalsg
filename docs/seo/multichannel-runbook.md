# Multi-channel CMS — Runbook

How to operate the CMS-as-content-engine pieces. Built in phases (see
`docs/seo/cms-improvements.md` for the roadmap). Everything **fails soft** without its keys.

## Editorial images for blog posts

Choose a feature image specific to the article and a distinct image for each even-numbered body section (H2 2, 4, 6 and onward). Use authentic photographs of the subject, an original factual diagram, or a high-quality original editorial illustration. Inspect the actual image and its desktop and mobile crops.

In Keystatic, upload the approved files or reference files under `public/blog/`. Add a descriptive feature alt and visible credit. For each section figure, describe what the reader sees in its alt text and explain its relevance in the caption. Record the creator and reuse basis on every image. For third-party work, preserve the original source and licence or permission record; include clickable source and licence links as required. For original photography or diagrams, credit Humble Halal and identify the work as original. Keep an unfinished article in draft until the images are ready.

ChatGPT Images can illustrate concepts. Inspect the actual final artwork for accuracy, visual artefacts, legibility and article-specific detail. Credit it visibly as “Original editorial illustration by Humble Halal, created with ChatGPT Images.” An illustration cannot substantiate the appearance of a named restaurant, its dishes, a product, an actual visit or test, or halal certification. Use real evidence for those claims.

Run `npm run check:content` before scheduling or publishing. It checks image coverage, resolution, repeated images, retired stock assets and provenance alongside the other article checks. Exact subject, authenticity, permission and crop quality require editorial review. For the historical report of Unsplash hotlinks, run `npm run gen:blog-images -- --check`.

## Phase 1 — recap (shipped)
Per-post SEO overrides (`metaTitle`/`metaDescription`/`canonicalUrl`/`noindex`/`socialImage`), Authors
collection + `Person` schema, and the `check:content` CI validator. See `docs/seo/cms-improvements.md`.

## Phase 3 — Distribution + OG cards (shipped)

- **RSS feed** at `/blog/feed.xml` (RSS 2.0, live posts only, hero enclosures). Discoverable via
  `<link rel="alternate" type="application/rss+xml">` in every page head.
  - **Newsletter (primary):** point **Beehiiv's RSS-to-email** automation at
    `https://www.humblehalal.com/blog/feed.xml` — no code, sends each new post automatically.
- **OG card factory:** shared `components/og/card.tsx`; `/blog/[slug]/opengraph-image` renders a
  branded card. Posts default to their hero photo for social; pin the card (or any image) per-post via
  the `socialImage` override. Reuse `OgCard` for is-halal/pSEO cards next.
- **Newsletter digest:** Beehiiv native RSS-to-email pointed at `/blog/feed.xml` is the ONE
  publishing path (dashboard config, no code). The old `weekly-digest` cron + `beehiivBroadcast()`
  webhook direct-send were removed 2026-07 — they never sent (`BEEHIIV_BROADCAST_URL` was never set).
- **IndexNow ping-on-publish:** `lib/indexnow.ts` + `/api/cron/indexnow` submit the day's newly-live
  URLs to Bing/Yandex. The daily `blog-publish.yml` curls it after deploy (needs `CRON_SECRET`). Set
  `INDEXNOW_KEY` to activate (verified via `/indexnow-key.txt`); else it no-ops.

**Env to activate:** `INDEXNOW_KEY` for fast indexing, `CRON_SECRET` for the workflow ping.
All degrade gracefully when unset.

## Phase 4 — Growth loops (shipped)

- **SEO/GEO scan workflow:** `.github/workflows/claude-seo-scan.yml` (monthly + dispatch, gated on
  `CLAUDE_JOBS_ENABLED` + `ANTHROPIC_API_KEY`) runs the **report-only** `seo-scan.md` and opens a PR
  with `reports/`. Feeds the roadmap/content calendar — makes no edits. Needs the **Ahrefs MCP** on the
  runner for real data (hosted runners lack it → run on a connected/self-hosted runner or interactively).
- **Social auto-posting outbox (approval-gated):** `supabase/migrations/0077_social_outbox.sql` +
  `lib/social-outbox.ts`. `/api/cron/social-enqueue` queues each day's newly-live post as
  **`pending_approval`** (caption from the post, image = its OG card); a human flips rows to
  `approved`; `/api/cron/social-dispatch` (every 6h) POSTs approved rows to `SOCIAL_WEBHOOK_URL`
  (Buffer/Meta/custom) and marks them sent. **Never auto-posts** — unapproved rows are never sent.
  Both crons registered in `vercel.json`.

**Env to activate:** `SOCIAL_WEBHOOK_URL` (+ optional `SOCIAL_WEBHOOK_SECRET`) for social sends; apply
migration `0077`. Approve rows in the `social_outbox` table (or a future admin view). No keys → the
outbox still queues + logs but dispatch no-ops.

## Deploy ops note (Jul 2026)
Production deploys run via `.github/workflows/deploy.yml` (push to master + manual dispatch) and
require a valid `VERCEL_TOKEN` repo secret. If every deploy fails within seconds at the token gate,
the secret value is malformed or stale — update it (Settings → Secrets and variables → Actions →
`VERCEL_TOKEN`, paste the raw token, no quotes) and re-run. When rotating the token, put the
replacement into the secret **first**: the daily blog auto-publish (`blog-publish.yml`) depends on
this deploy path. A one-off `vercel_token_override` dispatch input also exists for emergencies
(masked in logs; revoke the token after use).
