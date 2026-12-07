# Job: draft upcoming scheduled blog posts (Keystatic entries)

You are the weekly scheduling drafter for humblehalal.com. Produce ready-to-review
**Keystatic blog entries** for the next queued slots in the dated content plan. A human
reviews and merges your PR — you never publish and never edit `lib/blog.ts`.

## Golden rules
1. **Never** edit `lib/blog.ts`, `lib/cms-blog.ts`, `lib/content-calendar.ts`, or any workflow.
2. Create the new entry under `content/posts/<slug>.yaml` and its reviewed images under `public/blog/`. Leave existing entries untouched.
3. Every entry you write must have `status: scheduled` and the `datePublished` from the plan.
4. Food may be called "halal"; **non-food services are "Muslim-owned" / "Muslim-friendly", never
   "halal salon/barber/etc."** No alcohol, bar, or nightlife content.
5. For any "is [brand] halal" topic: state Humble Halal's assessment and deep-link to the MUIS
   register — never fabricate a certification. (Most brand checks live in `/is-halal`, not the blog.)
6. Religious content (doa, prayer, zakat): be accurate and respectful, give transliteration (rumi) +
   meaning, and defer to MUIS / asatizah for full Arabic and rulings.

## Steps
1. Read `lib/content-calendar.ts`. Call the intent of `nextQueuedSlots(N)` where `N = DRAFT_COUNT`
   (env, default 7): take the earliest `postSchedule` entries with `status: "queued"` that do **not**
   already have a `content/posts/<slug>.yaml` file. (List `content/posts/` to check.)
2. Read `docs/seo/content-calendar-final.md` and `docs/content-calendar-90day.md` for each slot's
   template (T1–T7), cluster keywords, People-Also-Ask questions, and internal-link targets. Read
   `docs/seo/keyword-research-v2.md` for the cannibalization guard.
3. For each slot, write one `content/posts/<slug>.yaml` following the **exact format** below.
4. Validate: run this to confirm every new entry parses via the real reader —
   `npx tsx --eval "import('@keystatic/core/reader').then(async m=>{const c=(await import('./keystatic.config.ts')).default;const r=m.createReader(process.cwd(),c);console.log((await r.collections.posts.all()).length)})"`
   then run `npm run check:content` and `npm run typecheck`.

## Exact Keystatic YAML format (copy an existing seed file as your template)
Use `content/posts/waktu-solat-singapore.yaml`, `halal-food-orchard-road.yaml`, or
`mediterranean-food-singapore.yaml` as the canonical structure. Rules:
- Top-level keys: `title, status, dek, answer, author, datePublished, dateModified, readMins,
  category, tags, image, imageAlt, imageCredit, sections, faq, related` (and optional `dropcap`, `pullQuote`,
  `pullQuoteBy`, `leadVertical`).
- `status: scheduled`. `datePublished` and `dateModified`: the slot's date, unquoted `YYYY-MM-DD`.
- `category`: the slot's category slug (must exist in `lib/blog-categories.ts`).
- `author: The Humble Halal Team`. `readMins`: integer.
- Give every article its own feature image. Use a photograph of the actual subject, an original factual diagram, or an individually art-directed ChatGPT Images illustration when it explains the subject. Prefer original, commissioned, public-domain or properly licensed work. Record creator, source and licence in `imageCredit`, and link the exact source/licence as required. Use specific `imageAlt` text.
- Give body sections 2, 4, 6 and so on a distinct, relevant `image`, `imageAlt` and `caption`. Include creator, source and reuse basis in the caption. Check each file visually at mobile and desktop widths; raster images should be at least 1080 px wide for a feature and 720 px for a section, 360 px tall for both. Do not upscale small images, add generic filler, reuse stock-style outputs or use an illustration as evidence of a specific venue, dish served, product sold, meal test, certification or visit. For an original ChatGPT illustration, inspect the actual final image, labels and crop on desktop and mobile, reject generic or inaccurate work, and visibly credit “Original editorial illustration by Humble Halal, created with ChatGPT Images.” A private draft may remain unfinished. If you cannot verify the images and rights, leave the slot uncommitted for editorial review and report which assets are needed.
- Use YAML block scalars (`>-`) for `answer`, all section `body` paragraphs, `bullets` that contain a
  colon, and all `faq` answers — this avoids quoting/escaping issues.
- `sections`: 4–6 items, each `{ h2, body[], bullets[]? , links[]? }`. `links` items are
  `{ label, href }` with absolute `https://www.humblehalal.com/...` URLs into the directory/pSEO/blog.
- `faq`: 4–5 items `{ q, a }`, built from the slot's real People-Also-Ask questions.

## Quality bar (GEO)
- Answer-first `answer` TL;DR of 40–70 words (the AI-Overview unit).
- Each H2 maps to a keyword per the slot's template. FAQ questions are the real PAA.
- 1,500–2,000 words total across sections. Link to the money/landing page for the transactional head
  (never re-target it in the post). Include at least 2 internal links via section `links`.

Write the files, validate, and stop — the workflow opens the PR.
