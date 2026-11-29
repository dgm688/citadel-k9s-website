# SEO implementation report — 29 Nov 2026

Scope: the brief "Advanced SEO growth & organic dominance". Audit first, then the
highest-impact, lowest-risk changes. Measurement log: `docs/seo/CHANGELOG.md`.

## 1. Baseline (GSC, 27 Aug – 26 Nov 2026)

231 clicks · 13,249 impressions · 1.74% CTR · avg position 7.89. Kenya 88.3% of
clicks, mobile 75.8%. Monthly clicks 2 → 25 → 81 → 123 (Nov 1–26).
Impressions per day rose from 86 (22 Sep–21 Oct) to 262 (23 Oct–26 Nov) while
site CTR held at ~1.8–2.0%, so the growth so far is reach, not snippet quality.

## 2. Audit findings

**Working correctly, left alone:** Next.js 15 App Router, static generation;
per-page canonicals via `pageMeta()`; `robots.txt` allows all and lists the
sitemap; sitemap 55 URLs; www→apex 308 and the consolidated Nairobi blog URL
308 both live; one LocalBusiness + one WebSite node site-wide, BlogPosting +
BreadcrumbList on posts, no duplicate schema; FAQPage only built from visible
Q&A; AVIF/WebP images with 30-day caching; self-hosted fonts; one H1 per page.

**Problems found:**

1. **Misleading availability (truth + conversion).** `PUPPIES` is empty, but
   the homepage hero's main button read "View Available Puppy", a homepage tile
   said "See who's looking for a home", every blog post ended "Ready to see
   who's currently available?", the Kenya hub's buttons said "View available
   puppies", the /available-puppies hero said "Available Now", and three posts
   linked "available now". On a 76%-mobile site the hero button is the main
   conversion path.
2. **Price article inconsistency.** The lead and table say a documented puppy
   costs KSh 40,000–150,000; the "Kenyan shillings" answer said 15,000–150,000.
   Two different answers on the page Google quotes in AI Overviews.
3. **Price article snippet.** 6,207 impressions at position 5.38 but 1.53% CTR.
   Description was ~205 chars (truncated mid-sentence on mobile).
4. **No revision dates.** `dateModified` always equalled `datePublished`, and
   the sitemap lastmod could never change, so revised posts looked stale.
5. **"Continue reading" was the same three newest posts on all 39 articles.**
   The price article, the site's main entry point, recommended EAKC, Labrador
   and temperament instead of its own cluster.
6. **Homepage body linked to none of the commercial pages, the price guide or
   the blog.** Authority reached them only through nav/footer.
7. **Breeder page showed no breeding dog**, despite a published, documented
   dam (Queen); no link to her profile, the Nairobi page or the price guide.
8. **Nairobi page** (pos 9.06): no availability status, no price, no "what's
   included", no process, short body.

## 3. Changes implemented

| File | Change |
|---|---|
| `src/lib/data/puppies.ts` | `HAS_AVAILABLE_PUPPIES` flag — every availability label reads from it |
| `src/components/sections/AvailabilityPanel.tsx` | New. Data-driven status ("No puppies available right now — join the waiting list" / "N available now"), start price, WhatsApp + waiting-list buttons |
| `src/components/home/Hero.tsx`, `BrandPillars.tsx` | Availability-aware CTA labels/links |
| `src/components/home/BuyerGuides.tsx`, `src/app/page.tsx` | New "Guides for buyers" section: 6 descriptive links + /blog |
| `src/app/available-puppies/page.tsx` | `#waiting-list` anchor; honest hero copy when empty |
| `src/app/blog/[slug]/page.tsx` | Availability-aware end CTA; curated → same-category → newest related posts; `dateModified` + visible "Updated" from `updated` |
| `src/lib/types.ts` | `BlogPost.updated?`, `BlogPost.related?` |
| `src/app/sitemap.ts` | Blog lastmod = `updated ?? date` |
| `src/lib/data/blog.ts` | Price post (below); 3 availability phrasings neutralised |
| `src/app/german-shepherd-puppies-nairobi/page.tsx` | Title/H1/description, availability panel, included + process sections, 2 FAQs, links |
| `src/app/german-shepherd-breeder-kenya/page.tsx` | Title/description, "Our breeding dogs", links |
| `src/app/german-shepherd-puppies-kenya/page.tsx` | Availability panel, honest CTAs, Nairobi link |

### Metadata changes (three title tests, each on a different page)

| Page | Before | After |
|---|---|---|
| Price article | German Shepherd Puppy Price in Kenya (2026 Guide) | German Shepherd Puppy Price in Kenya (2026): KSh 40K–150K |
| Nairobi | German Shepherd Puppies in Nairobi | German Shepherd Puppies for Sale in Nairobi |
| Breeder | German Shepherd Breeder in Kenya | German Shepherd Breeder & Kennel in Kenya |

Descriptions rewritten on the same three pages (159 / 152 / 150 chars). The
homepage and Kenya hub titles were deliberately **not** changed.

### Price article content

- Consistent answer: documented puppies KSh 40,000–150,000; below 40,000 =
  usually no verifiable records.
- New question "What's included when you buy a Citadel K9s puppy?" — vet check,
  vaccination/deworming records, microchip details, EAKC paperwork (Associate
  Member #2217), lifetime WhatsApp support. Every item was already stated on the
  site; "from around KSh 80,000" is the owner's figure (21 Aug 2026).
- Links to `/german-shepherd-puppies-nairobi` and `/german-shepherd-breeder-kenya`
  with descriptive anchors.
- Related: cheap puppies, scams, choosing a puppy.

### Schema changes

No new schema types. BlogPosting `dateModified` now reflects real revisions
(price article: 2026-11-29). FAQPage on the Nairobi page grows from 4 to 6
questions, the price article from 4 to 5; all answers are visible on the page.
Note: since 2023 Google shows FAQ rich results only for government/health
sites, so this markup is valid but won't produce FAQ snippets. It's kept because
it's accurate and machine-readable.

## 4. Validation

- `tsc --noEmit`: clean. `next build`: 61 pages, no errors (built in an isolated
  copy — another session's dev server was running in the project folder).
- Built HTML checked page by page: titles, description lengths, every JSON-LD
  block parses, each FAQ question and answer is present in the visible text,
  no stale "available" wording remains, sitemap lastmod updated.
- Mobile (375px) visual check of the Nairobi and breeder pages; homepage
  verified via DOM (7 guide links, no horizontal overflow, one H1). Fixed two
  issues found this way: a wrapping button label and a `sizes` value that would
  have served a blurry image on phones.

## 5. Not done / needs you

- **Competitor SERP review:** not redone this round. Search tools here run
  through a non-Kenyan location and return the wrong results for Kenyan SERPs,
  so check the price and Nairobi queries yourself on a phone in Kenya.
- **Homepage vs Kenya hub overlap** for "german shepherd puppies for sale in
  Kenya": homepage ranks 5.2, hub 10.9. Decide after the current tests close
  (27 Dec): either let the homepage own that phrase and steer the hub to "how to
  buy" intent, or the reverse. Not changed now so the tests stay readable.
- **Next CTR batch (after 27 Dec):** colours (524 impr, pos 12.3, 0.19% CTR),
  sable (429 impr, pos 7.3, 0.7%), Boerboel comparison (374 impr, pos 6.6, 0
  clicks), ears (286 impr, 0 clicks), hip dysplasia (223 impr, pos 33).
- **Enquiry tracking:** WhatsApp clicks aren't measured. Log enquiries by page
  (see CHANGELOG) until event tracking is added.
- **Off-page:** Google reviews remain the biggest lever for the money terms;
  request indexing for the three changed pages in Search Console.

## 6. Measurement framework

Every four weeks, export GSC Performance (last 28 days vs previous 28) and
record in `CHANGELOG.md`: clicks, impressions, CTR, position, per page for the
five pages in the baseline table, plus the query groups "price", "for sale",
"nairobi", "breeder/kennel". Mobile vitals from Vercel Speed Insights. Claim an
improvement only when the post-change window shows it.
