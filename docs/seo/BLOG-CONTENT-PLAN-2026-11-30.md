# Blog content pack: audit and implementation (30 Nov 2026)

Source: "Citadel K9s — SEO Blog Content & Claude Implementation Pack" (30 Nov 2026).
Branch: `blog-children-article`. **Not deployed.** Deploy needs owner approval.
GSC figures are from the 27 Aug – 26 Nov 2026 export (the Phase 2 baseline).

## Duplicate check: 7 of the 8 proposed articles already exist

The pack says: "If an equivalent article already exists, report it and propose
a content consolidation/update plan rather than creating another URL." Seven of
the eight do, so only one new URL was created.

| # | Proposed slug | Existing equivalent | GSC (clicks / impr / pos) | Decision |
|---|---|---|---|---|
| 1 | choosing-german-shepherd-breeder-kenya | /blog/how-to-choose-an-ethical-german-shepherd-breeder-kenya (1,085 words). Also /blog/dog-breeders-in-kenya and /blog/choosing-a-german-shepherd-puppy-in-kenya | 0 / 34 / 10.0 (dog-breeders: 10 / 457 / 7.8) | **No new URL.** The existing post already covers parents, hip scoring, paperwork, visits and pre-payment questions. A fourth breeder-choice article would compete with three |
| 2 | long-coat-vs-short-coat-german-shepherd-kenya | /blog/long-coat-vs-stock-coat-german-shepherds (**256 words**) | 1 / 249 / 7.86 (0.4% CTR) | **No new URL; expand the existing post** (see plan). Searchers say "stock coat", which the existing URL already uses |
| 3 | male-vs-female-german-shepherd-kenya | /blog/male-or-female-german-shepherd-kenya (700 words) | 0 / 92 / 6.08 | **No new URL.** Review the "Temperament — the honest tendencies" section against the pack's no-stereotype rule; then consider a title test |
| 4 | german-shepherd-hip-dysplasia-kenya | /blog/hip-dysplasia-in-german-shepherds-kenya (1,457 words) | 0 / 223 / 33.1 | **No new URL.** It already explains hip scoring, includes "What is a good hip score?" and says plainly that scoring reduces risk but is no guarantee. Global medical intent; low odds (Phase 2 finding) |
| 5 | german-shepherds-with-children-kenya | None. Children are covered in a single paragraph in the temperament, aggression and Labrador posts | — | **Created** |
| 6 | first-90-days-german-shepherd-puppy-kenya | /blog/first-30-days-with-your-puppy (**256 words**), plus the training guide and puppy checklist | no impressions recorded | **No new URL; expand the existing post** with the pack's weeks 5–13, health and "what success looks like" sections |
| 7 | german-shepherd-grooming-kenya | /blog/german-shepherd-coat-care-kenya-ticks-heat-shedding (488 words) | 0 / 11 / 5.9 | **No new URL.** Later, add the pack's bathing, nails, ears and teeth paragraphs |
| 8 | german-shepherd-pedigree-eakc-registration-kenya | /blog/eakc-registration-german-shepherd-kenya (923 words) | 2 / 49 / **3.8** | **No new URL; leave it alone.** It already ranks well and says registration is not a health guarantee |

## Implemented on this branch

1. **New article:** `/blog/german-shepherds-with-children-kenya`. Built from the
   pack's Article 5 copy, with these adjustments:
   - **Title tag:** "German Shepherds and Children: Kenyan Family Guide" (the
     pack's version ran past about 60 characters with the " · Citadel K9s" suffix).
     H1, slug and meta description are as specified.
   - **Category:** "Breed Education", an existing category, instead of the
     pack's "Family & Ownership", which would have been a one-post category.
     The related-posts logic groups by category.
   - **No hard-coded "no puppies available" sentence.** The post links to
     "current availability and the waiting list"; the site's availability-aware
     end CTA (`HAS_AVAILABLE_PUPPIES`) states the current status. This follows
     the pack's "do not hardcode conflicting availability" rule.
   - **Rules for children** are a two-column table (rule / why it matters).
   - **Kenyan context:** house help, visitors at the gate, and "a dog left alone
     in the compound all day is not a family dog".
   - **FAQs** are visible H2 questions with answers, so the existing
     `deriveFaqs()` emits FAQPage schema for content shown on the page.
   - **Cover image:** the site's own photo `adult-indoor.jpg`. Its alt text
     describes what the image shows, not a child scene the photo doesn't contain.
   - **Links:** /blog/are-german-shepherds-aggressive-kenya ("temperament and
     aggression"), /blog/security-dogs-for-sale-kenya, the
     Kenyan-homes, vaccination, training, size and exercise guides,
     /german-shepherd-breeder-kenya, and /available-puppies#waiting-list.
   - **Date:** `date: 2026-11-30`. If deployed later, set it to the actual
     deploy date first.
2. **Links back to the new article**, plus a guardrail fix, in two existing posts:
   - **What changed:** the children answers in
     /blog/are-german-shepherds-aggressive-kenya and
     /blog/german-shepherd-temperament-kenya now link to the new article.
   - **Copy softened:** "is an excellent family dog" became "can be…". The
     identical line "Raised properly, Shepherds are among the most trustworthy
     family companions there are", and "naturally watchful over them", were
     removed. The pack says not to promise child safety.
   - **Not done:** neither post is in an SEO test, and neither got a title change.
     The Labrador post's "wonderful with its children" line is unchanged; review
     it later.

## Proposed release calendar (one change per week, per the pack)

| Week of | Change | Type | Why |
|---|---|---|---|
| Deploy (on approval) | Children article (new URL) + 2 reciprocal links | New page | Only topic not already covered |
| +1 week | Expand /blog/long-coat-vs-stock-coat-german-shepherds with the pack's Article 2 material, keeping "stock coat" wording. Content only, title unchanged, set `updated` | Content | 256 words, 249 impressions at position 7.9, 0.4% CTR: thin page on a query with demand |
| +2 weeks | Expand /blog/first-30-days-with-your-puppy with the pack's Article 6 material (URL unchanged). Content only | Content | 256 words, effectively invisible in search |
| +3 weeks | Male/female post: rewrite "honest tendencies" to match the pack's no-stereotype stance | Content | Guardrail alignment; 92 impressions at position 6 with 0 clicks |
| After 27 Dec | Male/female title test, if the content change has settled | Title | One variable at a time |
| Later | Coat-care post: bathing, nails, ears and teeth paragraphs | Content | Low traffic, lower priority |

Hip-dysplasia, EAKC and breeder-choice posts: no change planned (reasons above).

## Owner facts still needed

- Real photos for the children article: dogs with family members, with consent
  from anyone shown. None exist in the repo, so the current cover shows a dog
  only.
- For any hip-score content beyond what is published: the scheme's scoring
  scale and the breeding dogs' actual results, from documents.

## Verification (isolated production build)

- `tsc --noEmit` clean. `next lint` is not configured in this repo (it opens
  the setup prompt), and there are no tests.
- `next build` succeeds. The sitemap has 56 URLs (55 + 1).
- New page: one H1; title "German Shepherds and Children: Kenyan Family Guide ·
  Citadel K9s"; self-canonical and og:url.
- JSON-LD on the new page: LocalBusiness, WebSite, BlogPosting,
  BreadcrumbList and FAQPage (5 Qs), with no duplicates.
- No "KSh"/price markup and no "available now"/"currently available" wording.
  The end CTA reads "No puppies available right now — our next litter goes to
  the waiting list first."
- Every internal link resolves to a built page.
- At 375px there is no horizontal overflow and the table fits. The new post is
  listed on /blog, and both reciprocal links are present in the built HTML.
